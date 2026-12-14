let nome = document.querySelector(".nome")
let personagem = document.querySelector(".personagem")

function escolherPersonagem(nomePersonagem, imagemPersonagem, corPersonagem) {

    nome.innerHTML = nomePersonagem
    personagem.src = imagemPersonagem
    nome.style.color = corPersonagem
}

function lerfoto(foto) {
    let leitor = new FileReader()
    leitor.readAsDataURL(foto.files[0])
    leitor.onload = async function () {


        let desenho = await puter.ai.txt2img("tranforme a pessoa dessa fotoem um personagem de videogame: contorno preto grosso, cores vivas, meio corpo, mantendo o rosto parecido. Fundo totalmente transparente: sem cenário, sem chão e sem sombra.",
            {
                model: "gpt-image-2.5-flare",
                provider: "openai",
                input_image: leitor.result,
                quality: "medium",
                providerOptions: { background: "transparent" }

            })
        escolherPersonagem("Você", desenho, "#5022ce")
    }

}