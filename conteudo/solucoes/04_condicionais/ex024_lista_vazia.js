// Exercício 24: O que conta como verdadeiro
//
// Em um if, só contam como falso: false, 0, "", null, undefined e NaN. Todo o
// resto é verdadeiro, até uma lista vazia, []. Para saber se há algo nela,
// veja o tamanho, com length.
//
// Saída esperada:
//   Carrinho vazio

const carrinho = [];

if (carrinho.length > 0) {
  console.log("Vamos pagar?");
} else {
  console.log("Carrinho vazio");
}
