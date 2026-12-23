// Exercício 51: Lendo do teclado
//
// Um programa do Node lê o que é digitado com readline. A resposta demora,
// porque depende da pessoa, e o await espera por ela.
//
// Aqui, a entrada já vem pronta: você não precisa digitar nada.
//
// Entrada do programa:
//   Rita
//
// Saída esperada:
//   Oi, Rita!

import { createInterface } from "node:readline/promises";

const leitor = createInterface({ input: process.stdin });
const nome = await leitor.question("");
console.log(`Oi, ${nome}!`);
leitor.close();
