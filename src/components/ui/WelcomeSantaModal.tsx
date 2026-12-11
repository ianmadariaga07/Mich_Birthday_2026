import { AnimatePresence, motion } from 'motion/react';
import { WELCOME_SANTA_LETTER } from '../../data/michData';
import { useQuest } from '../../context/QuestContext';

interface WelcomeSantaModalProps {
    open: boolean;
    onClose: () => void;
}

const FRAME_LIGHTS = [
    '#ff4d6d',
    '#ffb703',
    '#4cc9f0',
    '#52b788',
    '#ff4d6d',
    '#ffe169',
    '#4cc9f0',
    '#52b788',
    '#ff4d6d',
    '#ffb703',
    '#4cc9f0',
    '#52b788',
];

export function WelcomeSantaModal({ open, onClose }: WelcomeSantaModalProps) {
    const { playBeep, triggerAchievement } = useQuest();

    const handleStart = () => {
        playBeep('unlock');
        onClose();
        triggerAchievement(
            '★ PASEO NAVIDEÑO INICIADO ★',
            'Explora el pueblo y encuentra los 5 objetos ocultos.',
        );
    };

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-[#040814]/88 p-3 backdrop-blur-[3px] sm:p-6"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="santa-welcome-title"
                >
                    <motion.div
                        initial={{ scale: 0.9, y: 20 }}
                        animate={{ scale: 1, y: 0 }}
                        exit={{ scale: 0.92, y: 12 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto"
                    >
                        {/* Guirnalda pixel art con luces navideñas coronando la carta */}
                        <div className="relative z-10 -mb-2 flex w-full justify-center overflow-hidden">
                            <svg
                                viewBox="0 0 240 28"
                                className="pixel-art h-8 w-full max-w-2xl drop-shadow-[0_3px_0_#070d1f] sm:h-10"
                                shapeRendering="crispEdges"
                            >
                                {/* Ramas tupidas */}
                                <path
                                    d="M0 4 H240 V14 H228 V19 H212 V15 H196 V20 H178 V14 H160 V19 H142 V15 H120 V20 H98 V15 H80 V19 H62 V14 H44 V20 H28 V15 H12 V19 H0 Z"
                                    fill="#123524"
                                />
                                <path
                                    d="M4 6 H236 V12 H222 V15 H202 V12 H182 V16 H158 V12 H134 V16 H106 V12 H82 V16 H58 V12 H38 V15 H18 V12 H4 Z"
                                    fill="#1b4332"
                                />
                                <rect x="16" y="7" width="24" height="3" fill="#2d6a4f" />
                                <rect x="68" y="7" width="28" height="3" fill="#2d6a4f" />
                                <rect x="144" y="7" width="28" height="3" fill="#2d6a4f" />
                                <rect x="198" y="7" width="24" height="3" fill="#2d6a4f" />

                                {/* Moño rojo central */}
                                <rect x="111" y="4" width="18" height="9" fill="#d62828" />
                                <rect x="117" y="6" width="6" height="5" fill="#ff758f" />
                                <rect x="112" y="13" width="4" height="7" fill="#a81c1c" />
                                <rect x="124" y="13" width="4" height="7" fill="#a81c1c" />

                                {/* Focos navideños parpadeantes */}
                                {FRAME_LIGHTS.map((color, idx) => (
                                    <g key={idx}>
                                        <rect x={12 + idx * 19} y="15" width="3" height="2" fill="#495057" />
                                        <rect
                                            x={11 + idx * 19}
                                            y="17"
                                            width="5"
                                            height="6"
                                            fill={color}
                                            style={{
                                                animation: 'bulb-blink 1.1s steps(2, end) infinite',
                                                animationDelay: `${idx * 0.14}s`,
                                            }}
                                        />
                                        <rect x={12 + idx * 19} y="18" width="1" height="2" fill="#ffffff" />
                                    </g>
                                ))}
                            </svg>
                        </div>

                        {/* Marco postal navideño + pergamino de Papá Noel */}
                        <div className="north-pole-mail-frame">
                            <div className="north-pole-paper relative p-5 text-[#2b1710] sm:p-8">
                                {/* Cabecera con retrato de Santa + Sello Oficial del Polo Norte */}
                                <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-dashed border-[#8f4b2f]/50 pb-4">
                                    <div className="flex items-center gap-3">
                                        {/* Retrato pixel art de Papá Noel */}
                                        <svg
                                            viewBox="0 0 24 24"
                                            className="pixel-art h-14 w-14 shrink-0 border-2 border-[#8f4b2f] bg-[#0b132b] p-1"
                                            shapeRendering="crispEdges"
                                        >
                                            <rect x="7" y="2" width="10" height="4" fill="#d62828" />
                                            <rect x="17" y="4" width="3" height="3" fill="#ffffff" />
                                            <rect x="5" y="6" width="14" height="3" fill="#f4f7fb" />
                                            <rect x="6" y="9" width="12" height="5" fill="#ffd6ba" />
                                            <rect x="8" y="10" width="2" height="2" fill="#070d1f" />
                                            <rect x="14" y="10" width="2" height="2" fill="#070d1f" />
                                            <rect x="11" y="12" width="2" height="2" fill="#ef476f" />
                                            {/* Barba blanca */}
                                            <rect x="5" y="14" width="14" height="5" fill="#f4f7fb" />
                                            <rect x="7" y="19" width="10" height="3" fill="#d9f0ff" />
                                        </svg>

                                        <div>
                      <span className="inline-block border-2 border-[#d62828] bg-[#d62828]/10 px-2 py-0.5 font-(--font-arcade) text-[7px] text-[#b51d1d] sm:text-[8px]">
                        {WELCOME_SANTA_LETTER.stampTop}
                      </span>
                                            <p className="mt-1.5 text-xs font-bold text-[#6b3420]">
                                                {WELCOME_SANTA_LETTER.stampCode}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Sello rojo oficial del Polo Norte */}
                                    <div className="flex h-16 w-16 -rotate-12 flex-col items-center justify-center border-2 border-dashed border-[#b51d1d] bg-[#d62828]/10 p-1 text-center">
                    <span className="font-(--font-arcade) text-[6px] leading-tight text-[#b51d1d]">
                      POLO NORTE
                    </span>
                                        <span className="my-0.5 font-(--font-arcade) text-[8px] text-[#8c1d24]">
                      ★ VIP ★
                    </span>
                                        <span className="font-(--font-arcade) text-[5px] text-[#b51d1d]">
                      MICHI 22
                    </span>
                                    </div>
                                </div>

                                {/* Título y texto de bienvenida */}
                                <h2
                                    id="santa-welcome-title"
                                    className="mt-5 font-(--font-arcade) text-sm leading-relaxed text-[#8c1d24] sm:text-base"
                                >
                                    {WELCOME_SANTA_LETTER.title}
                                </h2>

                                <div className="mt-4 space-y-4 text-base leading-relaxed text-[#2b1710] sm:text-lg">
                                    {WELCOME_SANTA_LETTER.paragraphs.map((text, idx) => (
                                        <p key={idx}>{text}</p>
                                    ))}
                                </div>

                                {/* Firma + Botón para entrar al paseo */}
                                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t-2 border-dashed border-[#8f4b2f]/50 pt-5">
                                    <p className="font-(--font-arcade) text-[9px] text-[#5c2c1b] sm:text-[10px]">
                                        {WELCOME_SANTA_LETTER.signature}
                                    </p>

                                    <button
                                        type="button"
                                        onClick={handleStart}
                                        className="pixel-btn bg-[#2d6a4f] px-5 py-3 text-[10px] text-[#ffe169] sm:text-xs"
                                    >
                                        {WELCOME_SANTA_LETTER.ctaLabel}
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Tira de lucecitas inferior */}
                        <div className="mt-2 flex items-center justify-center gap-3" aria-hidden="true">
                            {FRAME_LIGHTS.slice(0, 8).map((color, i) => (
                                <span
                                    key={i}
                                    className="inline-block h-2.5 w-2.5 border border-[#070d1f]"
                                    style={{
                                        backgroundColor: color,
                                        animation: 'bulb-blink 1.2s steps(2, end) infinite',
                                        animationDelay: `${i * 0.18}s`,
                                    }}
                                />
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}