// Exercício 27: Só se existir
//
// Ler um campo de algo que é null ou undefined derruba o programa. Com ?. no
// lugar do ponto, o resultado é undefined, e o programa segue.

import * as teste from "#teste";

const pessoa = { nome: "Ana", endereco: null };
const rua = pessoa.endereco?.rua;
teste.igual(rua, undefined);
