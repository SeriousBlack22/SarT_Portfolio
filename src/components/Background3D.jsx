import React, { useEffect, useRef } from 'react';

export default function Background3D() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Mouse coordinates with smoothing
    const mouse = { x: width / 2, y: height / 2, targetX: width / 2, targetY: height / 2 };

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Generate 3D Star & Node Mesh
    const NODE_COUNT = Math.min(65, Math.floor(width / 22));
    const nodes = [];

    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: (Math.random() - 0.5) * width * 1.5,
        y: (Math.random() - 0.5) * height * 1.5,
        z: Math.random() * 800 + 200,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        vz: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1.2,
        color: Math.random() > 0.4 ? '#00f0ff' : '#8b5cf6',
        pulse: Math.random() * Math.PI * 2,
      });
    }

    // Packet pulses traveling along edges
    const packets = [];
    const createPacket = (fromNode, toNode) => {
      packets.push({
        from: fromNode,
        to: toNode,
        progress: 0,
        speed: 0.02 + Math.random() * 0.02,
        color: fromNode.color,
      });
    };

    let tick = 0;

    const render = () => {
      tick++;
      // Smooth mouse follow
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      const tiltX = (mouse.x - width / 2) * 0.15;
      const tiltY = (mouse.y - height / 2) * 0.15;

      ctx.clearRect(0, 0, width, height);

      // Depth perspective projection helper
      const fov = 400;

      // Update and project nodes
      const projected = [];
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        n.z += n.vz;

        // Wrap around bounds
        if (n.z < 100) n.z = 1000;
        if (n.z > 1000) n.z = 100;
        if (n.x < -width) n.x = width;
        if (n.x > width) n.x = -width;
        if (n.y < -height) n.y = height;
        if (n.y > height) n.y = -height;

        // Apply mouse tilt
        const px = n.x - tiltX;
        const py = n.y - tiltY;
        const scale = fov / (fov + n.z);

        const screenX = width / 2 + px * scale;
        const screenY = height / 2 + py * scale;

        projected.push({
          node: n,
          sx: screenX,
          sy: screenY,
          scale,
          alpha: Math.min(1, Math.max(0.1, (1000 - n.z) / 900)),
        });
      }

      // Draw connection lines between nearby nodes
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const p1 = projected[i];
          const p2 = projected[j];
          const dx = p1.sx - p2.sx;
          const dy = p1.sy - p2.sy;
          const dist = Math.sqrt(dx * dx + dy * dy);

          const maxDist = 130 * Math.min(p1.scale, p2.scale);
          if (dist < maxDist) {
            const lineAlpha = (1 - dist / maxDist) * 0.22 * Math.min(p1.alpha, p2.alpha);
            ctx.beginPath();
            ctx.moveTo(p1.sx, p1.sy);
            ctx.lineTo(p2.sx, p2.sy);
            ctx.strokeStyle = `rgba(0, 240, 255, ${lineAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();

            // Randomly trigger packet transmission
            if (tick % 180 === 0 && Math.random() < 0.05 && packets.length < 15) {
              createPacket(p1, p2);
            }
          }
        }
      }

      // Draw traveling telemetry packets
      for (let i = packets.length - 1; i >= 0; i--) {
        const p = packets[i];
        p.progress += p.speed;
        if (p.progress >= 1) {
          packets.splice(i, 1);
          continue;
        }

        const curX = p.from.sx + (p.to.sx - p.from.sx) * p.progress;
        const curY = p.from.sy + (p.to.sy - p.from.sy) * p.progress;

        ctx.beginPath();
        ctx.arc(curX, curY, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#00f0ff';
        ctx.shadowColor = '#00f0ff';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Draw nodes
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const pulse = Math.sin(tick * 0.03 + p.node.pulse) * 0.5 + 1;
        const r = Math.max(1, p.node.size * p.scale * pulse);

        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
        ctx.fillStyle = p.node.color === '#00f0ff' 
          ? `rgba(0, 240, 255, ${p.alpha * 0.85})` 
          : `rgba(139, 92, 246, ${p.alpha * 0.85})`;
        ctx.shadowColor = p.node.color;
        ctx.shadowBlur = 10 * p.scale;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      {/* Ambient gradient glows */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyber-cyan/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-40 w-[30rem] h-[30rem] bg-cyber-violet/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 left-1/3 w-[32rem] h-[32rem] bg-cyber-cyan/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 cyber-grid-bg opacity-30 pointer-events-none" />
    </div>
  );
}
