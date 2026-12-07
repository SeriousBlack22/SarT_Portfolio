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
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 5.4;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Primary 3D TorusKnot Wireframe (Sculptural AI neural core)
    const knotGeo = new THREE.TorusKnotGeometry(1.25, 0.38, 120, 18);
    const knotMat = new THREE.MeshBasicMaterial({
      color: 0x6366f1,
      wireframe: true,
      transparent: true,
      opacity: 0.38,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    group.add(knotMesh);

    // Inner glowing icosahedron core
    const innerGeo = new THREE.IcosahedronGeometry(0.65, 1);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.65,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    group.add(innerMesh);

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

      knotMesh.rotation.y += speed;
      knotMesh.rotation.x += speed * 0.5;
      innerMesh.rotation.y -= speed * 1.5;
      innerMesh.rotation.z += speed * 0.8;
      points.rotation.y += speed * 0.4;

      const targetScale = isHover ? 1.12 : 1 + Math.sin(time * 1.5) * 0.03;
      currentScale += (targetScale - currentScale) * 0.07;
      group.scale.setScalar(currentScale);

      group.rotation.x += (pointerRef.current.y * 0.55 + scrollOffset * 0.35 - group.rotation.x) * 0.06;
      group.rotation.y += (pointerRef.current.x * 0.55 + scrollOffset * 0.5 - group.rotation.y) * 0.06;

      knotMat.color.setHex(isHover ? colorsRef.current.secondaryHex : colorsRef.current.primaryHex);
      innerMat.color.setHex(colorsRef.current.secondaryHex);
      ptsMat.color.setHex(colorsRef.current.secondaryHex);
      knotMat.opacity = isHover ? 0.65 : 0.42;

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
