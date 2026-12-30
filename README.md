<p align="center">
  <img src="logo.svg" alt="jslings" width="400">
</p>

100 exercícios curtos, em português, para aprender o básico de JavaScript. Cada
um é um programa quebrado ou incompleto: você conserta, salva e vê o resultado
na hora. É irmão do javalings, do cpplings, do sharplings, do gopherlings, do
snakelings, do crablings e do typelings.

> [!IMPORTANT]
> - **Tudo aqui foi gerado por IA:** o código, os exercícios, as soluções, as
>   dicas, a teoria, a logo e este texto, com o Claude Code, da Anthropic. Pode
>   haver erros.
> - **Só funciona em Linux.**
> - **Inspirado no [rustlings](https://github.com/rust-lang/rustlings)**, os
>   exercícios de Rust que deram origem à ideia. Este projeto não é oficial nem
>   tem ligação com ele.

Precisa do Node.js 22 ou mais novo. Não há mais nada para instalar.

**Para ler ou imprimir:** a teoria deste curso também está em uma [apostila em PDF](https://github.com/Rodrigoplima42/buglings-curse/blob/main/pdf/apostila-javascript.pdf), com desenhos. A numeração é a mesma dos exercícios.

## Como usar

```sh
git clone https://github.com/Rodrigoplima42/jslings.git
cd jslings
./jslings
```

Deixe o programa aberto em um terminal e edite, no seu editor, o arquivo que
ele indicar dentro de `exercicios/`. A cada vez que você salva, ele roda de
novo.

A pasta `exercicios/` é criada na primeira vez que você roda. Ela e o seu
progresso ficam só no seu computador: o git ignora os dois.

| Tecla | O que faz |
|-------|-----------|
| `d` | **Dica.** Explica em português o erro atual e mostra uma dica. Aperte de novo para a próxima, cada vez mais direta |
| `e` | **Teoria.** Explica o que está por trás do exercício, com outro exemplo e os enganos mais comuns. Aperte de novo para voltar |
| `n` | Vai para o próximo, depois que o exercício passa |
| `p` | Pula o exercício e deixa para depois |
| `l` | Mostra o progresso e permite ir para qualquer exercício |
| `r` | Recomeça o exercício do zero (pede confirmação) |
| `t` | Reseta tudo: devolve todos os exercícios ao original e zera o progresso (pede para digitar `sim`) |
| `s` | Sai. O progresso fica salvo |

Também há comandos avulsos, como `./jslings rodar 12`, `./jslings dica 12` e
`./jslings teoria 12`. Veja todos com `./jslings ajuda`.

Abra no editor a pasta `jslings`, e não um arquivo solto: é assim que ele
encontra o `teste.js`. Para rodar um exercício sem o jslings:

```sh
node exercicios/02_variaveis/ex006_let.js
```

## Temas

| Exercícios | Tema |
|-----------|------|
| 1 a 5 | Primeiros passos |
| 6 a 13 | Variáveis e tipos |
| 14 a 21 | Operadores |
| 22 a 27 | Condicionais |
| 28 a 33 | Laços |
| 34 a 43 | Funções |
| 44 a 51 | Textos e leitura do teclado |
| 52 a 62 | Listas |
| 63 a 72 | Objetos, `Map` e `Set` |
| 73 a 79 | `map`, `filter`, `reduce` e companhia |
| 80 a 86 | Classes |
| 87 a 91 | Erros |
| 92 a 93 | Módulos, arquivos e JSON |
| 94 a 98 | Promessas, `async` e `await` |
| 99 | Geradores |
| 100 | Desafio final |

## Como mexer no conteúdo

- `conteudo/originais`: os exercícios como o aluno os recebe. São copiados para
  `exercicios/`, e só o que ainda não existe lá é copiado.
- `conteudo/solucoes`: uma solução para cada exercício.
- `conteudo/dicas`: as dicas, da mais leve à mais direta, separadas por `~`.
- `conteudo/teoria`: a teoria de cada exercício. A primeira linha é o título, e as
  linhas recuadas com 4 espaços são código.
- `teste.js`: a verificação que os exercícios usam.
- `src/vigia.js`: roda o exercício e anota o erro que o derrubou.
- `src/explicador.js`: a explicação de cada erro.
- `src/realce.js`: as cores dos exemplos de código da teoria.
- `logo.svg` e `icone.svg`: a logo, com e sem o nome.

A ordem é a do nome dos arquivos. No cabeçalho de um exercício, o bloco
`// Saída esperada:` é comparado com o que o programa imprime, e o bloco
`// Entrada do programa:` é o que ele recebe como se fosse digitado.

Depois de mudar algo, rode `./jslings validar`, ou
`./jslings validar 12 13` para conferir só alguns: ele confere se todo
original falha, se toda solução passa, se todo erro tem explicação e se nenhuma
teoria está faltando.

## Licença

[MIT](LICENSE). Você pode usar, modificar e distribuir à vontade, mantendo o aviso
da licença. O projeto é entregue como está, sem nenhuma garantia, e o autor não
se responsabiliza por problemas causados pelo uso.
