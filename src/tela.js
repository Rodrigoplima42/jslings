// Tudo o que é impresso na tela.

import { relative } from "node:path";
import { explicar } from "./explicador.js";
import { colorir } from "./realce.js";
import { amarelo, apagado, ciano, negrito, verde, vermelho } from "./terminal.js";

const MAX_LINHAS_SEM_FIM = 8;
const LARGURA_BARRA = 30;

const TITULOS = {
  "nao-entendeu": "O JavaScript ainda não entendeu o código",
  falhou: "Roda, mas ainda não está certo",
  caiu: "Um erro derrubou o programa",
  "saida-diferente": "Roda, mas a saída não é a esperada",
  "nao-termina": "O programa não termina",
};

export function cabecalho(curso, exercicio) {
  const [feitos, total] = [curso.totalFeitos, curso.exercicios.length];
  const cheio = Math.floor((feitos * LARGURA_BARRA) / total);
  const barra = verde("█".repeat(cheio)) + apagado("░".repeat(LARGURA_BARRA - cheio));
  console.log(`${negrito("JSLINGS")}  ${barra}  ${feitos}/${total}\n`);
  console.log(negrito(`Exercício ${exercicio.numero}: ${exercicio.titulo}`));
  console.log(`${ciano(caminho(exercicio.arquivo))}\n`);
}

export function resultado(r) {
  saida(r.saida, r.situacao === "nao-termina" ? MAX_LINHAS_SEM_FIM : Infinity);
  if (r.situacao === "passou") {
    console.log(verde(negrito("✓ Passou!")));
    return;
  }
  console.log(vermelho(negrito(`✗ ${TITULOS[r.situacao]}`)));
  if (r.erro) mostrarErro(r.erro);
  if (r.situacao === "saida-diferente") primeiraDiferenca(r.esperada, r.saida);
}

function mostrarErro({ nome, mensagem, linha, coluna, trecho }) {
  const texto = nome ? `${nome}: ${mensagem}` : mensagem;
  if (!linha) {
    console.log(`\n${texto}\n`);
    return;
  }
  const margem = `${String(linha).padStart(5)} | `;
  console.log(`\n${vermelho(`linha ${linha}: `)}${texto}`);
  console.log(apagado(margem) + trecho.replaceAll("\t", " "));
  if (coluna > 0) console.log(" ".repeat(margem.length + coluna - 1) + vermelho("^"));
  console.log();
}

function saida(texto, maximo) {
  if (!texto.trim()) return;
  console.log(apagado("Saída do programa:"));
  for (const linha of texto.split("\n").slice(0, maximo)) {
    const pintar = linha.startsWith("✓") ? verde : linha.startsWith("✗") ? vermelho : String;
    console.log(pintar(`  ${linha}`));
  }
  console.log();
}

function primeiraDiferenca(esperada, obtida) {
  const [a, b] = [esperada.split("\n"), obtida ? obtida.split("\n") : []];
  const i = [...a, ...b].findIndex((_, i) => a[i] !== b[i]);
  const mostrar = (linha) => (linha === undefined ? "(nada)" : `"${linha}"`);
  console.log(`  A primeira diferença está na linha ${i + 1} da saída:`);
  console.log(`    esperado: ${mostrar(a[i])}`);
  console.log(`    obtido:   ${mostrar(b[i])}`);
}

/** O botão de dica: explica o erro atual e mostra as primeiras dicas do exercício. */
export function dicas(exercicio, r, quantas) {
  console.log();
  const explicacao = explicar(r);
  if (explicacao) {
    console.log(amarelo(negrito("O que esse erro quer dizer")));
    recuado(explicacao);
  }
  const todas = exercicio.dicas;
  for (const [i, dica] of todas.slice(0, quantas).entries()) {
    console.log(amarelo(negrito(`Dica ${i + 1} de ${todas.length}`)));
    recuado(dica);
  }
}

/** O botão de teoria: o que está por trás do exercício, sem entregar a resposta. */
export function teoria(exercicio) {
  const [titulo, ...linhas] = exercicio.teoria.split("\n");
  console.log(amarelo(negrito(`Teoria: ${titulo}`)));
  for (const linha of linhas) {
    // Os exemplos de código são as linhas recuadas.
    console.log(linha && `  ${linha.startsWith("    ") ? colorir(linha) : linha}`);
  }
}

function recuado(texto) {
  console.log(texto.replace(/^/gm, "  ") + "\n");
}

export function solucao(exercicio) {
  console.log(apagado(`Compare com uma solução possível: ${caminho(exercicio.solucao)}`));
}

/** Uma linha por tópico, para caber na tela. */
export function mapa(curso, atual) {
  console.log(`${negrito(`Progresso: ${curso.totalFeitos}/${curso.exercicios.length}`)}\n`);
  for (const topico of curso.topicos) {
    const marcas = topico.map((e) => (e === atual ? amarelo("▶") : marca(curso, e))).join("");
    const [primeiro, ultimo] = [topico[0], topico.at(-1)];
    const faixa = `${String(primeiro.numero).padStart(3)} a ${String(ultimo.numero).padEnd(3)}`;
    console.log(`  ${primeiro.topico.padEnd(20)} ${faixa}  ${marcas}`);
  }
  console.log();
}

export function lista(curso) {
  for (const topico of curso.topicos) {
    console.log(negrito(topico[0].topico));
    for (const e of topico) console.log(`  ${marca(curso, e)} ${String(e.numero).padStart(3)}  ${e.titulo}`);
  }
  console.log(`\nFeitos: ${curso.totalFeitos}/${curso.exercicios.length}`);
}

function marca(curso, exercicio) {
  return curso.feito(exercicio) ? verde("✓") : apagado("·");
}

export function fim() {
  console.log(verde(negrito("Você terminou todos os exercícios. Parabéns!")));
}

/** Relativo à pasta atual, se estiver dentro dela. */
export function caminho(arquivo) {
  const relativo = relative(process.cwd(), arquivo);
  return relativo.startsWith("..") ? arquivo : relativo;
}
