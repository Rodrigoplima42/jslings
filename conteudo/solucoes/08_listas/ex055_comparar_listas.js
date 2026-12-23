// Exercício 55: Listas iguais?
//
// O === entre duas listas pergunta se são a mesma lista, e não se têm os
// mesmos itens. Para comparar o conteúdo, olhe item por item.
//
// O every dá true se a função der true para todos os itens. Ela recebe o item
// e a posição.

import * as teste from "#teste";

const a = [1, 2, 3];
const b = [1, 2, 3];
const iguais = a.length === b.length && a.every((item, i) => item === b[i]);
teste.igual(iguais, true);
