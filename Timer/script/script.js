function tempo() {
    let agora = new Date()
    let tempo = document.querySelector('#tempo')

    tempo.innerHTML =  `Tempo de hoje: ${agora.toLocaleTimeString()}`
}

function mostrarTemp() {
    setInterval(tempo, 1000)
}


let intervalo;
let totalSegundos = 3600 * 24 ? 0 : totalSegundos; 

const comecar = function() {
    
    clearInterval(intervalo);

    let segundos = document.getElementById('sec');
    let minutos = document.getElementById('min');
    let hora = document.getElementById('hours');

    intervalo = setInterval(function() {
        totalSegundos++;

        let h = Math.floor(totalSegundos / 3600);
        let m = Math.floor((totalSegundos % 3600) / 60);
        let s = totalSegundos % 60;

        hora.innerHTML = h < 10 ? `0${h}` : h;
        minutos.innerHTML = m < 10 ? `0${m}` : m;
        segundos.innerHTML = s < 10 ? `0${s}` : s;
    }, 1000);
};

const parar = function() {
    clearInterval(intervalo)
}

const limpar = function() {
    document.getElementById('hours').innerHTML = '00'
    document.getElementById('min').innerHTML = '00'
    document.getElementById('sec').innerHTML = '00'  
    totalSegundos = 0
    clearInterval(intervalo)
}

const popUp = document.querySelector('dialog')

function abrir() {
    popUp.showModal()
}

function fechar() {
    popUp.close()
    limpar()
    
}
