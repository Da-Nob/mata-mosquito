let altura = 0;
let largura = 0;
var vidas = 1;
let tempo = 10;
var criaMosquito;

let criaMosquitoTempo = 1500;

let nivel = window.location.search;
nivel = nivel.replace("?", "");

if (nivel === 'normal') {
    criaMosquitoTempo;
} else if ('nievl' === dificil) {
    criaMosquitoTempo = 1000;
} else {
    criaMosquitoTempo = 750;
}

function ajustaTamanho() {
    altura = window.innerHeight;
    largura = window.innerWidth;
}

ajustaTamanho()

var cronometro = setInterval(function () {
    tempo -= 1
    if (tempo < 0) {
        clearInterval(cronometro)
        clearInterval(criaMosquito)
        window.location.href = 'vitoria.html';
    } else {
        document.getElementById("cronometro").innerHTML = tempo;
    }
    
}, 1000)

function posicaoRandomica() {
    // Retira o mosquito para aparecer outro
    if (document.getElementById('mosquito')) {
        document.getElementById('mosquito').remove()

        if (vidas > 3) {
            window.location.href = 'fim_de_jogo.html'
        } else {
            document.getElementById("v" + vidas).src = "imagens/coracao_vazio.png";

            vidas++
        }
    }
    

    // Posicoes randomicas
    let posicaoX = Math.floor(Math.random() * largura) - 90;
    let posicaoY = Math.floor(Math.random() * altura) - 90;

    // Teste para nao sair da tela
    posicaoX = posicaoX < 0 ? 0 : posicaoX
    posicaoY = posicaoY < 0 ? 0 : posicaoY

    let mosquito = document.createElement('img');
    // Insere a img da mosca
    mosquito.src = 'imagens/mosquito.png';
    // Add classe
    mosquito.className = tamanhoAleatorio() + ' ' + ladoAleatorio();
    // Adiciona a posicao
    mosquito.style.left = posicaoX + 'px';
    // Adiciona a posicaio, so que do topo
    mosquito.style.top = posicaoY + 'px';
    // Dexa asbsolute
    mosquito.style.position = 'absolute'; 
    mosquito.id = 'mosquito'
    mosquito.onclick = function () {
        this.remove();
    }

    // Adiciona a var mosquito ao body junto com essas configs
    document.body.appendChild(mosquito);

    
}

function carregaTempo() {
    criaMosquito = setInterval(() => {
        posicaoRandomica()
    }, criaMosquitoTempo)
}



function tamanhoAleatorio() {
    // Diferenteds tamanhos de mosquito
    let classe = Math.floor(Math.random() * 3);

    switch(classe) {
        case 0:
            return 'mosquito1';
        
        case 1:
            return 'mosquito2';
        
        case 2:
            return 'mosquito3';
    }
}

function ladoAleatorio() {
    // Muda o lado do mosquito
    var classe = Math.floor(Math.random() * 2)

    switch(classe) {
        case 0:
            return 'ladoA'
        
        case 1:
            return 'ladoB'
    }
}