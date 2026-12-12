
const welcomeScreen = document.querySelector("#welcome-screen");
const revealButton = document.querySelector("#reveal-button");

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
