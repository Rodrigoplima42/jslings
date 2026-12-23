// Exercício 88: Avisando que deu errado
//
// O throw interrompe a função e avisa quem chamou que algo deu errado. Lance
// sempre um Error: ele guarda a mensagem e o lugar do problema.

import * as teste from "#teste";

function sacar(saldo, valor) {
  if (valor > saldo) throw new Error("saldo insuficiente");
  return saldo - valor;
}

let mensagem = "";
try {
  sacar(10, 50);
} catch (erro) {
  mensagem = erro.message;
}
teste.igual(mensagem, "saldo insuficiente");
