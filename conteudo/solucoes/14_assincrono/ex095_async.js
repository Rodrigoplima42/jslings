// Exercício 95: Quem espera avisa
//
// O await só pode ser usado em uma função se ela tiver async na frente. É o
// aviso de que ela também devolve uma promessa.

import * as teste from "#teste";

const buscarNome = async () => "Lia";

async function saudar() {
  const nome = await buscarNome();
  return `Oi, ${nome}!`;
}

teste.igual(await saudar(), "Oi, Lia!");
