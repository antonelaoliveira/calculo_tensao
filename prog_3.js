// V = tensão 
// R = resistencia
// I = corrente 

function verTensao(resistencia, corrente){
    return resistencia * corrente
}

let resposta = document.getElementById('resposta')
let calcular = document.getElementById('calcular')

calcular.addEventListener('click', ()=>{
    let resistencia = Number(document.getElementById('resistencia').value) 
    let corrente = Number(document.getElementById('corrente').value) 

    let tensao = 0.0

    tensao = verTensao(resistencia, corrente)
    console.log(`A tensão é de: ${tensao.toFixed(2)}v `)

    resposta.innerHTML = ''
    resposta.innerHTML += `A tensão é de: ${tensao.toFixed(2)}v `
    resposta.innerHTML += '<hr>'
})



