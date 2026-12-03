#include <stdint.h>
#include <stddef.h>

#include "stm32f446xx.h"
#include "bsp_can.h"
#include "bsp_systick.h"
#include "ring_buffer.h"

static CAN_ISR_TypeDef CAN1_TX_Callback = NULL;
static CAN_ISR_TypeDef CAN1_RX0_Callback = NULL;
static CAN_ISR_TypeDef CAN1_RX1_Callback = NULL;

void CAN_GPIO_Init(){
    RCC->AHB1ENR |= RCC_AHB1ENR_GPIOBEN;
    RCC->APB1ENR |= RCC_APB1ENR_CAN1EN;
    
    GPIOB->PUPDR &= ~(GPIO_PUPDR_PUPD8_Msk | GPIO_PUPDR_PUPD9_Msk);
    
    GPIOB->PUPDR |= GPIO_PUPDR_PUPD8_0;
    
    GPIOB->MODER &= ~(GPIO_MODER_MODER8_Msk | GPIO_MODER_MODER9_Msk);
    GPIOB->MODER |= GPIO_MODER_MODER8_1 | GPIO_MODER_MODER9_1;

    GPIOB->AFR[1] &= ~(GPIO_AFRH_AFSEL8_Msk|GPIO_AFRH_AFSEL9_Msk);

    GPIOB->AFR[1] |= GPIO_AFRH_AFSEL8_3 | GPIO_AFRH_AFSEL8_0 ;
    GPIOB->AFR[1] |= GPIO_AFRH_AFSEL9_3 | GPIO_AFRH_AFSEL9_0 ;
}

int CAN_Init(){

    volatile uint32_t cntdwn_tim;
    
    CAN_GPIO_Init();

    RCC->APB1RSTR |= RCC_APB1RSTR_CAN1RST;
    RCC->APB1RSTR &= ~RCC_APB1RSTR_CAN1RST;
    CAN1->MCR &= ~CAN_MCR_SLEEP;
    CAN1->MCR |= CAN_MCR_INRQ;
    cntdwn_tim = CAN_MSR_INAK_TIMOUT;
    while((--cntdwn_tim) && !(CAN1->MSR & CAN_MSR_INAK));
    if(!cntdwn_tim){
        return 0;
    }
    
    if(CAN1_TTCM){
        CAN1->MCR |= CAN_MCR_TTCM;
    }
    else{
        CAN1->MCR &= ~CAN_MCR_TTCM;
    }

    if(CAN1_AWUM){
        CAN1->MCR |= CAN_MCR_AWUM;
    }
    else{
        CAN1->MCR &= ~CAN_MCR_AWUM;
    }

    if(CAN1_ABOM){
        CAN1->MCR |= CAN_MCR_ABOM;
    }
    else{
        CAN1->MCR &= ~CAN_MCR_ABOM;
    }

    if(CAN1_NART){
        CAN1->MCR |= CAN_MCR_NART;
    }else{
        CAN1->MCR &= ~CAN_MCR_NART;
    }
    
    if(CAN1_RFLM){
        CAN1->MCR |= CAN_MCR_RFLM;
    }
    else{
        CAN1->MCR &= ~CAN_MCR_RFLM;
    }

    if(CAN1_TXFP){
        CAN1->MCR |= CAN_MCR_TXFP;
    }
    else{
        CAN1->MCR &= ~CAN_MCR_TXFP;
    }

    CAN1->BTR &= ~(CAN_BTR_SILM | CAN_BTR_LBKM | CAN_BTR_SJW| CAN_BTR_TS1 | CAN_BTR_TS2 | CAN_BTR_BRP);
    
    CAN1->BTR |= (CAN1_SILM << CAN_BTR_SILM_Pos);
    CAN1->BTR |= (CAN1_LBKM << CAN_BTR_LBKM_Pos);
    CAN1->BTR |= (CAN1_SJW << CAN_BTR_SJW_Pos);
    CAN1->BTR |= (CAN1_TS1 << CAN_BTR_TS1_Pos);
    CAN1->BTR |= (CAN1_TS2 << CAN_BTR_TS2_Pos);
    CAN1->BTR |= (CAN1_BRP << CAN_BTR_BRP_Pos);

    CAN1->FMR |= CAN_FMR_FINIT;

    CAN1->FFA1R &= ~(CAN_FFA1R_FFA0); 
    
    CAN1->FM1R &= ~(CAN_FM1R_FBM0);   
    
    CAN1->sFilterRegister[0].FR1 = 0;
    CAN1->sFilterRegister[0].FR2 = 0;
    
    CAN1->FA1R |= CAN_FA1R_FACT0;     

    CAN1->FMR &= ~CAN_FMR_FINIT;

    CAN1->MCR &= ~CAN_MCR_INRQ;

    cntdwn_tim = CAN_MSR_INAK_TIMOUT;
    while((--cntdwn_tim) && (CAN1->MSR & CAN_MSR_INAK_Msk));
    if(!cntdwn_tim){
        return 0;
    }

    #if CAN1_ISR_TX_EN
        CAN1->IER |= CAN_IER_TMEIE;
        NVIC_EnableIRQ(CAN1_TX_IRQn);
    #endif

    #if CAN1_ISR_RX0_EN
        CAN1->IER |= CAN_IER_FMPIE0;
        NVIC_EnableIRQ(CAN1_RX0_IRQn);
    #endif

    #if CAN1_ISR_RX1_EN
        CAN1->IER |= CAN_IER_FMPIE1;
        NVIC_EnableIRQ(CAN1_RX1_IRQn);
    #endif

    return 1;
}

