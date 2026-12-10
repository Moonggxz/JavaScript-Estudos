
function parimp(num)  {
    if (num % 2 == 0) {
        return "Par"
    } else {
        return "Ímpar"
    }
}

function somar(num01 =  0, num02 = 0) {
    return num01 + num02
}

function diaS(n) {
    switch (n) {
        case 0:
            return('Domingo')
        case 1:
            return('Segunda-Feira')
        case 2:
            return('Terça-Feira')
        case 3:
            return('Quarta-Feira')
        case 4:
            return('Quinta-Feira')
        case 5:
            return('Sexta-Feira')
        case 6:
            return('Sabádo')
        default:
            return('Dia Ìnvalido')
    }
}
let data = new Date()
let diaSemana = data.getDay()

let res = somar(5)

let dobro = function(x) {
    return x * 2
}

console.log(dobro(15))