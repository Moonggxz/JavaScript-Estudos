function carregar(){
    var textoDia = document.querySelector('#texto-dia')
    var foto = document.getElementById('foto')

    var data = new Date()
    var hora = data.getHours()
    if (hora >= 6 && hora < 12) {
        // Bom dia
        textoDia.innerHTML = `Agora são ${hora} horas da manhã`
        foto.src = './imagens/dia.png'
        document.body.style.background = '#e2fc5f'
    } else if (hora >= 12 && hora < 18) {
        textoDia.innerHTML = `Agora são ${hora} horas da tarde`
        foto.src = './imagens/tarde.png'
        document.body.style.background = '#f8af79'
        // Boa tarde
    } else if (hora >= 18 && hora <= 23) {
        textoDia.innerHTML = `Agora são ${hora} horas da noite`
        foto.src = './imagens/noite.png'
        document.body.style.background = '#3b3b3e'
        // Boa noite
    } else if (hora >= 0 && hora < 6) {
        textoDia.innerHTML = `Agora são ${hora} horas da madrugada e vai dormi!`
        foto.src = './imagens/madrugada.png'
        document.body.style.background = '#6a6357'
        // Boa madrugada
    } else {
        // Hora Invalida !
        textoDia.innerHTML = 'Hora invalida'
        foto.src = ''
    }
}

