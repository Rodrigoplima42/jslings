// Exercício 63: Vários valores com nome
//
// Um objeto junta valores que andam juntos, cada um com um nome. Os pares são
// separados por vírgulas, e cada valor é lido com um ponto.

import * as teste from "#teste";

const livro = {
  titulo: "Dom Casmurro",
  paginas: 256,
};
teste.igual(livro.titulo, "Dom Casmurro");
teste.igual(livro.paginas, 256);
