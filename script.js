/* CORAÇÕES SUBINDO */

const container = document.getElementById("hearts");

for(let i = 0; i < 50; i++){

    const heart = document.createElement("div");

    heart.classList.add("heart-bg");

    heart.innerHTML = Math.random() > 0.5 ? "❤️" : "💜";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (15 + Math.random() * 25) + "px";

    heart.style.animationDuration =
        (6 + Math.random() * 10) + "s";

    container.appendChild(heart);
}

/* ABRIR CORAÇÃO */

function abrirCoracao(){

    const heart = document.getElementById("heart");
    const mensagem = document.getElementById("mensagem");

    heart.classList.add("aberto");

    setTimeout(() => {

        heart.style.display = "none";

        mensagem.style.display = "block";

        setTimeout(() => {

            mensagem.style.opacity = "1";
            mensagem.style.transform = "translateY(0)";

        },100);

    },1200);
}

/* PÁGINA FUTURA */

function mostrarFuturo(){

    document.getElementById("mensagem").style.display = "none";

    document.getElementById("future").style.display = "block";
}

/* VOLTAR */

function voltarInicio(){

    document.getElementById("future").style.display = "none";

    document.getElementById("mensagem").style.display = "none";

    const heart = document.getElementById("heart");

    heart.style.display = "block";

    heart.classList.remove("aberto");
}