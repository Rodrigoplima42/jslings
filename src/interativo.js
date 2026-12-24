// Observa o arquivo do exercício atual, reavalia a cada vez que é salvo e responde às teclas.

import { readFileSync } from "node:fs";
import { setTimeout as esperar } from "node:timers/promises";
import { avaliar } from "./executor.js";
import * as tela from "./tela.js";
import * as terminal from "./terminal.js";
import { amarelo, apagado, APAGAR, ENTER, ESC, FIM, negrito } from "./terminal.js";

const INTERVALO = 200; // milissegundos
const ESTABILIZAR = 40;

export async function rodar(curso, exercicio) {
  terminal.abrir();
  await new Interativo(curso).comecar(exercicio);
}

class Interativo {
  #curso;
  #exercicio;
  #resultado;
  #conteudo;
  #dicasVisiveis = 0;
  #confirmandoRecomeco = false;
  #naTeoria = false;
  #aviso = "";

  constructor(curso) {
    this.#curso = curso;
  }

  async comecar(exercicio) {
    await this.#irPara(exercicio);
    for (;;) {
      const tecla = await terminal.tecla(INTERVALO);
      if (tecla === FIM) return;
      if (tecla !== null) {
        if ((await this.#tratar(tecla.toLowerCase())) === "sair") return;
      } else if (await this.#arquivoMudou()) {
        await this.#avaliar();
      }
    }
  }

  async #tratar(tecla) {
    if ([ENTER, ESC, APAGAR].includes(tecla)) return;
    const confirmou = this.#confirmandoRecomeco;
    const estavaNaTeoria = this.#naTeoria;
    this.#confirmandoRecomeco = false;
    this.#naTeoria = false;
    this.#aviso = "";
    switch (tecla) {
      case "d":
        if (this.#dicasVisiveis < this.#exercicio.dicas.length) this.#dicasVisiveis++;
        else this.#aviso = "Essas são todas as dicas deste exercício.";
        this.#desenhar();
        break;
      case "e":
        this.#naTeoria = !estavaNaTeoria;
        this.#desenhar();
        break;
      case "n":
        if (!this.#passou) {
          this.#aviso = "Este ainda não passou. Para deixar para depois, aperte p.";
          this.#desenhar();
          break;
        }
        return this.#avancar();
      case "p":
        return this.#avancar();
      case "l":
        await this.#escolherNoMapa();
        break;
      case "r":
        if (confirmou) {
          this.#curso.recomecar(this.#exercicio);
          await this.#irPara(this.#exercicio);
          break;
        }
        this.#confirmandoRecomeco = true;
        this.#aviso = "Isso apaga o que você escreveu neste exercício. Aperte r de novo para confirmar.";
        this.#desenhar();
        break;
      case "t":
        await this.#confirmarRecomecoDeTudo();
        break;
      case "s":
      case "q":
        return "sair";
      default:
        this.#naTeoria = estavaNaTeoria; // a tela continua como está
    }
  }

  get #passou() {
    return this.#resultado.situacao === "passou";
  }

  async #avancar() {
    const proximo = this.#curso.proximoPendente(this.#exercicio);
    if (!proximo) {
      console.log();
      tela.fim();
      return "sair";
    }
    await this.#irPara(proximo);
  }

