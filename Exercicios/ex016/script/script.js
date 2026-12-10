

function contar() {
    let ini = document.getElementById('txti')
    let fim = document.querySelector('#txtf')
    let pas = document.getElementById('txtp')
    let res = document.getElementById('res')

    if (ini.value.length == 0 || fim.value.length == 0 || pas.value.length == 0) {
        res.innerHTML = 'Impossivel contar'
        // alert('Impossivel de contar!')
        
    } else {
        
        res.innerHTML = 'Contando... <br>'
        let i = Number(ini.value)
        let f = Number(fim.value)
        let p = Number(pas.value)

        if (p <= 0) {
            alert('Passo invalido considere passo igual a 1')
            p = 1   
        }

        if (f > i) {
            // contagem crescente!
            for (let c = i; c <= f ; c += p) {
                res.innerHTML += (`${c} \u{1F449} `)


            }
            
        } else {
            // contagem regressiva!
            for (let c = i ; c >= f ; c -= p) {
               res.innerHTML += (`${c} \u{1F449} `)
            }
        }
        res.innerHTML += `\u{1F3C1}`
        
    }

}