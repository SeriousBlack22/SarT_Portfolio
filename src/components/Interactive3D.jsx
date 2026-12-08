import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Top glowing scroll progress bar
 */
export function ScrollProgressBar({ barClass = 'from-indigo-500 via-cyan-400 to-indigo-400' }) {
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
    <div className="fixed top-0 left-0 right-0 h-[2.5px] z-50 bg-transparent pointer-events-none">
      <div
        className={`h-full bg-gradient-to-r ${barClass} transition-[width] duration-75`}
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
      { threshold: 0.06 }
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
        transitionDuration: '700ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'} ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Borderless 3D Morphing Neural Torus-Knot + Particle Field (Three.js)
 * Floats seamlessly in the Hero without any rectangle box.
 */
export function EditorialHero3D({ className = '', primaryHex = 0x6366f1, secondaryHex = 0x22d3ee }) {
  const mountRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const hoverRef = useRef(false);
  const colorsRef = useRef({ primaryHex, secondaryHex });

  useEffect(() => {
    colorsRef.current = { primaryHex, secondaryHex };
  }, [primaryHex, secondaryHex]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = 5.6;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 3-Point Studio Lighting for sleek metallic-emerald 3D depth
    const ambient = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0x34d399, 2.4);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xfbbf24, 3.2, 18);
    rimLight.position.set(-4, -3, 3);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0x6ee7b7, 1.1);
    fillLight.position.set(0, -4, 4);
    scene.add(fillLight);

    const group = new THREE.Group();
    scene.add(group);

    // Refined 3-Piece Rounded "sarT" S-Logo Sculpture
    const extrudeSettings = {
      depth: 0.44,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.06,
      bevelSegments: 4,
      curveSegments: 20,
    };

    // 1. Top sleek hook with smooth rounded inner & outer curves
    const topShape = new THREE.Shape();
    topShape.moveTo(-1.28, 0.24);
    topShape.lineTo(-0.42, 1.38);
    topShape.quadraticCurveTo(-0.30, 1.52, -0.10, 1.52);
    topShape.lineTo(1.12, 1.52);
    topShape.quadraticCurveTo(1.24, 1.52, 1.24, 1.40);
    topShape.lineTo(1.24, 0.80);
    topShape.quadraticCurveTo(1.24, 0.68, 1.12, 0.68);
    topShape.lineTo(0.18, 0.68);
    topShape.quadraticCurveTo(-0.14, 0.68, -0.34, 0.42);
    topShape.lineTo(-0.56, 0.14);
    topShape.quadraticCurveTo(-0.64, 0.04, -0.78, 0.04);
    topShape.lineTo(-1.18, 0.04);
    topShape.quadraticCurveTo(-1.34, 0.04, -1.28, 0.24);

    // 2. Center floating diamond with crisp rounded corners
    const midShape = new THREE.Shape();
    midShape.moveTo(-0.74, -0.22);
    midShape.lineTo(-0.22, 0.28);
    midShape.quadraticCurveTo(-0.14, 0.36, -0.02, 0.36);
    midShape.lineTo(0.68, 0.36);
    midShape.quadraticCurveTo(0.80, 0.36, 0.72, 0.22);
    midShape.lineTo(0.22, -0.28);
    midShape.quadraticCurveTo(0.14, -0.36, 0.02, -0.36);
    midShape.lineTo(-0.68, -0.36);
    midShape.quadraticCurveTo(-0.80, -0.36, -0.74, -0.22);

    // 3. Bottom mirrored hook
    const botShape = new THREE.Shape();
    botShape.moveTo(1.28, -0.24);
    botShape.lineTo(0.42, -1.38);
    botShape.quadraticCurveTo(0.30, -1.52, 0.10, -1.52);
    botShape.lineTo(-1.12, -1.52);
    botShape.quadraticCurveTo(-1.24, -1.52, -1.24, -1.40);
    botShape.lineTo(-1.24, -0.80);
    botShape.quadraticCurveTo(-1.24, -0.68, -1.12, -0.68);
    botShape.lineTo(-0.18, -0.68);
    botShape.quadraticCurveTo(0.14, -0.68, 0.34, -0.42);
    botShape.lineTo(0.56, -0.14);
    botShape.quadraticCurveTo(0.64, -0.04, 0.78, -0.04);
    botShape.lineTo(1.18, -0.04);
    botShape.quadraticCurveTo(1.34, -0.04, 1.28, -0.24);

    // Holographic Wireframe Materials (hollow, laser-clean edges, zero opaque body)
    const ghostMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.05,
    });
    const midGhostMat = new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.06,
    });
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0.9,
    });
    const midEdgeMat = new THREE.LineBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.95,
    });

    const sGroup = new THREE.Group();
    [topShape, botShape].forEach((shape) => {
      const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
      geo.translate(0, 0, -0.22);
      sGroup.add(new THREE.Mesh(geo, ghostMat));
      sGroup.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 8), edgeMat));
    });

    const midGeo = new THREE.ExtrudeGeometry(midShape, extrudeSettings);
    midGeo.translate(0, 0, -0.22);
    sGroup.add(new THREE.Mesh(midGeo, midGhostMat));
    sGroup.add(new THREE.LineSegments(new THREE.EdgesGeometry(midGeo, 8), midEdgeMat));

    group.add(sGroup);

    // 260 Floating neural particles
    const count = 260;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.7 + Math.random() * 1.4;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const ptsGeo = new THREE.BufferGeometry();
    ptsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const ptsMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.045,
      transparent: true,
      opacity: 0.85,
    });
    const points = new THREE.Points(ptsGeo, ptsMat);
    group.add(points);

    let animId;
    let currentScale = 1;
    let time = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      time += 0.01;
      const isHover = hoverRef.current;
      const speed = isHover ? 0.016 : 0.0045;
      const scrollOffset = (window.scrollY || 0) * 0.0015;

      sGroup.rotation.y += speed;
      sGroup.rotation.x = Math.sin(time * 0.8) * 0.18;
      points.rotation.y += speed * 0.4;

      const targetScale = isHover ? 1.12 : 1 + Math.sin(time * 1.5) * 0.03;
      currentScale += (targetScale - currentScale) * 0.07;
      group.scale.setScalar(currentScale);

      group.rotation.x += (pointerRef.current.y * 0.55 + scrollOffset * 0.35 - group.rotation.x) * 0.06;
      group.rotation.y += (pointerRef.current.x * 0.55 + scrollOffset * 0.5 - group.rotation.y) * 0.06;

      edgeMat.color.setHex(isHover ? colorsRef.current.secondaryHex : 0x34d399);
      midEdgeMat.color.setHex(isHover ? 0x34d399 : colorsRef.current.secondaryHex);
      ghostMat.opacity = isHover ? 0.1 : 0.04;
      midGhostMat.opacity = isHover ? 0.12 : 0.05;
      ptsMat.color.setHex(colorsRef.current.secondaryHex);

      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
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
      onMouseEnter={() => { hoverRef.current = true; }}
      onMouseLeave={() => { hoverRef.current = false; pointerRef.current = { x: 0, y: 0 }; }}
      onMouseMove={(e) => updatePointer(e.clientX, e.clientY)}
      onTouchStart={() => { hoverRef.current = true; }}
      onTouchMove={(e) => {
        if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }}
      onTouchEnd={() => { hoverRef.current = false; pointerRef.current = { x: 0, y: 0 }; }}
      className={`relative cursor-grab active:cursor-grabbing select-none touch-pan-y ${className}`}
    >
      <div ref={mountRef} className="w-full h-full" />
    </div>
  );
}

