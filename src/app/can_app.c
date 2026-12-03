#include "stm32f446xx.h"
#include "can_app.h"
#include "bsp_systick.h"

/* The interrupt produces whole frames; the main loop consumes them.
 * Store the receive time here so a slow SD sector write cannot shift it. */
typedef struct {
    CAN_Frame_TypeDef frame;
    uint32_t timestamp;
} Received;
static Received queue[256];
static volatile uint8_t head, tail;
volatile uint32_t can_queue_drops, can_fifo_overruns;
CAN_Frame_TypeDef SyncFrame = {0};

static void receive_irq(void)
{
    if (CAN1->RF0R & CAN_RF0R_FOVR0) {
        ++can_fifo_overruns;
        CAN1->RF0R = CAN_RF0R_FOVR0;
    }
    while (CAN1->RF0R & CAN_RF0R_FMP0) {
        CAN_Frame_TypeDef frame = {0};
        if (!CAN_Frame_Receive(&frame)) break;
        uint8_t next = (uint8_t)(head + 1U);
        if (next == tail) {
            ++can_queue_drops;
            continue;
        }
        queue[head].frame = frame;
        queue[head].timestamp = SysTick_CNT;
        __DMB();
        head = next;
    }
}

void CAN_App_Init(void)
{
    /* The acceptance filter routes all traffic to FIFO0. Register before
     * CAN_Init enables its IRQ so a frame at startup has a consumer. */
    CAN1_ISR_RX0_Attach(receive_irq);
    CAN_Init();
}

void CAN_App_Send_Sync(void)
{
    CAN_Frame_Transmit(&SyncFrame);
}

int CAN_App_Receive(CAN_Frame_TypeDef *frame, uint32_t *timestamp)
{
    if (tail == head) return 0;
    __DMB();
    *frame = queue[tail].frame;
    *timestamp = queue[tail].timestamp;
    __DMB();
    ++tail;
    return 1;
}
