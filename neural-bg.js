// Neural Network Background Animation with Three.js

let scene, camera, renderer, particles, lines;
const particleCount = 80;
const particleDistance = 150;

function initNeuralBackground() {
  // Scene setup
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.position.z = 300;

  // Renderer setup
  renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x0B0B0F, 0);
  
  // Insert renderer canvas at the beginning of body
  const container = document.getElementById('neural-background-container');
  if (!container) {
    const div = document.createElement('div');
    div.id = 'neural-background-container';
    div.style.position = 'fixed';
    div.style.top = '0';
    div.style.left = '0';
    div.style.width = '100%';
    div.style.height = '100%';
    div.style.zIndex = '1';
    div.style.pointerEvents = 'none';
    document.body.insertBefore(div, document.body.firstChild);
    div.appendChild(renderer.domElement);
  } else {
    container.appendChild(renderer.domElement);
  }

  // Create particles (nodes)
  const geometry = new THREE.BufferGeometry();
  const positions = [];
  const velocities = [];

  for (let i = 0; i < particleCount; i++) {
    positions.push(
      (Math.random() - 0.5) * 800,
      (Math.random() - 0.5) * 800,
      (Math.random() - 0.5) * 800
    );
    velocities.push(
      (Math.random() - 0.5) * 2,
      (Math.random() - 0.5) * 2,
      (Math.random() - 0.5) * 2
    );
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(positions), 3));

  // Create custom material for particles
  const material = new THREE.PointsMaterial({
    size: 4,
    color: 0x00C2FF,
    transparent: true,
    opacity: 0.7,
    sizeAttenuation: true
  });

  particles = new THREE.Points(geometry, material);
  scene.add(particles);

  // Create lines connecting particles
  const lineGeometry = new THREE.BufferGeometry();
  const linePositions = [];
  
  // We'll update these in the animation loop
  lineGeometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(linePositions), 3));

  const lineMaterial = new THREE.LineBasicMaterial({
    color: 0x00C2FF,
    transparent: true,
    opacity: 0.25,
    linewidth: 1.5
  });

  lines = new THREE.LineSegments(lineGeometry, lineMaterial);
  scene.add(lines);

  // Store velocities for animation
  particles.userData.velocities = velocities;

  // Handle window resize
  window.addEventListener('resize', onWindowResize, false);

  // Add mouse interaction
  document.addEventListener('mousemove', onMouseMove, false);

  // Start animation
  animate();
}

function animate() {
  requestAnimationFrame(animate);

  const positions = particles.geometry.attributes.position.array;
  const velocities = particles.userData.velocities;

  // Update particle positions
  for (let i = 0; i < particleCount; i++) {
    const i3 = i * 3;

    // Move particles
    positions[i3] += velocities[i * 3];
    positions[i3 + 1] += velocities[i * 3 + 1];
    positions[i3 + 2] += velocities[i * 3 + 2];

    // Bounce off boundaries
    if (Math.abs(positions[i3]) > 400) velocities[i * 3] *= -1;
    if (Math.abs(positions[i3 + 1]) > 400) velocities[i * 3 + 1] *= -1;
    if (Math.abs(positions[i3 + 2]) > 400) velocities[i * 3 + 2] *= -1;
  }

  particles.geometry.attributes.position.needsUpdate = true;

  // Update lines connecting nearby particles
  updateLines();

  // Rotate scene slightly
  scene.rotation.x += 0.0001;
  scene.rotation.y += 0.0002;

  // Add pulse effect to particles
  const material = particles.material;
  material.opacity = 0.5 + 0.2 * Math.sin(Date.now() * 0.001);

  renderer.render(scene, camera);
}

function updateLines() {
  const positions = particles.geometry.attributes.position.array;
  const linePositions = [];

  // Connect particles within distance
  for (let i = 0; i < particleCount; i++) {
    for (let j = i + 1; j < particleCount; j++) {
      const i3 = i * 3;
      const j3 = j * 3;

      const dx = positions[i3] - positions[j3];
      const dy = positions[i3 + 1] - positions[j3 + 1];
      const dz = positions[i3 + 2] - positions[j3 + 2];
      const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

      if (distance < particleDistance) {
        linePositions.push(positions[i3], positions[i3 + 1], positions[i3 + 2]);
        linePositions.push(positions[j3], positions[j3 + 1], positions[j3 + 2]);
      }
    }
  }

  if (lines.geometry.attributes.position) {
    lines.geometry.deleteAttribute('position');
  }
  
  lines.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(linePositions), 3));
}

function onMouseMove(event) {
  if (!camera) return;

  const x = (event.clientX / window.innerWidth) * 2 - 1;
  const y = -(event.clientY / window.innerHeight) * 2 + 1;

  // Move camera based on mouse position (subtle effect)
  camera.position.x += (x * 50 - camera.position.x) * 0.05;
  camera.position.y += (y * 50 - camera.position.y) * 0.05;
}

function onWindowResize() {
  if (!camera || !renderer) return;

  const width = window.innerWidth;
  const height = window.innerHeight;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on a page that should have neural background
    const shouldHaveNeural = !document.body.classList.contains('no-neural-bg');
    if (shouldHaveNeural) {
      setTimeout(initNeuralBackground, 100);
    }
  });
} else {
  const shouldHaveNeural = !document.body.classList.contains('no-neural-bg');
  if (shouldHaveNeural) {
    setTimeout(initNeuralBackground, 100);
  }
}
