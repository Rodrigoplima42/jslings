// Exercício 37: Um valor padrão
//
// Um parâmetro pode ter um valor reserva, usado quando a chamada não passa
// nada para ele. Ele é escrito com = na lista de parâmetros.

import * as teste from "#teste";

function saudacao(nome = "visitante") {
  return `Olá, ${nome}!`;
}

teste.igual(saudacao("Caio"), "Olá, Caio!");
teste.igual(saudacao(), "Olá, visitante!");
