// Exercício 97: Quando a promessa falha
//
// Uma promessa pode falhar, e o await transforma essa falha em um erro que o
// catch pega. Sem o await, a função termina antes, e o erro escapa do try.

import * as teste from "#teste";

async function baixar() {
  throw new Error("sem internet");
}

async function tentar() {
  try {
    return await baixar();
  } catch {
    return "tente mais tarde";
  }
}

teste.igual(await tentar(), "tente mais tarde");
