var SetaDireita = window.document.getElementById('seta-direita')
var Bruna = window.document.getElementById('bruna')
var Leonardo = window.document.getElementById('leonardo')
var Samantha = window.document.getElementById('samantha')
var SetaEsquerda = window.document.getElementById('seta-esquerda')

function RolarParaDireita(){
    Bruna.style = 'display:none'
    Samantha.style = 'display:flex'
    SetaEsquerda.style = 'display:flex'
    SetaDireita.style = 'display:none; margin: 100px 0px 0px 40px;'
}

function RolarParaEsquerda(){
    Bruna.style = 'display:flex'
    Samantha.style = 'display:none'
    SetaEsquerda.style = 'display:none'
    SetaDireita.style = 'display:flex'
}