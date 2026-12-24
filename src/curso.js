// Os exercícios, na ordem do curso, e o progresso do aluno.

import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, extname, join } from "node:path";

/**
 * O original, a solução, as dicas e a teoria ficam em conteudo/ e nunca mudam; o aluno edita a cópia que
 * está em exercicios/.
 */
class Exercicio {
  #fonte;
  #dicas;
  #teoria;

  constructor(raiz, topico, nomeDoArquivo) {
    this.topico = topico; // 06_funcoes
    this.nome = basename(nomeDoArquivo, extname(nomeDoArquivo)); // ex034_criar
    this.numero = Number(this.nome.slice(2, 5));
    this.arquivo = join(raiz, "exercicios", topico, nomeDoArquivo);
    this.original = join(raiz, "conteudo/originais", topico, nomeDoArquivo);
    this.solucao = join(raiz, "conteudo/solucoes", topico, nomeDoArquivo);
    this.#dicas = join(raiz, "conteudo/dicas", topico, `${this.nome}.txt`);
    this.#teoria = join(raiz, "conteudo/teoria", topico, `${this.nome}.txt`);
    this.#fonte = readFileSync(this.original, "utf8");
    // A primeira linha é sempre "// Exercício 34: Título".
    this.titulo = this.#fonte.split("\n", 1)[0].replace(/^.*?:/, "").trim();
  }

  /** Da mais leve para a mais direta. No arquivo, são separadas por uma linha com "~". */
  get dicas() {
    return existsSync(this.#dicas) ? readFileSync(this.#dicas, "utf8").trim().split("\n~\n") : [];
  }

  /** O que está por trás do exercício. A primeira linha é o título. Vazio se não houver. */
  get teoria() {
    return existsSync(this.#teoria) ? readFileSync(this.#teoria, "utf8").trim() : "";
  }

  /** O que o programa recebe como se fosse digitado. */
  get entrada() {
    return this.#bloco("Entrada do programa") ?? "";
  }

  /** Fica nos comentários do cabeçalho, para o aluno também poder ver. */
  get saidaEsperada() {
    return this.#bloco("Saída esperada");
  }

  #bloco(nome) {
    const achado = this.#fonte.match(new RegExp(`^// ${nome}:\\n((?://   .*\\n)+)`, "m"));
    return achado?.[1].replace(/^\/\/ {3}/gm, "");
  }

  voltarAoOriginal() {
    mkdirSync(dirname(this.arquivo), { recursive: true });
    writeFileSync(this.arquivo, this.#fonte);
  }

  garantirArquivo() {
    if (!existsSync(this.arquivo)) this.voltarAoOriginal();
  }
}

export class Curso {
  #progresso;
  #feitos;

  constructor(raiz) {
    const originais = join(raiz, "conteudo/originais");
    const nomes = (pasta) => readdirSync(pasta).sort();
    this.exercicios = nomes(originais).flatMap((topico) =>
      nomes(join(originais, topico)).map((arquivo) => new Exercicio(raiz, topico, arquivo)),
    );
    this.#progresso = join(raiz, ".progresso");
    const salvo = existsSync(this.#progresso) ? readFileSync(this.#progresso, "utf8") : "";
    this.#feitos = new Set(salvo.split(/\s+/).filter(Boolean));
  }

  feito(exercicio) {
    return this.#feitos.has(exercicio.nome);
  }

  get totalFeitos() {
    return this.exercicios.filter((e) => this.feito(e)).length;
  }

  /** Uma lista de exercícios por tópico. */
  get topicos() {
    return Object.values(Object.groupBy(this.exercicios, (e) => e.topico));
  }

  porNumero(numero) {
    return this.exercicios.find((e) => e.numero === numero);
  }

  primeiroPendente() {
    return this.exercicios.find((e) => !this.feito(e));
  }

  /** O próximo depois do atual; se não houver, volta aos que foram pulados. */
  proximoPendente(atual) {
    const depois = this.exercicios.slice(this.exercicios.indexOf(atual) + 1);
    return depois.find((e) => !this.feito(e)) ?? this.primeiroPendente();
  }

  /** Cria em exercicios/ as cópias que ainda não existem, sem tocar nas que o aluno já editou. */
  prepararExercicios() {
    for (const exercicio of this.exercicios) exercicio.garantirArquivo();
  }

  marcarFeito(exercicio) {
    if (this.feito(exercicio)) return;
    this.#feitos.add(exercicio.nome);
    this.#salvar();
  }

  recomecar(exercicio) {
    exercicio.voltarAoOriginal();
    this.#feitos.delete(exercicio.nome);
    this.#salvar();
  }

  recomecarTudo() {
    for (const exercicio of this.exercicios) exercicio.voltarAoOriginal();
    this.#feitos.clear();
    this.#salvar();
  }

  #salvar() {
    writeFileSync(
      this.#progresso,
      [...this.#feitos]
        .sort()
        .map((nome) => `${nome}\n`)
        .join(""),
    );
  }
}
