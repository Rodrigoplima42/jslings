// Exercício 23: Senão, se
//
// Com else if dá para testar várias condições. O JavaScript vai de cima para
// baixo e para na primeira que for verdadeira, então a ordem importa.
//
// Saída esperada:
//   Ótimo

const nota = 9;

if (nota >= 5) {
  console.log("Passou");
} else if (nota >= 9) {
  console.log("Ótimo");
} else {
  console.log("Estude mais");
}
