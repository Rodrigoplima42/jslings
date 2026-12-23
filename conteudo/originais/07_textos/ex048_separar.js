// Exercício 48: Separando e juntando
//
// O split separa um texto em uma lista, cortando onde aparece o que você
// indicar. O join faz o contrário: junta a lista em um texto.
//
// Troque os hífens por barras.

import * as teste from "#teste";

const data = "25-12-2026";
const partes = data.split(" ");
teste.igual(partes.join("/"), "25/12/2026");
