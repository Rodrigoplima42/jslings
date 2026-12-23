// Exercício 31: Pulando uma volta
//
// Dentro de um laço, break sai dele de vez, e continue só pula para a próxima
// volta.
//
// Some os números de 1 a 10, menos os múltiplos de 3.

import * as teste from "#teste";

let soma = 0;
for (let i = 1; i <= 10; i++) {
  if (i % 3 === 0) continue;
  soma += i;
}
teste.igual(soma, 37);
