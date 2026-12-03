#ifndef BSP_CAN_H
#define BSP_CAN_H

#include <stdint.h>

#define CAN_MSR_INAK_TIMOUT 0xFFFFF

#define CAN1_TTCM 0
#define CAN1_ABOM 0
#define CAN1_AWUM 0
#define CAN1_NART 1
#define CAN1_RFLM 0
#define CAN1_TXFP 0
#define CAN1_SILM 0
#define CAN1_LBKM 0
#define CAN1_BRP (7-1)
#define CAN1_TS1 (9-1)
#define CAN1_TS2 (2-1)
#define CAN1_SJW (2-1)

#define CAN1_ISR_TX_EN 0
#define CAN1_ISR_RX0_EN 1
#define CAN1_ISR_RX1_EN 1

typedef struct {
    uint32_t id;
    uint8_t rtr;
    uint8_t ide;
    uint8_t dlc;
    uint8_t data[8];
}CAN_Frame_TypeDef;

typedef void (*CAN_ISR_TypeDef)(void);

int CAN_Init(void);
int CAN_Frame_Transmit(CAN_Frame_TypeDef* frame);
int CAN_Frame_Receive(CAN_Frame_TypeDef* frame);
void CAN1_ISR_TX_Attach(CAN_ISR_TypeDef callback);
void CAN1_ISR_RX0_Attach(CAN_ISR_TypeDef callback);
void CAN1_ISR_RX1_Attach(CAN_ISR_TypeDef callback);

#endif
