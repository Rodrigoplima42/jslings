// Exercício 62: Uma tabela
//
// Uma lista pode ter listas dentro. O primeiro par de colchetes escolhe a
// linha, e o segundo escolhe a coluna.

import * as teste from "#teste";

const tabela = [
  [1, 2, 3],
  [4, 5, 6],
];
const seis = tabela[2][1];
teste.igual(seis, 6);
