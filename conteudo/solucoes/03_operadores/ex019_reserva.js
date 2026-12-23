// Exercício 19: Um valor reserva
//
// O || usa o segundo valor quando o primeiro é "falso", e o 0 conta como
// falso. O ?? só usa o segundo quando o primeiro é null ou undefined, ou seja,
// quando não há nada mesmo.
//
// Volume 0 é uma escolha válida!

import * as teste from "#teste";

const escolhido = 0;
const volume = escolhido ?? 50;
teste.igual(volume, 0);
