// Exercício 78: O que não devolve nada
//
// O forEach só roda a função para cada item e devolve undefined. Não dá para
// guardar o resultado dele nem continuar a partir dele, como com o map.

import * as teste from "#teste";

const nomes = ["ana", "bia"];
const grandes = nomes.forEach((nome) => nome.toUpperCase());
teste.igual(grandes, ["ANA", "BIA"]);
