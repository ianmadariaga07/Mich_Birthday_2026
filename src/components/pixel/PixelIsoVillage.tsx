import { useEffect, useRef } from 'react';

interface PixelIsoVillageProps {
    className?: string;
}

interface VoxelBox {
    x: number;
    y: number;
    z: number;
    w: number;
    d: number;
    h: number;
    top: string;
    left: string;
    right: string;
    outline?: string;
}

interface IsoEntity {
    depth: number;
    draw: (ctx: CanvasRenderingContext2D, t: number) => void;
}

interface ClickSpark {
    gx: number;
    gy: number;
    gz: number;
    vx: number;
    vy: number;
    vz: number;
    color: string;
    life: number;
}

const STAGE_W = 960;
const STAGE_H = 580;
const ORIGIN_X = 480;
const ORIGIN_Y = 36;
const TW = 16; // Paso horizontal por unidad de cuadrícula (relación exacta 2:1)
const TH = 8; // Paso vertical por unidad de cuadrícula
const TZ = 9; // Altura vertical por unidad Z

function isoProject(gx: number, gy: number, gz = 0) {
    return {
        sx: ORIGIN_X + (gx - gy) * TW,
        sy: ORIGIN_Y + (gx + gy) * TH - gz * TZ,
    };
}

function screenToGrid(sx: number, sy: number) {
    const sum = (sy - ORIGIN_Y) / TH;
    const diff = (sx - ORIGIN_X) / TW;
    return {
        gx: (sum + diff) * 0.5,
        gy: (sum - diff) * 0.5,
    };
}

/** Dibuja un prisma voxel 3D isométrico con 3 caras sombreadas */
function drawBox(ctx: CanvasRenderingContext2D, b: VoxelBox) {
    const { x, y, z, w, d, h, top, left, right, outline } = b;
    const p001 = isoProject(x, y, z + h);
    const p101 = isoProject(x + w, y, z + h);
    const p111 = isoProject(x + w, y + d, z + h);
    const p011 = isoProject(x, y + d, z + h);

    const p010 = isoProject(x, y + d, z);
    const p110 = isoProject(x + w, y + d, z);
    const p100 = isoProject(x + w, y, z);

    // Cara superior
    ctx.beginPath();
    ctx.moveTo(p001.sx, p001.sy);
    ctx.lineTo(p101.sx, p101.sy);
    ctx.lineTo(p111.sx, p111.sy);
    ctx.lineTo(p011.sx, p011.sy);
    ctx.closePath();
    ctx.fillStyle = top;
    ctx.fill();

    // Cara izquierda (mirando hacia +Y)
    ctx.beginPath();
    ctx.moveTo(p011.sx, p011.sy);
    ctx.lineTo(p111.sx, p111.sy);
    ctx.lineTo(p110.sx, p110.sy);
    ctx.lineTo(p010.sx, p010.sy);
    ctx.closePath();
    ctx.fillStyle = left;
    ctx.fill();

    // Cara derecha (mirando hacia +X, sombra más profunda)
    ctx.beginPath();
    ctx.moveTo(p111.sx, p111.sy);
    ctx.lineTo(p101.sx, p101.sy);
    ctx.lineTo(p100.sx, p100.sy);
    ctx.lineTo(p110.sx, p110.sy);
    ctx.closePath();
    ctx.fillStyle = right;
    ctx.fill();

    if (outline) {
        ctx.strokeStyle = outline;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(p001.sx, p001.sy);
        ctx.lineTo(p101.sx, p101.sy);
        ctx.lineTo(p100.sx, p100.sy);
        ctx.lineTo(p110.sx, p110.sy);
        ctx.lineTo(p010.sx, p010.sy);
        ctx.lineTo(p011.sx, p011.sy);
        ctx.closePath();
        ctx.stroke();
    }
}

/** Dibuja una baldosa plana en el suelo (nieve, adoquín, sombra o luz cálida) */
function drawFlatTile(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    d: number,
    color: string,
    z = 0,
) {
    const a = isoProject(x, y, z);
    const b = isoProject(x + w, y, z);
    const c = isoProject(x + w, y + d, z);
    const e = isoProject(x, y + d, z);
    ctx.beginPath();
    ctx.moveTo(a.sx, a.sy);
    ctx.lineTo(b.sx, b.sy);
    ctx.lineTo(c.sx, c.sy);
    ctx.lineTo(e.sx, e.sy);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
}

/** Pino nevado voxel de 3 niveles con luces opcionales */
function createPineEntity(gx: number, gy: number, scale = 1, decorated = false): IsoEntity {
    return {
        depth: gx + gy + 0.5,
        draw: (ctx, t) => {
            // Sombra en la nieve
            drawFlatTile(ctx, gx - 0.2, gy - 0.2, 1.8 * scale, 1.8 * scale, 'rgba(3, 6, 16, 0.52)');
            // Tronco
            drawBox(ctx, {
                x: gx + 0.35 * scale,
                y: gy + 0.35 * scale,
                z: 0,
                w: 0.45 * scale,
                d: 0.45 * scale,
                h: 0.8 * scale,
                top: '#6b3420',
                left: '#5c2c1b',
                right: '#3a1f16',
            });
            // Nivel 1 (base)
            drawBox(ctx, {
                x: gx - 0.1 * scale,
                y: gy - 0.1 * scale,
                z: 0.7 * scale,
                w: 1.4 * scale,
                d: 1.4 * scale,
                h: 1.0 * scale,
                top: '#d9f0ff',
                left: '#1b4332',
                right: '#102b1f',
            });
            // Nivel 2
            drawBox(ctx, {
                x: gx + 0.1 * scale,
                y: gy + 0.1 * scale,
                z: 1.65 * scale,
                w: 1.0 * scale,
                d: 1.0 * scale,
                h: 0.95 * scale,
                top: '#f4f7fb',
                left: '#2d6a4f',
                right: '#173b2b',
            });
            // Punta
            drawBox(ctx, {
                x: gx + 0.32 * scale,
                y: gy + 0.32 * scale,
                z: 2.55 * scale,
                w: 0.56 * scale,
                d: 0.56 * scale,
                h: 0.8 * scale,
                top: '#ffffff',
                left: '#40916c',
                right: '#1e4d37',
            });

            if (decorated) {
                const blink = Math.floor(t * 2.2 + gx + gy) % 2 === 0;
                const p1 = isoProject(gx + 0.2 * scale, gy + 1.3 * scale, 1.2 * scale);
                const p2 = isoProject(gx + 1.25 * scale, gy + 0.6 * scale, 2.0 * scale);
                ctx.fillStyle = blink ? '#ff4d6d' : '#ffe169';
                ctx.fillRect(Math.round(p1.sx), Math.round(p1.sy), 3, 3);
                ctx.fillStyle = blink ? '#4cc9f0' : '#ff4d6d';
                ctx.fillRect(Math.round(p2.sx), Math.round(p2.sy), 3, 3);
            }
        },
    };
}

