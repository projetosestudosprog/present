
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";

export function initThreeScene() {

  // 1. ELEMENTO DA TELA
  const giftScreen = document.querySelector("#gift-screen");

  if (!giftScreen) return;

  // 2. CENA
  const scene = new THREE.Scene();

  // 3. CÂMERA
  const camera = new THREE.PerspectiveCamera(
    55,
    giftScreen.clientWidth / giftScreen.clientHeight,
    0.1,
    100
  );

  camera.position.z = 6;

  // 4. RENDERIZADOR
  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true
  });

  renderer.setSize(
    giftScreen.clientWidth,
    giftScreen.clientHeight
  );

  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
  );

  renderer.domElement.style.position = "absolute";
  renderer.domElement.style.inset = "0";
  renderer.domElement.style.zIndex = "2";
  renderer.domElement.style.pointerEvents = "none";

  giftScreen.appendChild(renderer.domElement);

  // 5. CRIAR O CORAÇÃO
  const shape = new THREE.Shape();

  shape.moveTo(0, 0.3);
  shape.bezierCurveTo(0, 0.3, -0.5, 1, -1, 0.3);
  shape.bezierCurveTo(-1.5, -0.3, -0.5, -1, 0, -1.5);
  shape.bezierCurveTo(0.5, -1, 1.5, -0.3, 1, 0.3);
  shape.bezierCurveTo(0.5, 1, 0, 0.3, 0, 0.3);

  const heartGeometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.3,
    bevelEnabled: true,
    bevelThickness: 0.1,
    bevelSize: 0.1,
    bevelSegments: 5,
    curveSegments: 24
  });

  heartGeometry.center();

  const heartMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xe83e70,
    roughness: 0.2,
    metalness: 0.05,
    clearcoat: 1,
    clearcoatRoughness: 0.1
  });

  const heart = new THREE.Mesh(
    heartGeometry,
    heartMaterial
  );

  heart.scale.set(0.65, 0.65, 0.65);

  heart.position.set(0, 1.5, 0);

  scene.add(heart);

  // 6. ILUMINAÇÃO
  const mainLight = new THREE.PointLight(0xffffff, 35);

  mainLight.position.set(2, 3, 4);

  scene.add(mainLight);

  const pinkLight = new THREE.PointLight(0xff4f91, 20);

  pinkLight.position.set(-3, 1, 2);

  scene.add(pinkLight);

  const ambientLight = new THREE.AmbientLight(
    0xffffff,
    1.5
  );

  scene.add(ambientLight);

  // 7. PARTÍCULAS LUMINOSAS
  const particleCount = 180;

  const particlePositions = new Float32Array(
    particleCount * 3
  );

  const particleSizes = [];

  for (let i = 0; i < particleCount; i++) {

    particlePositions[i * 3] = (Math.random() - 0.5) * 6;
    particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 5;
    particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 3;

    particleSizes.push(Math.random());

  }

  const particleGeometry = new THREE.BufferGeometry();

  particleGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(particlePositions, 3)
  );

  const particleMaterial = new THREE.PointsMaterial({
    color: 0xffa6c5,
    size: 0.045,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const particles = new THREE.Points(
    particleGeometry,
    particleMaterial
  );

  scene.add(particles);

  // 8. CRIAR PÉTALAS
  const petals = [];

  const petalGeometry = new THREE.SphereGeometry(
    0.12,
    12,
    8
  );

  const petalMaterial = new THREE.MeshStandardMaterial({
    color: 0xf2a0ba,
    roughness: 0.5,
    side: THREE.DoubleSide
  });

  for (let i = 0; i < 22; i++) {

    const petal = new THREE.Mesh(
      petalGeometry,
      petalMaterial
    );

    petal.scale.set(
      1,
      0.45,
      0.12
    );

    petal.position.set(
      (Math.random() - 0.5) * 6,
      Math.random() * 6 - 3,
      (Math.random() - 0.5) * 2
    );

    petal.rotation.set(
      Math.random() * Math.PI,
      Math.random() * Math.PI,
      Math.random() * Math.PI
    );

    petal.userData.speed = 0.005 + Math.random() * 0.012;
    petal.userData.rotationSpeed = 0.005 + Math.random() * 0.015;

    petals.push(petal);

    scene.add(petal);

  }

  // 9. RELÓGIO DA ANIMAÇÃO
  const clock = new THREE.Clock();

  // 10. ANIMAÇÃO
  let animationFrame;

  function animate() {

    animationFrame = requestAnimationFrame(animate);

    const elapsedTime = clock.getElapsedTime();

    // Coração girando suavemente
    heart.rotation.y = Math.sin(elapsedTime * 0.8) * 0.35;

    heart.rotation.x = Math.sin(elapsedTime * 0.6) * 0.08;

    // Coração flutuando
    heart.position.y = 1.5 + Math.sin(elapsedTime * 1.5) * 0.12;

    // Partículas girando
    particles.rotation.y += 0.001;
    particles.rotation.x += 0.0005;

    // Pétalas caindo
    petals.forEach((petal) => {

      petal.position.y -= petal.userData.speed;

      petal.rotation.x += petal.userData.rotationSpeed;
      petal.rotation.z += petal.userData.rotationSpeed;

      petal.position.x += Math.sin(
        elapsedTime + petal.position.y
      ) * 0.002;

      // Reposicionar quando chegar ao fim
      if (petal.position.y < -3.5) {

        petal.position.y = 3.5;

        petal.position.x = (Math.random() - 0.5) * 6;

      }

    });

    renderer.render(scene, camera);

  }

  animate();

  // 11. REDIMENSIONAR A CENA
  function resizeScene() {

    const width = giftScreen.clientWidth;
    const height = giftScreen.clientHeight;

    if (!width || !height) return;

    camera.aspect = width / height;

    camera.updateProjectionMatrix();

    renderer.setSize(width, height);

  }

  window.addEventListener("resize", resizeScene);

}
