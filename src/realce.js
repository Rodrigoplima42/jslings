// Colore os exemplos de código da teoria, como um editor faria.

import { amarelo, ciano, magenta, verde } from "./terminal.js";

const COMENTARIO = /\/\/.*|\/\*.*?\*\//;
const TEXTO = /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`/;
const PALAVRAS =
  "async await break case catch class const continue default delete do else export extends false finally " +
  "for function if import in instanceof let new null return static super switch this throw true try " +
  "typeof undefined var while yield";
// Também são nomes comuns, e só contam se vier outra palavra em seguida.
const SO_SEGUIDAS = "as from get of set";
const umaDe = (palavras) => `(?:${palavras.replaceAll(" ", "|")})`;
// Depois de um ponto, como em mapa.delete, nenhuma conta.
const PALAVRA = new RegExp(
  `(?<![^.\\s]\\.)\\b(?:${umaDe(PALAVRAS)}\\b|${umaDe(SO_SEGUIDAS)}(?= ["'\\w[]))`,
);
const CLASSE = /\b[A-Z]\w*/;
const NUMERO = /\b\d+(?:\.\d+)?\w*/;

// A ordem importa: dentro de um comentário ou de um texto, nada mais é colorido.
const CORES = [
  [COMENTARIO, verde],
  [TEXTO, amarelo],
  [PALAVRA, magenta],
  [CLASSE, ciano],
  [NUMERO, amarelo],
];
const PARTE = new RegExp(CORES.map(([padrao]) => `(${padrao.source})`).join("|"), "g");

export function colorir(codigo) {
  return codigo.replace(PARTE, (parte, ...grupos) => {
    const [, cor] = CORES[grupos.findIndex((grupo) => grupo !== undefined)];
    return cor(parte);
  });
}