/** Regalo voxel 3D con listón y moño */
function createGiftEntity(
    gx: number,
    gy: number,
    boxTop: string,
    boxLeft: string,
    boxRight: string,
    ribbon: string,
    size = 0.85,
    z = 0,
): IsoEntity {
    return {
        depth: gx + gy + 0.4,
        draw: (ctx) => {
            if (z === 0) {
                drawFlatTile(ctx, gx - 0.1, gy - 0.1, size + 0.35, size + 0.35, 'rgba(3, 6, 16, 0.45)');
            }
            drawBox(ctx, {
                x: gx,
                y: gy,
                z,
                w: size,
                d: size,
                h: size * 0.85,
                top: boxTop,
                left: boxLeft,
                right: boxRight,
                outline: '#070d1f',
            });
            // Listones cruzados
            drawBox(ctx, {
                x: gx + size * 0.36,
                y: gy - 0.02,
                z,
                w: size * 0.28,
                d: size + 0.04,
                h: size * 0.88,
                top: ribbon,
                left: ribbon,
                right: ribbon,
            });
            drawBox(ctx, {
                x: gx - 0.02,
                y: gy + size * 0.36,
                z,
                w: size + 0.04,
                d: size * 0.28,
                h: size * 0.88,
                top: ribbon,
                left: ribbon,
                right: ribbon,
            });
            // Moño arriba
            drawBox(ctx, {
                x: gx + size * 0.28,
                y: gy + size * 0.28,
                z: z + size * 0.88,
                w: size * 0.44,
                d: size * 0.44,
                h: 0.22,
                top: '#ffffff',
                left: ribbon,
                right: ribbon,
            });
        },
    };
}

/** Farola navideña voxel 3D con halo cálido en la nieve */
function createLampEntity(gx: number, gy: number): IsoEntity {
    return {
        depth: gx + gy + 0.3,
        draw: (ctx, t) => {
            const glowAlpha = 0.22 + Math.sin(t * 2.5 + gx) * 0.04;
            drawFlatTile(ctx, gx - 1.1, gy - 1.1, 2.6, 2.6, `rgba(255, 183, 3, ${glowAlpha})`);
            drawFlatTile(ctx, gx - 0.5, gy - 0.5, 1.4, 1.4, `rgba(255, 225, 105, ${glowAlpha + 0.08})`);
            // Base y poste
            drawBox(ctx, {
                x: gx,
                y: gy,
                z: 0,
                w: 0.45,
                d: 0.45,
                h: 0.35,
                top: '#415a77',
                left: '#1b263b',
                right: '#0d1b2a',
            });
            drawBox(ctx, {
                x: gx + 0.12,
                y: gy + 0.12,
                z: 0.35,
                w: 0.2,
                d: 0.2,
                h: 2.35,
                top: '#415a77',
                left: '#2b3d59',
                right: '#0d1b2a',
            });
            // Lazo rojo
            drawBox(ctx, {
                x: gx + 0.08,
                y: gy + 0.08,
                z: 1.9,
                w: 0.28,
                d: 0.28,
                h: 0.2,
                top: '#ff4d6d',
                left: '#d62828',
                right: '#8c1616',
            });
            // Farol encendido
            drawBox(ctx, {
                x: gx - 0.06,
                y: gy - 0.06,
                z: 2.7,
                w: 0.56,
                d: 0.56,
                h: 0.65,
                top: '#fff3b0',
                left: '#ffe169',
                right: '#ffb703',
                outline: '#0d1b2a',
            });
            // Techo con nieve
            drawBox(ctx, {
                x: gx - 0.12,
                y: gy - 0.12,
                z: 3.35,
                w: 0.68,
                d: 0.68,
                h: 0.2,
                top: '#ffffff',
                left: '#d9f0ff',
                right: '#a8e6ff',
            });
        },
    };
}

/** Casa voxel 3D con tejado nevado, ventanas encendidas y chimenea opcional */
function createHouseEntity(
    gx: number,
    gy: number,
    w: number,
    d: number,
    h: number,
    wallLeft: string,
    wallRight: string,
    hasChimney = true,
): IsoEntity {
    return {
        depth: gx + w * 0.5 + (gy + d * 0.5),
        draw: (ctx, t) => {
            // Sombra y luz cálida derramada al frente
            drawFlatTile(ctx, gx - 0.4, gy - 0.4, w + 1.1, d + 1.1, 'rgba(3, 6, 16, 0.55)');
            drawFlatTile(ctx, gx + 0.3, gy + d, w - 0.6, 1.3, 'rgba(255, 183, 3, 0.24)');

            // Zócalo de piedra
            drawBox(ctx, {
                x: gx - 0.08,
                y: gy - 0.08,
                z: 0,
                w: w + 0.16,
                d: d + 0.16,
                h: 0.45,
                top: '#4a5d80',
                left: '#33415c',
                right: '#1c2541',
            });

            // Paredes principales
            drawBox(ctx, {
                x: gx,
                y: gy,
                z: 0.45,
                w,
                d,
                h,
                top: wallLeft,
                left: wallLeft,
                right: wallRight,
                outline: '#070d1f',
            });

            // Ventanas cálidas en cara frontal (+Y) y lateral (+X)
            const winGlow = Math.sin(t * 2 + gx) > -0.3 ? '#ffe169' : '#ffb703';
            drawBox(ctx, {
                x: gx + 0.45,
                y: gy + d - 0.06,
                z: 1.05,
                w: 0.85,
                d: 0.12,
                h: 0.95,
                top: '#fff3b0',
                left: winGlow,
                right: '#ffb703',
                outline: '#2b1710',
            });
            if (w >= 3.2) {
                drawBox(ctx, {
                    x: gx + w - 1.3,
                    y: gy + d - 0.06,
                    z: 1.05,
                    w: 0.85,
                    d: 0.12,
                    h: 0.95,
                    top: '#fff3b0',
                    left: winGlow,
                    right: '#ffb703',
                    outline: '#2b1710',
                });
            }
            // Ventana lateral derecha (+X)
            drawBox(ctx, {
                x: gx + w - 0.06,
                y: gy + d * 0.35,
                z: 1.1,
                w: 0.12,
                d: 0.85,
                h: 0.9,
                top: '#ffe169',
                left: '#ffb703',
                right: winGlow,
                outline: '#2b1710',
            });

            // Puerta con corona navideña
            drawBox(ctx, {
                x: gx + w * 0.42,
                y: gy + d - 0.05,
                z: 0.45,
                w: 0.65,
                d: 0.1,
                h: 1.15,
                top: '#3a1f16',
                left: '#2b1710',
                right: '#1c0e09',
            });
            drawBox(ctx, {
                x: gx + w * 0.5,
                y: gy + d - 0.02,
                z: 1.05,
                w: 0.35,
                d: 0.1,
                h: 0.35,
                top: '#52b788',
                left: '#2d6a4f',
                right: '#1b4332',
            });

            // Tejado escalonado cubierto de nieve (3 niveles piramidales)
            const roofZ = 0.45 + h;
            drawBox(ctx, {
                x: gx - 0.35,
                y: gy - 0.35,
                z: roofZ,
                w: w + 0.7,
                d: d + 0.7,
                h: 0.5,
                top: '#f4f7fb',
                left: '#d9f0ff',
                right: '#a8e6ff',
                outline: '#070d1f',
            });
            drawBox(ctx, {
                x: gx + 0.1,
                y: gy + 0.1,
                z: roofZ + 0.5,
                w: w - 0.2,
                d: d - 0.2,
                h: 0.55,
                top: '#ffffff',
                left: '#d9f0ff',
                right: '#8ecae6',
            });
            drawBox(ctx, {
                x: gx + 0.6,
                y: gy + 0.6,
                z: roofZ + 1.05,
                w: Math.max(0.6, w - 1.2),
                d: Math.max(0.6, d - 1.2),
                h: 0.45,
                top: '#ffffff',
                left: '#f4f7fb',
                right: '#a8e6ff',
            });

            // Chimenea de ladrillo + humo voxel subiendo
            if (hasChimney) {
                const cx = gx + w - 0.95;
                const cy = gy + 0.45;
                drawBox(ctx, {
                    x: cx,
                    y: cy,
                    z: roofZ + 0.6,
                    w: 0.65,
                    d: 0.65,
                    h: 1.35,
                    top: '#f4f7fb',
                    left: '#8c3b2f',
                    right: '#5c221b',
                    outline: '#070d1f',
                });

                for (let s = 0; s < 3; s++) {
                    const phase = (t * 0.55 + s * 0.33) % 1;
                    const sz = roofZ + 2.0 + phase * 2.2;
                    const sx = cx + 0.15 + phase * 0.7;
                    const sy = cy + 0.15 - phase * 0.35;
                    const size = 0.28 + phase * 0.25;
                    const alpha = Math.max(0, 0.75 - phase * 0.75);
                    ctx.save();
                    ctx.globalAlpha = alpha;
                    drawBox(ctx, {
                        x: sx,
                        y: sy,
                        z: sz,
                        w: size,
                        d: size,
                        h: size,
                        top: '#ffffff',
                        left: '#d9f0ff',
                        right: '#a8e6ff',
                    });
                    ctx.restore();
                }
            }
        },
    };
}

