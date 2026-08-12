// - Seletores javascript (querySelector)
// - Captura por tags
// let button = document.querySelector("buton")
// let button = document.querySelector(".buton") classe
let button = document.querySelector("#button")

// - adicionar classes Remover classes(classList.add classList.remove)
button.classList.add("button")
button.classList.remove("button")

// - Alterar conteudo de tags (InnerText)
button.innerText = "Não clique aqui"

// - Criar tags (InnerHTML)

let paragrafo = document.createElement("p")
paragrafo.innerText = "Esse suspiro tem gosto de limão"
let body = document.querySelector("body")
body.appendChild(paragrafo)

body.innerHTML += `<p>Já deu a hora do intervalo ?</p>`
// o + antes do = serve para adicionar 

// - Evento de click

function mudarEstilo() {
    let button = document.querySelector("#button")
    button.classList.toggle("button")
}