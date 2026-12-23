// Exercício 41: Quantos valores quiser
//
// Com três pontos antes do último parâmetro, ele recebe em uma lista todos os
// valores que sobrarem.

import * as teste from "#teste";

function somar(...numeros) {
  let total = 0;
  for (const numero of numeros) total += numero;
  return total;
}

teste.igual(somar(1, 2, 3), 6);
