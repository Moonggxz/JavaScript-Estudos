
function tabuada() {
    let num = document.querySelector('#txtn')
    let sel = document.getElementById('seltab')

    if (num.value.length == 0) {
        alert('Digite um número!')
    } else {
        let n = Number(num.value)
        let c = 1
        sel.innerHTML = '' // Limpando Tabuada
        sel.innerHTML = `Tabuada do Número ${n}`
        do {
            let item = document.createElement('option')
            item.text = `${n} x ${c} = ${(n * c).toFixed(1)}`
            item.value = `tab${c}`
            sel.appendChild(item)
            c++
        } while ( c <= 10)
    }
    
}

