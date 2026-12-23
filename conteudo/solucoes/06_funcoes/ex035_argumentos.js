// Exercício 35: O valor que faltou
//
// Os valores passados na chamada entram nos parâmetros, na ordem. Se faltar
// algum, o JavaScript não reclama: o parâmetro fica undefined.

import * as teste from "#teste";

function area(largura, altura) {
  return largura * altura;
}

teste.igual(area(4, 3), 12);
