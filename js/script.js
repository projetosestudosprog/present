
const welcomeScreen = document.querySelector("#welcome-screen");
const revealButton = document.querySelector("#reveal-button");
const heartsContainer = document.querySelector("#hearts-container");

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
revealButton.addEventListener("click", () => {

  gsap.to(welcomeScreen, {
    opacity: 0,
    y: -20,
    duration: 0.6,
    onComplete: () => {

      welcomeScreen.hidden = true;

   
      document.querySelector("main").insertAdjacentHTML("beforeend", `
        <section id="gift-screen">
          <img src="assets/buque.webp" alt="Um lindo buquê de flores">
          <p>Feito especialmente para você ❤️</p>
        </section>
      `);

      const giftScreen = document.querySelector("#gift-screen");
      const bouquet = giftScreen.querySelector("img");
      const message = giftScreen.querySelector("p");

      // Revelar o buquê
      gsap.fromTo(bouquet,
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

            // Movimento suave contínuo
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

    
      gsap.fromTo(message,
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

    }
  });

});
