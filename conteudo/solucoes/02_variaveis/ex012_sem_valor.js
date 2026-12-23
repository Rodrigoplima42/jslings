// Exercício 12: Uma variável vazia
//
// Uma variável criada sem valor guarda undefined, que quer dizer "nada foi
// colocado aqui". O JavaScript não reclama: cabe a você perceber.

import * as teste from "#teste";

let total;
total = 0;
total = total + 5;
teste.igual(total, 5);
