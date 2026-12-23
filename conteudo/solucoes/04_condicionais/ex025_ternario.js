// Exercício 25: Um if em uma linha
//
// O operador ? escolhe entre dois valores:
//
//   condição ? valor se verdadeira : valor se falsa

import * as teste from "#teste";

const socio = true;
const preco = socio ? 10 : 20;
teste.igual(preco, 10);
