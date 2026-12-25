// Roda os exercícios em outro processo, para que nada neles derrube o jslings.

import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const VIGIA = join(import.meta.dirname, "vigia.js");
const LIMITE = 5000; // milissegundos
const LIMITE_SAIDA = 50_000; // letras
const MEMORIA = 200; // MB

/**
 * O tempo de processador, em segundos, só serve para o caso de o jslings ser morto e deixar para
 * trás um exercício que não termina.
 */
const COM_LIMITES = 'ulimit -c 0; ulimit -t 20; exec "$0" "$@"';

const { NODE_OPTIONS, FORCE_COLOR, ...ambiente } = process.env;
const temporario = mkdtempSync(join(tmpdir(), "jslings-"));
const rodando = new Set();

process.on("exit", () => {
  for (const processo of rodando) processo.kill("SIGKILL");
  rmSync(temporario, { recursive: true, force: true });
});

/**
 * Roda a fonte, que é o arquivo do aluno, o original ou a solução do exercício. A situação é uma destas:
 *
 *   passou
 *   nao-entendeu     o JavaScript não conseguiu nem começar
 *   falhou           uma verificação do teste.js não bateu
 *   caiu             um erro derrubou o programa
 *   saida-diferente  terminou, mas não mostrou o esperado
 *   nao-termina      estourou o tempo ou imprimiu sem parar
 */
export async function avaliar(exercicio, fonte = exercicio.arquivo) {
  const pasta = mkdtempSync(join(temporario, "x"));
  const relatorio = join(pasta, "erro.json");
  const { codigo, saida, interrompido } = await rodar(fonte, relatorio, pasta, exercicio.entrada);
  const relato = existsSync(relatorio) ? JSON.parse(readFileSync(relatorio, "utf8")) : null;
  rmSync(pasta, { recursive: true, force: true });

  if (interrompido) return { situacao: "nao-termina", saida: normalizar(saida) };
  if (relato) {
    const erro = localizar(relato, fonte);
    return { situacao: erro.aoLer ? "nao-entendeu" : "caiu", saida: normalizar(saida), erro };
  }
  const semMemoria = saida.search(/\n*<--- Last few GCs|\n*FATAL ERROR: .*out of memory/);
  if (semMemoria >= 0) {
    const erro = { nome: "", mensagem: "JavaScript heap out of memory" };
    return { situacao: "caiu", saida: normalizar(saida.slice(0, semMemoria)), erro };
  }
  if (codigo !== 0) return { situacao: "falhou", saida: normalizar(saida) };

  const esperada = exercicio.saidaEsperada;
  if (esperada !== undefined && normalizar(esperada) !== normalizar(saida)) {
    return { situacao: "saida-diferente", saida: normalizar(saida), esperada: normalizar(esperada) };
  }
  return { situacao: "passou", saida: normalizar(saida) };
}

function rodar(fonte, relatorio, pasta, entrada) {
  return new Promise((resolver, recusar) => {
    const node = [
      process.execPath,
      "--no-warnings",
      `--max-old-space-size=${MEMORIA}`,
      VIGIA,
      fonte,
      relatorio,
    ];
    const processo = spawn("sh", ["-c", COM_LIMITES, ...node], { cwd: pasta, env: ambiente });
    rodando.add(processo);
    let saida = "";
    let interrompido = false;
    const interromper = () => {
      interrompido = true;
      processo.kill("SIGKILL");
    };
    const relogio = setTimeout(interromper, LIMITE);

    for (const cano of [processo.stdout, processo.stderr]) {
      cano.setEncoding("utf8").on("data", (pedaco) => {
        if (saida.length <= LIMITE_SAIDA) saida += pedaco;
        else if (!interrompido) interromper();
      });
    }
    processo.stdin.on("error", () => {}); // o programa terminou sem ler o que tinha para ler
    processo.stdin.end(entrada);
    processo.on("error", recusar);
    processo.on("close", (codigo) => {
      clearTimeout(relogio);
      rodando.delete(processo);
      resolver({ codigo, saida, interrompido });
    });
  });
}

/** Descobre em que ponto do exercício o erro aconteceu. A linha fica de fora se não for em nenhum. */
function localizar({ nome, mensagem, pilha }, fonte) {
  const endereco = pathToFileURL(fonte).href;
  const erro = { nome, mensagem, aoLer: false };
  const [topo, , seta] = pilha.split("\n");
  if (topo.startsWith(`${endereco}:`)) {
    // Um import que não deu certo: o Node já mostra a linha no começo da pilha.
    Object.assign(erro, {
      aoLer: true,
      linha: Number(topo.slice(endereco.length + 1)),
      coluna: seta.indexOf("^") + 1,
    });
  } else if (pilha.includes(`${endereco}:`)) {
    const [linha, coluna] = pilha.split(`${endereco}:`)[1].split(/[:)\n]/, 2);
    Object.assign(erro, { linha: Number(linha), coluna: Number(coluna) });
  } else if (nome === "SyntaxError") {
    // Um erro de escrita não diz a linha a quem importou o arquivo, mas o --check diz.
    const conferencia = spawnSync(process.execPath, ["--check", fonte], { encoding: "utf8", env: ambiente });
    const [local, , marca] = conferencia.stderr.split("\n");
    const linha = Number(local?.match(/:(\d+)$/)?.[1]);
    if (linha) Object.assign(erro, { aoLer: true, linha, coluna: marca.indexOf("^") + 1 });
  } else if (/^Cannot find (module|package)/.test(mensagem)) {
    erro.aoLer = true;
  }
  if (erro.linha) erro.trecho = readFileSync(fonte, "utf8").split("\n")[erro.linha - 1] ?? "";
  return erro;
}

/** Ignora espaços no fim das linhas e linhas em branco no fim do texto. */
function normalizar(texto) {
  return texto.replace(/[^\S\n]+$/gm, "").trimEnd();
}
