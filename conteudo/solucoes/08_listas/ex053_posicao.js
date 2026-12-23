// Exercício 53: A posição que não existe
//
// As posições começam em zero. Pedir uma que não existe não dá erro: o
// resultado é undefined. O at(-1) pega sempre o último item.

import * as teste from "#teste";

const notas = [7, 9, 5];
const ultima = notas.at(-1);
teste.igual(ultima, 5);
