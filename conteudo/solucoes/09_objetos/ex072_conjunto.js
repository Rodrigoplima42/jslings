// Exercício 72: Sem repetição
//
// Um Set guarda valores sem repetir. Para voltar a ter uma lista, espalhe os
// itens dele entre colchetes.

import * as teste from "#teste";

const sorteados = [5, 8, 5, 2, 8];
const unicos = [...new Set(sorteados)];
teste.igual(unicos, [5, 8, 2]);
