// ============================================
// 🌌 THREE.JS SCENE SETUP
// ============================================
const canvas = document.getElementById('webgl');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
camera.position.z = 5;

// ============================================
// ✨ MASSIVE PARTICLE SYSTEM - 8000 PARTICLES
// ============================================
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 8000;
const posArray = new Float32Array(particlesCount * 3);
const colorArray = new Float32Array(particlesCount * 3);
const scaleArray = new Float32Array(particlesCount);

for (let i = 0; i < particlesCount; i++) {
    // Position
    posArray[i * 3] = (Math.random() - 0.5) * 25;
    posArray[i * 3 + 1] = (Math.random() - 0.5) * 25;
    posArray[i * 3 + 2] = (Math.random() - 0.5) * 25;
    
    // Color - magical purple/pink/cyan gradient
    const hue = Math.random() * 0.3 + 0.7; // 0.7-1.0 (purple to pink)
    const color = new THREE.Color();
    color.setHSL(hue, 1, 0.6);
    colorArray[i * 3] = color.r;
    colorArray[i * 3 + 1] = color.g;
    colorArray[i * 3 + 2] = color.b;
    
    // Scale
    scaleArray[i] = Math.random();
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));
particlesGeometry.setAttribute('scale', new THREE.BufferAttribute(scaleArray, 1));

const particlesMaterial = new THREE.PointsMaterial({
    size: 0.04,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false
});

const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

// ============================================
// 🔮 FLOATING GEOMETRIC SHAPES - 6 SHAPES
// ============================================

// Torus 1 - Large
const torusGeometry = new THREE.TorusGeometry(1.2, 0.4, 24, 150);
const torusMaterial = new THREE.MeshBasicMaterial({
    color: 0x6c5ce7,
    wireframe: true,
    transparent: true,
    opacity: 0.25
});
const torus = new THREE.Mesh(torusGeometry, torusMaterial);
torus.position.set(-3, 2, -2);
scene.add(torus);

// Torus 2 - Small
const torusGeometry2 = new THREE.TorusGeometry(0.8, 0.3, 20, 120);
const torusMaterial2 = new THREE.MeshBasicMaterial({
    color: 0xa29bfe,
    wireframe: true,
    transparent: true,
    opacity: 0.2
});
const torus2 = new THREE.Mesh(torusGeometry2, torusMaterial2);
torus2.position.set(4, -1, -5);
scene.add(torus2);

// Octahedron
const octaGeometry = new THREE.OctahedronGeometry(1, 1);
const octaMaterial = new THREE.MeshBasicMaterial({
    color: 0xa29bfe,
    wireframe: true,
    transparent: true,
    opacity: 0.25
});
const octa = new THREE.Mesh(octaGeometry, octaMaterial);
octa.position.set(3, -2, -3);
scene.add(octa);

// Icosahedron
const icoGeometry = new THREE.IcosahedronGeometry(0.9, 1);
const icoMaterial = new THREE.MeshBasicMaterial({
    color: 0x74b9ff,
    wireframe: true,
    transparent: true,
    opacity: 0.25
});
const ico = new THREE.Mesh(icoGeometry, icoMaterial);
ico.position.set(0, 3, -4);
scene.add(ico);

// Dodecahedron
const dodecaGeometry = new THREE.DodecahedronGeometry(0.7, 0);
const dodecaMaterial = new THREE.MeshBasicMaterial({
    color: 0xff79c6,
    wireframe: true,
    transparent: true,
    opacity: 0.2
});
const dodeca = new THREE.Mesh(dodecaGeometry, dodecaMaterial);
dodeca.position.set(-4, -3, -3);
scene.add(dodeca);

// Sphere
const sphereGeometry = new THREE.SphereGeometry(0.6, 16, 16);
const sphereMaterial = new THREE.MeshBasicMaterial({
    color: 0x8be9fd,
    wireframe: true,
    transparent: true,
    opacity: 0.2
});
const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
sphere.position.set(2, 4, -6);
scene.add(sphere);

const geometries = [torus, torus2, octa, ico, dodeca, sphere];

// ============================================
// 🌊 WAVE DISTORTION PLANE - 80x80 GRID
// ============================================
const planeGeometry = new THREE.PlaneGeometry(20, 20, 80, 80);
const planeMaterial = new THREE.MeshBasicMaterial({
    color: 0x6c5ce7,
    wireframe: true,
    transparent: true,
    opacity: 0.15,
    side: THREE.DoubleSide
});
const plane = new THREE.Mesh(planeGeometry, planeMaterial);
plane.rotation.x = -Math.PI * 0.3;
plane.position.y = -3;
scene.add(plane);

