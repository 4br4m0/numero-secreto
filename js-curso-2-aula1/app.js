// let titulo = document.querySelector ('h1'); 
// titulo.innerHTML = 'Jogo do número secreto!'; 

// let paragrafo = document.querySelector ('p'); 
// paragrafo.innerHTML = 'Escolha um número entre 1 e 100'; 

let listaNumeros = []; 
let numeroMaximoJogo = 100
let = numeroSecreto = gerarNumeroAleatorio (); 
let = tentativas = 1

function exibirTextoNaTela (tag, texto) {
    let campo = document.querySelector (tag); 
    campo.innerHTML = texto; 
    responsiveVoice.speak (texto, 'Brazilian Portuguese Female', {rate: 1.2}); 
}

function mensagemInicial () {
    exibirTextoNaTela ('h1', 'Jogo do número secreto!'); 
    exibirTextoNaTela ('p', `Escolha um número entre 1 e ${numeroMaximoJogo}`); 
}

mensagemInicial (); 

function verificarChute () {
    let chute = document.querySelector ('input').value; 
    // console.log (numeroSecreto); 
    // console.log (chute == numeroSecreto);
    if (chute == numeroSecreto) {
        exibirTextoNaTela ('h1', 'Você acertou o número secreto, parabéns!'); 
        // exibirTextoNaTela ('p', `O número secreto era realmente ${numeroSecreto}!`); 
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa'
        let mensagemTentativas = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa}.`; 
        exibirTextoNaTela ('p', mensagemTentativas); 
        document.getElementById('reiniciar').removeAttribute ('disabled'); 
    } else 
        if (chute > numeroSecreto) {
            exibirTextoNaTela ('p', 'O número secreto é um valor menor do que esse!'); 
        } else {
            exibirTextoNaTela ('p', 'O número secreto é um valor maior do que esse!'); 
        }
        // tentativas = tentativas + 1; 
        tentativas ++; 
        limparCampo (); 
} 

function gerarNumeroAleatorio () {
    // return parseInt (Math.random () * 100 + 1); 
    let numeroEscolhido = parseInt (Math.random () * numeroMaximoJogo + 1); 
    let quantidadeNumerosLista = listaNumeros.length; 

    if (quantidadeNumerosLista == numeroMaximoJogo) {
        listaNumeros = []
    }
    if (listaNumeros.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio (); 
    } else {
        listaNumeros.push(numeroEscolhido); 
        console.log(listaNumeros); 
        return numeroEscolhido; 
    }
}

function limparCampo () {
    chute = document.querySelector ('input'); 
    chute.value = ''; 
}

function reiniciarJogo () {
    numeroSecreto = gerarNumeroAleatorio (); 
    limparCampo (); 
    tentativas = 1; 
    mensagemInicial (); 
    document. getElementById ('reiniciar').setAttribute ('disebled', true); 
}