#include <stdint.h>
#include "ring_buffer.h"


static inline int Is_RB_Full(RingBuffer_TypeDef* rb){
    return (rb->head+1)% rb->buffer_size == rb->tail;
}


static inline int Is_RB_Empty(RingBuffer_TypeDef* rb){
    return rb->head == rb->tail;
}

int RB_Insert(RingBuffer_TypeDef* rb, uint8_t byte){
    if(Is_RB_Full(rb)){
        return 0;
    }
    rb->buffer_ptr[rb->head] = byte;
    rb->head = (rb->head+1)%rb->buffer_size;
    return 1;
}

int RB_Get(RingBuffer_TypeDef* rb){
    uint8_t element;
    if(Is_RB_Empty(rb)){
        return -1;
    }
    element = rb->buffer_ptr[rb->tail];
    rb->tail= (rb->tail+1)%rb->buffer_size;
    return element;
}

int RB_Space(RingBuffer_TypeDef* rb){
    uint32_t used = (rb->head - rb->tail + rb->buffer_size)%rb->buffer_size;
    return (int)(rb->buffer_size - used -1);
}