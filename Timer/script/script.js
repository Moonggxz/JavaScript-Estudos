function mostrarTemp() {
    let agora = new Date()
    let tempo = document.querySelector('#tempo')

    if (agora.getMinutes() < 10) {
    tempo.innerHTML =  `Tempo de hoje: ${agora.getHours()}: 0${agora.getMinutes()}`
    } else {
        tempo.innerHTML = `Tempo de hoje: ${agora.getHours()}: ${agora.getMinutes()}`
    }
}

const popUp = document.querySelector('dialog')

function abrir() {
    popUp.showModal()
}

function fechar() {
    popUp.close()
}