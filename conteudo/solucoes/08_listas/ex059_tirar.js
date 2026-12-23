// Exercício 59: Copiar um pedaço ou tirar?
//
// Os nomes são parecidos, mas o slice só copia um pedaço da lista, e o splice
// arranca os itens dela. O splice recebe a posição e quantos tirar.
//
// Tire o item do meio.

import * as teste from "#teste";

const fila = ["Ana", "Bia", "Caio"];
fila.splice(1, 1);
teste.igual(fila, ["Ana", "Caio"]);
