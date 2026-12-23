// Exercício 39: A seta e as chaves
//
// Se depois da seta vierem chaves, elas abrem um bloco, como em qualquer
// função. E, em um bloco, só o return devolve um valor.

import * as teste from "#teste";

const desconto = (preco) => {
  return preco * 0.9;
};
teste.igual(desconto(100), 90);
