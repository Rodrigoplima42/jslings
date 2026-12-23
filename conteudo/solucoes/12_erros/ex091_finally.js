// Exercício 91: Aconteça o que acontecer
//
// O bloco finally roda sempre, com ou sem erro, mesmo que haja um return
// antes. É o lugar de fechar o que foi aberto.

import * as teste from "#teste";

let aberta = false;

function usarPorta() {
  aberta = true;
  try {
    return "passou";
  } finally {
    aberta = false;
  }
}

teste.igual(usarPorta(), "passou");
teste.igual(aberta, false);
