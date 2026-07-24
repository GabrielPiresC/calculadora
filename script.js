let estadoCalculadora = ""
let primeiroValor = ""
let operacaoAtual = ""
let resultadoCalculado = false
const elementoVisor = document.getElementById("visor")
const botoesNumericos = document.querySelectorAll(".btn-num")
const botoesOperadores = document.querySelectorAll(".btn-op")
const botaoIgual = document.querySelector(".btn-equal")
const botaoLimpar = document.querySelector(".btn-clear")

function recebeDigito(digito) {
    if (resultadoCalculado === true) {
        estadoCalculadora = "";
        resultadoCalculado = false;
    }
    estadoCalculadora = estadoCalculadora + digito;
    atualizaVisor();
}

function atualizaVisor() {
  elementoVisor.textContent = estadoCalculadora;
}

botoesNumericos.forEach(function(botao) {
  botao.addEventListener("click", function(event) {
    recebeDigito(event.target.textContent)
  });
});

function recebeOperacao(operacao) {
  if (estadoCalculadora === "") {
    return;
  }

  primeiroValor = estadoCalculadora;
  operacaoAtual = operacao;
  estadoCalculadora = "";
  atualizaVisor();
}

botoesOperadores.forEach(function(botao) {
  botao.addEventListener("click", function(event) {
    recebeOperacao(event.target.textContent)
  }); 
});

function calcularResultado() {
  
  if (estadoCalculadora === "") {
    return;
  }
  
  const primeiroNumero = Number(primeiroValor);
  const segundoNumero = Number(estadoCalculadora);

  let resultado;

  if (operacaoAtual === "+") {
    resultado = primeiroNumero + segundoNumero;
  } else if (operacaoAtual === "-") {
    resultado = primeiroNumero - segundoNumero;
  } else if (operacaoAtual === "×") {
    resultado = primeiroNumero * segundoNumero;
  } else if (operacaoAtual === "÷") {
    if (segundoNumero === 0) {
        estadoCalculadora = "Indefinido!";
        atualizaVisor();
        resultadoCalculado = true;
        operacaoAtual = "";
        primeiroValor = "";
        return;
    }
    resultado = primeiroNumero / segundoNumero;
  } else {
    console.log("Erro!");
    return;
  }

  estadoCalculadora = resultado;
  resultadoCalculado = true;
  primeiroValor = "";
  operacaoAtual = "";
  atualizaVisor();
}

botaoIgual.addEventListener("click", function() {
  calcularResultado();
});

function limparCalculadora() {
  estadoCalculadora = "";
  primeiroValor = "";
  operacaoAtual = "";
  resultadoCalculado = false;
  atualizaVisor();
}

botaoLimpar.addEventListener("click", function() {
  limparCalculadora();
});