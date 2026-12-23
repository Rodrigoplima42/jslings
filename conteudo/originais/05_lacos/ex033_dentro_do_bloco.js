// Exercício 33: O que nasce no bloco some com ele
//
// Uma variável criada com let ou const só existe dentro das chaves em que
// nasceu. Para usá-la depois do laço, crie-a antes dele.

import * as teste from "#teste";

const numeros = [4, 9, 2];
for (const numero of numeros) {
  let maior = 0;
  if (numero > maior) maior = numero;
}
teste.igual(maior, 9);
