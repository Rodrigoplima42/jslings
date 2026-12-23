// Exercício 79: Um depois do outro
//
// Como o filter e o map devolvem listas, dá para emendar um no outro. Leia de
// cima para baixo: cada linha trabalha com o resultado da anterior.
//
// Queremos o nome dos produtos que custam menos de 10.

import * as teste from "#teste";

const produtos = [
  { nome: "café", preco: 5 },
  { nome: "bolo", preco: 18 },
  { nome: "suco", preco: 8 },
];
const baratos = produtos
  .filter((produto) => produto.preco < 10)
  .map((produto) => produto.nome);
teste.igual(baratos, ["café", "suco"]);
