import { useEffect, useRef } from 'react';

// Matriz Bayer 4x4 normalizada (0..1) para dithering pixel art auténtico
const BAYER_4X4 = [
    0 / 16, 8 / 16, 2 / 16, 10 / 16,
    12 / 16, 4 / 16, 14 / 16, 6 / 16,
    3 / 16, 11 / 16, 1 / 16, 9 / 16,
    15 / 16, 7 / 16, 13 / 16, 5 / 16,
];

interface ClickRipple {
    x: number;
    y: number;
    radius: number;
    alpha: number;
}

export function PixelCursorTrail() {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
        // Solo en dispositivos con mouse/trackpad y sin preferencia de movimiento reducido
        const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!hasFinePointer || prefersReduced) return;

        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const CELL = 9; // Tamaño de celda de la cuadrícula halftone
        let width = window.innerWidth;
        let height = window.innerHeight;
        let cols = Math.ceil(width / CELL);
        let rows = Math.ceil(height / CELL);
        let energy = new Float32Array(cols * rows);

        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
            cols = Math.ceil(width / CELL);
            rows = Math.ceil(height / CELL);
            energy = new Float32Array(cols * rows);
        };
        resize();

        let prevX: number | null = null;
        let prevY: number | null = null;
        let rafId: number | null = null;
        const ripples: ClickRipple[] = [];

        const stampBrush = (cx: number, cy: number, radiusPx: number, strength: number) => {
            const rCells = Math.ceil(radiusPx / CELL);
            const centerCol = Math.floor(cx / CELL);
            const centerRow = Math.floor(cy / CELL);

            const minC = Math.max(0, centerCol - rCells);
            const maxC = Math.min(cols - 1, centerCol + rCells);
            const minR = Math.max(0, centerRow - rCells);
            const maxR = Math.min(rows - 1, centerRow + rCells);

            for (let r = minR; r <= maxR; r++) {
                const py = r * CELL + CELL * 0.5;
                const dy = py - cy;
                for (let c = minC; c <= maxC; c++) {
                    const px = c * CELL + CELL * 0.5;
                    const dx = px - cx;
                    const dist = Math.hypot(dx, dy);
                    if (dist < radiusPx) {
                        const falloff = 1 - dist / radiusPx;
                        const boost = falloff * falloff * strength;
                        const idx = r * cols + c;
                        if (boost > energy[idx]) {
                            energy[idx] = Math.min(1, boost);
                        }
                    }
                }
            }
        };

        const render = () => {
            ctx.clearRect(0, 0, width, height);
            let stillActive = false;

            // 1. Pintar y desvanecer la estela halftone/dithered
            for (let r = 0; r < rows; r++) {
                const rowOffset = r * cols;
                const by = (r & 3) * 4;
                const y = r * CELL;

                for (let c = 0; c < cols; c++) {
                    const idx = rowOffset + c;
                    const val = energy[idx];
                    if (val <= 0.025) {
                        energy[idx] = 0;
                        continue;
                    }

                    stillActive = true;
                    energy[idx] = val * 0.91; // Decaimiento suave tipo cinta de LamaLama

                    const threshold = BAYER_4X4[by + (c & 3)];
                    // El borde exterior se disuelve en dithering pixelado
                    if (val < threshold * 0.72) continue;

                    let size = 2;
                    let color = 'rgba(168, 230, 255, 0.55)'; // Escarcha cian

                    if (val > 0.72) {
                        size = 5;
                        color = (c + r) % 5 === 0 ? 'rgba(255, 225, 105, 0.85)' : 'rgba(244, 247, 251, 0.78)';
                    } else if (val > 0.45) {
                        size = 4;
                        color = (c * 3 + r) % 7 === 0 ? 'rgba(255, 183, 3, 0.75)' : 'rgba(168, 230, 255, 0.65)';
                    } else if (val > 0.24) {
                        size = 3;
                        color = 'rgba(168, 230, 255, 0.52)';
                    }

                    const offset = Math.floor((CELL - size) / 2);
                    ctx.fillStyle = color;
                    ctx.fillRect(c * CELL + offset, y + offset, size, size);
                }
            }

            // 2. Pintar ondas pixeladas de clic
            for (let i = ripples.length - 1; i >= 0; i--) {
                const rp = ripples[i];
                rp.radius += 3.8;
                rp.alpha *= 0.88;

                if (rp.alpha <= 0.04) {
                    ripples.splice(i, 1);
                    continue;
                }

                stillActive = true;
                const points = 16;
                for (let p = 0; p < points; p++) {
                    const angle = (p / points) * Math.PI * 2;
                    const rx = Math.round((rp.x + Math.cos(angle) * rp.radius) / 3) * 3;
                    const ry = Math.round((rp.y + Math.sin(angle) * rp.radius) / 3) * 3;
                    ctx.fillStyle =
                        p % 2 === 0
                            ? `rgba(255, 225, 105, ${rp.alpha})`
                            : `rgba(168, 230, 255, ${rp.alpha})`;
                    ctx.fillRect(rx, ry, 3, 3);
                }
            }

            if (stillActive) {
                rafId = window.requestAnimationFrame(render);
            } else {
                rafId = null;
            }
        };

        const ensureRunning = () => {
            if (rafId === null) {
                rafId = window.requestAnimationFrame(render);
            }
        };

        const handleMove = (e: PointerEvent) => {
            const x = e.clientX;
            const y = e.clientY;

            if (prevX !== null && prevY !== null) {
                const dist = Math.hypot(x - prevX, y - prevY);
                const steps = Math.max(1, Math.min(14, Math.ceil(dist / 10)));
                for (let s = 1; s <= steps; s++) {
                    const t = s / steps;
                    stampBrush(prevX + (x - prevX) * t, prevY + (y - prevY) * t, 46, 0.92);
                }
            } else {
                stampBrush(x, y, 46, 0.92);
            }

            prevX = x;
            prevY = y;
            ensureRunning();
        };

        const handleDown = (e: PointerEvent) => {
            stampBrush(e.clientX, e.clientY, 64, 1);
            ripples.push({ x: e.clientX, y: e.clientY, radius: 10, alpha: 0.9 });
            ensureRunning();
        };

        const handleLeave = () => {
            prevX = null;
            prevY = null;
        };

        window.addEventListener('pointermove', handleMove, { passive: true });
        window.addEventListener('pointerdown', handleDown, { passive: true });
        window.addEventListener('pointerleave', handleLeave);
        window.addEventListener('resize', resize, { passive: true });

        return () => {
            if (rafId !== null) window.cancelAnimationFrame(rafId);
            window.removeEventListener('pointermove', handleMove);
            window.removeEventListener('pointerdown', handleDown);
            window.removeEventListener('pointerleave', handleLeave);
            window.removeEventListener('resize', resize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pixel-art pointer-events-none fixed inset-0 z-30 h-full w-full"
        />
    );
}