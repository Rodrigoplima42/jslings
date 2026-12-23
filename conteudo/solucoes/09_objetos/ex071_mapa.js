// Exercício 71: De uma chave a um valor
//
// Um Map guarda pares de chave e valor, e a chave pode ser de qualquer tipo.
// Ele tem métodos próprios: set guarda, get lê e has diz se a chave existe. Os
// colchetes não funcionam com ele.

import * as teste from "#teste";

const estoque = new Map();
estoque.set("café", 10);
teste.igual(estoque.get("café"), 10);
teste.igual(estoque.size, 1);
