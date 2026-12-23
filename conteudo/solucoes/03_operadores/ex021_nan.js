// Exercício 21: O número que não é um número
//
// Uma conta sem sentido dá NaN, de "not a number". Ele tem uma mania: não é
// igual a nada, nem a ele mesmo. Para reconhecê-lo, use Number.isNaN(valor).

import * as teste from "#teste";

const idade = Number("vinte");
const invalida = Number.isNaN(idade);
teste.igual(invalida, true);
