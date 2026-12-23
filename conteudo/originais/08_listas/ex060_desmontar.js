// Exercício 60: Desmontando uma lista
//
// Com colchetes do lado esquerdo do =, cada variável recebe o item da mesma
// posição. Uma vírgula sem nome pula um item.

import * as teste from "#teste";

const podio = ["Lia", "Beto", "Nina"];
const { primeiro, segundo } = podio;
teste.igual(primeiro, "Lia");
teste.igual(segundo, "Beto");
