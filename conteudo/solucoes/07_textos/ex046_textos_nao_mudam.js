// Exercício 46: Um texto nunca muda
//
// Os métodos de um texto não mexem nele: devolvem outro, novo. Se você não
// guardar o resultado, ele se perde.

import * as teste from "#teste";

let nome = "bia";
nome = nome.toUpperCase();
teste.igual(nome, "BIA");
