import { useEffect, useRef } from 'react';
import { useQuest } from '../../context/QuestContext';

interface PixelFlake {
    x: number;
    y: number;
    size: number;
    speedY: number;
    driftX: number;
    alpha: number;
    phase: number;
}

export function SnowCanvas() {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const { blizzardMode } = useQuest();
    const blizzardRef = useRef(blizzardMode);

    useEffect(() => {
        blizzardRef.current = blizzardMode;
    }, [blizzardMode]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let animationId = 0;
        let width = window.innerWidth;
        let height = window.innerHeight;

        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        };
        resize();

        const isMobile = width < 768;
        const count = prefersReduced ? 28 : isMobile ? 65 : 130;

        const flakes: PixelFlake[] = Array.from({ length: count }, (_, idx) => {
            const layer = idx % 3; // 0 = fondo, 1 = medio, 2 = frente
            const sizes = [2, 3, 5];
            const speeds = [0.45, 0.9, 1.55];
            const alphas = [0.4, 0.7, 0.95];

            return {
                x: Math.random() * width,
                y: Math.random() * height,
                size: sizes[layer],
                speedY: speeds[layer] + Math.random() * 0.35,
                driftX: (Math.random() - 0.5) * 0.4,
                alpha: alphas[layer],
                phase: Math.random() * Math.PI * 2,
            };
        });

        let tick = 0;

        const render = () => {
            ctx.clearRect(0, 0, width, height);
            tick += 0.015;
            const storm = blizzardRef.current;
            const windMultiplier = storm ? 3.2 : 1;
            const speedMultiplier = storm ? 2.1 : 1;

            for (let i = 0; i < flakes.length; i++) {
                const f = flakes[i];
                f.y += f.speedY * speedMultiplier;
                f.x += (f.driftX + Math.sin(tick + f.phase) * 0.35) * windMultiplier;
                if (storm) f.x += 1.6;

                if (f.y > height + f.size) {
                    f.y = -f.size;
                    f.x = Math.random() * width;
                }
                if (f.x > width + f.size) f.x = -f.size;
                if (f.x < -f.size) f.x = width + f.size;

                ctx.fillStyle = f.size === 5 ? `rgba(244, 247, 251, ${f.alpha})` : `rgba(168, 230, 255, ${f.alpha})`;
                // Coordenadas redondeadas para mantener estética pixel art nítida
                ctx.fillRect(Math.round(f.x), Math.round(f.y), f.size, f.size);
            }

            animationId = window.requestAnimationFrame(render);
        };

        animationId = window.requestAnimationFrame(render);
        window.addEventListener('resize', resize, { passive: true });

        return () => {
            window.cancelAnimationFrame(animationId);
            window.removeEventListener('resize', resize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pixel-art pointer-events-none fixed inset-0 z-20 h-full w-full"
        />
    );
}