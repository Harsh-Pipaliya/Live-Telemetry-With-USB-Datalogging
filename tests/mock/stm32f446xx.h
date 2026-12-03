#ifndef MOCK_STM32_H
#define MOCK_STM32_H
#include <stdint.h>
typedef struct { uint32_t RF0R; } TestCAN;
typedef struct MockDMA DMA_TypeDef;
typedef struct MockStream DMA_Stream_TypeDef;
extern TestCAN mock_can;
#define CAN1 (&mock_can)
#define CAN_RF0R_FOVR0 16U
#define CAN_RF0R_FMP0 3U
#define __DMB() ((void)0)
#define __get_PRIMASK() 0U
#define __disable_irq() ((void)0)
#define __set_PRIMASK(mask) ((void)(mask))
#endif
