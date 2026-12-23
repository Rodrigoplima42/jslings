// Exercício 47: Um pedaço do texto
//
// O slice(inicio, fim) copia um pedaço. A posição do início entra e a do fim
// fica de fora.

import * as teste from "#teste";

const data = "2026-12-25";
const mes = data.slice(5, 7);
teste.igual(mes, "12");
