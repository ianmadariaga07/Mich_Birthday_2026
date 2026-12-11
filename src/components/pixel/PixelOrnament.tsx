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
    red: {
        base: '#d62828',
        mid: '#b51d1d',
        dark: '#7a1111',
        light: '#ff758f',
        stripe: '#ffb703',
        badgeBorder: '#ff758f',
    },
    gold: {
        base: '#e09f1f',
        mid: '#c48412',
        dark: '#855306',
        light: '#fff3b0',
        stripe: '#d62828',
        badgeBorder: '#ffe169',
    },
    cyan: {
        base: '#219ebc',
        mid: '#1982a0',
        dark: '#0f4c63',
        light: '#b8ecff',
        stripe: '#f4f7fb',
        badgeBorder: '#a8e6ff',
    },
    green: {
        base: '#2d6a4f',
        mid: '#23553f',
        dark: '#143325',
        light: '#74c69d',
        stripe: '#ffb703',
        badgeBorder: '#74c69d',
    },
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
            animate={{ rotate: [-1.5, 1.5, -1.5] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: swayDelay }}
            whileHover={{ rotate: 4, scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="group relative flex cursor-pointer flex-col items-center focus:outline-none"
            aria-label={`${value} ${label}`}
        >
            {/* Hilo dorado pixelado */}
            <div
                style={{ height: `${stringHeight}px` }}
                className="w-[3px] bg-[#ffb703] shadow-[2px_0_0_rgba(7,13,31,0.8)]"
            />

            {/* Esfera pixel art 32x36 */}
            <div className="relative h-28 w-28 sm:h-32 sm:w-32 md:h-36 md:w-36">
                <svg
                    viewBox="0 0 32 36"
                    className="pixel-art h-full w-full drop-shadow-[0_6px_0_rgba(7,13,31,0.8)]"
                    shapeRendering="crispEdges"
                >
                    {/* Aro superior */}
                    <rect x="14" y="0" width="4" height="1" fill="#ffe169" />
                    <rect x="13" y="1" width="1" height="2" fill="#ffb703" />
                    <rect x="18" y="1" width="1" height="2" fill="#ffb703" />

                    {/* Casquillo dorado detallado */}
                    <rect x="11" y="3" width="10" height="4" fill="#070d1f" />
                    <rect x="12" y="4" width="8" height="3" fill="#e09f1f" />
                    <rect x="13" y="4" width="2" height="3" fill="#fff3b0" />
                    <rect x="18" y="4" width="2" height="3" fill="#9e6208" />

                    {/* Contorno exterior oscuro */}
                    <path
                        d="M11 7 H21 V8 H24 V10 H26 V12 H28 V15 H29 V25 H28 V28 H26 V30 H24 V32 H21 V33 H11 V32 H8 V30 H6 V28 H4 V25 H3 V15 H4 V12 H6 V10 H8 V8 H11 Z"
                        fill="#070d1f"
                    />

                    {/* Cuerpo base */}
                    <path
                        d="M11 8 H21 V9 H23 V11 H25 V13 H27 V15 H28 V25 H27 V27 H25 V29 H23 V31 H21 V32 H11 V31 H9 V29 H7 V27 H5 V25 H4 V15 H5 V13 H7 V11 H9 V9 H11 Z"
                        fill={p.base}
                    />

                    {/* Sombra media derecha e inferior */}
                    <path
                        d="M24 12 H25 V13 H27 V15 H28 V25 H27 V27 H25 V29 H23 V31 H21 V32 H12 V30 H19 V29 H22 V27 H24 V24 H25 V15 H24 Z"
                        fill={p.mid}
                    />
                    <path
                        d="M26 15 H28 V25 H27 V27 H25 V29 H23 V31 H21 V32 H15 V31 H20 V29 H23 V27 H25 V24 H26 Z"
                        fill={p.dark}
                    />

                    {/* Franjas decorativas arriba y abajo (dejan el centro libre para el número) */}
                    <rect x="7" y="11" width="18" height="1" fill={p.stripe} />
                    <rect x="9" y="12" width="14" height="1" fill="#070d1f" opacity="0.22" />
                    <rect x="7" y="28" width="18" height="1" fill={p.stripe} />

                    {/* Destello pixelado superior izquierdo */}
                    <rect x="8" y="10" width="3" height="1" fill={p.light} />
                    <rect x="6" y="12" width="3" height="2" fill={p.light} />
                    <rect x="6" y="14" width="2" height="3" fill={p.light} />
                    <rect x="7" y="12" width="1" height="2" fill="#ffffff" />

                    {/* Pequeño rebote de luz inferior */}
                    <rect x="10" y="30" width="4" height="1" fill={p.light} opacity="0.45" />
                </svg>

                {/* Número principal grande y nítido en el centro */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center pt-3">
          <span
              className="font-(--font-arcade) text-[20px] leading-none tracking-tight text-white tabular-nums sm:text-[24px] md:text-[26px]"
              style={{
                  textShadow:
                      '2px 0 0 #070d1f, -2px 0 0 #070d1f, 0 2px 0 #070d1f, 0 -2px 0 #070d1f, 2px 3px 0 #070d1f',
              }}
          >
            {value}
          </span>
                </div>

                {/* Plaquita propia para la etiqueta (nunca choca con las franjas) */}
                <div className="pointer-events-none absolute inset-x-0 -bottom-1 flex justify-center">
          <span
              style={{ borderColor: p.badgeBorder }}
              className="border-2 bg-[#070d1f] px-2 py-0.5 font-(--font-arcade) text-[7px] leading-none tracking-wider text-[#f4f7fb] shadow-[0_3px_0_rgba(7,13,31,0.85)] sm:text-[8px]"
          >
            {label}
          </span>
                </div>
            </div>
        </motion.button>
    );
}