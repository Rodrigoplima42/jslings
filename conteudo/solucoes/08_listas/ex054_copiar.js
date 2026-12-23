// Exercício 54: Dois nomes para a mesma lista
//
// Guardar uma lista em outra variável não a copia: os dois nomes apontam para
// a mesma. Para copiar, espalhe os itens em uma lista nova: [...lista].

import * as teste from "#teste";

const original = [1, 2];
const copia = [...original];
copia.push(3);
teste.igual(original, [1, 2]);
teste.igual(copia, [1, 2, 3]);
