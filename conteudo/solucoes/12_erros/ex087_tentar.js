// Exercício 87: Tentando
//
// O try roda um bloco que pode dar errado. Se algo nele derrubar o programa, o
// catch entra em ação, e o programa continua.

import * as teste from "#teste";

function ler(texto) {
  try {
    return JSON.parse(texto);
  } catch {
    return null;
  }
}

teste.igual(ler("[1, 2]"), [1, 2]);
teste.igual(ler("isto não é JSON"), null);
