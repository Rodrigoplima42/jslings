// Exercício 29: Enquanto
//
// O while repete enquanto a condição for verdadeira. Alguma coisa dentro do
// bloco precisa mudar a condição, ou ele nunca para.
//
// Saída esperada:
//   3
//   2
//   1
//   Já!

let faltam = 3;
while (faltam > 0) {
  console.log(faltam);
  faltam--;
}
console.log("Já!");
