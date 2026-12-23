// A verificação usada pelos exercícios.

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { inspect, isDeepStrictEqual } from "node:util";

/**
 * Confere se o valor obtido é o esperado. O primeiro que não for encerra o programa.
 * Listas e objetos são comparados pelo que têm dentro.
 */
export function igual(obtido, esperado) {
  const descricao = descrever(new Error().stack);
  if (isDeepStrictEqual(obtido, esperado)) {
    console.log(`✓ ${descricao}`);
    return;
  }
  console.log(`✗ ${descricao}`);
  console.log(`    esperado: ${inspect(esperado)}`);
  console.log(`    obtido:   ${inspect(obtido)}`);
  process.exit(1);
}

/** O primeiro argumento, como foi escrito no exercício: em teste.igual(dobro(4), 8), "dobro(4)". */
function descrever(pilha) {
  const local = pilha.split("\n")[2]?.match(/(file:.+):(\d+):(\d+)/);
  if (!local) return "verificação";
  const linhas = readFileSync(fileURLToPath(local[1]), "utf8")
    .split("\n")
    .slice(local[2] - 1);
  const codigo = linhas.join("\n").slice(local[3] - 1);

  let aberto = 0;
  let aspas = "";
  const inicio = codigo.indexOf("(") + 1;
  for (let i = inicio; i < codigo.length; i++) {
    const letra = codigo[i];
    if (aspas) {
      if (letra === "\\") i++;
      else if (letra === aspas) aspas = "";
    } else if ("\"'`".includes(letra)) aspas = letra;
    else if ("([{".includes(letra)) aberto++;
    else if (aberto === 0 && ",)".includes(letra)) return codigo.slice(inicio, i).trim().replace(/\s+/g, " ");
    else if (")]}".includes(letra)) aberto--;
  }
  return "verificação";
}