// Store original positions for wave animation
const planeOriginalPositions = planeGeometry.attributes.position.array.slice();

// ============================================
// 🎭 SIDE GRID PLANES - LEFT AND RIGHT
// ============================================
const gridPlane1 = new THREE.Mesh(
    new THREE.PlaneGeometry(15, 15, 60, 60),
    new THREE.MeshBasicMaterial({ 
        color: 0xa29bfe, 
        wireframe: true, 
        transparent: true, 
        opacity: 0.08, 
        side: THREE.DoubleSide 
    })
);
gridPlane1.rotation.y = Math.PI * 0.5;
gridPlane1.position.x = -8;
scene.add(gridPlane1);

const gridPlane2 = new THREE.Mesh(
    new THREE.PlaneGeometry(15, 15, 60, 60),
    new THREE.MeshBasicMaterial({ 
        color: 0x74b9ff, 
        wireframe: true, 
        transparent: true, 
        opacity: 0.08, 
        side: THREE.DoubleSide 
    })
);
gridPlane2.rotation.y = -Math.PI * 0.5;
gridPlane2.position.x = 8;
scene.add(gridPlane2);

// ============================================
// 💫 MOUSE-INTERACTIVE GLOW ORB
// ============================================
const orbGeometry = new THREE.SphereGeometry(0.3, 32, 32);
const orbMaterial = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.6
});
const orb = new THREE.Mesh(orbGeometry, orbMaterial);
scene.add(orb);

// Glow effect for orb
const glowGeometry = new THREE.SphereGeometry(0.5, 32, 32);
const glowMaterial = new THREE.MeshBasicMaterial({
    color: 0x6c5ce7,
    transparent: true,
    opacity: 0.2,
    side: THREE.BackSide
});
const glow = new THREE.Mesh(glowGeometry, glowMaterial);
orb.add(glow);

// ============================================
// 💡 LIGHTING SYSTEM - 3 POINT LIGHTS
// ============================================
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0x6c5ce7, 2.5);
pointLight.position.set(5, 5, 5);
scene.add(pointLight);

const pointLight2 = new THREE.PointLight(0xa29bfe, 2.5);
pointLight2.position.set(-5, -5, 5);
scene.add(pointLight2);

const pointLight3 = new THREE.PointLight(0x74b9ff, 2);
pointLight3.position.set(0, 3, -5);
scene.add(pointLight3);

// ============================================
// 🎯 MOUSE INTERACTION VARIABLES
// ============================================
let mouseX = 0;
let mouseY = 0;
let targetX = 0;
let targetY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
});

// ============================================
// 💥 CLICK TO CREATE PARTICLE EXPLOSION
// ============================================
document.addEventListener('click', (e) => {
    createExplosion(e.clientX, e.clientY);
});

function createExplosion(x, y) {
    const explosionGeometry = new THREE.BufferGeometry();
    const explosionCount = 100;
    const explosionPos = new Float32Array(explosionCount * 3);
    const explosionColors = new Float32Array(explosionCount * 3);
    const velocities = [];
    
    for (let i = 0; i < explosionCount; i++) {
        explosionPos[i * 3] = (x / window.innerWidth) * 2 - 1;
        explosionPos[i * 3 + 1] = -(y / window.innerHeight) * 2 + 1;
        explosionPos[i * 3 + 2] = 0;
        
        const color = new THREE.Color();
        color.setHSL(Math.random(), 1, 0.6);
        explosionColors[i * 3] = color.r;
        explosionColors[i * 3 + 1] = color.g;
        explosionColors[i * 3 + 2] = color.b;
        
        velocities.push({
            x: (Math.random() - 0.5) * 0.1,
            y: (Math.random() - 0.5) * 0.1,
            z: (Math.random() - 0.5) * 0.1
        });
    }
    
    explosionGeometry.setAttribute('position', new THREE.BufferAttribute(explosionPos, 3));
    explosionGeometry.setAttribute('color', new THREE.BufferAttribute(explosionColors, 3));
    
    const explosionMaterial = new THREE.PointsMaterial({
        size: 0.1,
        vertexColors: true,
        transparent: true,
        opacity: 1,
        blending: THREE.AdditiveBlending
    });
    
    const explosion = new THREE.Points(explosionGeometry, explosionMaterial);
    scene.add(explosion);
    
    let frame = 0;
    function animateExplosion() {
        frame++;
        const positions = explosion.geometry.attributes.position.array;
        
        for (let i = 0; i < explosionCount; i++) {
            positions[i * 3] += velocities[i].x;
            positions[i * 3 + 1] += velocities[i].y;
            positions[i * 3 + 2] += velocities[i].z;
        }
        
        explosion.geometry.attributes.position.needsUpdate = true;
        explosion.material.opacity -= 0.02;
        
        if (frame < 50) {
            requestAnimationFrame(animateExplosion);
        } else {
            scene.remove(explosion);
        }
    }
    animateExplosion();
}

