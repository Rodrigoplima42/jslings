// Exercício 38: Funções com seta
//
// Há um jeito mais curto de escrever uma função e guardá-la em uma variável:
//
//   const triplo = (numero) => numero * 3;
//
// O que vem depois da seta já é o valor devolvido.

import * as teste from "#teste";

const quadrado = (numero) -> numero * numero;
teste.igual(quadrado(5), 25);
