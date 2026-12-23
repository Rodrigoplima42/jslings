// Exercício 61: Espalhando os itens
//
// Os três pontos espalham os itens de uma lista onde o JavaScript espera
// valores separados por vírgulas, como na chamada de uma função.
//
// O Math.max recebe números soltos, e não uma lista.

import * as teste from "#teste";

const notas = [6, 9, 7];
teste.igual(Math.max(...notas), 9);
