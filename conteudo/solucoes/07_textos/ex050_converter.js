// Exercício 50: De texto para número
//
// O Number exige que o texto seja só um número, ou dá NaN. O parseInt lê o
// número do começo e ignora o que vier depois. O segundo valor é a base, e a
// nossa é 10.

import * as teste from "#teste";

const largura = "120px";
teste.igual(parseInt(largura, 10), 120);
