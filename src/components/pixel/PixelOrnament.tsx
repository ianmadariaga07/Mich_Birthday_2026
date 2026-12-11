import { motion } from 'motion/react';

interface PixelOrnamentProps {
    value: string;
    label: string;
    color: 'red' | 'gold' | 'cyan' | 'green';
    stringHeight?: number;
    swayDelay?: number;
    onTap?: () => void;
}

const PALETTE = {
    red: { base: '#d62828', dark: '#8c1616', light: '#ff6b6b', stripe: '#ffb703' },
    gold: { base: '#e09f1f', dark: '#9e6208', light: '#ffe169', stripe: '#d62828' },
    cyan: { base: '#219ebc', dark: '#125e75', light: '#8ecae6', stripe: '#f4f7fb' },
    green: { base: '#2d6a4f', dark: '#1b4332', light: '#52b788', stripe: '#ffb703' },
};

export function PixelOrnament({
                                  value,
                                  label,
                                  color,
                                  stringHeight = 28,
                                  swayDelay = 0,
                                  onTap,
                              }: PixelOrnamentProps) {
    const p = PALETTE[color];

    return (
        <motion.button
            type="button"
            onClick={onTap}
            style={{ transformOrigin: 'top center' }}
            animate={{ rotate: [-2.2, 2.2, -2.2] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: swayDelay }}
            whileHover={{ rotate: 6, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative flex cursor-pointer flex-col items-center focus:outline-none"
            aria-label={`${value} ${label}`}
        >
            {/* Hilo pixelado colgando desde arriba */}
            <div
                style={{ height: `${stringHeight}px` }}
                className="w-[3px] bg-[#ffb703]/80 shadow-[2px_0_0_rgba(7,13,31,0.7)]"
            />

            {/* Esfera pixel art */}
            <div className="relative h-24 w-24 sm:h-28 sm:w-28 md:h-32 md:w-32">
                <svg
                    viewBox="0 0 28 32"
                    className="pixel-art h-full w-full drop-shadow-[0_6px_0_rgba(7,13,31,0.75)]"
                    shapeRendering="crispEdges"
                >
                    {/* Aro superior */}
                    <rect x="12" y="0" width="4" height="1" fill="#ffb703" />
                    <rect x="11" y="1" width="1" height="2" fill="#ffb703" />
                    <rect x="16" y="1" width="1" height="2" fill="#ffb703" />

                    {/* Casquillo metálico */}
                    <rect x="10" y="3" width="8" height="3" fill="#e09f1f" />
                    <rect x="11" y="3" width="2" height="3" fill="#ffe169" />
                    <rect x="16" y="3" width="2" height="3" fill="#9e6208" />

                    {/* Contorno oscuro pixelado de la esfera */}
                    <path
                        d="M9 6 H19 V7 H22 V9 H24 V12 H25 V22 H24 V25 H22 V27 H19 V29 H9 V27 H6 V25 H4 V22 H3 V12 H4 V9 H6 V7 H9 Z"
                        fill="#070d1f"
                    />

                    {/* Cuerpo base */}
                    <path
                        d="M9 7 H19 V8 H21 V10 H23 V12 H24 V22 H23 V24 H21 V26 H19 V28 H9 V26 H7 V24 H5 V22 H4 V12 H5 V10 H7 V8 H9 Z"
                        fill={p.base}
                    />

                    {/* Sombra inferior derecha */}
                    <path
                        d="M22 12 H24 V22 H23 V24 H21 V26 H19 V28 H11 V26 H17 V24 H20 V21 H22 Z"
                        fill={p.dark}
                    />

                    {/* Banda decorativa pixelada en la parte superior e inferior */}
                    <rect x="5" y="11" width="18" height="1" fill={p.stripe} opacity="0.85" />
                    <rect x="5" y="23" width="18" height="1" fill={p.stripe} opacity="0.85" />

                    {/* Reflejo pixelado superior izquierdo */}
                    <rect x="7" y="9" width="3" height="1" fill={p.light} />
                    <rect x="6" y="10" width="2" height="3" fill={p.light} />
                    <rect x="7" y="10" width="1" height="1" fill="#ffffff" />
                </svg>

                {/* Número y etiqueta encima de la esfera */}
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pt-4">
          <span className="font-(--font-arcade) text-base text-white drop-shadow-[2px_2px_0_#070d1f] sm:text-xl md:text-2xl">
            {value}
          </span>
                    <span className="mt-1 font-(--font-arcade) text-[7px] tracking-wider text-[#f4f7fb]/90 drop-shadow-[1px_1px_0_#070d1f] sm:text-[8px]">
            {label}
          </span>
                </div>
            </div>
        </motion.button>
    );
}