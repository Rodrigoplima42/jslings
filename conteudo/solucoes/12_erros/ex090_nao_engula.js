// Exercício 90: Não engula os outros erros
//
// Um catch pega qualquer erro, inclusive os que você não previu. Se não for o
// que você sabe tratar, lance-o de novo, para que o problema apareça.

import * as teste from "#teste";

function lerIdade(texto) {
  try {
    return JSON.parse(texto).idade;
  } catch (erro) {
    if (erro instanceof SyntaxError) return 0;
    throw erro;
  }
}

teste.igual(lerIdade("quebrado"), 0);

let passouAdiante = false;
try {
  lerIdade("null");
} catch {
  passouAdiante = true;
}
teste.igual(passouAdiante, true);
