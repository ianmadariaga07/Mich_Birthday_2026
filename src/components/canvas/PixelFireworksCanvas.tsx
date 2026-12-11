import { useEffect, useRef } from 'react';

interface PixelFireworksCanvasProps {
    triggerKey: number;
}

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    targetX?: number;
    targetY?: number;
    color: string;
    size: number;
    life: number;
    maxLife: number;
    holdFrames: number;
    isShaped: boolean;
}

interface Rocket {
    x: number;
    y: number;
    targetY: number;
    vy: number;
    color: string;
    shape: 'michi' | 'cat' | 'heart' | 'burst';
    delay: number;
}

const MICHI_BITMAP = [
    '#...#.###..###.#..#.###',
    '##.##..#..#....#..#..#.',
    '#.#.#..#..#....####..#.',
    '#...#..#..#....#..#..#.',
    '#...#.###..###.#..#.###',
];

const CAT_BITMAP = [
    '..#.......#..',
    '.#P#.....#P#.',
    '.###.###.###.',
    '.#.........#.',
    '##.Y.....Y.##',
    '.#....P....#.',
    '##...###...##',
    '..#.......#..',
    '...#######...',
];

const HEART_BITMAP = [
    '..###...###..',
    '.#####.#####.',
    '#############',
    '#############',
    '.###########.',
    '..#########..',
    '...#######...',
    '....#####....',
    '.....###.....',
    '......#......',
];

