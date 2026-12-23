// Exercício 56: Ordenando números
//
// Sem ajuda, o sort ordena tudo como se fosse texto, e "10" vem antes de "9".
// Para números, passe uma função que recebe dois itens e devolve um número
// negativo se o primeiro vem antes:
//
//   (a, b) => a - b

import * as teste from "#teste";

const numeros = [10, 9, 1];
numeros.sort((a, b) => a - b);
teste.igual(numeros, [1, 9, 10]);
