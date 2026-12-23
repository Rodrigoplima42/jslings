// Exercício 92: Trazendo de outro lugar
//
// Cada arquivo é um módulo. Para usar algo que está em outro, é preciso
// importá-lo pelo nome exato, entre chaves. Os módulos que já vêm com o Node
// começam com node:
//
// O basename dá o nome do arquivo que está no fim de um caminho.

import { nomeBase } from "node:path";
import * as teste from "#teste";

teste.igual(nomeBase("/fotos/praia.jpg"), "praia.jpg");
