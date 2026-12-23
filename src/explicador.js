// O que cada erro do JavaScript quer dizer, em português.

const NAO_TERMINA = `\
O programa não parou sozinho e precisei encerrá-lo. Procure um laço cuja condição nunca fica
falsa.`;

/**
 * O começo do erro, como "TypeError: ...", e a explicação. Vale a primeira linha que combinar, então as
 * mais específicas vêm antes.
 */
const EXPLICACOES = [
  // Escrita: o JavaScript nem começou a rodar o programa.
  [
    /^SyntaxError: missing \) after argument list/,
    `Os valores entre os parênteses de uma chamada terminam com ) e são separados por vírgulas.
Falta um dos dois, ou faltam as aspas em volta de um texto.`,
  ],
  [
    /^SyntaxError: Invalid or unexpected token/,
    `Há um símbolo que não faz sentido nesse ponto. Costuma ser um texto com aspas que não
fecham, um nome que começa com número ou uma aspa curva copiada de outro lugar.`,
  ],
  [/^SyntaxError: Unterminated template/, "Um texto foi aberto com crase e nunca foi fechado."],
  [
    /^SyntaxError: Unexpected end of input/,
    `O arquivo acabou antes da hora: uma chave, um parêntese ou um colchete foi aberto e nunca
foi fechado.`,
  ],
  [
    /^SyntaxError: Unexpected token '=>'/,
    "A seta de uma função vem logo depois dos parênteses com os parâmetros: (a, b) => a + b",
  ],
  [
    /^SyntaxError: Unexpected token 'else'/,
    `O else vem logo depois da chave que fecha o if. Pode haver uma chave ou um ponto e vírgula a
mais.`,
  ],
  [
    /^SyntaxError: Unexpected token '[)\]}]'/,
    "Há algo sendo fechado aqui antes da hora, ou que nunca foi aberto.",
  ],
  [
    /^SyntaxError: Unexpected (string|number|template string)/,
    "Há dois valores seguidos. Falta algo entre eles, como uma vírgula ou um +",
  ],
  [
    /^SyntaxError: Unexpected reserved word/,
    `Essa palavra tem um uso próprio no JavaScript e não pode aparecer aqui. Se for await, a
função em que ele está precisa ter async na frente.`,
  ],
  [/^SyntaxError: await is only valid/, "O await só pode ser usado em uma função que tenha async na frente."],
  [
    /^SyntaxError: Unexpected identifier/,
    `Há um nome em um lugar onde ele não cabe. Olhe ali e um pouco antes: pode faltar uma
vírgula, um operador ou as aspas de um texto, ou a linha não é código JavaScript.`,
  ],
  [
    /^SyntaxError: .* is not valid JSON|^SyntaxError: .* in JSON|^SyntaxError: Unterminated string in JSON/,
    `O texto que o programa tentou ler não é um JSON válido. Em um JSON, os nomes e os textos
ficam entre aspas duplas, e não pode haver vírgula sobrando.`,
  ],
  [
    /^SyntaxError: Unexpected end of JSON/,
    "O texto que o programa tentou ler como JSON está vazio ou incompleto.",
  ],
  [
    /^SyntaxError: Unexpected token/,
    "Há um símbolo em um lugar onde ele não cabe. Olhe ali e um pouco antes.",
  ],
  [
    /^SyntaxError: Unexpected (strict mode reserved word|eval or arguments)/,
    `Essa palavra tem um uso próprio no JavaScript e não cabe aqui. Se ela começa outra instrução, falta
um ponto e vírgula antes dela. Se é um nome seu, escolha outro.`,
  ],
  [
    /^SyntaxError: Identifier .* has already been declared/,
    `Já existe uma variável com esse nome. Para mudar o valor dela, use só o nome, sem let nem
const. Para ter outra, escolha outro nome.`,
  ],
  [
    /^SyntaxError: Missing initializer in const/,
    "Uma const precisa receber o valor na mesma linha em que é criada.",
  ],
  [
    /^SyntaxError: Missing initializer in destructuring/,
    "Ao desmontar uma lista ou um objeto, é preciso dizer de onde vêm os valores, com =",
  ],
  [
    /^SyntaxError: Invalid left-hand side in assignment/,
    "O que está à esquerda do = não pode receber um valor. Para comparar, use ===",
  ],
  [/^SyntaxError: Invalid left-hand side/, "O que está à esquerda desse operador não pode receber um valor."],
  [
    /^SyntaxError: Invalid destructuring/,
    "O que está à esquerda do = não é um nome que possa receber um valor.",
  ],
  [
    /^SyntaxError: Malformed arrow function/,
    "Os parâmetros de uma função com seta são só nomes, separados por vírgulas.",
  ],
  [/^SyntaxError: Illegal return/, "O return só pode ser usado dentro de uma função."],
  [
    /^SyntaxError: Illegal (break|continue)/,
    "O break e o continue só podem ser usados dentro de um laço, e o break também em um switch.",
  ],
  [
    /^SyntaxError: Function statements require a function name/,
    "Falta o nome da função, entre a palavra function e os parênteses.",
  ],
  [
    /^SyntaxError: Rest parameter must be last/,
    "O parâmetro com três pontos recebe tudo o que sobrar, então precisa ser o último.",
  ],
  [
    /^SyntaxError: Missing catch or finally/,
    "Um try precisa ter um catch, um finally ou os dois logo depois.",
  ],
  [/^SyntaxError: Private field/, "Um campo com # só pode ser usado dentro da classe que o declarou."],
  [
    /^SyntaxError: 'super' keyword/,
    "O super só pode ser usado em uma classe que herda de outra, com extends.",
  ],
  [
    /^SyntaxError: The requested module .* does not provide an export/,
    `O outro módulo não tem nada com esse nome para ser importado. Confira o nome, letra por
letra.`,
  ],
  [
    /^SyntaxError: Cannot use import statement/,
    "O import fica no começo do arquivo, fora de qualquer bloco.",
  ],
  [/^SyntaxError: Cannot (convert|parse) .* to a BigInt/, "Esse texto não é um número inteiro."],
  [
    /^SyntaxError: Invalid regular expression/,
    "A expressão regular, entre barras, está escrita de um jeito que não existe.",
  ],
  [/^SyntaxError/, "O JavaScript não entendeu o que está escrito nesse ponto. Olhe ali e um pouco antes."],

  // Nomes.
  [
    /^ReferenceError: Must call super constructor/,
    "Uma classe que herda de outra precisa chamar super(...) no constructor antes de usar o this.",
  ],
  [
    /^ReferenceError: Cannot access .* before initialization/,
    "Essa variável só é criada mais abaixo. Use-a depois da linha do let ou do const.",
  ],
  [
    /^ReferenceError: .* is not defined/,
    `O JavaScript não conhece esse nome. Ou ele ainda não foi criado, ou está escrito de outro
jeito, ou só existe dentro de outro bloco. Se é um dado do objeto, falta o this. na frente.`,
  ],

  // Valores usados do jeito errado.
  [
    /^TypeError: Assignment to constant/,
    "Uma variável criada com const não pode receber outro valor. Se ela precisa mudar, use let.",
  ],
  [
    /^TypeError: Class constructor .* without 'new'/,
    `Uma classe não é chamada como uma função. Para criar um objeto a partir dela, escreva new
antes do nome.`,
  ],
  [/^TypeError: .* is not a constructor/, "O new só funciona com uma classe, e isso é outra coisa."],
  [
    /^TypeError: .* is not a function or its return value is not iterable/,
    "Isso não é uma lista, então não dá para desmontá-lo com colchetes.",
  ],
  [
    /^TypeError: .* is not a function/,
    `Os parênteses chamam uma função, mas o que vem antes deles não é uma. Ou o nome está errado,
ou é um valor comum, ou foi passado o resultado de uma função no lugar dela.`,
  ],
  [
    /^TypeError: .*(is not iterable|must have a \[?Symbol|requires .*iterable)/,
    `Isso não é uma lista, então não dá para percorrê-lo com for...of nem espalhá-lo com três
pontos. Para percorrer um objeto, use Object.entries.`,
  ],
  [
    /^TypeError: Cannot read properties of undefined/,
    `O programa tentou ler um campo de algo que é undefined, ou seja, de nada. Veja o que vem
antes do ponto ou dos colchetes: pode ser um campo que não existe, uma posição fora da lista
ou um this que se perdeu.`,
  ],
  [
    /^TypeError: Cannot read properties of null/,
    `O programa tentou ler um campo de algo que é null, ou seja, vazio. Confira antes se há um
valor, ou use ?.`,
  ],
  [
    /^TypeError: Cannot set properties of/,
    `O programa tentou guardar um campo em algo que é undefined ou null. Veja o que vem antes do
ponto.`,
  ],
  [/^TypeError: Cannot destructure/, "O programa tentou desmontar algo que é undefined ou null."],
  [
    /^TypeError: Cannot assign to read only property '\d+' of string/,
    "Um texto não muda depois de criado. Crie um novo com a mudança que você quer.",
  ],
  [
    /^TypeError: Cannot (assign to read only|add property|delete property|redefine)/,
    "Esse objeto foi travado e não pode mudar.",
  ],
  [
    /^TypeError: Cannot set property .* which has only a getter/,
    "Esse campo é calculado por um get e não pode receber um valor.",
  ],
  [
    /^TypeError: Cannot (read|write) private member/,
    "Esse objeto não foi criado pela classe que tem o campo com #.",
  ],
  [
    /^TypeError: Reduce of empty array/,
    `O reduce não tem o que devolver para uma lista vazia. Passe o valor inicial depois da
função.`,
  ],
  [
    /^TypeError: Cannot mix BigInt/,
    "Um BigInt, que termina com n, não se mistura com números comuns. Converta um dos dois.",
  ],
  [
    /^TypeError: Converting circular structure/,
    "O objeto aponta para ele mesmo, então o JSON não teria fim.",
  ],
  [
    /^TypeError: Cannot convert undefined or null to object/,
    "Era esperado um objeto, mas veio undefined ou null.",
  ],
  [/^TypeError: Right-hand side of 'instanceof'/, "Depois do instanceof precisa vir uma classe."],
  [/^TypeError: Cannot use 'in' operator/, "O in procura um campo em um objeto, e isso não é um."],
  [
    /^TypeError: The "?.*"? argument must be/,
    "A função recebeu um valor de um tipo que ela não aceita. A mensagem diz o que ela espera.",
  ],
  [/^TypeError/, "Um valor foi usado de um jeito que o tipo dele não permite. A mensagem diz qual."],

  // Limites.
  [
    /^RangeError: Maximum call stack/,
    `Uma função ficou chamando a si mesma sem parar. Ela precisa de um caso em que não se chama
mais.`,
  ],
  [
    /^RangeError: Invalid array length/,
    "O tamanho pedido para a lista é negativo, quebrado ou grande demais.",
  ],
  [/^RangeError: Invalid time value/, "Essa data não existe, então não dá para mostrá-la."],
  [/^RangeError/, "Um valor está fora do que é permitido aqui. A mensagem diz qual."],
  [/out of memory/, "A memória acabou. Costuma ser uma lista ou um texto que cresce em um laço sem fim."],

  // O resto.
  [
    /^await: /,
    `O programa acabou sem erro, mas também sem chegar ao fim. Costuma ser um await que espera
por algo que nunca chega.`,
  ],
  [
    /^Error: Cannot find (module|package)/,
    "O import pede um arquivo ou um pacote que não existe. Confira o nome e o caminho.",
  ],
  [/^Error: ENOENT/, "O programa tentou usar um arquivo ou uma pasta que não existe."],
  [/^throw: /, "O próprio programa lançou esse valor com throw, e nenhum catch o segurou."],
  [/^\w+: /, "O próprio programa lançou esse erro, e nenhum catch o segurou."],
];

/** Nada, se o exercício não parou por um erro do JavaScript ou se é um erro que não está na lista. */
export function explicar({ situacao, erro }) {
  if (situacao === "nao-termina") return NAO_TERMINA;
  if (!erro) return undefined;
  const texto = erro.nome ? `${erro.nome}: ${erro.mensagem}` : erro.mensagem;
  return EXPLICACOES.find(([padrao]) => padrao.test(texto))?.[1];
}
