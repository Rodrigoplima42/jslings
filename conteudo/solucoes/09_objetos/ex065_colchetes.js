// Exercício 65: Quando o nome está em uma variável
//
// O ponto procura um campo com aquele nome exato. Se o nome está guardado em
// uma variável, use colchetes: objeto[variavel].

import * as teste from "#teste";

const precos = { cafe: 5, bolo: 8 };
const escolha = "bolo";
teste.igual(precos[escolha], 8);