// ============================================
// 🎬 MAIN ANIMATION LOOP
// ============================================
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    const elapsedTime = clock.getElapsedTime();
    
    // Smooth camera follow mouse
    targetX = mouseX * 0.5;
    targetY = mouseY * 0.5;
    camera.position.x += (targetX - camera.position.x) * 0.05;
    camera.position.y += (targetY - camera.position.y) * 0.05;
    
    // Rotate particle system
    particlesMesh.rotation.y = elapsedTime * 0.05;
    particlesMesh.rotation.x = Math.sin(elapsedTime * 0.1) * 0.1;
    
    // Animate particles - breathing effect + swirl
    const positions = particlesGeometry.attributes.position.array;
    for (let i = 0; i < particlesCount; i++) {
        const i3 = i * 3;
        const x = positions[i3];
        const y = positions[i3 + 1];
        const z = positions[i3 + 2];
        
        // Swirl effect
        positions[i3] = x + Math.sin(elapsedTime + y * 0.5) * 0.001;
        positions[i3 + 2] = z + Math.cos(elapsedTime + x * 0.5) * 0.001;
    }
    particlesGeometry.attributes.position.needsUpdate = true;
    
    // Color shifting particles
    const colors = particlesGeometry.attributes.color.array;
    for (let i = 0; i < particlesCount; i++) {
        const hue = (Math.sin(elapsedTime * 0.5 + i * 0.01) + 1) * 0.15 + 0.7;
        const color = new THREE.Color();
        color.setHSL(hue, 1, 0.6);
        colors[i * 3] = color.r;
        colors[i * 3 + 1] = color.g;
        colors[i * 3 + 2] = color.b;
    }
    particlesGeometry.attributes.color.needsUpdate = true;
    
    // Animate floating geometries
    geometries.forEach((geo, index) => {
        geo.rotation.x = elapsedTime * (0.2 + index * 0.08);
        geo.rotation.y = elapsedTime * (0.3 + index * 0.08);
        geo.position.y += Math.sin(elapsedTime + index) * 0.002;
    });
    
    // Wave animation on main plane
    const planePositions = planeGeometry.attributes.position.array;
    for (let i = 0; i < planePositions.length; i += 3) {
        const x = planeOriginalPositions[i];
        const y = planeOriginalPositions[i + 1];
        planePositions[i + 2] = Math.sin(x * 0.5 + elapsedTime) * 0.4 + 
                                Math.cos(y * 0.5 + elapsedTime) * 0.4;
    }
    planeGeometry.attributes.position.needsUpdate = true;
    
    // Animate side grid planes
    gridPlane1.rotation.z = elapsedTime * 0.1;
    gridPlane2.rotation.z = -elapsedTime * 0.1;
    
    // Orb follows mouse with smooth interpolation
    orb.position.x += (mouseX * 3 - orb.position.x) * 0.1;
    orb.position.y += (mouseY * 3 - orb.position.y) * 0.1;
    orb.rotation.x += 0.01;
    orb.rotation.y += 0.01;
    
    // Pulsating glow
    glow.scale.set(
        1 + Math.sin(elapsedTime * 2) * 0.3,
        1 + Math.sin(elapsedTime * 2) * 0.3,
        1 + Math.sin(elapsedTime * 2) * 0.3
    );
    
    // Lights orbit animation
    pointLight.position.x = Math.sin(elapsedTime) * 6;
    pointLight.position.y = Math.cos(elapsedTime) * 6;
    
    pointLight2.position.x = Math.cos(elapsedTime * 0.7) * 6;
    pointLight2.position.y = Math.sin(elapsedTime * 0.7) * 6;
    
    pointLight3.position.x = Math.sin(elapsedTime * 0.5) * 4;
    pointLight3.position.z = Math.cos(elapsedTime * 0.5) * 4;
    
    renderer.render(scene, camera);
}

animate();

// ============================================
// 📐 WINDOW RESIZE HANDLER
// ============================================
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// ============================================
// 📜 SCROLL-BASED EFFECTS
// ============================================
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    particlesMesh.rotation.z = scrollY * 0.0005;
    camera.position.z = 5 + scrollY * 0.003;
});
