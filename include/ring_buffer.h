#ifndef RING_BUFFER_H
#define RING_BUFFER_H

#include <stdint.h>

typedef struct{
    uint8_t* buffer_ptr;
    uint32_t buffer_size;
    volatile uint32_t head;
    volatile uint32_t tail;
}RingBuffer_TypeDef;

int RB_Insert(RingBuffer_TypeDef* rb,uint8_t byte);
int RB_Get(RingBuffer_TypeDef* rb);
int RB_Space(RingBuffer_TypeDef* rb);

#endif