// Exercício 26: Escolhendo entre valores
//
// O switch compara um valor com vários casos. Quando acha o certo, roda tudo
// dali para baixo, inclusive os casos seguintes, até encontrar um break.
//
// Saída esperada:
//   Sábado

const dia = 7;

switch (dia) {
  case 1:
    console.log("Domingo");
    break;
  case 7:
    console.log("Sábado");
    break;
  default:
    console.log("Dia de semana");
}