export function PixelFireworksCanvas({ triggerKey }: PixelFireworksCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
        if (triggerKey <= 0) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = window.innerWidth;
        let height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;

        const handleResize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        };
        window.addEventListener('resize', handleResize, { passive: true });

        const particles: Particle[] = [];
        const rockets: Rocket[] = [
            {
                x: width * 0.5,
                y: height + 10,
                targetY: height * 0.27,
                vy: -11,
                color: '#ffe169',
                shape: 'michi',
                delay: 0,
            },
            {
                x: width * 0.24,
                y: height + 10,
                targetY: height * 0.34,
                vy: -10.5,
                color: '#a8e6ff',
                shape: 'cat',
                delay: 28,
            },
            {
                x: width * 0.76,
                y: height + 10,
                targetY: height * 0.33,
                vy: -10.8,
                color: '#ff4d6d',
                shape: 'heart',
                delay: 52,
            },
            {
                x: width * 0.36,
                y: height + 10,
                targetY: height * 0.22,
                vy: -11.5,
                color: '#52b788',
                shape: 'burst',
                delay: 76,
            },
            {
                x: width * 0.66,
                y: height + 10,
                targetY: height * 0.24,
                vy: -11.2,
                color: '#ffb703',
                shape: 'cat',
                delay: 98,
            },
            {
                x: width * 0.5,
                y: height + 10,
                targetY: height * 0.44,
                vy: -10.2,
                color: '#ff8fa3',
                shape: 'burst',
                delay: 122,
            },
        ];

        const spawnBitmapExplosion = (
            cx: number,
            cy: number,
            bitmap: string[],
            palette: Record<string, string>,
            spacing: number,
            holdFrames: number,
        ) => {
            const rows = bitmap.length;
            const cols = bitmap[0].length;
            const offsetX = (cols * spacing) / 2;
            const offsetY = (rows * spacing) / 2;

            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    const ch = bitmap[r][c];
                    if (ch === '.') continue;
                    const color = palette[ch] ?? '#ffe169';
                    const tx = cx + c * spacing - offsetX;
                    const ty = cy + r * spacing - offsetY;

                    particles.push({
                        x: cx,
                        y: cy,
                        vx: (tx - cx) * 0.12,
                        vy: (ty - cy) * 0.12,
                        targetX: tx,
                        targetY: ty,
                        color,
                        size: width < 640 ? 4 : 5,
                        life: 0,
                        maxLife: holdFrames + 75 + Math.random() * 25,
                        holdFrames,
                        isShaped: true,
                    });
                }
            }
        };

        const spawnBurstExplosion = (cx: number, cy: number) => {
            const colors = ['#ffb703', '#ff4d6d', '#4cc9f0', '#52b788', '#ffffff', '#ffe169'];
            const count = 42;
            for (let i = 0; i < count; i++) {
                const angle = (i / count) * Math.PI * 2 + Math.random() * 0.15;
                const speed = 2.2 + Math.random() * 4.6;
                particles.push({
                    x: cx,
                    y: cy,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    color: colors[i % colors.length],
                    size: 4,
                    life: 0,
                    maxLife: 70 + Math.random() * 30,
                    holdFrames: 0,
                    isShaped: false,
                });
            }
        };

        const explode = (rocket: Rocket) => {
            const isMobile = width < 640;
            if (rocket.shape === 'michi') {
                spawnBitmapExplosion(
                    rocket.x,
                    rocket.y,
                    MICHI_BITMAP,
                    { '#': '#ffe169' },
                    isMobile ? 9 : 14,
                    65,
                );
            } else if (rocket.shape === 'cat') {
                spawnBitmapExplosion(
                    rocket.x,
                    rocket.y,
                    CAT_BITMAP,
                    { '#': '#a8e6ff', Y: '#ffe169', P: '#ff8fa3' },
                    isMobile ? 8 : 11,
                    55,
                );
            } else if (rocket.shape === 'heart') {
                spawnBitmapExplosion(
                    rocket.x,
                    rocket.y,
                    HEART_BITMAP,
                    { '#': '#ff4d6d' },
                    isMobile ? 7 : 10,
                    50,
                );
            } else {
                spawnBurstExplosion(rocket.x, rocket.y);
            }
        };

        let frame = 0;
        let rafId = 0;

        const loop = () => {
            ctx.clearRect(0, 0, width, height);
            frame++;

            // 1. Mover y dibujar cohetes subiendo
            for (let i = rockets.length - 1; i >= 0; i--) {
                const r = rockets[i];
                if (frame < r.delay) continue;
                r.y += r.vy;

                // Estela pixelada del cohete
                ctx.fillStyle = r.color;
                ctx.fillRect(Math.round(r.x), Math.round(r.y), 4, 8);
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(Math.round(r.x + 1), Math.round(r.y + 8), 2, 6);

                if (r.y <= r.targetY) {
                    explode(r);
                    rockets.splice(i, 1);
                }
            }

            // 2. Actualizar y pintar partículas pixeladas
            for (let i = particles.length - 1; i >= 0; i--) {
                const p = particles[i];
                p.life++;

                if (p.life >= p.maxLife) {
                    particles.splice(i, 1);
                    continue;
                }

                if (p.isShaped && p.targetX !== undefined && p.targetY !== undefined) {
                    if (p.life < 16) {
                        p.x += (p.targetX - p.x) * 0.24;
                        p.y += (p.targetY - p.y) * 0.24;
                    } else if (p.life < 16 + p.holdFrames) {
                        // Sostiene la figura (MICHI / gatito / corazón) brillando en el cielo
                        p.x = p.targetX + (Math.random() - 0.5) * 0.9;
                        p.y = p.targetY + (Math.random() - 0.5) * 0.9;
                    } else {
                        // Se disuelve cayendo suavemente
                        p.vy = Math.min(2.2, (p.life - (16 + p.holdFrames)) * 0.06);
                        p.x += (Math.random() - 0.5) * 0.6;
                        p.y += p.vy;
                    }
                } else {
                    p.vx *= 0.97;
                    p.vy = p.vy * 0.97 + 0.07;
                    p.x += p.vx;
                    p.y += p.vy;
                }

                const fadeStart = p.maxLife * 0.68;
                const alpha =
                    p.life > fadeStart ? Math.max(0, 1 - (p.life - fadeStart) / (p.maxLife - fadeStart)) : 1;

                ctx.globalAlpha = alpha;
                // Parpadeo chispeante ocasional
                ctx.fillStyle = p.life % 11 === 0 ? '#ffffff' : p.color;
                ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
            }

            ctx.globalAlpha = 1;

            if (rockets.length > 0 || particles.length > 0) {
                rafId = window.requestAnimationFrame(loop);
            } else {
                ctx.clearRect(0, 0, width, height);
            }
        };

        rafId = window.requestAnimationFrame(loop);

        return () => {
            window.cancelAnimationFrame(rafId);
            window.removeEventListener('resize', handleResize);
        };
    }, [triggerKey]);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pixel-art pointer-events-none fixed inset-0 z-50 h-full w-full"
        />
    );
}