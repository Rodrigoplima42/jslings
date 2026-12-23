// Exercício 93: Guardando em um arquivo
//
// Um arquivo guarda texto, e não objetos. O JSON.stringify faz de um objeto um
// texto, e o JSON.parse faz o caminho de volta.

import { readFileSync, writeFileSync } from "node:fs";
import * as teste from "#teste";

const jogo = { fase: 3, vidas: 2 };
writeFileSync("jogo.json", JSON.stringify(jogo));

const salvo = JSON.parse(readFileSync("jogo.json", "utf8"));
teste.igual(salvo, { fase: 3, vidas: 2 });