  async #irPara(exercicio) {
    this.#exercicio = exercicio;
    this.#dicasVisiveis = 0;
    await this.#avaliar();
  }

  async #avaliar() {
    this.#aviso = "";
    this.#confirmandoRecomeco = false;
    this.#naTeoria = false;
    this.#exercicio.garantirArquivo();
    this.#conteudo = readFileSync(this.#exercicio.arquivo, "utf8");
    this.#resultado = await avaliar(this.#exercicio);
    if (this.#passou) this.#curso.marcarFeito(this.#exercicio);
    this.#desenhar();
  }

  #desenhar() {
    terminal.limpar();
    tela.cabecalho(this.#curso, this.#exercicio);
    if (this.#naTeoria) {
      tela.teoria(this.#exercicio);
    } else {
      tela.resultado(this.#resultado);
      if (this.#passou) tela.solucao(this.#exercicio);
      if (this.#dicasVisiveis > 0) tela.dicas(this.#exercicio, this.#resultado, this.#dicasVisiveis);
    }
    if (this.#aviso) console.log(`\n${amarelo(this.#aviso)}`);
    console.log(`\n${this.#botoes()}`);
  }

  /** Em duas linhas, para caber em 80 colunas: as do exercício e as do curso. */
  #botoes() {
    const doExercicio = {
      d: this.#dicasVisiveis > 0 ? "mais dica" : "dica",
      e: this.#naTeoria ? "voltar" : "teoria",
      ...(this.#passou ? { n: "próximo" } : { p: "pular" }),
    };
    const doCurso = { l: "lista", r: "recomeçar", t: "resetar tudo", s: "sair" };
    const linhas = [doExercicio, doCurso]
      .map((opcoes) =>
        Object.entries(opcoes)
          .map(([tecla, nome]) => `${negrito(`[${tecla}]`)} ${nome}`)
          .join("  "),
      )
      .join("\n");
    return terminal.teclaDireta ? linhas : linhas + apagado("  (tecla + Enter)");
  }

  async #escolherNoMapa() {
    terminal.limpar();
    tela.mapa(this.#curso, this.#exercicio);
    process.stdout.write("Número do exercício + Enter para ir, ou só Enter para voltar: ");

    const digitado = await this.#digitar(/\d/);
    const escolhido = this.#curso.porNumero(Number(digitado));
    if (escolhido) return this.#irPara(escolhido);
    if (digitado) this.#aviso = `Não existe o exercício ${digitado}.`;
    this.#desenhar();
  }

  /** Pede a palavra inteira, e não só uma tecla, porque apaga o trabalho do curso todo. */
  async #confirmarRecomecoDeTudo() {
    terminal.limpar();
    tela.mapa(this.#curso, this.#exercicio);
    console.log(amarelo("Isso apaga o que você escreveu em TODOS os exercícios e volta ao primeiro."));
    console.log(amarelo("Não dá para desfazer."));
    process.stdout.write("\nDigite sim + Enter para confirmar, ou só Enter para voltar: ");

    if ((await this.#digitar(/\p{L}/u)).toLowerCase() === "sim") {
      this.#curso.recomecarTudo();
      return this.#irPara(this.#curso.exercicios[0]);
    }
    this.#desenhar();
  }

  /** Até 3 letras, só das aceitas, até o Enter. Fica vazio se a pessoa desistiu com Esc. */
  async #digitar(aceita) {
    if (!terminal.teclaDireta) await terminal.tecla(); // o Enter que veio junto com a tecla do menu
    let digitado = "";
    for (;;) {
      const tecla = await terminal.tecla();
      if (tecla === ENTER) return digitado;
      if (tecla === ESC || tecla === FIM) return "";
      if (tecla === APAGAR) {
        if (digitado) terminal.ecoar("\b \b");
        digitado = digitado.slice(0, -1);
      } else if (digitado.length < 3 && aceita.test(tecla)) {
        digitado += tecla;
        terminal.ecoar(tecla);
      }
    }
  }

  /** Compara o conteúdo, e não a data, para não reavaliar quando nada mudou de fato. */
  async #arquivoMudou() {
    const ler = () => {
      try {
        return readFileSync(this.#exercicio.arquivo, "utf8");
      } catch {
        return null; // o arquivo some por um instante quando o editor salva trocando-o
      }
    };
    let lido = ler();
    if (lido === null || lido === this.#conteudo) return false;
    // O editor pode estar no meio da gravação: espera o conteúdo parar de mudar.
    for (;;) {
      await esperar(ESTABILIZAR);
      const deNovo = ler();
      if (lido !== null && lido === deNovo) return true;
      lido = deNovo;
    }
  }
}
