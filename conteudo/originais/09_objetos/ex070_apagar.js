// Exercício 70: Tirando um campo
//
// Guardar undefined em um campo não o tira do objeto: o nome continua lá. Quem
// tira é o delete.

import * as teste from "#teste";

const conta = { usuario: "lia", senha: "123" };
conta.senha = undefined;
teste.igual("senha" in conta, false);
teste.igual(conta, { usuario: "lia" });
