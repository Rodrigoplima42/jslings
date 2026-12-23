// Exercício 52: Acrescentando a uma lista
//
// Uma lista guarda vários valores entre colchetes. O push acrescenta no fim.
// Uma lista em uma const pode ser mudada por dentro: o que não pode é trocá-la
// por outra.

import * as teste from "#teste";

const compras = ["pão", "leite"];
compras = ["pão", "leite", "café"];
teste.igual(compras, ["pão", "leite", "café"]);
