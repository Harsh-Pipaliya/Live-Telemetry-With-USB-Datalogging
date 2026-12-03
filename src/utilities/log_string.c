#include <stdint.h>

static void reverse_string(uint8_t* str,uint32_t size){
    if(!size) return;
    uint32_t start = 0;
    uint32_t end = size - 1;

    while(start < end){
        str[start]+=str[end];
        str[end] = str[start]-str[end];
        str[start++]-=str[end--];
    }
    
}

void num2string(uint32_t num,uint8_t* str){
    uint32_t i=0;
    uint32_t remainder;
    if(!num){
        str[0] = '0';
        str[1] = '\0';
        return;
    }
    while(num!=0){
        remainder = num%10;
        num = num/10;
        str[i++] = remainder + '0';
    }
    str[i] = '\0';
    reverse_string(str,i);
}

uint32_t len_string(uint8_t* str){
    uint32_t i = 0;
    while((*str)!='\0'){
        i++;
        str++;
    }
    return i;
}


