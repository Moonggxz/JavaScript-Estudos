inicio = 250
fim = 1
passo = 2

if (fim > inicio) {
console.log('Vai Começar')
for (var c = inicio; c <= fim ; c += passo){
    console.log(`${c}`)
}
console.log('Fim')
} else {
    for (var c = inicio; c >= fim ; c -= passo) {
        console.log(`${c}º`)
    }
}
