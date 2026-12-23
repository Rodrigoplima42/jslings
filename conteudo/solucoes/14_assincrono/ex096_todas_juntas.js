// Exercício 96: Todas ao mesmo tempo
//
// O Promise.all recebe uma lista de promessas, espera todas e devolve uma
// lista com os valores. Elas correm ao mesmo tempo, então é bem mais rápido do
// que esperar uma por uma.

import * as teste from "#teste";

const buscar = async (numero) => numero * 10;

const promessas = [1, 2, 3].map(buscar);
const valores = await Promise.all(promessas);
teste.igual(valores, [10, 20, 30]);
