
import { initThreeScene } from "./three-scene.js";

// ELEMENTOS
const welcomeScreen = document.querySelector("#welcome-screen");
const revealButton = document.querySelector("#reveal-button");
const heartsContainer = document.querySelector("#hearts-container");

// CRIAR CORAÇÕES DA TELA INICIAL
for (let i = 0; i < 15; i++) {

  const heart = document.createElement("span");

  heart.classList.add("heart");
  heart.textContent = "♥";

  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${12 + Math.random() * 18}px`;

  heartsContainer.appendChild(heart);

  const duration = 8 + Math.random() * 7;
  const delay = Math.random() * 10;

  const animation = gsap.timeline({
    repeat: -1,
    delay: delay
  });

  animation
    .set(heart, { y: 0, opacity: 0 })
    .to(heart, {
      opacity: 0.65,
      duration: 1
    })
    .to(heart, {
      y: -window.innerHeight - 50,
      opacity: 0,
      duration: duration,
      ease: "none"
    });
}

// REVELAR PRESENTE
revealButton.addEventListener("click", () => {

  revealButton.disabled = true;

  gsap.to(welcomeScreen, {
    opacity: 0,
    y: -20,
    duration: 0.6,

    onComplete: () => {

      welcomeScreen.hidden = true;

      // CRIAR TELA DO PRESENTE
      document.querySelector("main").insertAdjacentHTML("beforeend", `
        <section id="gift-screen">

          <img
            src="assets/buque.webp"
            alt="Um lindo buquê de flores"
          >

          <p>Feito especialmente para você ❤️</p>

          <button id="letter-button">
            Abrir minha cartinha
          </button>

          <div id="love-letter" hidden>
            <h2>Uma mensagem para você ❤️</h2>

            <p>
              Você é uma pessoa muito especial.
              Preparei esse pequeno presente para
              demonstrar todo o carinho que sinto por você.
              Espero que goste! ❤️
            </p>
          </div>

        </section>
      `);

      const giftScreen = document.querySelector("#gift-screen");
      const bouquet = giftScreen.querySelector("img");
      const message = giftScreen.querySelector("p");
      const letterButton = giftScreen.querySelector("#letter-button");
      const loveLetter = giftScreen.querySelector("#love-letter");

      // INICIAR THREE.JS
      initThreeScene();

      // ANIMAÇÃO DO BUQUÊ
      gsap.fromTo(
        bouquet,
        {
          opacity: 0,
          scale: 0.8,
          y: 30
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.5,
          ease: "power3.out",
          onComplete: () => {

            gsap.to(bouquet, {
              y: -8,
              duration: 2,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut"
            });

          }
        }
      );

      // ANIMAÇÃO DA MENSAGEM
      gsap.fromTo(
        message,
        {
          opacity: 0,
          y: 15
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay: 0.8,
          ease: "power2.out"
        }
      );

      // ABRIR CARTA
      letterButton.addEventListener("click", () => {

        if (!loveLetter.hidden) return;

        loveLetter.hidden = false;

        gsap.fromTo(
          loveLetter,
          {
            opacity: 0,
            scale: 0.8,
            y: 25
          },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.8,
            ease: "back.out(1.5)"
          }
        );

        letterButton.textContent = "Mensagem revelada ❤️";

        letterButton.disabled = true;

      });

    }

  });

});
