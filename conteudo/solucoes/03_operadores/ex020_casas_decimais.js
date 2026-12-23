// Exercício 20: Contas que quase dão certo
//
// Números com casas decimais são guardados de forma aproximada, e 0.1 + 0.2 dá
// 0.30000000000000004. Com dinheiro, faça as contas em centavos, que são
// inteiros, e só divida no fim.

import * as teste from "#teste";

const total = (10 + 20) / 100;
teste.igual(total, 0.3);