/**
 * Subtle Emerald-Gold Cursor Ring & Glow Aura (Desktop only)
 */
export function CursorAura() {
  const ringRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let hoveringInteractive = false;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      const target = e.target;
      hoveringInteractive = !!(target && target.closest && target.closest('a, button, input, textarea'));
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    let animId;
    const tick = () => {
      animId = requestAnimationFrame(tick);
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;

      if (ringRef.current) {
        const scale = hoveringInteractive ? 1.65 : 1;
        ringRef.current.style.transform = `translate3d(${rx - 16}px, ${ry - 16}px, 0) scale(${scale})`;
        ringRef.current.style.borderColor = hoveringInteractive
          ? 'rgba(251, 191, 36, 0.75)'
          : 'rgba(52, 211, 153, 0.55)';
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${rx - 140}px, ${ry - 140}px, 0)`;
      }
    };
    tick();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <div className="hidden lg:block pointer-events-none fixed inset-0 z-50 overflow-hidden">
      <div
        ref={glowRef}
        className="w-[280px] h-[280px] rounded-full opacity-35"
        style={{
          background: 'radial-gradient(circle, rgba(16,185,129,0.22) 0%, rgba(251,191,36,0.08) 45%, transparent 70%)',
        }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border transition-[border-color] duration-200"
      />
    </div>
  );
}

/**
 * Scroll-Linked 3D Ambient Emerald/Gold Particles across the full page
 */
export function ScrollAmbientParticles() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    const count = 95;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const emerald = new THREE.Color(0x34d399);
    const amber = new THREE.Color(0xfbbf24);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      const c = i % 4 === 0 ? amber : emerald;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.065,
      vertexColors: true,
      transparent: true,
      opacity: 0.48,
    });

    const pts = new THREE.Points(geo, mat);
    scene.add(pts);

    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const scrollY = window.scrollY || 0;
      pts.rotation.y += 0.0008;
      pts.rotation.x = scrollY * 0.00045;
      pts.position.y = -(scrollY * 0.0012) % 3;
      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="fixed inset-0 pointer-events-none z-0 opacity-70" />;
}
