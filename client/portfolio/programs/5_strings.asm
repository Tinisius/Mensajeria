; Lee un texto (SYS 3), lo pasa a mayusculas, informa su longitud y lo imprime invertido
\\DATA 128
\\STACK 256

BUF         EQU 8
BUFR        EQU 64
MAX         EQU 40

MSG_PIDE    EQU "Ingresa un texto:\n"
MSG_LEN     EQU "Longitud:\n"
MSG_MAY     EQU "En mayusculas:\n"
MSG_REV     EQU "Invertido:\n"
NL          EQU "\n"

main:       PUSH MSG_PIDE
            CALL PRINT_STR
            ADD  SP, 4
            MOV  EDX, DS
            ADD  EDX, BUF
            MOV  ECX, MAX
            SYS  3
            MOV  EDX, DS
            ADD  EDX, BUF
            MOV  EBX, 0             ; longitud
bucle:      CMP  b[EDX], 0
            JZ   fin_bucle
            CMP  b[EDX], 'a'
            JN   sig                ; < 'a'
            CMP  b[EDX], 'z'
            JP   sig                ; > 'z'
            SUB  b[EDX], 32         ; a..z -> A..Z
sig:        ADD  EDX, 1
            ADD  EBX, 1
            JMP  bucle
fin_bucle:  PUSH MSG_LEN
            CALL PRINT_STR
            ADD  SP, 4
            PUSH EBX
            PUSH 1
            CALL PRINT_NUM
            ADD  SP, 8
            PUSH MSG_MAY
            CALL PRINT_STR
            ADD  SP, 4
            MOV  EDX, DS
            ADD  EDX, BUF
            SYS  4
            PUSH NL
            CALL PRINT_STR
            ADD  SP, 4
            PUSH MSG_REV
            CALL PRINT_STR
            ADD  SP, 4
            MOV  EDX, DS
            ADD  EDX, BUF
            ADD  EDX, EBX           ; EDX -> '\0' del original
            MOV  ECX, DS
            ADD  ECX, BUFR          ; destino
            MOV  EEX, EBX
rev:        CMP  EEX, 0
            JZ   fin_rev
            SUB  EDX, 1
            MOV  b[ECX], b[EDX]
            ADD  ECX, 1
            SUB  EEX, 1
            JMP  rev
fin_rev:    MOV  b[ECX], 0
            MOV  EDX, DS
            ADD  EDX, BUFR
            SYS  4
            PUSH NL
            CALL PRINT_STR
            ADD  SP, 4
            STOP

\\INCLUDE "utils.asm"
