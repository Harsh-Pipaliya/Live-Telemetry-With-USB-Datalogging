PROJECT_NAME = bzr_live_tele_f446re
DEVICE = stm32f4x

#TOOL-CHAIN
PREFIX = arm-none-eabi-
CC = $(PREFIX)gcc
OBJCOPY = $(PREFIX)objcopy
SIZE = $(PREFIX)size

#DEBUG TOOLS
OOCD = openocd

#DIRECTORIES
SRC_DIRS =  src/app src/drivers/bsp src/utilities lib/src/fatfs
BUILD_DIR = build
BIN_DIR = $(BUILD_DIR)/bin
OBJ_DIR = $(BUILD_DIR)/obj

INCLUDE_DIRS = lib/include/core lib/include/fatfs include
LINKER_SCRIPT = linker_script.ld

#TARGET
TARGET_ELF = $(BIN_DIR)/$(PROJECT_NAME).elf
TARGET_BIN = $(BIN_DIR)/$(PROJECT_NAME).bin

#FLAGS
CPU_FLAGS = -mcpu=cortex-m4 -mthumb
FPU_FLAGS = -mfloat-abi=hard -mfpu=fpv4-sp-d16
INC_FLAGS = $(addprefix -I,$(INCLUDE_DIRS))
DEF_FLAGS = -DSTM32F446xx
C_FLAGS = $(CPU_FLAGS) $(INC_FLAGS) $(DEF_FLAGS) $(FPU_FLAGS) -Wall -Wextra -MMD -MP -Og -g3 -fno-builtin
LD_FLAGS = -T $(LINKER_SCRIPT) -nostdlib -Wl,-Map=$(BIN_DIR)/$(PROJECT_NAME).map

#FIND SOURCES AND OBJECTS
SRCS = $(foreach dir,$(SRC_DIRS), $(wildcard $(dir)/*.c))
OBJS = $(SRCS:%.c=$(OBJ_DIR)/%.o)


all: $(TARGET_ELF) $(TARGET_BIN)

$(OBJ_DIR)/%.o:%.c
	@mkdir -p $(dir $@)
	$(CC) $(C_FLAGS) -c $< -o $@

$(TARGET_ELF):$(OBJS) $(LINKER_SCRIPT)
	@mkdir -p $(BIN_DIR)
	$(CC) $(CPU_FLAGS) $(FPU_FLAGS) $(LD_FLAGS) $(OBJS) -lgcc -o $@
	$(SIZE) $@

$(TARGET_BIN): $(TARGET_ELF)
	$(OBJCOPY) -O binary $< $@

flash: $(TARGET_ELF)
	  $(OOCD) -f interface/stlink.cfg -f target/$(DEVICE).cfg -c "program $< verify reset exit"

clean:
	rm -rf $(BUILD_DIR)


-include $(OBJS:.o=.d)
