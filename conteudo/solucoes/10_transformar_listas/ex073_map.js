// Exercício 73: Transformando cada item
//
// O map cria uma lista nova com o resultado de uma função para cada item. A
// função precisa devolver o valor novo.

import * as teste from "#teste";

const precos = [10, 20];
const dobrados = precos.map((preco) => {
  return preco * 2;
});
teste.igual(dobrados, [20, 40]);
