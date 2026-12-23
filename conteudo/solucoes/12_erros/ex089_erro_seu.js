// Exercício 89: Um erro seu
//
// Uma classe que herda de Error cria um tipo de erro só seu. No catch, o
// instanceof diz de que tipo ele é.

import * as teste from "#teste";

class ErroDeIdade extends Error {}

function conferir(idade) {
  if (idade < 0) throw new ErroDeIdade("idade negativa");
  return idade;
}

let mensagem = "";
try {
  conferir(-1);
} catch (erro) {
  if (erro instanceof ErroDeIdade) mensagem = erro.message;
}
teste.igual(mensagem, "idade negativa");
