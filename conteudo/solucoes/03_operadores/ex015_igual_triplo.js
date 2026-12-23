// Exercício 15: Dois iguais ou três?
//
// O == converte os tipos antes de comparar, e por isso diz que "5" é igual a
// 5. O === só dá true se o tipo também for o mesmo. Use sempre o ===, e o
// !== para "diferente".

import * as teste from "#teste";

const senha = "123";
const confere = senha === 123;
teste.igual(confere, false);
