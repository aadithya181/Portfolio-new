import React, { useEffect, useRef } from 'react';

interface WebNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  ox: number;
  oy: number;
  r: number;
  alpha: number;
  colorIdx: number;
}

export const ParticleCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = window.innerWidth;
    let H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;

    let mouse = {
      x: -1000,
      y: -1000,
      radius: 260,
      isDown: false,
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseDown = () => {
      mouse.isDown = true;
    };

    const handleMouseUp = () => {
      mouse.isDown = false;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
      mouse.isDown = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);

    const count = Math.min(85, Math.floor((W * H) / 12000));
    const nodes: WebNode[] = Array.from({ length: count }, (_, i) => {
      const x = Math.random() * W;
      const y = Math.random() * H;
      return {
        x,
        y,
        ox: x,
        oy: y,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        r: Math.random() * 3 + 1.2,
        alpha: Math.random() * 0.5 + 0.2,
        colorIdx: i % 3,
      };
    });

    const webColors = [
      [27, 94, 247],   // Royal Electric Blue
      [14, 165, 233],  // Cyan Web
      [239, 68, 68],   // Spider-Man Crimson Red
    ];

    let animId: number;

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      // 1. Interactive Spider-Man Cursor Web Connections
      nodes.forEach((n) => {
        const dx = mouse.x - n.x;
        const dy = mouse.y - n.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          const pullMult = mouse.isDown ? 12 : 4;

          // Pull web nodes towards cursor (Elastic Web Physics)
          n.x += (dx / dist) * force * pullMult * 0.15;
          n.y += (dy / dist) * force * pullMult * 0.15;

          // Shoot glowing Spider Web Line to Cursor
          ctx.beginPath();
          ctx.strokeStyle = mouse.isDown
            ? `rgba(239, 68, 68, ${0.7 * force})`
            : `rgba(27, 94, 247, ${0.45 * force})`;
          ctx.lineWidth = mouse.isDown ? 1.8 : 1.1;

          // Slightly curved web strand
          const midX = (n.x + mouse.x) / 2 + (Math.sin(dist) * 8);
          const midY = (n.y + mouse.y) / 2 + (Math.cos(dist) * 8);

          ctx.moveTo(n.x, n.y);
          ctx.quadraticCurveTo(midX, midY, mouse.x, mouse.y);
          ctx.stroke();

          // Draw small web joint glow at contact point
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + 1.5, 0, Math.PI * 2);
          ctx.fillStyle = mouse.isDown ? 'rgba(239, 68, 68, 0.8)' : 'rgba(27, 94, 247, 0.6)';
          ctx.fill();
        }
      });

      // 2. Interconnected Web Mesh Lines Between Nodes
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 140) {
            ctx.beginPath();
            const opacity = 0.22 * (1 - dist / 140);
            ctx.strokeStyle = `rgba(27, 94, 247, ${opacity})`;
            ctx.lineWidth = 0.8;
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // 3. Draw Web Node Particles
      nodes.forEach((n) => {
        // Natural drift
        n.x += n.vx;
        n.y += n.vy;

        // Elastic return to origin
        n.vx += (n.ox - n.x) * 0.0005;
        n.vy += (n.oy - n.y) * 0.0005;

        // Screen boundary bounce
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;

        const [r, g, b] = webColors[n.colorIdx];
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r},${g},${b},${n.alpha})`;
        ctx.shadowColor = `rgba(${r},${g},${b},0.6)`;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animId = requestAnimationFrame(draw);
    };

    draw();

    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W;
      canvas.height = H;
    };
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return <canvas ref={canvasRef} id="particles-canvas" style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }} />;
};
