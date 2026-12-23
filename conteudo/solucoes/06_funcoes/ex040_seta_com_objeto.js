// Exercício 40: Devolvendo um objeto com a seta
//
// Um objeto, { nome: "Rex" }, também usa chaves. Depois de uma seta, o
// JavaScript acha que elas abrem um bloco. Parênteses em volta desfazem a
// confusão.

import * as teste from "#teste";

const criarPet = (nome) => ({ nome: nome });
teste.igual(criarPet("Rex"), { nome: "Rex" });
