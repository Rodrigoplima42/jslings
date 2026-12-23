// Exercício 98: O forEach não espera
//
// O forEach ignora as promessas: chama todas as funções e segue em frente sem
// esperar. Para esperar uma por uma, use for...of, em que o await funciona.

import * as teste from "#teste";

const guardar = async (lista, item) => {
  await null; // faz de conta que demora
  lista.push(item);
};

const salvos = [];
["a", "b"].forEach(async (item) => {
  await guardar(salvos, item);
});
teste.igual(salvos, ["a", "b"]);