/** Puesto de mercado navideño voxel 3D */
function createStallEntity(gx: number, gy: number, awningColor: string): IsoEntity {
    return {
        depth: gx + gy + 1.5,
        draw: (ctx, t) => {
            drawFlatTile(ctx, gx - 0.3, gy - 0.3, 3.0, 2.4, 'rgba(3, 6, 16, 0.45)');
            drawFlatTile(ctx, gx, gy + 1.6, 2.4, 1.0, 'rgba(255, 183, 3, 0.22)');
            // Mostrador de madera
            drawBox(ctx, {
                x: gx,
                y: gy,
                z: 0,
                w: 2.4,
                d: 1.6,
                h: 1.0,
                top: '#8f4b2f',
                left: '#5c2c1b',
                right: '#3a1f16',
                outline: '#070d1f',
            });
            // Productos coloridos sobre el mostrador (elotes / libros / tazas)
            drawBox(ctx, { x: gx + 0.3, y: gy + 0.5, z: 1.0, w: 0.4, d: 0.4, h: 0.35, top: '#ffe169', left: '#ffb703', right: '#d62828' });
            drawBox(ctx, { x: gx + 1.0, y: gy + 0.5, z: 1.0, w: 0.45, d: 0.45, h: 0.35, top: '#4cc9f0', left: '#219ebc', right: '#125e75' });
            drawBox(ctx, { x: gx + 1.7, y: gy + 0.5, z: 1.0, w: 0.4, d: 0.4, h: 0.35, top: '#ff6b6b', left: '#d62828', right: '#8c1616' });
            // Postes
            drawBox(ctx, { x: gx + 0.05, y: gy + 0.05, z: 1.0, w: 0.2, d: 0.2, h: 1.4, top: '#6b3420', left: '#4a2518', right: '#2b1710' });
            drawBox(ctx, { x: gx + 2.15, y: gy + 0.05, z: 1.0, w: 0.2, d: 0.2, h: 1.4, top: '#6b3420', left: '#4a2518', right: '#2b1710' });
            drawBox(ctx, { x: gx + 0.05, y: gy + 1.35, z: 1.0, w: 0.2, d: 0.2, h: 1.4, top: '#6b3420', left: '#4a2518', right: '#2b1710' });
            drawBox(ctx, { x: gx + 2.15, y: gy + 1.35, z: 1.0, w: 0.2, d: 0.2, h: 1.4, top: '#6b3420', left: '#4a2518', right: '#2b1710' });
            // Techo con nieve + toldo festivo
            drawBox(ctx, {
                x: gx - 0.15,
                y: gy - 0.15,
                z: 2.35,
                w: 2.7,
                d: 1.9,
                h: 0.32,
                top: '#f4f7fb',
                left: awningColor,
                right: '#1b4332',
                outline: '#070d1f',
            });
            // Foquitos del puesto
            const on = Math.floor(t * 2.5 + gx) % 2 === 0;
            for (let i = 0; i < 4; i++) {
                const pt = isoProject(gx + 0.3 + i * 0.6, gy + 1.75, 2.32);
                ctx.fillStyle = (i + (on ? 0 : 1)) % 2 === 0 ? '#ffe169' : '#ff4d6d';
                ctx.fillRect(Math.round(pt.sx), Math.round(pt.sy), 3, 3);
            }
        },
    };
}

/** Muñeco de nieve voxel 3D */
function createSnowmanEntity(gx: number, gy: number, scarfColor: string): IsoEntity {
    return {
        depth: gx + gy + 0.4,
        draw: (ctx) => {
            drawFlatTile(ctx, gx - 0.15, gy - 0.15, 1.15, 1.15, 'rgba(3, 6, 16, 0.4)');
            drawBox(ctx, { x: gx, y: gy, z: 0, w: 0.85, d: 0.85, h: 0.8, top: '#ffffff', left: '#f4f7fb', right: '#a8e6ff' });
            drawBox(ctx, { x: gx + 0.08, y: gy + 0.08, z: 0.78, w: 0.68, d: 0.68, h: 0.2, top: scarfColor, left: scarfColor, right: '#7a1111' });
            drawBox(ctx, { x: gx + 0.12, y: gy + 0.12, z: 0.96, w: 0.6, d: 0.6, h: 0.6, top: '#ffffff', left: '#f4f7fb', right: '#c7e8ff' });
            // Nariz zanahoria
            drawBox(ctx, { x: gx + 0.35, y: gy + 0.7, z: 1.18, w: 0.16, d: 0.25, h: 0.15, top: '#f48c06', left: '#e85d04', right: '#d00000' });
            // Sombrero
            drawBox(ctx, { x: gx + 0.05, y: gy + 0.05, z: 1.56, w: 0.74, d: 0.74, h: 0.12, top: '#273763', left: '#162447', right: '#070d1f' });
            drawBox(ctx, { x: gx + 0.18, y: gy + 0.18, z: 1.68, w: 0.48, d: 0.48, h: 0.42, top: '#273763', left: '#162447', right: '#070d1f' });
        },
    };
}

