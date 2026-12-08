function verificar() {
    var data = new Date()
    var ano = data.getFullYear()

    var fano = document.querySelector('#iano')
    var res = document.querySelector('div#res')

    if (fano.value.length == 0 || Number(fano.value) > ano ) {
        window.alert('Digite o ano correto animal!')
    } else if (ano - Number(fano.value) > 123) {
        window.alert('Idade Invalida!')
    } else
    {
        var fsex = document.getElementsByName('radsex')

        var idade = ano - Number(fano.value)

        var genero = ''

        var img = document.createElement('img')
        img.setAttribute('id', 'foto')

        if (fsex[0].checked) {
            genero = 'Homem'
            if (idade >= 0 && idade < 10) {
                // Crianca
                img.setAttribute('src', 'imagens/bebe-m.png')

            } else if (idade < 21) {
                // Jovem
                img.setAttribute('src', 'imagens/jovem-m.png')

            } else if (idade < 50) {
                // Adulto
                img.setAttribute('src', 'imagens/adulto-m.png')

            } else {
                // Idoso
                img.setAttribute('src', 'imagens/idoso-m.png')
            }

        } 
        
        else if (fsex[1].checked) {
            genero = 'Mulher'
          if (idade >= 0 && idade < 10){
            // Crianca
            img.setAttribute('src', 'imagens/bebe-f.png')

        } else if (idade < 21) {
            // Jovem
            img.setAttribute('src', 'imagens/jovem-f.png')

        } else if (idade < 50) {
            // Adulto
            img.setAttribute('src', 'imagens/adulto-f.png')

        } else {
            // Idoso
            img.setAttribute('src', 'imagens/idoso-f.png')
        }
    }
        res.style.textAlign = 'center'
        res.innerHTML = `<p>Você tem ${idade} Ano(s) e é um(a) ${genero}</p>`
        res.appendChild(img)
    }
}