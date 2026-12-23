// Exercício 64: O campo que não existe
//
// Ler um campo que não existe não dá erro: o resultado é undefined. Por isso,
// uma letra trocada pode passar despercebida.

import * as teste from "#teste";

const produto = { nome: "Caneca", preco: 25 };
const total = produto.preço * 2;
teste.igual(total, 50);