/** Personita voxel 3D (Michi, Ian o aldeano abrigado) */
function createVillagerEntity(
    gx: number,
    gy: number,
    hat: string,
    coat: string,
    coatDark: string,
): IsoEntity {
    return {
        depth: gx + gy + 0.35,
        draw: (ctx, t) => {
            const bob = Math.sin(t * 3.5 + gx * 2) > 0 ? 0.08 : 0;
            drawFlatTile(ctx, gx - 0.1, gy - 0.1, 0.8, 0.8, 'rgba(3, 6, 16, 0.42)');
            // Botas/piernas
            drawBox(ctx, { x: gx + 0.1, y: gy + 0.1, z: 0, w: 0.42, d: 0.42, h: 0.45, top: '#162447', left: '#162447', right: '#070d1f' });
            // Abrigo
            drawBox(ctx, { x: gx + 0.04, y: gy + 0.04, z: 0.45 + bob, w: 0.54, d: 0.54, h: 0.7, top: coat, left: coat, right: coatDark });
            // Cabeza
            drawBox(ctx, { x: gx + 0.08, y: gy + 0.08, z: 1.15 + bob, w: 0.46, d: 0.46, h: 0.46, top: '#ffd6ba', left: '#ffd6ba', right: '#e6b89c' });
            // Gorrito navideño
            drawBox(ctx, { x: gx + 0.04, y: gy + 0.04, z: 1.6 + bob, w: 0.54, d: 0.54, h: 0.15, top: '#ffffff', left: '#f4f7fb', right: '#d9f0ff' });
            drawBox(ctx, { x: gx + 0.12, y: gy + 0.12, z: 1.75 + bob, w: 0.38, d: 0.38, h: 0.28, top: hat, left: hat, right: coatDark });
        },
    };
}

