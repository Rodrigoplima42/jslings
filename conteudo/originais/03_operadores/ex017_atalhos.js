// Exercício 17: Atalhos de conta
//
// Para mudar um valor a partir dele mesmo há atalhos: x += 2 é o mesmo que
// x = x + 2. O mesmo vale para -=, *= e /=.

import * as teste from "#teste";

let saldo = 100;
saldo =- 30;
teste.igual(saldo, 70);
