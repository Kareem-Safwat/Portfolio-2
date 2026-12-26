// Initialize Three.js scene
let scene, camera, renderer;
let particles, geometry, material;
let model;
let particleSystem;
let clock;
let originalPositions = [];

// Set up the scene
function init() {
  // Create clock for animations
  clock = new THREE.Clock();

  // Create scene
  scene = new THREE.Scene();

  // Create camera
  camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
  camera.position.z = 15;

  // Create renderer
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(500, 500);
  renderer.setClearColor(0x000000, 0); // Transparent background

  // Add renderer to DOM
  const container = document.getElementById("model-container");
  container.appendChild(renderer.domElement);

  // Add lights
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambientLight);

  const directionalLight = new THREE.DirectionalLight(0xf16925, 1);
  directionalLight.position.set(1, 1, 1);
  scene.add(directionalLight);

  // Add point light for dramatic effect
  const pointLight = new THREE.PointLight(0xf16925, 1, 100);
  pointLight.position.set(0, 0, 10);
  scene.add(pointLight);

  // Create animated model (abstract shape)
  createAnimatedModel();

  // Create particle system
  createParticleSystem();
  // Responsive handling
  window.addEventListener("resize", onWindowResize, false);
  onWindowResize();

  // Start animation
  animate();
}

// Create an animated abstract model
function createAnimatedModel() {
  // Create a more interesting geometry - TorusKnot
  const geometry = new THREE.TorusKnotGeometry(3, 0.8, 100, 16);

  // Create material with glow effect
  const material = new THREE.MeshPhongMaterial({
    color: 0xf16925,
    shininess: 100,
    emissive: 0xf16925,
    emissiveIntensity: 0.2,
    side: THREE.DoubleSide,
  });

  model = new THREE.Mesh(geometry, material);
  scene.add(model);

  // Add wireframe overlay for cool effect
  const wireframe = new THREE.WireframeGeometry(geometry);
  const line = new THREE.LineSegments(wireframe);
  line.material.color.setHex(0xffffff);
  line.material.transparent = true;
  line.material.opacity = 0.2;
  model.add(line);
}

// Create particle system
function createParticleSystem() {
  // Particle count
  const particleCount = 1000;

  // Create geometry for particles
  geometry = new THREE.BufferGeometry();

  // Create positions array for particles
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);

  // Create particles in a sphere around the model
  const color = new THREE.Color();

  for (let i = 0; i < particleCount; i++) {
    // All particles start at center (as a dot)
    positions[i * 3] = 0;
    positions[i * 3 + 1] = 0;
    positions[i * 3 + 2] = 0;

    // Store original target positions for animation
    // Random position in a sphere
    const radius = 10 + Math.random() * 5;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * Math.PI;

    const x = radius * Math.sin(phi) * Math.cos(theta);
    const y = radius * Math.sin(phi) * Math.sin(theta);
    const z = radius * Math.cos(phi);

    originalPositions.push({ x, y, z });

    // Color gradient from primary color to white
    const mixFactor = Math.random();
    color.setHex(0xf16925).lerp(new THREE.Color(0xffffff), mixFactor);

    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }

  // Add positions to geometry
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  // Create material for particles
  material = new THREE.PointsMaterial({
    size: 0.1,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
  });

  // Create particle system
  particleSystem = new THREE.Points(geometry, material);
  scene.add(particleSystem);
}

// Handle window resize
function onWindowResize() {
  const container = document.getElementById("model-container");
  const width = container.clientWidth;
  const height = container.clientHeight;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();

  renderer.setSize(width, height);
}

// Animate particles
function animateParticles() {
  const positions = particleSystem.geometry.attributes.position.array;
  const elapsed = clock.getElapsedTime();

  // Define durations for each phase
  const dotPhaseDuration = 2; // 2 seconds as dot
  const expandPhaseDuration = 2.5; // 2.5 seconds to expand
  const contractPhaseDuration = 5.5; // 5.5 seconds to contract (as requested)

  // Total cycle duration
  const totalCycleDuration =
    dotPhaseDuration + expandPhaseDuration + contractPhaseDuration;
  // Create a cycle between 0 and 1 that repeats every totalCycleDuration seconds
  const cycle = (elapsed % totalCycleDuration) / totalCycleDuration;

  // Calculate the time within the current cycle
  const timeInCycle = cycle * totalCycleDuration;
  let animationProgress = 0;

  if (timeInCycle < dotPhaseDuration) {
    // First phase: Stay as dot
    animationProgress = 0;
  } else if (timeInCycle < dotPhaseDuration + expandPhaseDuration) {
    // Second phase: Expand outward
    const expandTime = timeInCycle - dotPhaseDuration;
    animationProgress = expandTime / expandPhaseDuration;
  } else {
    // Third phase: Contract inward (longer duration - 5.5s)
    const contractTime = timeInCycle - (dotPhaseDuration + expandPhaseDuration);
    animationProgress = 1 - contractTime / contractPhaseDuration;
  }

  for (let i = 0; i < positions.length / 3; i++) {
    // Get target position
    const targetX = originalPositions[i].x;
    const targetY = originalPositions[i].y;
    const targetZ = originalPositions[i].z;

    // Interpolate between center (0,0,0) and target position based on animation progress
    positions[i * 3] = targetX * animationProgress;
    positions[i * 3 + 1] = targetY * animationProgress;
    positions[i * 3 + 2] = targetZ * animationProgress;
  }

  // Update geometry
  particleSystem.geometry.attributes.position.needsUpdate = true;

  // Rotate particle system
  particleSystem.rotation.y += 0.001;
}

// Animation loop
function animate() {
  requestAnimationFrame(animate);

  const delta = clock.getDelta();
  const elapsed = clock.getElapsedTime();

  // Animate model - complex rotation and morphing
  if (model) {
    // Rotate model
    model.rotation.x += 0.005;
    model.rotation.y += 0.01;

    // Add pulsating effect
    const scale = 1 + Math.sin(elapsed * 2) * 0.05;
    model.scale.set(scale, scale, scale);
  }

  // Animate particles
  if (particleSystem) {
    animateParticles();
  }

  // Rotate camera slightly for dynamic view
  camera.position.x = Math.sin(elapsed * 0.3) * 2;
  camera.position.y = Math.cos(elapsed * 0.2) * 2;
  camera.lookAt(0, 0, 0);

  renderer.render(scene, camera);
}

// Initialize the scene when the page loads
window.onload = init;

  const form = document.querySelector(".contact-form");
  const button = form.querySelector("button");
  const defaultState = button.querySelector(".state--default");
  const sentState = button.querySelector(".state--sent");

  form.addEventListener("submit", async function (e) {
    e.preventDefault(); // منع السلوك الافتراضي

    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/mjkwlqyl", {
        method: "POST",
        headers: {
          'Accept': 'application/json'
        },
        body: formData
      });

      if (response.ok) {
        form.reset();
        defaultState.style.display = "none";
        sentState.style.display = "flex";
        setTimeout(() => {
          sentState.style.display = "none";
          defaultState.style.display = "flex";
        }, 3000);
      } else {
        alert("Try again There are an error");
      }
    } catch (error) {
      alert("Can't send the massage try again");
    }
  });
