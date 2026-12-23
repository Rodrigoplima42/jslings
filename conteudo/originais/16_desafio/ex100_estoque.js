// Exercício 100: Desafio final: o estoque
//
// Hora de juntar tudo! Este programa cuida do estoque de uma loja. Cada pedido
// é um texto como "entra café 10" ou "sai café 3".
//
// Complete as três partes marcadas com TODO, uma de cada vez. As regras:
//
//   - um pedido tem três partes; se não tiver, a mensagem é "pedido incompleto"
//   - se a quantidade não for um número inteiro, é "quantidade inválida"
//   - se a primeira parte não for "entra" nem "sai", é "ação desconhecida"
//   - se não houver o bastante para sair, é "falta 2", com quanto falta
//
// Todos os erros são do tipo ErroDePedido.

import * as teste from "#teste";

class ErroDePedido extends Error {}

function lerPedido(texto) {
  // TODO: separe o texto, confira as três primeiras regras e devolva um objeto
  // com acao, item e quantidade
}

class Estoque {
  #itens = new Map();

  quanto(item) {
    // TODO: devolva quanto há do item, ou 0 se ele nunca entrou
  }

  atender(texto) {
    // TODO: leia o pedido, mude o estoque e devolva quanto sobrou do item
  }
}

/** Roda a função e devolve a mensagem do ErroDePedido que ela lançar. */
function erroDe(funcao) {
  try {
    funcao();
  } catch (erro) {
    if (erro instanceof ErroDePedido) return erro.message;
    throw erro;
  }
}

teste.igual(lerPedido("sai bolo 2"), { acao: "sai", item: "bolo", quantidade: 2 });
teste.igual(erroDe(() => lerPedido("sai bolo")), "pedido incompleto");
teste.igual(erroDe(() => lerPedido("sai bolo dois")), "quantidade inválida");
teste.igual(erroDe(() => lerPedido("come bolo 2")), "ação desconhecida");

const estoque = new Estoque();
teste.igual(estoque.quanto("café"), 0);
teste.igual(estoque.atender("entra café 10"), 10);
teste.igual(estoque.atender("entra café 5"), 15);
teste.igual(estoque.atender("sai café 12"), 3);
teste.igual(erroDe(() => estoque.atender("sai café 5")), "falta 2");
teste.igual(erroDe(() => estoque.atender("sai chá 1")), "falta 1");
teste.igual(estoque.quanto("café"), 3);
