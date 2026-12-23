// Exercício 58: Está na lista?
//
// O indexOf dá a posição de um item, ou -1 se ele não estiver. Cuidado: em um
// if, a posição 0 conta como falso, e o -1 conta como verdadeiro! Para saber
// só se está lá, use includes.

import * as teste from "#teste";

function temLugar(nome) {
  const convidados = ["Ana", "Bia"];
  return convidados.includes(nome) ? "entra" : "fora";
}

teste.igual(temLugar("Ana"), "entra");
teste.igual(temLugar("Zé"), "fora");
