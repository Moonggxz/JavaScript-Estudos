function calcular() {
    var salario = document.getElementById('isalario')
    var reajuste = document.getElementById('ireajuste')

    var sal = Number(salario.value)
    var rea = Number(reajuste.value)

    var preco_final = sal - (sal * (rea/100))
    if (preco_final == 0){
        preco_final = 0
    }
    window.alert(`Preço final foi de ${preco_final}`)

}



var botao = document.getElementById('botao01');

function expressar_botao() {
    botao.innerText = 'Clique em mim!';
}

function sair_botao() {
    botao.innerText = 'Calcular';
}