// O jslings mostra um exercício de JavaScript por vez e o reavalia sempre que o arquivo é salvo.

import { resolve } from "node:path";
import { Curso } from "./curso.js";
import { avaliar } from "./executor.js";
import * as interativo from "./interativo.js";
import * as tela from "./tela.js";
import { validar } from "./validador.js";

const AJUDA = `Uso: ./jslings [comando]

  (sem comando)       modo interativo: reavalia a cada vez que você salva o arquivo
  rodar [n]           avalia um exercício uma vez
  dica [n] [quantas]  mostra a primeira dica, ou as primeiras "quantas"
  teoria [n]          explica a teoria por trás do exercício
  lista               mostra todos os exercícios e o que já foi feito
  recomecar <n>       devolve o exercício ao estado original
  validar [n...]      confere o conteúdo do curso, todo ou só estes (para quem edita os exercícios)
  ajuda               mostra este texto

Sem o número, rodar, dica e teoria usam o primeiro exercício pendente.`;

/** Um engano de quem usa o programa, para ser mostrado sem mais detalhes. */
class ErroDeUso extends Error {}

/** Devolve se deu certo: em rodar, se o exercício passou; em validar, se não há problemas. */
async function executar(comando, ...resto) {
  if (["ajuda", "-h", "--help"].includes(comando)) {
    console.log(AJUDA);
    return true;
  }
  const curso = new Curso(resolve(import.meta.dirname, ".."));
  curso.prepararExercicios();

  switch (comando) {
    case undefined:
      // Com tudo feito, abre no último: é pelo menu que se revê um exercício ou se reseta tudo.
      await interativo.rodar(curso, curso.primeiroPendente() ?? curso.exercicios.at(-1));
      return true;
    case "rodar":
    case "dica":
    case "teoria": {
      const exercicio = resto.length > 0 ? escolher(curso, resto[0]) : curso.primeiroPendente();
      if (!exercicio) {
        tela.fim();
        return true;
      }
      if (comando === "teoria") {
        tela.cabecalho(curso, exercicio);
        tela.teoria(exercicio);
        return true;
      }
      const resultado = await avaliar(exercicio);
      if (comando === "dica") {
        const quantas = Number(resto[1] ?? 1);
        if (!Number.isInteger(quantas) || quantas < 0) {
          throw new ErroDeUso(`"${resto[1]}" não é uma quantidade de dicas.`);
        }
        tela.cabecalho(curso, exercicio);
        tela.dicas(exercicio, resultado, quantas);
        return true;
      }
      const passou = resultado.situacao === "passou";
      if (passou) curso.marcarFeito(exercicio);
      tela.cabecalho(curso, exercicio);
      tela.resultado(resultado);
      if (passou) tela.solucao(exercicio);
      return passou;
    }
    case "lista":
      tela.lista(curso);
      return true;
    case "recomecar": {
      if (resto.length === 0) throw new ErroDeUso("Diga qual exercício: ./jslings recomecar 12");
      const exercicio = escolher(curso, resto[0]);
      curso.recomecar(exercicio);
      console.log(`Pronto: ${tela.caminho(exercicio.arquivo)} voltou ao original.`);
      return true;
    }
    case "validar":
      return validar(resto.length > 0 ? resto.map((n) => escolher(curso, n)) : curso.exercicios);
    default:
      throw new ErroDeUso(`Não conheço o comando "${comando}".\n\n${AJUDA}`);
  }
}

function escolher(curso, pedido) {
  const exercicio = curso.porNumero(Number(pedido));
  if (!exercicio) throw new ErroDeUso(`Não existe o exercício "${pedido}".`);
  return exercicio;
}

// Passar pelo process.exit faz a limpeza do executor e do terminal valer também nestes casos.
for (const [sinal, codigo] of [
  ["SIGINT", 130],
  ["SIGTERM", 143],
  ["SIGHUP", 143],
]) {
  process.on(sinal, () => process.exit(codigo));
}

try {
  process.exit((await executar(...process.argv.slice(2))) ? 0 : 1);
} catch (erro) {
  console.error(erro instanceof ErroDeUso ? erro.message : erro);
  process.exit(1);
}
