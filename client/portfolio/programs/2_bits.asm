; Muestra un numero en todas las bases y cuenta sus bits en 1 desplazando con SHR
\\DATA 16
\\STACK 256

MSG_PIDE    EQU "Numero a analizar:\n"
MSG_BASES   EQU "Binario / hexa / octal / decimal / caracter:\n"
MSG_SHIFT   EQU "Desplazando a la derecha (SHR) hasta llegar a 0:\n"
MSG_CANT    EQU "Cantidad de bits en 1:\n"

main:       PUSH MSG_PIDE
            CALL PRINT_STR
            ADD  SP, 4
            CALL READ_NUM
            MOV  EBX, EAX
            PUSH MSG_BASES
            CALL PRINT_STR
            ADD  SP, 4
            PUSH EBX
            PUSH 0x1F               ; todas las bases + caracter
            CALL PRINT_NUM
            ADD  SP, 8
            PUSH MSG_SHIFT
            CALL PRINT_STR
            ADD  SP, 4
            MOV  ECX, 0             ; contador de unos
ciclo:      CMP  EBX, 0
            JZ   fin_ciclo
            PUSH EBX
            PUSH 0x10               ; binario
            CALL PRINT_NUM
            ADD  SP, 8
            MOV  EDX, EBX
            AND  EDX, 1             ; bit menos significativo
            ADD  ECX, EDX
            SHR  EBX, 1
            JMP  ciclo
fin_ciclo:  PUSH MSG_CANT
            CALL PRINT_STR
            ADD  SP, 4
            PUSH ECX
            PUSH 1
            CALL PRINT_NUM
            ADD  SP, 8
            STOP

\\INCLUDE "utils.asm"
