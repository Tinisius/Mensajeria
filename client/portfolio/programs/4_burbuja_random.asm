; Vector aleatorio (RND) ordenado por burbuja; muestra el vector tras cada pasada
\\DATA 64
\\STACK 256

N           EQU 6
NM1         EQU 5
VEC         EQU 8                   ; offset del vector en el Data Segment

MSG_INI     EQU "Vector aleatorio (RND):\n"
MSG_PAS     EQU "-- fin de pasada --\n"

main:       PUSH MSG_INI
            CALL PRINT_STR
            ADD  SP, 4
            MOV  EDX, DS
            ADD  EDX, VEC
            MOV  EBX, 0
llena:      CMP  EBX, N
            JNN  fin_llena
            RND  ECX, 99
            MOV  [EDX], ECX
            ADD  EDX, 4
            ADD  EBX, 1
            JMP  llena
fin_llena:  CALL PRINT_VEC
            MOV  EEX, 0             ; numero de pasada
pasada:     CMP  EEX, NM1
            JNN  fin
            MOV  EDX, DS
            ADD  EDX, VEC           ; EDX = &vec[0]
            MOV  EBX, 0             ; j
compara:    CMP  EBX, NM1
            JNN  fin_pasada
            CMP  [EDX], [EDX+4]
            JNP  sin_swap           ; vec[j] <= vec[j+1]
            SWAP [EDX], [EDX+4]
sin_swap:   ADD  EDX, 4
            ADD  EBX, 1
            JMP  compara
fin_pasada: PUSH MSG_PAS
            CALL PRINT_STR
            ADD  SP, 4
            CALL PRINT_VEC
            ADD  EEX, 1
            JMP  pasada
fin:        STOP

;SIN PARAMETROS. IMPRIME LOS N ELEMENTOS DE VEC (UNA SOLA SYS 2). PRESERVA EAX, ECX, EDX
PRINT_VEC:  PUSH EAX
            PUSH ECX
            PUSH EDX
            MOV  EAX, 1
            MOV  EDX, DS
            ADD  EDX, VEC
            LDH  ECX, 4
            LDL  ECX, N
            SYS  2
            POP  EDX
            POP  ECX
            POP  EAX
            RET

\\INCLUDE "utils.asm"
