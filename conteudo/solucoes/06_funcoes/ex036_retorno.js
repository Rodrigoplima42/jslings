// Exercício 36: Devolvendo um valor
//
// O return encerra a função e devolve um valor a quem chamou. Sem ele, a
// função devolve undefined, mesmo que tenha feito a conta.

import * as teste from "#teste";

function dobro(numero) {
  return numero * 2;
}

teste.igual(dobro(4), 8);
