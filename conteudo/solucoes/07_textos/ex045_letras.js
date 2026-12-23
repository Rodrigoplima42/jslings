// Exercício 45: As letras de um texto
//
// Cada letra tem uma posição, que começa em zero. O at pega a letra de uma
// posição e aceita números negativos, que contam a partir do fim: at(-1) é a
// última.

import * as teste from "#teste";

const palavra = "gato";
const primeira = palavra.at(0);
const ultima = palavra.at(-1);
teste.igual(primeira, "g");
teste.igual(ultima, "o");
