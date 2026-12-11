var numeros = []

function adicionar() {
    let txtn = document.querySelector('#txtn')
    let tab = document.querySelector('#selnum')
    let n = Number(txtn.value)

    if (txtn.value.length == 0 || txtn.value > 100 || txtn.value < 1) {
        alert('Digite um número! Entre 1 e 100')
    } 
    else if (numeros.indexOf(n) == -1) {
        res.innerHTML = ''
        numeros.push(n)
        let item = document.createElement('option')
        console.log(numeros)
        item.text = `O valor ${n} Adicionado`
        item.value = `tab${n}`
        tab.appendChild(item)
    }
    else {
        alert('Numero ja adicionado!')
    }

}

function clearArray() {
    if (numeros.length == 0 ) {
        alert('Adicione um número para primeiro limpar!') 
    } else {
        let tab = document.querySelector('#selnum') 
        tab.innerHTML = ''
        numeros = []
    }

}


let somarArrays = function somar(a) {
    let soma = 0
    
    for (let valor of a) {
        soma += valor
    }
    return soma
}

let media = function calcMedia(m) {
    return  somarArrays(m) / (m.length)
}


function calcular() {

    if (numeros.length == 0) {
        alert('Porfavor Calcule um número')
    } else {
    let res = document.querySelector('#res')

    res.innerHTML = `<p>A soma dos números é ${somarArrays(numeros)}</p>`
    res.innerHTML = `<p>Ao todo temos ${numeros.length} cadastrados</p>`
    res.innerHTML += `<p>A Média de todos termos é igual a ${media(numeros).toFixed(1)}</p>`
    res.innerHTML += `<p>O menor valor é ${numeros.sort((a, b) => a - b)[0]}</p>`
    res.innerHTML += `<p>O maior valor é ${numeros.sort((a, b) => a - b)[numeros.length - 1]}</p>`
    }
    
}

