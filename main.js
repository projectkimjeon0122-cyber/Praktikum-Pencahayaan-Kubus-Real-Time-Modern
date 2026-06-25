import * as THREE from 'three';

// 1. SCENE SETUP
const scene = new THREE.Scene();

// 2. CAMERA SETUP
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 2, 6);

// 3. RENDERER + SHADOW MAP
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

// Tekstur sederhana
const canvasTexture = document.createElement('canvas');
canvasTexture.width = 256;
canvasTexture.height = 256;
const ctx = canvasTexture.getContext('2d');

ctx.fillStyle = '#ffffff';
ctx.fillRect(0, 0, 256, 256);

ctx.fillStyle = '#dddddd';
for (let i = 0; i < 256; i += 32) {
    ctx.fillRect(i, 0, 2, 256);
    ctx.fillRect(0, i, 256, 2);
}

const texture = new THREE.CanvasTexture(canvasTexture);

// 4. KUBUS (PBR Material)
const geometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);

const material = new THREE.MeshStandardMaterial({
    map: texture, roughness: 0.2, metalness: 0.1 });

material.color.setRGB(0.0, 0.75, 1.0); 

const cube = new THREE.Mesh(geometry, material);
cube.castShadow = true;
cube.receiveShadow = true;
scene.add(cube);

// 5. LANTAI
const floorGeo = new THREE.PlaneGeometry(20, 20);
const floorMat = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.8 });

const floor = new THREE.Mesh(floorGeo, floorMat);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -2.2;         
floor.receiveShadow = true;      
scene.add(floor);

// 6. LIGHTING 
const ambientLight = new THREE.AmbientLight(0xffffff, 0.4); 
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 2.5);
dirLight.position.set(4, 5, 3); 

dirLight.castShadow = true; 
dirLight.shadow.mapSize.width = 2048;  
dirLight.shadow.mapSize.height = 2048; 
dirLight.shadow.camera.near = 0.5;
dirLight.shadow.camera.far = 25;
dirLight.shadow.camera.left = -6;
dirLight.shadow.camera.right = 6;
dirLight.shadow.camera.top = 6;
dirLight.shadow.camera.bottom = -6;
dirLight.shadow.bias = -0.0005;       

scene.add(dirLight);

// 7. ANIMASI
let time = 0;

function animate() {
    requestAnimationFrame(animate);
    cube.rotation.y += 0.05; 
    cube.rotation.z += 0.05; 

    time += 0.003; 
    const phase = Math.floor(time) % 5; 

    let targetX = 0;
    let targetY = 0;

    switch(phase) {
        case 0: 
            targetX = 4.0;
            targetY = 0.0;
            break;
        case 1: 
            targetX = -4.0;
            targetY = 0.0;
            break;
        case 2: 
            targetX = 0.0;
            targetY = 2.5;
            break;
        case 3: 
            targetX = 0.0;
            targetY = -1.3;
            break;
        case 4: 
            targetX = 0.0;
            targetY = 0.0;
            break;
    }
    cube.position.x = targetX;
    cube.position.y = targetY;
    renderer.render(scene, camera);
}

animate();

// 8. RESPONSIVE
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

