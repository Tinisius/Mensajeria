; Factorial recursivo: muestra el valor parcial al volver de cada llamada (uso de la pila)
\\DATA 16
\\STACK 1024

MSG_PIDE    EQU "Numero (0 a 12) para calcular su factorial:\n"
MSG_TRAZA   EQU "Valores al volver de cada llamada recursiva:\n"
MSG_FIN     EQU "Resultado final:\n"

main:       PUSH MSG_PIDE
            CALL PRINT_STR
            ADD  SP, 4
            CALL READ_NUM
            PUSH MSG_TRAZA
            CALL PRINT_STR
            ADD  SP, 4
            PUSH EAX
            CALL FACT
            ADD  SP, 4
            MOV  EBX, EAX
            PUSH MSG_FIN
            CALL PRINT_STR
            ADD  SP, 4
            PUSH EBX
            PUSH 1
            CALL PRINT_NUM
            ADD  SP, 8
            STOP

;PUSH <<N>>
;CALL FACT
;ADD  SP, 4
;RETORNA EN EAX N! (MUESTRA CADA RESULTADO PARCIAL). PRESERVA EBX
FACT:       PUSH BP
            MOV  BP, SP
            PUSH EBX
            MOV  EBX, [BP+8]
            CMP  EBX, 1
            JP   recursivo          ; n > 1
            MOV  EAX, 1
            JMP  mostrar
recursivo:  SUB  EBX, 1
            PUSH EBX
            CALL FACT               ; EAX = (n-1)!
            ADD  SP, 4
            MUL  EAX, [BP+8]        ; EAX = (n-1)! * n
mostrar:    PUSH EAX
            PUSH 1
            CALL PRINT_NUM
            ADD  SP, 8
            POP  EBX
            MOV  SP, BP
            POP  BP
            RET

\\INCLUDE "utils.asm"
