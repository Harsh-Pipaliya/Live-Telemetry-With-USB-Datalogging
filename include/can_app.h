#ifndef CAN_APP_H
#define CAN_APP_H

#include "bsp_can.h"

extern CAN_Frame_TypeDef SyncFrame;

void CAN_App_Init();
int CAN_App_Receive(CAN_Frame_TypeDef* rx_frame, uint32_t *timestamp);
void CAN_App_Send_Sync();


#endif
