// Exercício 67: Copiando e mudando
//
// Como nas listas, guardar um objeto em outra variável não o copia. Os três
// pontos espalham os campos em um objeto novo, e o que vier depois deles tem
// preferência.

import * as teste from "#teste";

const padrao = { cor: "azul", tamanho: "M" };
const meu = { cor: "verde", ...padrao };
teste.igual(meu, { cor: "verde", tamanho: "M" });
teste.igual(padrao.cor, "azul");
