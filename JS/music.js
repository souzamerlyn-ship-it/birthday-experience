
document.addEventListener("DOMContentLoaded", () => {

    const musica = document.getElementById("birthday-music");
    const botaoMusica = document.getElementById("music-button");

    if (!musica || !botaoMusica) return;

    // Carrega a música definida nas configurações
    musica.src = birthdayConfig.musica;
    musica.load();

    // Reproduzir ou pausar
    botaoMusica.addEventListener("click", async () => {

        if (musica.paused) {

            try {
                await musica.play();
                botaoMusica.textContent = "Pausar música ♫";

            } catch (erro) {
                console.log("Não foi possível reproduzir a música:", erro);
                botaoMusica.textContent = "Tente tocar novamente ♫";
            }

        } else {

            musica.pause();
            botaoMusica.textContent = "Tocar música ♫";

        }

    });

    // Atualiza o botão se a música terminar
    musica.addEventListener("ended", () => {
        botaoMusica.textContent = "Tocar música ♫";
    });

});
