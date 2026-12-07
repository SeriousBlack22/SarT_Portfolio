import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Top glowing scroll progress bar
 */
export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-transparent pointer-events-none">
      <div
        className="h-full bg-gradient-to-r from-blue-600 via-cyan-400 to-indigo-600 transition-[width] duration-75"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

/**
 * Cinematic scroll-triggered reveal wrapper
 */
export function RevealSection({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transitionProperty: 'opacity, transform',
        transitionDuration: '650ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`${visible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-[0.98]'} ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * 3D Perspective Tilt Card with dynamic cursor-tracking spotlight sheen
 */
export function Tilt3DCard({ children, className = '', glowColor = 'rgba(37, 99, 235, 0.14)' }) {
  const cardRef = useRef(null);
  const [style, setStyle] = useState({
    transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
  });
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = (x / rect.width) * 100;
    const py = (y / rect.height) * 100;

    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 8;
    const rotateX = -((y - rect.height / 2) / (rect.height / 2)) * 8;

    setStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`,
    });
    setSpotlight({ x: px, y: py, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
    });
    setSpotlight((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        ...style,
        transformStyle: 'preserve-3d',
        transition: 'transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 220ms ease',
      }}
      className={`relative w-full overflow-hidden active:scale-[0.99] ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 z-0"
        style={{
          opacity: spotlight.opacity,
          background: `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, ${glowColor}, transparent 60%)`,
        }}
      />
      <div className="relative z-10 h-full flex flex-col justify-between" style={{ transform: 'translateZ(18px)' }}>
        {children}
      </div>
    </div>
  );
}

/**
 * Interactive 3D Neural / AI Core using Three.js
 * Supports both desktop mouse hover AND mobile touch drag + scroll parallax!
 */
export function Neural3DOrb({ className = '', showBadge = true }) {
  const mountRef = useRef(null);
  const hoverRef = useRef(false);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 260;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 4.5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Outer wireframe icosahedron
    const icoGeo = new THREE.IcosahedronGeometry(1.38, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      wireframe: true,
      transparent: true,
      opacity: 0.48,
    });
    const wireMesh = new THREE.Mesh(icoGeo, wireMat);
    group.add(wireMesh);

    // Inner glowing core
    const coreGeo = new THREE.IcosahedronGeometry(0.7, 2);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x6366f1,
      wireframe: true,
      transparent: true,
      opacity: 0.72,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // Orbiting neural particle ring
    const particleCount = 180;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.55 + Math.random() * 0.7;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const ptsGeo = new THREE.BufferGeometry();
    ptsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const ptsMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.06,
      transparent: true,
      opacity: 0.92,
    });
    const points = new THREE.Points(ptsGeo, ptsMat);
    group.add(points);

    let animId;
    let currentScale = 1;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const isHover = hoverRef.current;
      const speed = isHover ? 0.02 : 0.005;
      const scrollSpin = (window.scrollY || 0) * 0.0012;

      wireMesh.rotation.y += speed;
      wireMesh.rotation.x += speed * 0.6;
      coreMesh.rotation.y -= speed * 1.4;
      coreMesh.rotation.z += speed * 0.8;
      points.rotation.y += speed * 0.7;

      const targetScale = isHover ? 1.18 : 1.0;
      currentScale += (targetScale - currentScale) * 0.08;
      group.scale.setScalar(currentScale);

      group.rotation.x += (pointerRef.current.y * 0.5 + scrollSpin * 0.3 - group.rotation.x) * 0.06;
      group.rotation.y += (pointerRef.current.x * 0.5 + scrollSpin * 0.5 - group.rotation.y) * 0.06;

      wireMat.color.setHex(isHover ? 0x22d3ee : 0x3b82f6);
      wireMat.opacity = isHover ? 0.82 : 0.45;

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 360;
      const h = container.clientHeight || 260;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const updatePointer = (clientX, clientY) => {
    const rect = mountRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerRef.current = {
      x: ((clientX - rect.left) / rect.width) * 2 - 1,
      y: -(((clientY - rect.top) / rect.height) * 2 - 1),
    };
  };

  return (
    <div
      onMouseEnter={() => { hoverRef.current = true; setHovered(true); }}
      onMouseLeave={() => { hoverRef.current = false; setHovered(false); pointerRef.current = { x: 0, y: 0 }; }}
      onMouseMove={(e) => updatePointer(e.clientX, e.clientY)}
      onTouchStart={() => { hoverRef.current = true; setHovered(true); }}
      onTouchMove={(e) => {
        if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }}
      onTouchEnd={() => { hoverRef.current = false; setHovered(false); pointerRef.current = { x: 0, y: 0 }; }}
      className={`relative cursor-pointer select-none touch-pan-y ${className}`}
    >
      <div ref={mountRef} className="w-full h-full" />
      {showBadge && (
        <div className="pointer-events-none absolute bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 rounded-full bg-slate-900/85 border border-slate-700 text-[10px] font-semibold text-cyan-300 backdrop-blur-sm transition-all">
          {hovered ? '⚡ Neural Core Activated' : 'Touch or hover 3D AI Core'}
        </div>
      )}
    </div>
  );
}
