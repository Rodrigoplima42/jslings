// Exercício 74: Escolhendo itens
//
// O filter cria uma lista só com os itens para os quais a função dá true. Ele
// não muda a lista original.

import * as teste from "#teste";

const idades = [12, 18, 40];
const adultos = idades.filter((idade) => idade >= 18);
teste.igual(adultos, [18, 40]);
