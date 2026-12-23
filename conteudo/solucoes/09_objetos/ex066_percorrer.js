// Exercício 66: Percorrendo um objeto
//
// Um objeto não pode ser percorrido direto com for...of. O Object.entries faz
// dele uma lista de pares [nome, valor].
//
// Saída esperada:
//   cafe: 5
//   bolo: 8

const precos = { cafe: 5, bolo: 8 };
for (const [nome, preco] of Object.entries(precos)) {
  console.log(`${nome}: ${preco}`);
}
