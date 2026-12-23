// Exercício 69: Funções dentro de um objeto
//
// Um objeto pode ter funções, e nelas o this é o próprio objeto. Mas isso não
// vale para as funções com seta, que não têm um this só delas. Em um objeto,
// use a forma curta: nome() { ... }

import * as teste from "#teste";

const cachorro = {
  nome: "Rex",
  latir() {
    return `${this.nome} faz au`;
  },
};
teste.igual(cachorro.latir(), "Rex faz au");
