
document.addEventListener("DOMContentLoaded", () => {

    const screens = document.querySelectorAll(".screen");

    // Navegação entre as telas
    function mostrarTela(id) {
        screens.forEach(tela => {
            tela.classList.remove("active");
        });

        const proximaTela = document.getElementById(id);

        if (proximaTela) {
            proximaTela.classList.add("active");
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    }

    // Personalização dos textos
    const titulo = document.querySelector("#opening h1");
    const introducao = document.querySelector("[data-introduction]");
    const tituloMemorias = document.querySelector("#memories h2");
    const mensagemFinal = document.querySelector("[data-final-message]");

    if (titulo) {
        titulo.textContent = birthdayConfig.mensagemInicial;
    }

    if (introducao) {
        introducao.textContent = birthdayConfig.introducao;
    }

    if (tituloMemorias) {
        tituloMemorias.textContent = birthdayConfig.tituloMemorias;
    }

    if (mensagemFinal) {
        mensagemFinal.textContent = birthdayConfig.mensagemFinal;
    }

    // Abertura da experiência
    const botaoInicio = document.getElementById("start-button");

    botaoInicio?.addEventListener("click", () => {
        mostrarTela("introduction");
    });

    // Próximas telas
    document.querySelectorAll("[data-next]").forEach(botao => {
        botao.addEventListener("click", () => {
            mostrarTela(botao.dataset.next);
        });
    });

    // Reiniciar experiência
    const botaoReiniciar = document.getElementById("restart-button");

    botaoReiniciar?.addEventListener("click", () => {
        mostrarTela("opening");
    });

    // Personalizar fotos
    const fotos = document.querySelectorAll(".photo-card img");

    fotos.forEach((foto, indice) => {
        if (birthdayConfig.fotos[indice]) {
            foto.src = birthdayConfig.fotos[indice];
        }
    });

});
