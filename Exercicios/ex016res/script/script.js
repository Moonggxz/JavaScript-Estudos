
function calcular() {
    var iniciotxt = document.querySelector('#inicio')
    var fimtxt = document.querySelector('#fim')
    var passotxt = document.getElementById('passo')

    if (iniciotxt.value.length == 0 || fimtxt.value.length == 0 || passotxt.value.length == 0) {
        alert('Preencha esses campos!')
    } else {
        var res = document.querySelector('#res')
        var inicio = parseInt(iniciotxt.value)
        var fim = parseInt(fimtxt.value)
        var passo = parseInt(passotxt.value)
        res.innerHTML = `Contando <br>`
        if (inicio < fim) {
        for (var c = inicio;c <= fim ; c -= passo) {
            res.innerHTML += `${c}`
        }
    } else {
        for (var c = inicio; c >= fim; c -= passo) {
            res.innerHTML += `${c} `
        }
    }
    }

}