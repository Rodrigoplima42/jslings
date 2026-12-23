// Exercício 18: E, ou, não
//
// Para juntar condições:
//
//   a && b   verdadeiro se as duas forem
//   a || b   verdadeiro se pelo menos uma for
//   !a       o contrário

import * as teste from "#teste";

const temIngresso = false;
const idade = 20;
const entra = temIngresso && idade >= 18;
teste.igual(entra, false);
