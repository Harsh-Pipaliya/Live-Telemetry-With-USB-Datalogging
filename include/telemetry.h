#ifndef TELEMETRY_H
#define TELEMETRY_H
#include "bsp_can.h"
void Telemetry_Observe(const CAN_Frame_TypeDef *frame, uint32_t timestamp);
void Telemetry_Service(uint32_t now);
extern volatile uint32_t telemetry_replaced, telemetry_overflow;
#endif
