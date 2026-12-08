function verificar() {
    var data = new Date()
    var ano = data.getFullYear()
    var fano = document.getElementById('txtano')
    var res = document.querySelector('div#res')

    if (fano.value.length == 0 || Number(fano.value) > ano) {
        window.alert('[Erro] Verifique os dados e tente novamente!')
    } else {
        var fsex = document.getElementsByName('radsex')

        var idade = ano - Number(fano.value)

        var gênero = ''

        var img = document.createElement('img')
        img.setAttribute('id', 'foto')

        if (fsex[0].checked) {
            gênero = 'Homem'
            if (idade >= 0 && idade < 10) {
                // Crianca
                img.setAttribute('src', 'imagens/bebe-m.png')
            } else if (idade < 21) {
                // Jovem
                img.setAttribute('src', 'imagens/jovem-m.png')
            } else if (idade < 50) {
                // Adulto
                img.setAttribute('src', 'imagens/adulto-m.png')
            } else if (idade < 120){
                img.setAttribute('src', 'imagens/idoso-m.png')
                // Idoso
            }  else {
                window.alert('Idade invalida!')
            }
        } else if (fsex[1].checked) {
            gênero = 'Mulher'
            if (idade >= 0 && idade < 10) {
                // Crianca
                img.setAttribute('src', 'imagens/bebe-f.png')
            } else if (idade < 21) {
                // Jovem
                img.setAttribute('src', 'imagens/jovem-f.png')
            } else if (idade < 50) {
                // Adulto
                img.setAttribute('src', 'imagens/adulto-f.png')
            } else if (idade < 120) {
                // Idoso
                img.setAttribute('src', 'imagens/idoso-f.png')
            } else {
                window.alert('Idade Invalida!')
            }
        }
        res.style.textAlign = 'center'
        res.innerHTML = `Idade calculada: <p>Genêro: ${gênero} com ${idade} Ano(s)</p>`
        res.appendChild(img)
    }
}