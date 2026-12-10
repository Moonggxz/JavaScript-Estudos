
function tabuada() {
    let num = document.querySelector('#txtn')
    let tabuada = document.getElementById('seltab')

    if (num.value.length == 0) {
        alert('Digite um número!')
    } else {
        let n = Number(num.value)
        let c = 1
        tabuada.innerHTML = '' // Limpando Tabuada
        tabuada.innerHTML = `Tabuada do Número ${n}`
        do {
            let item = document.createElement('option')
            item.text = `${n} x ${c} = ${(n * c).toFixed(2)}`
            item.value = `tab${c}`
            tabuada.appendChild(item)
            c++
        } while ( c <= 10)
    }
    
}