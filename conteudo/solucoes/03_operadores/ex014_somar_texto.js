// Exercício 14: O + que junta em vez de somar
//
// Entre dois números, o + soma. Mas basta um dos lados ser texto para ele
// juntar os dois: "2" + 2 dá "22". O Number faz de um texto um número.

import * as teste from "#teste";

const digitado = "5";
const total = Number(digitado) + 3;
teste.igual(total, 8);