/** Construye todos los edificios, árboles y personajes de las escenas 1–4 */
function buildVillageEntities(): IsoEntity[] {
    const entities: IsoEntity[] = [];

    // ==================== 1. EL GRAN ÁRBOL DE NAVIDAD (NORTE DE LA PLAZA) ====================
    entities.push({
        depth: 5.5 + 5.0,
        draw: (ctx, t) => {
            const gx = 5.4;
            const gy = 4.8;
            // Halo dorado sobre la nieve bajo el árbol
            drawFlatTile(ctx, gx - 2.4, gy - 2.4, 5.8, 5.8, 'rgba(255, 183, 3, 0.22)');
            drawFlatTile(ctx, gx - 1.5, gy - 1.5, 4.0, 4.0, 'rgba(255, 225, 105, 0.24)');

            // Tronco robusto
            drawBox(ctx, { x: gx + 0.2, y: gy + 0.2, z: 0, w: 1.1, d: 1.1, h: 1.2, top: '#7c4223', left: '#5c2c1b', right: '#3a1f16' });

            // 5 capas frondosas piramidales nevadas
            const tiers = [
                { size: 4.0, z: 1.1, h: 1.25, left: '#123a27', right: '#092116' },
                { size: 3.3, z: 2.3, h: 1.2, left: '#1b4332', right: '#0f2b1f' },
                { size: 2.6, z: 3.45, h: 1.15, left: '#23593f', right: '#143827' },
                { size: 1.85, z: 4.55, h: 1.1, left: '#2d6a4f', right: '#194532' },
                { size: 1.1, z: 5.6, h: 1.0, left: '#40916c', right: '#1e4d37' },
            ];
            tiers.forEach((tier) => {
                const off = (1.5 - tier.size) * 0.5;
                drawBox(ctx, {
                    x: gx + off,
                    y: gy + off,
                    z: tier.z,
                    w: tier.size,
                    d: tier.size,
                    h: tier.h,
                    top: '#e8f7ff',
                    left: tier.left,
                    right: tier.right,
                    outline: '#06140d',
                });
            });

            // Estrella gigante pulsante en la punta
            const pulse = Math.floor(t * 2.5) % 2 === 0;
            drawBox(ctx, {
                x: gx + 0.4,
                y: gy + 0.4,
                z: 6.7,
                w: 0.7,
                d: 0.7,
                h: 0.85,
                top: '#ffffff',
                left: pulse ? '#ffe169' : '#ffb703',
                right: '#e09f1f',
            });

            // Lucecitas de colores rodeando el árbol
            const lightCoords = [
                [gx - 0.8, gy + 2.7, 1.8, '#ff4d6d'],
                [gx + 0.8, gy + 2.7, 1.7, '#ffe169'],
                [gx + 2.2, gy + 2.6, 1.9, '#4cc9f0'],
                [gx + 2.7, gy + 0.9, 1.8, '#ff4d6d'],
                [gx - 0.3, gy + 2.3, 3.0, '#4cc9f0'],
                [gx + 1.2, gy + 2.3, 2.9, '#ff4d6d'],
                [gx + 2.3, gy + 1.1, 3.0, '#ffe169'],
                [gx + 0.1, gy + 2.0, 4.1, '#ffe169'],
                [gx + 1.5, gy + 1.9, 4.2, '#52b788'],
                [gx + 0.6, gy + 1.6, 5.2, '#ff4d6d'],
            ] as const;

            lightCoords.forEach(([lx, ly, lz, color], i) => {
                const pt = isoProject(lx, ly, lz);
                const lit = Math.floor(t * 2.8 + i) % 2 === 0;
                ctx.fillStyle = lit ? color : '#ffffff';
                ctx.fillRect(Math.round(pt.sx), Math.round(pt.sy), 4, 4);
            });
        },
    });

    // Regalos alrededor del Gran Árbol
    entities.push(createGiftEntity(3.1, 6.2, '#ff6b6b', '#d62828', '#8c1616', '#ffb703', 0.95));
    entities.push(createGiftEntity(8.2, 4.4, '#4cc9f0', '#219ebc', '#125e75', '#f4f7fb', 0.85));
    entities.push(createGiftEntity(7.8, 7.6, '#52b788', '#2d6a4f', '#1b4332', '#ff4d6d', 0.9));
    entities.push(createGiftEntity(4.4, 8.0, '#b5179e', '#7209b7', '#480ca8', '#ffe169', 0.8));

    // ==================== 2. LA CABAÑA DE MADERA (ESCENA 2) + MICHAEL ====================
    entities.push(createHouseEntity(-0.5, 12.2, 4.0, 3.4, 2.2, '#5c2c1b', '#3a1a0f', true));
    // Michael el gatito negro sobre su alfombrita roja frente a la cabaña
    entities.push({
        depth: 4.2 + 16.5,
        draw: (ctx, t) => {
            const gx = 3.8;
            const gy = 16.2;
            drawFlatTile(ctx, gx - 0.3, gy - 0.3, 1.5, 1.3, '#8c1d24');
            drawFlatTile(ctx, gx - 0.15, gy - 0.15, 1.2, 1.0, '#ffb703');
            drawFlatTile(ctx, gx - 0.05, gy - 0.05, 1.0, 0.8, '#a81820');
            const breathe = Math.sin(t * 2.6) > 0 ? 0.06 : 0;
            // Cuerpo negro de Michael
            drawBox(ctx, { x: gx + 0.1, y: gy + 0.15, z: 0.05, w: 0.72, d: 0.5, h: 0.42 + breathe, top: '#1c2336', left: '#131826', right: '#05070c' });
            // Cabecita + orejas + collar rojo
            drawBox(ctx, { x: gx + 0.02, y: gy + 0.4, z: 0.32 + breathe, w: 0.42, d: 0.42, h: 0.42, top: '#1c2336', left: '#131826', right: '#05070c' });
            drawBox(ctx, { x: gx + 0.04, y: gy + 0.44, z: 0.74 + breathe, w: 0.12, d: 0.12, h: 0.16, top: '#ff8fa3', left: '#131826', right: '#05070c' });
            drawBox(ctx, { x: gx + 0.3, y: gy + 0.44, z: 0.74 + breathe, w: 0.12, d: 0.12, h: 0.16, top: '#ff8fa3', left: '#131826', right: '#05070c' });
            // Ojitos dorados
            const eye = isoProject(gx + 0.18, gy + 0.84, 0.52 + breathe);
            ctx.fillStyle = '#ffe169';
            ctx.fillRect(Math.round(eye.sx - 2), Math.round(eye.sy), 2, 2);
            ctx.fillRect(Math.round(eye.sx + 2), Math.round(eye.sy), 2, 2);
        },
    });

    // ==================== 3. LAGUNA CONGELADA + CASCADA VOXEL (ESTILO Y-N10) ====================
    entities.push({
        depth: 0.5 + 23.5,
        draw: (ctx, t) => {
            // Acantilado rocoso nevado arriba a la izquierda de la laguna
            drawBox(ctx, { x: -2.2, y: 21.0, z: 0, w: 2.6, d: 3.4, h: 2.2, top: '#f4f7fb', left: '#495057', right: '#2b303a', outline: '#070d1f' });
            drawBox(ctx, { x: -1.8, y: 21.4, z: 2.2, w: 1.8, d: 2.4, h: 0.9, top: '#ffffff', left: '#6c757d', right: '#343a40' });

            // Cascada voxel cayendo por la cara del acantilado
            drawBox(ctx, { x: 0.25, y: 22.0, z: 0, w: 0.3, d: 1.3, h: 2.25, top: '#a8e6ff', left: '#4cc9f0', right: '#219ebc' });
            for (let i = 0; i < 4; i++) {
                const drop = (t * 1.4 + i * 0.25) % 1;
                drawBox(ctx, {
                    x: 0.42,
                    y: 22.15 + (i % 2) * 0.6,
                    z: 2.1 - drop * 2.0,
                    w: 0.22,
                    d: 0.35,
                    h: 0.35,
                    top: '#ffffff',
                    left: '#d9f0ff',
                    right: '#a8e6ff',
                });
            }
            // Espuma en la base de la cascada
            const foam = Math.sin(t * 5) > 0 ? 0.16 : 0.1;
            drawBox(ctx, { x: 0.5, y: 21.8, z: 0, w: 0.65, d: 1.8, h: foam, top: '#ffffff', left: '#d9f0ff', right: '#a8e6ff' });
        },
    });

    // ==================== 4. CASA ROJA + CAMPANARIO DE LA ALDEA (ESCENA 1) ====================
    entities.push(createHouseEntity(6.2, 24.4, 3.8, 3.2, 2.1, '#a82028', '#6e1218', true));
    // Campanario rojo/blanco con reloj brillante
    entities.push({
        depth: 12.6 + 27.6,
        draw: (ctx) => {
            const gx = 11.4;
            const gy = 26.6;
            drawFlatTile(ctx, gx - 0.4, gy - 0.4, 2.8, 2.8, 'rgba(3, 6, 16, 0.55)');
            drawBox(ctx, { x: gx, y: gy, z: 0, w: 2.0, d: 2.0, h: 3.4, top: '#2b4570', left: '#1f355e', right: '#122140', outline: '#070d1f' });
            drawBox(ctx, { x: gx + 0.15, y: gy + 0.15, z: 3.4, w: 1.7, d: 1.7, h: 1.4, top: '#d62828', left: '#a81c1c', right: '#6e1010', outline: '#070d1f' });
            // Reloj luminoso
            drawBox(ctx, { x: gx + 0.5, y: gy + 1.82, z: 3.7, w: 0.9, d: 0.1, h: 0.85, top: '#fff3b0', left: '#ffe169', right: '#ffb703', outline: '#070d1f' });
            // Aguja nevada
            drawBox(ctx, { x: gx + 0.45, y: gy + 0.45, z: 4.8, w: 1.1, d: 1.1, h: 0.8, top: '#ffffff', left: '#d62828', right: '#8c1616' });
            drawBox(ctx, { x: gx + 0.78, y: gy + 0.78, z: 5.6, w: 0.44, d: 0.44, h: 0.9, top: '#ffe169', left: '#f4f7fb', right: '#a8e6ff' });
        },
    });

    // ==================== 5. POSADA AZUL + EL GRINCH + MERCADOS ====================
    entities.push(createHouseEntity(15.2, 1.5, 4.2, 3.3, 2.3, '#274472', '#172a4a', true));
    entities.push(createStallEntity(4.2, 18.6, '#d62828')); // Mercado oeste (Elotes & Cacao)
    entities.push(createStallEntity(24.4, 8.6, '#2d6a4f')); // Mercado este (Libros & Arte)

    // El Grinch asomándose entre pinos al noreste
    entities.push({
        depth: 22.8 + 4.8,
        draw: (ctx, t) => {
            const peek = Math.sin(t * 1.1) > 0 ? 0.55 : 0;
            const gx = 22.0 + peek;
            const gy = 4.6;
            drawBox(ctx, { x: gx, y: gy, z: 0, w: 0.55, d: 0.55, h: 0.95, top: '#d62828', left: '#d62828', right: '#8c1616' });
            drawBox(ctx, { x: gx + 0.04, y: gy + 0.04, z: 0.95, w: 0.48, d: 0.48, h: 0.52, top: '#70e000', left: '#70e000', right: '#38b000' });
            drawBox(ctx, { x: gx, y: gy, z: 1.47, w: 0.55, d: 0.55, h: 0.16, top: '#ffffff', left: '#f4f7fb', right: '#d9f0ff' });
            drawBox(ctx, { x: gx + 0.1, y: gy + 0.1, z: 1.63, w: 0.36, d: 0.36, h: 0.32, top: '#d62828', left: '#d62828', right: '#8c1616' });
        },
    });

    // ==================== 6. NACIMIENTO TRADICIONAL + TREN DE JUGUETE (SURESTE) ====================
    entities.push({
        depth: 27.6 + 16.5,
        draw: (ctx, t) => {
            const gx = 26.2;
            const gy = 14.8;
            // Base de musgo verde + caminito de aserrín
            drawFlatTile(ctx, gx - 0.8, gy - 0.6, 4.8, 4.4, '#1b4332');
            drawFlatTile(ctx, gx - 0.4, gy - 0.2, 4.0, 3.6, '#2d6a4f');
            drawFlatTile(ctx, gx + 0.8, gy + 2.5, 1.4, 1.3, '#e9c46a');

            // Postes de madera del pesebre
            drawBox(ctx, { x: gx, y: gy, z: 0, w: 0.3, d: 0.3, h: 2.0, top: '#7c4223', left: '#5c2c1b', right: '#3a1f16' });
            drawBox(ctx, { x: gx + 2.9, y: gy, z: 0, w: 0.3, d: 0.3, h: 2.0, top: '#7c4223', left: '#5c2c1b', right: '#3a1f16' });
            drawBox(ctx, { x: gx, y: gy + 2.3, z: 0, w: 0.3, d: 0.3, h: 2.0, top: '#7c4223', left: '#5c2c1b', right: '#3a1f16' });
            drawBox(ctx, { x: gx + 2.9, y: gy + 2.3, z: 0, w: 0.3, d: 0.3, h: 2.0, top: '#7c4223', left: '#5c2c1b', right: '#3a1f16' });

            // José, Niño Jesús en cunita y María
            drawBox(ctx, { x: gx + 0.55, y: gy + 0.9, z: 0, w: 0.5, d: 0.5, h: 1.0, top: '#ffd6ba', left: '#8f4b2f', right: '#5c2c1b' });
            drawBox(ctx, { x: gx + 1.35, y: gy + 1.2, z: 0, w: 0.6, d: 0.45, h: 0.45, top: '#f4f7fb', left: '#d4a373', right: '#8f4b2f' });
            drawBox(ctx, { x: gx + 2.15, y: gy + 0.9, z: 0, w: 0.5, d: 0.5, h: 1.0, top: '#ffd6ba', left: '#219ebc', right: '#1d4e89' });

            // Techo de paja dorada
            drawBox(ctx, { x: gx - 0.25, y: gy - 0.25, z: 2.0, w: 3.7, d: 3.1, h: 0.4, top: '#e9c46a', left: '#d4a373', right: '#b07d3b', outline: '#24130d' });
            drawBox(ctx, { x: gx + 0.35, y: gy + 0.25, z: 2.4, w: 2.5, d: 2.1, h: 0.35, top: '#ffe169', left: '#e9c46a', right: '#b07d3b' });

            // Estrella de Belén flotando sobre el pesebre
            const floatZ = 3.6 + Math.sin(t * 2.8) * 0.2;
            drawBox(ctx, { x: gx + 1.35, y: gy + 1.05, z: floatZ, w: 0.55, d: 0.55, h: 0.55, top: '#ffffff', left: '#ffe169', right: '#ffb703' });

            // Borreguito blanco al lado
            drawBox(ctx, { x: gx + 0.1, y: gy + 2.9, z: 0, w: 0.65, d: 0.45, h: 0.45, top: '#ffffff', left: '#f4f7fb', right: '#d9f0ff' });
        },
    });

    // Tren de juguete + regalos cerca del Nacimiento
    entities.push({
        depth: 29.8 + 20.4,
        draw: (ctx) => {
            const gx = 28.4;
            const gy = 19.6;
            drawBox(ctx, { x: gx, y: gy, z: 0.15, w: 1.3, d: 0.85, h: 0.85, top: '#ff4d6d', left: '#d62828', right: '#8c1616', outline: '#070d1f' });
            drawBox(ctx, { x: gx + 0.15, y: gy + 0.2, z: 1.0, w: 0.4, d: 0.4, h: 0.55, top: '#ffb703', left: '#1b263b', right: '#070d1f' });
            drawBox(ctx, { x: gx + 1.55, y: gy + 0.05, z: 0.15, w: 1.05, d: 0.75, h: 0.65, top: '#4cc9f0', left: '#219ebc', right: '#125e75', outline: '#070d1f' });
        },
    });
    entities.push(createGiftEntity(26.4, 21.8, '#ff6b6b', '#d62828', '#8c1616', '#ffe169', 0.95));
    entities.push(createGiftEntity(27.6, 22.3, '#52b788', '#2d6a4f', '#1b4332', '#ffb703', 0.85));

    // ==================== 7. COFRE NAVIDEÑO DE MINECRAFT JAVA (SUR DE LA PLAZA) ====================
    entities.push({
        depth: 22.8 + 24.4,
        draw: (ctx, t) => {
            const gx = 21.8;
            const gy = 23.6;
            drawFlatTile(ctx, gx - 0.5, gy - 0.5, 2.8, 2.8, 'rgba(255, 183, 3, 0.25)');
            // Cuerpo rojo del cofre Minecraft Java
            drawBox(ctx, { x: gx, y: gy, z: 0, w: 1.75, d: 1.55, h: 1.45, top: '#e63946', left: '#c91f28', right: '#7d1118', outline: '#1b0407' });
            // Listón verde esmeralda con filo blanco
            drawBox(ctx, { x: gx + 0.65, y: gy - 0.03, z: 0, w: 0.45, d: 1.61, h: 1.48, top: '#40b56a', left: '#2d8a4e', right: '#1b5e34' });
            drawBox(ctx, { x: gx - 0.03, y: gy + 0.58, z: 0, w: 1.81, d: 0.4, h: 1.48, top: '#40b56a', left: '#2d8a4e', right: '#1b5e34' });
            // Broche dorado clásico al frente
            drawBox(ctx, { x: gx + 0.72, y: gy + 1.5, z: 0.65, w: 0.32, d: 0.16, h: 0.42, top: '#fff3b0', left: '#ffb703', right: '#9e6208', outline: '#1b0407' });
            // Chispitas doradas subiendo sobre el cofre
            for (let i = 0; i < 3; i++) {
                const phase = (t * 0.9 + i * 0.33) % 1;
                const p = isoProject(gx + 0.4 + i * 0.45, gy + 0.8, 1.6 + phase * 1.5);
                ctx.fillStyle = i % 2 === 0 ? '#ffe169' : '#ffffff';
                ctx.globalAlpha = 1 - phase;
                ctx.fillRect(Math.round(p.sx), Math.round(p.sy), 3, 3);
                ctx.globalAlpha = 1;
            }
        },
    });

    // ==================== 8. FAROLAS, MUÑECOS DE NIEVE Y PERSONITAS (MICHI & IAN) ====================
    // 4 farolas iluminando las esquinas de la plaza central
    entities.push(createLampEntity(8.4, 9.6));
    entities.push(createLampEntity(23.2, 9.6));
    entities.push(createLampEntity(8.4, 22.8));
    entities.push(createLampEntity(23.6, 22.2));

    // Michi & Ian paseando juntos en la entrada sur de la plaza
    entities.push(createVillagerEntity(18.6, 24.4, '#ef476f', '#d62828', '#8c1616'));
    entities.push(createVillagerEntity(19.6, 24.8, '#ffb703', '#2d6a4f', '#1b4332'));

    // Aldeano frente a los puestos
    entities.push(createVillagerEntity(7.4, 17.6, '#4cc9f0', '#219ebc', '#125e75'));

    // Muñecos de nieve en el pueblo
    entities.push(createSnowmanEntity(14.8, 25.0, '#d62828'));
    entities.push(createSnowmanEntity(24.6, 13.4, '#2d6a4f'));
    entities.push(createSnowmanEntity(4.2, 11.4, '#ffb703'));

    // ==================== 9. BOSQUE DENSO DE PINOS NEVADOS EN LOS 4 BORDES ====================
    const pines: [number, number, number, boolean][] = [
        [-4.0, 10.0, 1.05, false],
        [-3.0, 16.5, 1.1, true],
        [-1.2, 8.2, 0.95, true],
        [1.6, 6.2, 1.0, false],
        [10.2, 2.2, 1.05, true],
        [12.4, 3.8, 0.9, false],
        [20.4, 1.2, 1.1, false],
        [21.4, 5.6, 1.15, true],
        [24.4, 4.0, 1.0, false],
        [26.6, 6.8, 1.05, true],
        [28.6, 11.6, 1.0, false],
        [31.4, 15.2, 1.1, true],
        [3.2, 26.8, 1.05, true],
        [5.8, 29.2, 1.0, false],
        [15.6, 28.8, 1.05, true],
        [18.2, 27.6, 0.95, false],
        [24.6, 26.2, 1.1, true],
        [27.2, 25.4, 0.95, false],
        [11.2, 7.2, 0.85, true],
        [2.4, 19.6, 0.9, false],
    ];
    pines.forEach(([px, py, sc, deco]) => entities.push(createPineEntity(px, py, sc, deco)));

    // Orden estricto de profundidad isométrica (atrás → adelante)
    entities.sort((a, b) => a.depth - b.depth);
    return entities;
}

