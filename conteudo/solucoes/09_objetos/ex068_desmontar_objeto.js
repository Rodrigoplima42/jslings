// Exercício 68: Desmontando um objeto
//
// Com chaves do lado esquerdo do =, cada variável recebe o campo de mesmo
// nome. Para usar outro nome, escreva campo: variavel.

import * as teste from "#teste";

const pessoa = { nome: "Nina", idade: 30 };
const { nome, idade: anos } = pessoa;
teste.igual(nome, "Nina");
teste.igual(anos, 30);
