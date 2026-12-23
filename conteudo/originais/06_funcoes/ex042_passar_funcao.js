// Exercício 42: Passar ou chamar?
//
// Uma função é um valor como outro qualquer e pode ser passada para outra. Só
// o nome é a função. Com parênteses, ela é chamada na hora, e o que se passa é
// o resultado.

import * as teste from "#teste";

function duasVezes(acao) {
  acao();
  acao();
}

let palmas = 0;
function bater() {
  palmas++;
}

duasVezes(bater());
teste.igual(palmas, 2);
