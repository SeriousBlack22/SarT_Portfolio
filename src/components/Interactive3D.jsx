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
export function EditorialHero3D({ className = '', primaryHex = 0x10b981, secondaryHex = 0xfbbf24 }) {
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
    camera.position.z = 5.4;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    let animId;
    let currentScale = 1;
    let time = 0;

    // Shared ambient drifting particles
    const ambCount = 160;
    const ambPos = new Float32Array(ambCount * 3);
    for (let i = 0; i < ambCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.9 + Math.random() * 1.4;
      ambPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      ambPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      ambPos[i * 3 + 2] = r * Math.cos(phi);
    }
    const ambGeo = new THREE.BufferGeometry();
    ambGeo.setAttribute('position', new THREE.BufferAttribute(ambPos, 3));
    const ambMat = new THREE.PointsMaterial({
      color: colorsRef.current.secondaryHex,
      size: 0.04,
      transparent: true,
      opacity: 0.75,
    });
    const ambPoints = new THREE.Points(ambGeo, ambMat);
    group.add(ambPoints);

    // 3D Particle Sculpture sampled directly from /logo-icon.png
    let logoPoints = null;
    let basePositions = null;
    let randomOffsets = null;
    let hoverMix = 0;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = '/logo-icon.png';
    img.onload = () => {
      const c = document.createElement('canvas');
      const size = 140;
      c.width = size;
      c.height = size;
      const ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0, size, size);
      const data = ctx.getImageData(0, 0, size, size).data;

      const pts = [];
      const cols = [];
      const emerald = new THREE.Color(0x34d399);
      const gold = new THREE.Color(0xfbbf24);

      for (let y = 0; y < size; y += 2) {
        for (let x = 0; x < size; x += 2) {
          const idx = (y * size + x) * 4;
          if (data[idx + 3] > 120) {
            const px = ((x / size) - 0.5) * 3.1;
            const py = -((y / size) - 0.5) * 3.1;
            for (const zLayer of [-0.18, 0, 0.18]) {
              pts.push(px, py, zLayer + (Math.random() - 0.5) * 0.06);
              const isMid = py > -0.45 && py < 0.45;
              const col = isMid ? gold : emerald;
              cols.push(col.r, col.g, col.b);
            }
          }
        }
      }

      basePositions = new Float32Array(pts);
      randomOffsets = new Float32Array(pts.length);
      for (let i = 0; i < pts.length; i++) {
        randomOffsets[i] = (Math.random() - 0.5) * 1.4;
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pts), 3));
      geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(cols), 3));

      const mat = new THREE.PointsMaterial({
        size: 0.048,
        vertexColors: true,
        transparent: true,
        opacity: 0.92,
      });

      logoPoints = new THREE.Points(geo, mat);
      group.add(logoPoints);
    };

    const animate = () => {
      animId = requestAnimationFrame(animate);
      time += 0.016;
      const isHover = hoverRef.current;
      const scrollOffset = (window.scrollY || 0) * 0.0015;

      if (logoPoints && basePositions) {
        hoverMix += ((isHover ? 1 : 0) - hoverMix) * 0.08;
        const posArr = logoPoints.geometry.attributes.position.array;
        for (let i = 0; i < posArr.length; i += 3) {
          const wave = Math.sin(time * 2.2 + basePositions[i] * 2.0) * 0.035;
          posArr[i] = basePositions[i] + randomOffsets[i] * hoverMix * 0.45;
          posArr[i + 1] = basePositions[i + 1] + randomOffsets[i + 1] * hoverMix * 0.45;
          posArr[i + 2] = basePositions[i + 2] + wave + randomOffsets[i + 2] * hoverMix * 0.9;
        }
        logoPoints.geometry.attributes.position.needsUpdate = true;
        logoPoints.rotation.y = Math.sin(time * 0.7) * 0.35;
      }
      ambPoints.rotation.y += isHover ? 0.008 : 0.0025;

      const targetScale = isHover ? 1.08 : 1 + Math.sin(time * 1.5) * 0.025;
      currentScale += (targetScale - currentScale) * 0.07;
      group.scale.setScalar(currentScale);

      group.rotation.x += (pointerRef.current.y * 0.45 + scrollOffset * 0.25 - group.rotation.x) * 0.06;
      group.rotation.y += (pointerRef.current.x * 0.45 + scrollOffset * 0.4 - group.rotation.y) * 0.06;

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
