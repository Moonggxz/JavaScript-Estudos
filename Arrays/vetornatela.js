valores = [1, 8, -3, 9, 13]

/*console.log(valores[0])
console.log('Vendo Valores do Array valores')
for (let pos = 0 ; pos < valores.length ; pos++){
    console.log(valores[pos])
}*/
// Metodo Simplificado
for (let pos in valores) {
    console.log(valores[pos])
}

let index = valores.indexOf(8)
console.log('Procurando valores')

if (index == -1) {
    console.log('Valor não encontrado')
} else {
    console.log('O valor 8 esta na posição ' + index)
}

