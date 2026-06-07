// se comecamos a variavel como falso
// precisamos gaurdar se todas as regras sao verdadeira e ai sim passar pra verdade

// se comecamos a variavel como verdadeiro, basta um if ser falso e ja sabemos que
// e invalido

// minimo 8 caracteres
// minimo uma letra
// minimo um numero
// minimo um simbolo
// simbolo nao pode ser o ultimo caracter
// primeiro caracter nao pode ser numerico
// se todas forem atendidas cor do fundo fica verde
//      senão fica vermelho

let btn = document.getElementById("btn");

// 1 - obter senha do usuario e coloca-la em uma variavel
//busca: como colocar um elemento html numa variavel

let input = document.getElementById("senha");

//regex para validar se existe pelo menos uma letra
const regexLatin = /[a-zA-Z]/;

//regex para validar se tem no mínimo um número
const temNumero = /\d/;

//regex para validar se existe no mínimo um símbolo
const regexSimbolo = /[^a-zA-Z0-9]/;

// regex para validar que o último caractere  é um símbolo
const regexSimboloUltimoCaractere = /[^\p{L}\p{N}]$/u;

// regex para validar que o primeiro caracter é numérico
const regexPrimeiroCaractereNaoNumerico = /^\d/;

btn.onclick = () => {
  let senha = input.value;

  let resultado = true;

  // minimo 8 caracteres

  if (senha.length < 8) {
    resultado = false;
    console.log("senha menor que 8");
  }
  // minimo uma letra
  if (regexLatin.test(senha) === false) {
    resultado = false;
    console.log("senha não tem letras");
  }
  // minimo um numero
  if (temNumero.test(senha) === false) {
    resultado = false;
    console.log("senha não tem no mínimo um número");
  }

  // minimo um simbolo
  if (regexSimbolo.test(senha) === false) {
    resultado = false;
    console.log("senha não tem no mínimo um símbolo");
  }
  // simbolo nao pode ser o ultimo caracter
  if (regexSimboloUltimoCaractere.test(senha)) {
    resultado = false;
    console.log("O último caractere não pode ser um símbolo");
  }
  // primeiro caracter nao pode ser numerico
  if (regexPrimeiroCaractereNaoNumerico.test(senha)) {
    resultado = false;
    console.log("O primeiro caractere não pode ser numérico");
  }

  if (resultado) {
    document.body.style.backgroundColor = "green";
  } else {
    document.body.style.backgroundColor = "red";
  }
};

//busca: obter valor que o usuario digitou no html com js

// 2 - aplicar as minhas regras
// 3 - obter fundo da pagina em variavel
// 4 - mudar a cor baseado na logica
