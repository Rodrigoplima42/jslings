// Roda um exercício em um processo só dele e, se um erro o derrubar, anota qual foi.
// Uso: node vigia.js <exercício> <arquivo onde anotar>

import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { inspect } from "node:util";

const [exercicio, relatorio] = process.argv.slice(2);
let chegouAoFim = false;

function anotar(nome, mensagem, pilha = "") {
  writeFileSync(relatorio, JSON.stringify({ nome, mensagem, pilha }));
}

function cair(erro) {
  if (erro instanceof Error) anotar(erro.name, erro.message, String(erro.stack));
  else anotar("throw", inspect(erro));
  process.exit(1);
}

// Entrega na hora o que é impresso. Sem isso, um laço sem fim guardaria tudo na memória até ela acabar.
for (const cano of [process.stdout, process.stderr]) cano._handle?.setBlocking?.(true);

// Também recebe o erro de uma promessa que ninguém esperou.
process.on("uncaughtException", cair);
process.on("exit", (codigo) => {
  if (codigo === 0 && !chegouAoFim) anotar("await", "o programa acabou sem chegar à última linha");
});

import(pathToFileURL(exercicio).href).then(() => (chegouAoFim = true), cair);