export function PixelIsoVillage({ className = '' }: PixelIsoVillageProps) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const hoverTileRef = useRef<{ gx: number; gy: number } | null>(null);
    const sparksRef = useRef<ClickSpark[]>([]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = STAGE_W;
        canvas.height = STAGE_H;

        const entities = buildVillageEntities();
        let rafId = 0;
        const start = performance.now();

        const drawGroundLayer = (t: number) => {
            // Fondo nocturno profundo tipo y-n10.com
            ctx.fillStyle = '#050814';
            ctx.fillRect(0, 0, STAGE_W, STAGE_H);

            // Cuadrícula isométrica de puntos cubriendo TODO el lienzo
            ctx.fillStyle = 'rgba(138, 196, 255, 0.14)';
            for (let gx = -12; gx <= 42; gx += 2) {
                for (let gy = -10; gy <= 42; gy += 2) {
                    const p = isoProject(gx, gy, 0);
                    if (p.sx < -10 || p.sx > STAGE_W + 10 || p.sy < -10 || p.sy > STAGE_H + 10) continue;
                    ctx.fillRect(Math.round(p.sx), Math.round(p.sy), 2, 2);
                }
            }

            // Parches suaves de nieve bajo las zonas de edificios
            drawFlatTile(ctx, -2, 11, 7.5, 7.5, 'rgba(168, 230, 255, 0.1)');
            drawFlatTile(ctx, 13.5, 0.5, 9, 6.5, 'rgba(168, 230, 255, 0.1)');
            drawFlatTile(ctx, 4.5, 22.5, 11.5, 8, 'rgba(168, 230, 255, 0.1)');
            drawFlatTile(ctx, 24.5, 13.5, 8.5, 10.5, 'rgba(168, 230, 255, 0.1)');

            // Laguna congelada brillante (lado izquierdo)
            drawFlatTile(ctx, 0.4, 20.8, 5.2, 5.4, '#133b6b');
            drawFlatTile(ctx, 0.8, 21.2, 4.4, 4.6, '#1f6f9f');
            drawFlatTile(ctx, 1.3, 21.8, 3.2, 3.4, '#3aaed8');
            // Reflejo animado sobre el agua
            const ripple = Math.sin(t * 2.4) * 0.25;
            drawFlatTile(ctx, 1.8 + ripple, 22.4, 1.5, 0.35, 'rgba(244, 247, 251, 0.65)');
            drawFlatTile(ctx, 2.4 - ripple, 23.8, 1.2, 0.3, 'rgba(217, 240, 255, 0.55)');

            // Caminos nevados conectando el Árbol, la Cabaña, la Plaza y el Cofre
            drawFlatTile(ctx, 6.8, 7.8, 1.8, 4.2, 'rgba(217, 240, 255, 0.16)');
            drawFlatTile(ctx, 19.6, 22.0, 2.6, 4.5, 'rgba(217, 240, 255, 0.16)');

            // ==================== PLAZA CENTRAL PARA EL MENSAJE 2027 ====================
            // Centrada exactamente en (16, 16) -> pantalla (480, 292)
            drawFlatTile(ctx, 8.4, 9.2, 15.2, 13.6, '#0d1a3a');
            drawFlatTile(ctx, 8.8, 9.6, 14.4, 12.8, '#070d1f');

            // Borde dorado luminoso alrededor de la plaza central
            const c1 = isoProject(8.8, 9.6);
            const c2 = isoProject(23.2, 9.6);
            const c3 = isoProject(23.2, 22.4);
            const c4 = isoProject(8.8, 22.4);
            ctx.strokeStyle = 'rgba(255, 183, 3, 0.72)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(c1.sx, c1.sy);
            ctx.lineTo(c2.sx, c2.sy);
            ctx.lineTo(c3.sx, c3.sy);
            ctx.lineTo(c4.sx, c4.sy);
            ctx.closePath();
            ctx.stroke();

            // Marco interior sutil punteado
            const i1 = isoProject(9.4, 10.2);
            const i2 = isoProject(22.6, 10.2);
            const i3 = isoProject(22.6, 21.8);
            const i4 = isoProject(9.4, 21.8);
            ctx.strokeStyle = 'rgba(168, 230, 255, 0.22)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(i1.sx, i1.sy);
            ctx.lineTo(i2.sx, i2.sy);
            ctx.lineTo(i3.sx, i3.sy);
            ctx.lineTo(i4.sx, i4.sy);
            ctx.closePath();
            ctx.stroke();

            // Baldosa resaltada bajo el cursor del usuario (interactivo!)
            if (hoverTileRef.current) {
                const { gx, gy } = hoverTileRef.current;
                drawFlatTile(ctx, gx, gy, 1, 1, 'rgba(255, 225, 105, 0.25)');
            }
        };

        const drawFloatingAtmosphere = (t: number) => {
            // Nubes voxel flotando lentamente (igual que en y-n10.com)
            const drift = Math.sin(t * 0.4) * 1.4;
            const clouds: [number, number, number][] = [
                [2.5 + drift, 2.0, 6.2],
                [28.0 - drift, 4.5, 6.5],
                [13.5 + drift * 0.7, 31.5, 5.5],
            ];
            clouds.forEach(([cx, cy, cz]) => {
                // Sombra suave de la nube sobre el piso
                drawFlatTile(ctx, cx, cy, 2.8, 1.4, 'rgba(2, 4, 10, 0.35)');
                drawBox(ctx, { x: cx, y: cy, z: cz, w: 2.2, d: 1.2, h: 0.45, top: '#ffffff', left: '#d9f0ff', right: '#a8e6ff' });
                drawBox(ctx, { x: cx + 0.4, y: cy + 0.15, z: cz + 0.45, w: 1.3, d: 0.85, h: 0.35, top: '#ffffff', left: '#f4f7fb', right: '#d9f0ff' });
            });

            // Trineo de Santa voxel cruzando el borde superior cada ~18s
            const sleighCycle = (t * 0.065) % 1;
            if (sleighCycle < 0.55) {
                const prog = sleighCycle / 0.55;
                const sgx = 26 - prog * 34;
                const sgy = -2 + prog * 16;
                const sgz = 7.4 + Math.sin(t * 4) * 0.25;
                // Reno voxel + trineo rojo
                drawBox(ctx, { x: sgx - 1.8, y: sgy + 0.2, z: sgz, w: 0.75, d: 0.45, h: 0.55, top: '#a86b32', left: '#8d5524', right: '#5c3413' });
                drawBox(ctx, { x: sgx - 2.0, y: sgy + 0.32, z: sgz + 0.2, w: 0.2, d: 0.2, h: 0.2, top: '#ff4d6d', left: '#ff4d6d', right: '#d62828' });
                drawBox(ctx, { x: sgx, y: sgy, z: sgz, w: 1.45, d: 0.85, h: 0.6, top: '#ff4d6d', left: '#d62828', right: '#8c1616' });
                drawBox(ctx, { x: sgx + 0.35, y: sgy + 0.2, z: sgz + 0.6, w: 0.5, d: 0.45, h: 0.5, top: '#ffffff', left: '#d62828', right: '#8c1616' });
            }

            // Chispas interactivas al hacer clic en la aldea
            const sparks = sparksRef.current;
            for (let i = sparks.length - 1; i >= 0; i--) {
                const sp = sparks[i];
                sp.gx += sp.vx;
                sp.gy += sp.vy;
                sp.gz += sp.vz;
                sp.vz -= 0.025;
                sp.life -= 0.025;
                if (sp.life <= 0 || sp.gz < 0) {
                    sparks.splice(i, 1);
                    continue;
                }
                const pt = isoProject(sp.gx, sp.gy, sp.gz);
                ctx.globalAlpha = sp.life;
                ctx.fillStyle = sp.color;
                ctx.fillRect(Math.round(pt.sx), Math.round(pt.sy), 4, 4);
                ctx.globalAlpha = 1;
            }
        };

        const render = (now: number) => {
            const t = (now - start) / 1000;
            drawGroundLayer(t);
            for (let i = 0; i < entities.length; i++) {
                entities[i].draw(ctx, t);
            }
            drawFloatingAtmosphere(t);
            rafId = window.requestAnimationFrame(render);
        };

        rafId = window.requestAnimationFrame(render);

        const handlePointerMove = (e: PointerEvent) => {
            const rect = canvas.getBoundingClientRect();
            const sx = ((e.clientX - rect.left) / rect.width) * STAGE_W;
            const sy = ((e.clientY - rect.top) / rect.height) * STAGE_H;
            const { gx, gy } = screenToGrid(sx, sy);
            hoverTileRef.current = { gx: Math.floor(gx), gy: Math.floor(gy) };
        };

        const handlePointerDown = (e: PointerEvent) => {
            const rect = canvas.getBoundingClientRect();
            const sx = ((e.clientX - rect.left) / rect.width) * STAGE_W;
            const sy = ((e.clientY - rect.top) / rect.height) * STAGE_H;
            const { gx, gy } = screenToGrid(sx, sy);
            const colors = ['#ffe169', '#ff4d6d', '#4cc9f0', '#52b788', '#ffffff'];
            for (let i = 0; i < 12; i++) {
                sparksRef.current.push({
                    gx,
                    gy,
                    gz: 0.4,
                    vx: (Math.random() - 0.5) * 0.16,
                    vy: (Math.random() - 0.5) * 0.16,
                    vz: 0.22 + Math.random() * 0.18,
                    color: colors[i % colors.length],
                    life: 1,
                });
            }
        };

        const handlePointerLeave = () => {
            hoverTileRef.current = null;
        };

        canvas.addEventListener('pointermove', handlePointerMove, { passive: true });
        canvas.addEventListener('pointerdown', handlePointerDown, { passive: true });
        canvas.addEventListener('pointerleave', handlePointerLeave);

        return () => {
            window.cancelAnimationFrame(rafId);
            canvas.removeEventListener('pointermove', handlePointerMove);
            canvas.removeEventListener('pointerdown', handlePointerDown);
            canvas.removeEventListener('pointerleave', handlePointerLeave);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className={`pixel-art block h-full w-full cursor-crosshair ${className}`}
            aria-label="Aldea navideña isométrica 3D con todos los elementos del recorrido"
        />
    );
}