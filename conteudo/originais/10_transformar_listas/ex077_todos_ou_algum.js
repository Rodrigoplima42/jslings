// Exercício 77: Todos ou algum?
//
// O every pergunta se a função dá true para todos os itens. O some pergunta se
// dá para pelo menos um.

import * as teste from "#teste";

const notas = [4, 8, 9];
const temVermelha = notas.every((nota) => nota < 5);
teste.igual(temVermelha, true);
