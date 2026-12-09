var calculou = false

function calcular() {
    var txtnum = document.querySelector('#txtnum')
    var tabuada = document.getElementById('tabuada')
    
    if (calculou) {
        alert('Precisa Limpar primeiro!')
    } else if (txtnum.value.length == 0) {
        alert('Digite um número!')
    } else {
        var num = Number(txtnum.value)
        var c = 1
        tabuada.style.border = '2px solid black'
        tabuada.style.borderRadius = '0px 0px 8px 8px'
        tabuada.innerHTML = `Tabuada do Número ${num} De <strong>1 a 10</strong>`
        do {
            tabuada.innerHTML += `<p>${c} x ${num} = ${(num * c).toFixed(2)}</p>`
            c++
        } while (c <= 10)

        calculou = true
    }
    
}

function limpar() {
    if  (calculou) {
        tabuada.style.border = ''
        tabuada.style.borderRadius = ''
        tabuada.innerHTML = 'Tabuada vai aparecer aqui<i class="fa-solid fa-face-kiss-beam"></i>'
        calculou = false
    } else {
        alert('Calcule um número primeiro!')
    }
}