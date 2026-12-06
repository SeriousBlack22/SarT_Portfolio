import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeCanvas({ isDark = false }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // --- Scene, Camera, Renderer ---
    const scene = new THREE.Scene();
    
    // Background fog based on theme
    const fogColor = isDark ? 0x05070d : 0xf8fafc;
    scene.fog = new THREE.FogExp2(fogColor, 0.001);

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      2000
    );
    camera.position.z = 400;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = isDark ? 1.2 : 1.0;
    container.appendChild(renderer.domElement);

    // --- Dynamic Studio Lights ---
    const ambientLight = new THREE.AmbientLight(
      isDark ? 0x00f0ff : 0xffffff, 
      isDark ? 0.5 : 1.2
    );
    scene.add(ambientLight);

    const pointLightCobalt = new THREE.PointLight(0x2563eb, isDark ? 3.0 : 2.0, 900);
    pointLightCobalt.position.set(250, 250, 250);
    scene.add(pointLightCobalt);

    const pointLightIris = new THREE.PointLight(0x7c3aed, isDark ? 3.0 : 1.8, 900);
    pointLightIris.position.set(-250, -200, 180);
    scene.add(pointLightIris);

    const pointLightSun = new THREE.DirectionalLight(0xffffff, isDark ? 0.3 : 1.5);
    pointLightSun.position.set(0, 300, 200);
    scene.add(pointLightSun);

    // --- Core 3D Crystalline Prism & Gyroscope Group ---
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // 1. Inner Crystalline Icosahedron
    const innerGeo = new THREE.IcosahedronGeometry(75, 1);
    const innerMat = new THREE.MeshPhysicalMaterial({
      color: isDark ? 0x0a1428 : 0xffffff,
      roughness: 0.15,
      metalness: 0.6,
      transmission: isDark ? 0.3 : 0.7,
      ior: 1.5,
      transparent: true,
      opacity: isDark ? 0.85 : 0.6,
      reflectivity: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerCore);

    // 2. Wireframe Geometric Cage
    const wireGeo = new THREE.IcosahedronGeometry(84, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x00f0ff : 0x2563eb,
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.5 : 0.28,
    });
    const wireCore = new THREE.Mesh(wireGeo, wireMat);
    coreGroup.add(wireCore);

    // 3. Orbiting Gyroscopic Titanium Rings
    const ringGeo1 = new THREE.TorusGeometry(125, 1.2, 16, 100);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: isDark ? 0x00f0ff : 0x0284c7,
      transparent: true,
      opacity: isDark ? 0.6 : 0.45,
      wireframe: true,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 3;
    coreGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(150, 1.2, 16, 100);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: isDark ? 0x8b5cf6 : 0x7c3aed,
      transparent: true,
      opacity: isDark ? 0.5 : 0.4,
      wireframe: true,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.y = Math.PI / 4;
    coreGroup.add(ring2);

    const ringGeo3 = new THREE.TorusGeometry(175, 1, 16, 100);
    const ringMat3 = new THREE.MeshBasicMaterial({
      color: isDark ? 0x10b981 : 0x059669,
      transparent: true,
      opacity: isDark ? 0.35 : 0.3,
      wireframe: true,
    });
    const ring3 = new THREE.Mesh(ringGeo3, ringMat3);
    ring3.rotation.z = Math.PI / 6;
    coreGroup.add(ring3);

    // --- Floating Stardust Particles ---
    const PARTICLE_COUNT = 900;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(PARTICLE_COUNT * 3);
    const particleColors = new Float32Array(PARTICLE_COUNT * 3);

    const col1 = new THREE.Color(isDark ? 0x00f0ff : 0x2563eb);
    const col2 = new THREE.Color(isDark ? 0x8b5cf6 : 0x7c3aed);
    const col3 = new THREE.Color(isDark ? 0x10b981 : 0x0284c7);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const radius = 250 + Math.random() * 850;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = radius * Math.cos(phi);

      const mixed = Math.random();
      const col = mixed < 0.55 ? col1 : (mixed < 0.85 ? col2 : col3);
      particleColors[i * 3] = col.r;
      particleColors[i * 3 + 1] = col.g;
      particleColors[i * 3 + 2] = col.b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: isDark ? 2.8 : 2.2,
      vertexColors: true,
      transparent: true,
      opacity: isDark ? 0.75 : 0.5,
      blending: isDark ? THREE.AdditiveBlending : THREE.NormalBlending,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // --- Mouse Parallax & Scroll Interpolation ---
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const onMouseMove = (e) => {
      targetMouseX = (e.clientX - window.innerWidth / 2) * 0.35;
      targetMouseY = (e.clientY - window.innerHeight / 2) * 0.35;
    };
    window.addEventListener('mousemove', onMouseMove);

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    // --- Animation Loop ---
    let frameId;
    let clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      const scrollY = window.scrollY || window.pageYOffset;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const scrollFraction = Math.min(1, Math.max(0, scrollY / maxScroll));

      // Continuous 3D Core Rotation + Scroll Warp
      coreGroup.rotation.y = elapsed * 0.22 + scrollFraction * Math.PI * 4;
      coreGroup.rotation.x = elapsed * 0.16 + mouseY * 0.001;
      coreGroup.rotation.z = Math.sin(elapsed * 0.1) * 0.15 + mouseX * 0.001;

      // Position path across chapters
      const targetCoreX = Math.sin(scrollFraction * Math.PI * 3) * 140 + mouseX * 0.1;
      const targetCoreY = -scrollFraction * 200 + Math.cos(elapsed * 0.5) * 15 - mouseY * 0.1;
      const targetCoreZ = -scrollFraction * 280 + Math.sin(scrollFraction * Math.PI * 2) * 80;

      coreGroup.position.x += (targetCoreX - coreGroup.position.x) * 0.06;
      coreGroup.position.y += (targetCoreY - coreGroup.position.y) * 0.06;
      coreGroup.position.z += (targetCoreZ - coreGroup.position.z) * 0.06;

      // Pulse
      const pulseScale = 1 + Math.sin(elapsed * 1.5) * 0.035 + scrollFraction * 0.25;
      coreGroup.scale.set(pulseScale, pulseScale, pulseScale);

      ring1.rotation.z += 0.012;
      ring1.rotation.x += 0.008;
      ring2.rotation.y -= 0.014;
      ring3.rotation.x += 0.01;

      particles.rotation.y = elapsed * 0.025 + scrollFraction * 1.2;

      camera.position.x = mouseX * 0.15;
      camera.position.y = -mouseY * 0.15;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [isDark]);

  return (
    <div 
      ref={mountRef} 
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
}