int CAN_Frame_Transmit(CAN_Frame_TypeDef* frame){
    volatile uint8_t empty_txbox;
    volatile uint32_t txdhr=0;
    volatile uint32_t txdlr=0;
    volatile uint8_t dlc = (frame->dlc > 8) ? 8: frame->dlc;
    if(CAN1->TSR & (CAN_TSR_TME0|CAN_TSR_TME1|CAN_TSR_TME2)){
        empty_txbox = (CAN1->TSR & CAN_TSR_CODE_Msk) >> CAN_TSR_CODE_Pos;
        
        if(frame->ide){
            CAN1->sTxMailBox[empty_txbox].TIR = ((frame->id & 0x1fffffff) << CAN_TI0R_EXID_Pos)|CAN_TI0R_IDE;
        }else{
            CAN1->sTxMailBox[empty_txbox].TIR = ((frame->id & 0x7ff) << CAN_TI0R_STID_Pos);
        }

        if(frame->rtr){
            CAN1->sTxMailBox[empty_txbox].TIR |= CAN_TI0R_RTR;
        }

        CAN1->sTxMailBox[empty_txbox].TDTR &= ~(CAN_TDT0R_DLC_Msk);
        CAN1->sTxMailBox[empty_txbox].TDTR |= (dlc & CAN_TDT0R_DLC_Msk);

        for(uint8_t i=0; i <    dlc; i++){
            if(i < 4){
                txdlr |= ((uint32_t)frame->data[i]) << (8 *(i));
            }else{
                txdhr |= ((uint32_t)frame->data[i]) << (8 *(i-4));
            }
        }
        CAN1->sTxMailBox[empty_txbox].TDHR = txdhr;
        CAN1->sTxMailBox[empty_txbox].TDLR = txdlr;
        
        CAN1->sTxMailBox[empty_txbox].TIR |= CAN_TI0R_TXRQ;
    }
    else{
        return -1;
    }
    return 1;
}  

int CAN_Frame_Receive(CAN_Frame_TypeDef* frame){
    volatile uint8_t pending_fifo;
    volatile uint32_t rxdhr=0;
    volatile uint32_t rxdlr=0;
    if(CAN1->RF0R & CAN_RF0R_FMP0_Msk){
        pending_fifo=0;
    }else if(CAN1->RF1R & CAN_RF1R_FMP1_Msk){
        pending_fifo=1;
    }else{
        return 0;
    }
    if(CAN1->sFIFOMailBox[pending_fifo].RIR & CAN_RI0R_IDE_Msk){
        frame->id = CAN1->sFIFOMailBox[pending_fifo].RIR >> CAN_RI0R_EXID_Pos;
        frame->ide=1;
    }else{
        frame->id = CAN1->sFIFOMailBox[pending_fifo].RIR >> CAN_RI0R_STID_Pos;
        frame->ide=0;
    }
    frame->rtr = (CAN1->sFIFOMailBox[pending_fifo].RIR & CAN_RI0R_RTR_Msk) >> CAN_RI0R_RTR_Pos;
    frame->dlc = CAN1->sFIFOMailBox[pending_fifo].RDTR & CAN_RDT0R_DLC_Msk;
    if (frame->dlc > 8) frame->dlc = 8; /* CAN 2.0 carries at most eight bytes. */
    rxdlr = CAN1->sFIFOMailBox[pending_fifo].RDLR;
    rxdhr = CAN1->sFIFOMailBox[pending_fifo].RDHR;
    for(int i =0; !frame->rtr && i < frame->dlc; i++){
        if(i < 4){
            frame->data[i]= (rxdlr & (0xFFU << (8*i))) >> (8*i);
        }else{
            frame->data[i]=  (rxdhr & (0xFFU << (8*(i-4)))) >> (8*(i-4));
        }
    }
    if(!pending_fifo){
        CAN1->RF0R = CAN_RF0R_RFOM0;
    }else{
        CAN1->RF1R = CAN_RF1R_RFOM1;
    }
    return 1;
}

void CAN1_ISR_TX_Attach(CAN_ISR_TypeDef callback){
    CAN1_TX_Callback = callback;
}

void CAN1_ISR_RX0_Attach(CAN_ISR_TypeDef callback){
    CAN1_RX0_Callback = callback;
}

void CAN1_ISR_RX1_Attach(CAN_ISR_TypeDef callback){
    CAN1_RX1_Callback = callback;
}

void CAN1_TX_IRQHandler(){
    if(CAN1_TX_Callback!=NULL){
        CAN1_TX_Callback();
    }
}

void CAN1_RX0_IRQHandler(){
    if(CAN1_RX0_Callback!=NULL){
        CAN1_RX0_Callback();
    }
}

void CAN1_RX1_IRQHandler(){
    if(CAN1_RX1_Callback!=NULL){
        CAN1_RX1_Callback();
    }
}