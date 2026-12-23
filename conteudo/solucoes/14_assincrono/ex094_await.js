// Exercício 94: Esperando uma promessa
//
// O que demora, como baixar um arquivo, devolve uma Promise: a promessa de um
// valor. O await espera por ele. Sem o await, o que você tem é só a promessa.

import * as teste from "#teste";

async function buscarPreco() {
  return 25;
}

const preco = await buscarPreco();
teste.igual(preco, 25);
