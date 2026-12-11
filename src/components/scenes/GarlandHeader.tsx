import { useState } from 'react';
import { useQuest } from '../../context/QuestContext';

export function GarlandHeader() {
    const { foundIds, collectItem, soundEnabled, toggleSound, blizzardMode, toggleBlizzard, playBeep } =
        useQuest();
    const [rebelClicks, setRebelClicks] = useState(0);
    const [lightsPattern, setLightsPattern] = useState<'normal' | 'party'>('normal');

    const rebelFixed = foundIds.includes('rebel-bulb');

    const handleRebelClick = () => {
        if (rebelFixed) {
            setLightsPattern((prev) => (prev === 'normal' ? 'party' : 'normal'));
            playBeep('click');
            return;
        }
        const next = rebelClicks + 1;
        setRebelClicks(next);
        playBeep('click');
        if (next >= 3) {
            collectItem('rebel-bulb');
        }
    };

    return (
        <header className="sticky top-0 z-40 w-full select-none bg-[#070d1f]/90 backdrop-blur-[2px]">
            {/* Barra de navegación compacta */}
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2 text-xs sm:px-6">
                <a
                    href="#hero"
                    className="font-(--font-arcade) text-[10px] tracking-wider text-[#ffb703] sm:text-xs"
                >
                    MICH_LVL_22
                </a>

                <nav className="hidden items-center gap-4 text-sm text-[#a8e6ff] md:flex">
                    <a href="#hero" className="hover:text-white">
                        Mirador
                    </a>
                    <a href="#wrapped" className="hover:text-white">
                        Wrapped 2026
                    </a>
                    <a href="#tree" className="hover:text-white">
                        Árbol
                    </a>
                    <a href="#letter" className="hover:text-white">
                        Carta
                    </a>
                </nav>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={toggleBlizzard}
                        title="Cambiar intensidad de nieve"
                        className="border-2 border-[#a8e6ff]/60 bg-[#111c3a] px-2 py-1 text-[11px] text-[#a8e6ff] hover:border-white hover:text-white"
                    >
                        {blizzardMode ? 'VENTISCA' : 'NIEVE'}
                    </button>
                    <button
                        type="button"
                        onClick={toggleSound}
                        title="Activar o silenciar efectos 8-bit"
                        className="border-2 border-[#ffb703]/70 bg-[#111c3a] px-2 py-1 text-[11px] text-[#ffb703] hover:border-white hover:text-white"
                    >
                        {soundEnabled ? 'SFX ON' : 'SFX OFF'}
                    </button>
                </div>
            </div>

            {/* Guirnalda pixel art en mosaico sin estiramiento */}
            <div className="relative flex h-9 w-full justify-center overflow-hidden border-t-2 border-[#162447]">
                {Array.from({ length: 14 }).map((_, tileIdx) => {
                    const isCenterTile = tileIdx === 6;
                    return (
                        <svg
                            key={tileIdx}
                            viewBox="0 0 120 28"
                            className="pixel-art h-9 w-38.5 shrink-0"
                            shapeRendering="crispEdges"
                        >
                            {/* Ramas de pino en 3 tonos */}
                            <rect x="0" y="0" width="120" height="7" fill="#123524" />
                            <path
                                d="M0 7 H14 V12 H24 V9 H40 V13 H54 V8 H70 V13 H86 V9 H104 V13 H114 V9 H120 V7 Z"
                                fill="#1b4332"
                            />
                            <path
                                d="M6 3 H18 V6 H6 Z M32 4 H48 V7 H32 Z M66 3 H82 V6 H66 Z M98 4 H114 V7 H98 Z"
                                fill="#2d6a4f"
                            />

                            {/* Cable de la serie */}
                            <path
                                d="M0 11 H14 V15 H36 V18 H60 V14 H84 V18 H106 V14 H120"
                                fill="none"
                                stroke="#070d1f"
                                strokeWidth="1.5"
                            />

                            {/* Esferas pequeñas en las ramas */}
                            <rect x="24" y="6" width="4" height="4" fill="#d62828" />
                            <rect x="25" y="7" width="1" height="1" fill="#ffd6e0" />
                            <rect x="92" y="6" width="4" height="4" fill="#ffb703" />
                            <rect x="93" y="7" width="1" height="1" fill="#fff3b0" />

                            {/* Focos navideños (cuadrados y nítidos) */}
                            {[
                                { x: 14, y: 17, color: '#ff4d6d', delay: '0s' },
                                { x: 36, y: 20, color: '#ffb703', delay: '0.35s' },
                                { x: 60, y: 16, color: '#4cc9f0', delay: '0.15s', isRebel: isCenterTile },
                                { x: 84, y: 20, color: '#52b788', delay: '0.6s' },
                                { x: 106, y: 17, color: '#ff4d6d', delay: '0.25s' },
                            ].map((bulb, i) => {
                                const isRebel = Boolean(bulb.isRebel);
                                const blinkSpeed =
                                    isRebel && !rebelFixed ? '0.26s' : lightsPattern === 'party' ? '0.45s' : '1.4s';

                                return (
                                    <g
                                        key={i}
                                        onClick={isRebel ? handleRebelClick : undefined}
                                        className={isRebel ? 'cursor-pointer' : undefined}
                                    >
                                        <rect x={bulb.x - 1} y={bulb.y - 3} width="3" height="2" fill="#495057" />
                                        <rect
                                            x={bulb.x - 2}
                                            y={bulb.y - 1}
                                            width="5"
                                            height="6"
                                            fill={isRebel && !rebelFixed ? '#ff006e' : bulb.color}
                                            style={{
                                                animation: `bulb-blink ${blinkSpeed} steps(2, end) infinite`,
                                                animationDelay: bulb.delay,
                                            }}
                                        />
                                        <rect x={bulb.x - 1} y={bulb.y} width="1" height="2" fill="#ffffff" opacity="0.85" />
                                        {isRebel && !rebelFixed && (
                                            <title>Este foco parpadea raro... dale 3 clics para arreglarlo</title>
                                        )}
                                    </g>
                                );
                            })}
                        </svg>
                    );
                })}
            </div>
        </header>
    );
}