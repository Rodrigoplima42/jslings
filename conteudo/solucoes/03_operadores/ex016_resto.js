// Exercício 16: O que sobra da divisão
//
// A divisão com / dá as casas decimais: 17 / 5 é 3.4. O Math.trunc corta essas
// casas, e o % dá o resto da divisão.
//
// São 17 balas para 5 crianças.

import * as teste from "#teste";

const paraCada = Math.trunc(17 / 5);
const sobram = 17 % 5;
teste.igual(paraCada, 3);
teste.igual(sobram, 2);
