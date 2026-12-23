// Exercício 75: Achando um item
//
// O find devolve o primeiro item para o qual a função dá true, ou undefined se
// não houver nenhum. O filter devolve sempre uma lista.

import * as teste from "#teste";

const pessoas = [
  { nome: "Ana", idade: 25 },
  { nome: "Beto", idade: 31 },
];
const beto = pessoas.filter((pessoa) => pessoa.nome === "Beto");
teste.igual(beto.idade, 31);
