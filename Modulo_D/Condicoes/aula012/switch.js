var agora = new Date
var corpo = document.querySelector('body')

var diaSemana = agora.getDay()

switch (diaSemana) {
    case 0:
        console.log('Hoje é um Domingo no dia da Semana!')
        corpo.style.backgroundColor = 'blue'
        document.write('<h1 style="display:flex; justify-content:center; align-items:center;">Domingo</h1>')
        break
    case 1:
        console.log('Hoje é uma Segunda-Feira!')
        break
    case 2:
        console.log('Hoje é uma Terça-Feira!')
        break
    case 3:
        console.log('Hoje é uma Quarta-Feira!')
        break
    case 4:
        console.log('Hoje é uma Quinta-Feira!')
        break
    case 5:
        console.log('Hoje é uma Sexta-Feira. SEXTOUUU!')
        break
    case 6:
        console.log('Hoje é um Sabádo!')
        break
    default:
        console.log('Dia Ínvalido!')
}