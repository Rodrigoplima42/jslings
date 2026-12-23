// Exercício 76: Resumindo a lista em um valor
//
// O reduce percorre a lista levando um resultado de um item para o próximo. A
// função recebe o que foi acumulado até ali e o item. Depois dela vem o valor
// inicial, e sem ele uma lista vazia derruba o programa.

import * as teste from "#teste";

const somar = (lista) =>
  lista.reduce((total, numero) => total + numero, 0);

teste.igual(somar([5, 10]), 15);
teste.igual(somar([]), 0);
