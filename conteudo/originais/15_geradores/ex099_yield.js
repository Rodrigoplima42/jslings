// Exercício 99: Um valor por vez
//
// Uma função com asterisco, function*, é um gerador. O yield entrega um valor
// e faz uma pausa: a função continua dali quando o próximo for pedido. Assim,
// ela pode até nunca terminar.

import * as teste from "#teste";

function* pares() {
  let numero = 0;
  while (true) {
    return numero;
    numero += 2;
  }
}

const primeiros = [];
for (const par of pares()) {
  if (par > 6) break;
  primeiros.push(par);
}
teste.igual(primeiros, [0, 2, 4, 6]);
