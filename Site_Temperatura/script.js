let temperaturasF = []

let toFahrenheit = function (num = 0){
    return (num * 9 / 5) + 32
}

let cabecalho = document.querySelector('header')
let titulo = document.querySelector('header > h1 > span')

function hotheader() {
    cabecalho.style.backgroundColor = '#9C6C30'
    titulo.style.color = '#fbc27e'
}

function coldheader() {
    cabecalho.style.backgroundColor = '#68889C'
    titulo.style.color = '#a2d3f2'
}

function normal() {
    cabecalho.style.backgroundColor = '#147e14'
    titulo.style.color = '#f0f8ff'
}

function calcular() {
    
    let resultado = document.querySelector('#res')
    let temptxt = document.getElementById('temptxt')

    if (temptxt.value.length == 0) {
        resultado.innerHTML = `Você precisa digitar um número! `
    } else {
        var temp = Number(temptxt.value)
        let tempF = toFahrenheit(temp.toPrecision(2))
        
        if (temperaturasF.indexOf(tempF) == -1) { // -1 Se o número ainda não apareceu! Evitar repetições desnecessarias
            
            if (temperaturasF.length >= 5){
                resultado.innerHTML = ''
                temperaturasF = []
                
            } else {
                temperaturasF.push(tempF)
                resultado.innerHTML = `<div>A sua temperatura de ${temp} em C° é de ${tempF} em F°</div>`

                for (let c of temperaturasF) {
                    resultado.innerHTML += `<div>Temperaturas anteriores em F°: ${c} </div>`
                }

        }
        } else {
            alert('Temperatura repetida!\nDepois de 5 repetições do usuario ela reseta')
        }
    }

}