; Fibonacci: pide N y muestra cada termino en cada iteracion
\\DATA 16
\\STACK 256

MSG_PIDE    EQU "Cantidad de terminos de Fibonacci:\n"
MSG_SERIE   EQU "Serie (un termino por iteracion):\n"

main:       PUSH MSG_PIDE
            CALL PRINT_STR
            ADD  SP, 4
            CALL READ_NUM
            MOV  EBX, EAX           ; EBX = terminos restantes
            PUSH MSG_SERIE
            CALL PRINT_STR
            ADD  SP, 4
            MOV  ECX, 1             ; a
            MOV  EDX, 1             ; b
ciclo:      CMP  EBX, 0
            JNP  fin                ; EBX <= 0 -> terminar
            PUSH ECX
            PUSH 1
            CALL PRINT_NUM          ; muestra a
            ADD  SP, 8
            MOV  EEX, ECX
            ADD  EEX, EDX           ; tmp = a + b
            MOV  ECX, EDX           ; a = b
            MOV  EDX, EEX           ; b = tmp
            SUB  EBX, 1
            JMP  ciclo
fin:        STOP

\\INCLUDE "utils.asm"
