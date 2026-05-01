import { useEffect, useRef } from 'react';

interface Diamond {
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  rotation: number;
  rotationSpeed: number;
  drift: number;
}

export default function DiamondCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const diamonds = useRef<Diamond[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const COUNT = 28;

    const createDiamond = (startAtTop = false): Diamond => ({
      x: Math.random() * window.innerWidth,
      y: startAtTop ? -20 : Math.random() * window.innerHeight,
      size: 3 + Math.random() * 6,
      speed: 0.3 + Math.random() * 0.5,
      opacity: 0.08 + Math.random() * 0.22,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.008,
      drift: (Math.random() - 0.5) * 0.3,
    });

    diamonds.current = Array.from({ length: COUNT }, () => createDiamond(false));

    const drawDiamond = (d: Diamond) => {
      ctx.save();
      ctx.translate(d.x, d.y);
      ctx.rotate(d.rotation);
      ctx.globalAlpha = d.opacity;

      // Diamond shape
      const s = d.size;
      ctx.beginPath();
      ctx.moveTo(0, -s * 1.4);
      ctx.lineTo(s, 0);
      ctx.lineTo(0, s * 1.4);
      ctx.lineTo(-s, 0);
      ctx.closePath();

      // Gradient fill
      const grad = ctx.createLinearGradient(-s, -s * 1.4, s, s * 1.4);
      grad.addColorStop(0, 'rgba(255,255,255,0.9)');
      grad.addColorStop(0.3, 'rgba(201,169,110,0.8)');
      grad.addColorStop(0.6, 'rgba(232,213,163,0.9)');
      grad.addColorStop(1, 'rgba(201,169,110,0.5)');
      ctx.fillStyle = grad;
      ctx.fill();

      // Inner facet lines
      ctx.strokeStyle = 'rgba(255,255,255,0.3)';
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.moveTo(0, -s * 1.4);
      ctx.lineTo(0, s * 1.4);
      ctx.moveTo(-s, 0);
      ctx.lineTo(s, 0);
      ctx.stroke();

      // Sparkle highlight
      ctx.beginPath();
      ctx.arc(-s * 0.2, -s * 0.4, s * 0.25, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      ctx.fill();

      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      diamonds.current.forEach((d, i) => {
        d.y += d.speed;
        d.x += d.drift;
        d.rotation += d.rotationSpeed;

        if (d.y > canvas.height + 30) {
          diamonds.current[i] = createDiamond(true);
        }

        drawDiamond(d);
      });

      animRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="diamond-canvas"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}
