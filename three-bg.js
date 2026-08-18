/* --------------------------------------------------------------------------
   DHRUV BHATT PORTFOLIO — THREE.JS 3D BACKGROUND ENGINE
   -------------------------------------------------------------------------- */

(function () {
  const container = document.getElementById('webgl-container');
  if (!container || typeof THREE === 'undefined') return;

  // 1. Scene, Camera, Renderer Setup
  const scene = new THREE.Scene();
  
  const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.position.z = 40;

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  // 2. Interactive Floating 3D Geometric Geometry (Icosahedron + Wireframe Torus)
  const coreGroup = new THREE.Group();
  scene.add(coreGroup);

  // Inner Icosahedron
  const icoGeometry = new THREE.IcosahedronGeometry(8, 1);
  const icoMaterial = new THREE.MeshPhongMaterial({
    color: 0x8b5cf6,
    emissive: 0x1e1b4b,
    wireframe: true,
    transparent: true,
    opacity: 0.45,
    shininess: 100
  });
  const icoMesh = new THREE.Mesh(icoGeometry, icoMaterial);
  coreGroup.add(icoMesh);

  // Outer Torus Knot
  const torusGeometry = new THREE.TorusKnotGeometry(13, 0.4, 120, 16);
  const torusMaterial = new THREE.MeshStandardMaterial({
    color: 0xf5ce7a,
    wireframe: true,
    transparent: true,
    opacity: 0.25,
    roughness: 0.3,
    metalness: 0.8
  });
  const torusMesh = new THREE.Mesh(torusGeometry, torusMaterial);
  coreGroup.add(torusMesh);

  // Position core group slightly to the right for balance
  coreGroup.position.set(16, 2, -5);

  // 3. Interactive 3D Particle Constellation
  const particleCount = window.innerWidth < 768 ? 600 : 1400;
  const particleGeometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);

  const colorGold = new THREE.Color(0xf5ce7a);
  const colorPurple = new THREE.Color(0x8b5cf6);
  const colorCyan = new THREE.Color(0x06b6d4);

  for (let i = 0; i < particleCount; i++) {
    const x = (Math.random() - 0.5) * 120;
    const y = (Math.random() - 0.5) * 120;
    const z = (Math.random() - 0.5) * 100;

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;

    // Mixed luxury palette for particles
    const rand = Math.random();
    const particleColor = rand > 0.6 ? colorGold : rand > 0.3 ? colorPurple : colorCyan;
    colors[i * 3] = particleColor.r;
    colors[i * 3 + 1] = particleColor.g;
    colors[i * 3 + 2] = particleColor.b;
  }

  particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const particleMaterial = new THREE.PointsMaterial({
    size: 0.45,
    vertexColors: true,
    transparent: true,
    opacity: 0.7,
    blending: THREE.AdditiveBlending
  });

  const particleSystem = new THREE.Points(particleGeometry, particleMaterial);
  scene.add(particleSystem);

  // 4. Lighting Setup
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(ambientLight);

  const pointLight1 = new THREE.PointLight(0xf5ce7a, 2, 80);
  pointLight1.position.set(20, 20, 20);
  scene.add(pointLight1);

  const pointLight2 = new THREE.PointLight(0x8b5cf6, 2, 80);
  pointLight2.position.set(-20, -20, -20);
  scene.add(pointLight2);

  // 5. Interactive Mouse & Scroll Reactivity
  let mouseX = 0;
  let mouseY = 0;
  let targetX = 0;
  let targetY = 0;

  let windowHalfX = window.innerWidth / 2;
  let windowHalfY = window.innerHeight / 2;

  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX - windowHalfX) * 0.015;
    mouseY = (e.clientY - windowHalfY) * 0.015;
  }, { passive: true });

  window.addEventListener('resize', () => {
    windowHalfX = window.innerWidth / 2;
    windowHalfY = window.innerHeight / 2;

    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Scroll camera depth shift
  let scrollY = 0;
  window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
  }, { passive: true });

  // 6. Animation Loop (60 FPS)
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const elapsedTime = clock.getElapsedTime();

    // Smooth inertia mouse tracking
    targetX += (mouseX - targetX) * 0.05;
    targetY += (mouseY - targetY) * 0.05;

    // Rotate core geometry
    icoMesh.rotation.x = elapsedTime * 0.2;
    icoMesh.rotation.y = elapsedTime * 0.25;

    torusMesh.rotation.x = elapsedTime * 0.15;
    torusMesh.rotation.y = -elapsedTime * 0.18;

    coreGroup.rotation.y = targetX * 0.5;
    coreGroup.rotation.x = targetY * 0.5;
    coreGroup.position.y = Math.sin(elapsedTime * 0.8) * 1.5;

    // Rotate particles
    particleSystem.rotation.y = elapsedTime * 0.03 + targetX * 0.1;
    particleSystem.rotation.x = targetY * 0.1;

    // Camera scroll tracking
    camera.position.y = -scrollY * 0.012;
    camera.position.z = 40 + Math.sin(elapsedTime * 0.5) * 1.5;

    renderer.render(scene, camera);
  }

  animate();
})();
