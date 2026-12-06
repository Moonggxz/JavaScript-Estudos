

function cadastrarNome() {
    var inome = document.getElementById('inome').value

    if (inome=="moon") {
        window.alert('Que nome bonito')
    } else {window.alert('Que nome sem graça :/')}
}
function calcularM() {
    var ivel = document.getElementById('ivel').value
    var vel = Number(ivel)

    if (vel > 60){
        window.alert(`Você ultrapassou o limite de 60 Km/h percorrendo ${vel} Km/h\nVocê está multado!`)
    } 

    else {
        window.alert`Você está dirigindo muito bem!  ${vel} Km/h`
    }

}