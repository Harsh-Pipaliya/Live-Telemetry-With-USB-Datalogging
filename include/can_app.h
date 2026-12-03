#ifndef CAN_APP_H
#define CAN_APP_H

#include "bsp_can.h"

#define CAN_BUFFER_SIZE 10
#define CAN_FRAME_SIZE_BYTES 15
#define CAN_BYTE_SIZE ( (CAN_BUFFER_SIZE+1) * CAN_FRAME_SIZE_BYTES)

extern CAN_Frame_TypeDef SyncFrame;

void CAN_App_Init();
int CAN_App_Receive(CAN_Frame_TypeDef* rx_frame);
void CAN_App_Send_Sync();


#endif
