// Exercício 57: Ordenando sem estragar
//
// O sort muda a própria lista. O toSorted devolve uma cópia ordenada e deixa a
// original como estava.

import * as teste from "#teste";

const chegada = ["Lia", "Ana", "Beto"];
const alfabetica = chegada.toSorted();
teste.igual(alfabetica, ["Ana", "Beto", "Lia"]);
teste.igual(chegada, ["Lia", "Ana", "Beto"]);
