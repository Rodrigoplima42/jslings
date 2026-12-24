// Cores e leitura de teclas uma a uma, sem esperar o Enter.

const { stdin, stdout } = process;

export const ENTER = "\n";
export const ESC = "\x1b";
export const APAGAR = "\x7f";
/** Não há mais nada para ler. */
export const FIM = "";

/** Com a entrada redirecionada, cai para o modo linha: a tecla vale depois do Enter. */
export const teclaDireta = Boolean(stdin.isTTY);

const teclas = [];
let avisar = () => {};

export function abrir() {
  if (teclaDireta) {
    stdin.setRawMode(true);
    process.on("exit", () => stdin.setRawMode(false));
  }
  stdin.setEncoding("utf8");
  stdin.on("data", (lido) => {
    // Setas e afins chegam como Esc seguido de outros caracteres, e não valem como comando.
    if (lido.length > 1 && lido.startsWith(ESC)) return;
    for (const letra of lido) {
      if (letra === "\x03") process.exit(130); // Ctrl+C
      if (letra === "\x04")
        teclas.push(FIM); // Ctrl+D
      else if (letra === "\r") teclas.push(ENTER);
      else if (letra === "\b") teclas.push(APAGAR);
      else teclas.push(letra);
    }
    avisar();
  });
  stdin.on("end", () => {
    teclas.push(FIM);
    avisar();
  });
}

/** A próxima tecla, ou null se nada for apertado nesse tempo, em milissegundos. */
export async function tecla(espera) {
  if (teclas.length === 0) {
    await new Promise((resolver) => {
      avisar = resolver;
      if (espera !== undefined) setTimeout(resolver, espera);
    });
  }
  if (teclas.length === 0) return null;
  return teclas[0] === FIM ? FIM : teclas.shift(); // o fim continua lá para quem ler depois
}

export function ecoar(texto) {
  if (teclaDireta) stdout.write(texto);
}

export function limpar() {
  if (stdout.isTTY) stdout.write("\x1b[H\x1b[2J\x1b[3J");
}

const comCor = Boolean(stdout.isTTY) && !process.env.NO_COLOR;
const cor = (codigo) => (texto) => (comCor ? `\x1b[${codigo}m${texto}\x1b[0m` : String(texto));

export const verde = cor(32);
export const vermelho = cor(31);
export const amarelo = cor(33);
export const magenta = cor(35);
export const ciano = cor(36);
export const negrito = cor(1);
export const apagado = cor(2);
