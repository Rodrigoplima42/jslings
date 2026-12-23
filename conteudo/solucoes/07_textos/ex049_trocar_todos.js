// Exercício 49: Trocando todos
//
// O replace troca só a primeira vez que o texto aparece. Para trocar todas, há
// o replaceAll.

import * as teste from "#teste";

const frase = "um a um";
teste.igual(frase.replaceAll("um", "dois"), "dois a dois");
