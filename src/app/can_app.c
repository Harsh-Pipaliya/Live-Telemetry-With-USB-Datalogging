#include "bsp_can.h"
#include "can_app.h"
#include "ring_buffer.h"

CAN_Frame_TypeDef CAN_TX_BUFFER[CAN_BUFFER_SIZE];
CAN_Frame_TypeDef CAN_RX_BUFFER[CAN_BUFFER_SIZE];

RingBuffer_TypeDef CAN_Tx_RB;
RingBuffer_TypeDef CAN_Rx_RB;

CAN_Frame_TypeDef SyncFrame={
    .id = 0x00,
    .ide = 0x0,
    .rtr = 0x0,
    .dlc = 0x0
};

uint8_t CAN_RB_Is_Full(RingBuffer_TypeDef* rb);
uint8_t CAN_RB_Get(CAN_Frame_TypeDef* const frame,RingBuffer_TypeDef* rb);
uint8_t CAN_RB_Insert(CAN_Frame_TypeDef* const frame,RingBuffer_TypeDef* rb);

void CAN_RB_Init();
void CAN_App_Init();
void CAN_App_Send_Sync();
int CAN_App_Receive(CAN_Frame_TypeDef* rx_frame);
void CAN_App_Rx_Callback();

void CAN_RB_Init(){
    CAN_Tx_RB.head=0;
    CAN_Tx_RB.tail=0;
    CAN_Tx_RB.buffer_ptr = (uint8_t*)CAN_TX_BUFFER;
    CAN_Tx_RB.buffer_size = CAN_BYTE_SIZE;

    CAN_Rx_RB.head=0;
    CAN_Rx_RB.tail=0;
    CAN_Rx_RB.buffer_ptr = (uint8_t*)CAN_RX_BUFFER;
    CAN_Rx_RB.buffer_size = CAN_BYTE_SIZE;
}

uint8_t CAN_RB_Is_Full(RingBuffer_TypeDef* rb){
   return rb->head + CAN_FRAME_SIZE_BYTES == rb->tail;
}

uint8_t CAN_RB_Insert(CAN_Frame_TypeDef* const frame,RingBuffer_TypeDef* rb){
    if(!CAN_RB_Is_Full(rb)){
        uint8_t head = rb->head;
        CAN_Frame_TypeDef* temp_frame = rb->buffer_ptr + head;

        temp_frame->id = frame->id;
        temp_frame->ide = frame->ide;
        temp_frame->rtr = frame->rtr;
        temp_frame->dlc = frame->dlc;

        for(int i =0; i<8;i++){
            temp_frame->data[i]=frame->data[i];
        }
        
        rb->head = (head + CAN_FRAME_SIZE_BYTES)%CAN_BYTE_SIZE;
        return 1;
    }
    return 0;
}

uint8_t CAN_RB_Get(CAN_Frame_TypeDef* const frame,RingBuffer_TypeDef* rb){

    uint8_t tail = rb->tail;
    uint8_t head = rb->head;
    if(head!=tail){
        CAN_Frame_TypeDef* temp_frame = rb->buffer_ptr + tail;

        frame->id = temp_frame->id;
        frame->ide = temp_frame->ide;
        frame->rtr = temp_frame->rtr;
        frame->dlc = temp_frame->dlc;

        for(int i =0; i< 8;i++){
            frame->data[i]=temp_frame->data[i];
        }

        rb->tail  = (tail + CAN_FRAME_SIZE_BYTES)%CAN_BYTE_SIZE;
        return 1;
    }
    return 0;
}

void CAN_App_Init(){
    CAN_RB_Init();
    if(CAN_Init()){
        CAN1_ISR_RX0_Attach(CAN_App_Rx_Callback);
        CAN1_ISR_RX0_Attach(CAN_App_Rx_Callback);
    }else{
        // LOG THE ERROR
    }
}

void CAN_App_Send_Sync(){
    CAN_Frame_Transmit(&SyncFrame);
}

int CAN_App_Receive(CAN_Frame_TypeDef* const rx_frame){
    return CAN_RB_Get(rx_frame,&CAN_Rx_RB);
}

void CAN_App_Rx_Callback(){
    CAN_Frame_TypeDef rx_frame;
    CAN_Frame_Receive(&rx_frame);
    if(!CAN_RB_Insert(&rx_frame,&CAN_Rx_RB)){
        //LOG ERROR
    }
}