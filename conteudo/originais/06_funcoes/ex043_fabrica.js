// Exercício 43: Uma função que lembra
//
// Uma função criada dentro de outra enxerga as variáveis dela, e continua
// enxergando depois que a de fora termina. Isso se chama closure.
//
// Cada contador precisa começar do zero e lembrar da própria conta.

import * as teste from "#teste";

function criarContador() {
  return () => {
    let conta = 0;
    conta++;
    return conta;
  };
}

const contar = criarContador();
contar();
teste.igual(contar(), 2);
teste.igual(criarContador()(), 1);
