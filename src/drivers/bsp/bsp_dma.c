#include "stm32f446xx.h"
#include "bsp_dma.h"

void DMA_Init(){
    RCC->AHB1ENR |= RCC_AHB1ENR_DMA2EN;
}

void DMA_Set_Config(DMA_Config_TypeDef* config){

    DMA_TypeDef* DMA = config->DMA;

    DMA_Stream_TypeDef* DMA_Stream0_Base = (DMA == DMA1) ? DMA1_Stream0: DMA2_Stream0;

    config->Stream = &DMA_Stream0_Base[config->stream_num];

    DMA_Stream_TypeDef* Stream = config->Stream;

    Stream->CR &= ~DMA_SxCR_EN;
    
    Stream->CR |= config->channel_num << DMA_SxCR_CHSEL_Pos;
    
    Stream->CR &= ~DMA_SxCR_DIR;
    Stream->CR |= config->dir << DMA_SxCR_DIR_Pos;

    Stream->CR &=~(DMA_SxCR_MSIZE | DMA_SxCR_PSIZE);
    Stream->CR |= config->msize << DMA_SxCR_MSIZE_Pos;
    Stream->CR |= config->psize << DMA_SxCR_PSIZE_Pos;

    Stream->CR &=~(DMA_SxCR_MBURST|DMA_SxCR_PBURST);
    Stream->CR |= config->mburst << DMA_SxCR_MBURST_Pos;
    Stream->CR |= config->pburst << DMA_SxCR_PBURST_Pos;

    Stream->CR &= ~(DMA_SxCR_MINC|DMA_SxCR_PINC);
    Stream->CR |= config->minc << DMA_SxCR_MINC_Pos;
    Stream->CR |= config->pinc << DMA_SxCR_PINC_Pos;

    Stream->CR &= ~(DMA_SxCR_PINCOS);
    Stream->CR |= config->pincos << DMA_SxCR_PINCOS_Pos;

    Stream->CR &= ~DMA_SxCR_PL;
    Stream->CR |= config->pl << DMA_SxCR_PL_Pos;

    Stream->CR &= ~DMA_SxCR_CIRC;
    Stream->CR |= config->circ << DMA_SxCR_CIRC_Pos;
    
    Stream->CR &= ~DMA_SxCR_PFCTRL;
    Stream->CR |= config->pfctrl << DMA_SxCR_PFCTRL_Pos;

    Stream->M0AR = (uint32_t)config->m0ar;

    if(config->dbm){
        Stream->CR |= DMA_SxCR_DBM;
        Stream->CR |= config->ct << DMA_SxCR_CT_Pos;
        Stream->M1AR = (uint32_t)config->m1ar;
    }

    Stream->PAR  = (uint32_t)config->par;
    
    Stream->CR &= ~(DMA_SxCR_HTIE|DMA_SxCR_TCIE| DMA_SxCR_TEIE|DMA_SxCR_DMEIE);
    Stream->CR |= config->htie << DMA_SxCR_HTIE_Pos;
    Stream->CR |= config->tcie << DMA_SxCR_TCIE_Pos;
    Stream->CR |= config->teie << DMA_SxCR_TEIE_Pos;
    Stream->CR |= config->dmeie << DMA_SxCR_DMEIE_Pos;

    
}



