import { useEffect, useState } from 'react';
import { useQuest } from '../../context/QuestContext';

type SceneId = 'hero' | 'wrapped' | 'tree' | 'letter' | 'footer';

const SCENE_THEMES: Record<
    SceneId,
    { barBg: string; border: string; linkText: string; activeText: string }
> = {
    hero: {
        barBg: 'bg-[#070d1f]/90',
        border: 'border-[#162447]',
        linkText: 'text-[#a8e6ff]',
        activeText: 'text-[#ffb703]',
    },
    wrapped: {
        barBg: 'bg-[#24130d]/95',
        border: 'border-[#5c2c24]',
        linkText: 'text-[#f4d5b8]',
        activeText: 'text-[#ffe169]',
    },
    tree: {
        barBg: 'bg-[#0e1d3d]/92',
        border: 'border-[#274472]',
        linkText: 'text-[#a8e6ff]',
        activeText: 'text-[#52b788]',
    },
    letter: {
        barBg: 'bg-[#4a0a12]/95',
        border: 'border-[#8c1d24]',
        linkText: 'text-[#f4d5b8]',
        activeText: 'text-[#ffe169]',
    },
    footer: {
        barBg: 'bg-[#090d1c]/95',
        border: 'border-[#273763]',
        linkText: 'text-[#a8e6ff]',
        activeText: 'text-[#ffb703]',
    },
};

const NAV_LINKS: { id: SceneId; label: string }[] = [
    { id: 'hero', label: 'Mirador' },
    { id: 'wrapped', label: 'Wrapped 2026' },
    { id: 'tree', label: 'Árbol' },
    { id: 'letter', label: 'Carta' },
];

export function GarlandHeader() {
    const { foundIds, collectItem, soundEnabled, toggleSound, blizzardMode, toggleBlizzard, playBeep } =
        useQuest();
    const [rebelClicks, setRebelClicks] = useState(0);
    const [lightsPattern, setLightsPattern] = useState<'normal' | 'party'>('normal');
    const [activeScene, setActiveScene] = useState<SceneId>('hero');

    const rebelFixed = foundIds.includes('rebel-bulb');
    const theme = SCENE_THEMES[activeScene];

    useEffect(() => {
        const ids: SceneId[] = ['hero', 'wrapped', 'tree', 'letter'];
        const sections = ids
            .map((id) => document.getElementById(id))
            .filter((el): el is HTMLElement => Boolean(el));

        if (sections.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
                if (visible[0]) {
                    setActiveScene(visible[0].target.id as SceneId);
                }
            },
            {
                rootMargin: '-18% 0px -55% 0px',
                threshold: [0.1, 0.35, 0.6],
            },
        );

        sections.forEach((sec) => observer.observe(sec));
        return () => observer.disconnect();
    }, []);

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
        <header className="pointer-events-none sticky top-0 z-40 w-full select-none">
            {/* Barra superior que adopta el color de la escena activa */}
            <div
                className={`pointer-events-auto border-b-2 backdrop-blur-[2px] transition-colors duration-500 ${theme.barBg} ${theme.border}`}
            >
                <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2.5 text-xs sm:px-6">
                    <a
                        href="#hero"
                        className={`font-(--font-arcade) text-[10px] tracking-wider transition-colors sm:text-xs ${theme.activeText}`}
                    >
                        MICH_LVL_22
                    </a>

                    <nav className="hidden items-center gap-5 text-sm md:flex">
                        {NAV_LINKS.map((item) => {
                            const isActive = activeScene === item.id;
                            return (
                                <a
                                    key={item.id}
                                    href={`#${item.id}`}
                                    className={`transition-colors hover:text-white ${
                                        isActive ? `${theme.activeText} underline decoration-2 underline-offset-4` : theme.linkText
                                    }`}
                                >
                                    {item.label}
                                </a>
                            );
                        })}
                    </nav>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={toggleBlizzard}
                            title="Cambiar intensidad de nieve"
                            className="border-2 border-[#a8e6ff]/60 bg-black/30 px-2 py-1 text-[11px] text-[#a8e6ff] hover:border-white hover:text-white"
                        >
                            {blizzardMode ? 'VENTISCA' : 'NIEVE'}
                        </button>
                        <button
                            type="button"
                            onClick={toggleSound}
                            title="Activar o silenciar efectos 8-bit"
                            className="border-2 border-[#ffb703]/70 bg-black/30 px-2 py-1 text-[11px] text-[#ffb703] hover:border-white hover:text-white"
                        >
                            {soundEnabled ? 'SFX ON' : 'SFX OFF'}
                        </button>
                    </div>
                </div>
            </div>

            {/* Guirnalda pixel art más grande, transparente y colgada directo sobre cada escena */}
            <div className="pointer-events-none relative -mt-[1px] flex h-12 w-full justify-center overflow-hidden bg-transparent sm:h-14">
                {Array.from({ length: 13 }).map((_, tileIdx) => {
                    const isCenterTile = tileIdx === 6;
                    return (
                        <svg
                            key={tileIdx}
                            viewBox="0 0 120 34"
                            className="pixel-art h-12 w-[170px] shrink-0 drop-shadow-[0_3px_0_rgba(5,9,20,0.65)] sm:h-14 sm:w-[198px]"
                            shapeRendering="crispEdges"
                        >
                            {/* Ramas de pino tupidas en 3 tonos de verde */}
                            <path
                                d="M0 0 H120 V11 H114 V15 H104 V12 H94 V16 H82 V11 H70 V16 H56 V12 H44 V16 H32 V11 H20 V15 H10 V12 H0 Z"
                                fill="#0f2e1f"
                            />
                            <path
                                d="M0 0 H120 V8 H112 V12 H100 V9 H88 V13 H74 V9 H60 V13 H46 V9 H34 V12 H22 V9 H10 V12 H0 Z"
                                fill="#1b4332"
                            />
                            <path
                                d="M4 2 H18 V5 H4 Z M28 3 H44 V6 H28 Z M54 2 H72 V6 H54 Z M82 3 H98 V6 H82 Z M106 2 H118 V5 H106 Z"
                                fill="#2d6a4f"
                            />
                            {/* Toques de nieve en las puntas de algunas hojas */}
                            <rect x="14" y="11" width="4" height="2" fill="#d9f0ff" opacity="0.8" />
                            <rect x="64" y="12" width="4" height="2" fill="#d9f0ff" opacity="0.8" />
                            <rect x="108" y="11" width="4" height="2" fill="#d9f0ff" opacity="0.8" />

                            {/* Cable oscuro curvo de la serie */}
                            <path
                                d="M0 13 H12 V18 H34 V22 H60 V17 H86 V22 H108 V17 H120"
                                fill="none"
                                stroke="#070d1f"
                                strokeWidth="2"
                            />

                            {/* Esferas navideñas más visibles incrustadas en las ramas */}
                            <rect x="22" y="6" width="6" height="6" fill="#070d1f" />
                            <rect x="23" y="7" width="4" height="4" fill="#d62828" />
                            <rect x="24" y="8" width="1" height="1" fill="#ffd6e0" />

                            <rect x="92" y="6" width="6" height="6" fill="#070d1f" />
                            <rect x="93" y="7" width="4" height="4" fill="#ffb703" />
                            <rect x="94" y="8" width="1" height="1" fill="#fff3b0" />

                            {/* Focos navideños grandes con brillo */}
                            {[
                                { x: 12, y: 21, color: '#ff4d6d', delay: '0s' },
                                { x: 34, y: 25, color: '#ffb703', delay: '0.35s' },
                                { x: 60, y: 20, color: '#4cc9f0', delay: '0.15s', isRebel: isCenterTile },
                                { x: 86, y: 25, color: '#52b788', delay: '0.6s' },
                                { x: 108, y: 20, color: '#ff4d6d', delay: '0.25s' },
                            ].map((bulb, i) => {
                                const isRebel = Boolean(bulb.isRebel);
                                const blinkSpeed =
                                    isRebel && !rebelFixed ? '0.26s' : lightsPattern === 'party' ? '0.45s' : '1.4s';
                                const bulbColor = isRebel && !rebelFixed ? '#ff006e' : bulb.color;

                                return (
                                    <g
                                        key={i}
                                        onClick={isRebel ? handleRebelClick : undefined}
                                        className={isRebel ? 'pointer-events-auto cursor-pointer' : undefined}
                                    >
                                        {/* Halo suave pixelado */}
                                        <rect
                                            x={bulb.x - 4}
                                            y={bulb.y - 2}
                                            width="9"
                                            height="10"
                                            fill={bulbColor}
                                            opacity="0.22"
                                            style={{
                                                animation: `bulb-blink ${blinkSpeed} steps(2, end) infinite`,
                                                animationDelay: bulb.delay,
                                            }}
                                        />
                                        {/* Casquillo */}
                                        <rect x={bulb.x - 2} y={bulb.y - 4} width="5" height="3" fill="#495057" />
                                        {/* Bulbo */}
                                        <rect
                                            x={bulb.x - 3}
                                            y={bulb.y - 1}
                                            width="7"
                                            height="8"
                                            fill={bulbColor}
                                            style={{
                                                animation: `bulb-blink ${blinkSpeed} steps(2, end) infinite`,
                                                animationDelay: bulb.delay,
                                            }}
                                        />
                                        {/* Destello blanco */}
                                        <rect x={bulb.x - 2} y={bulb.y} width="2" height="2" fill="#ffffff" opacity="0.9" />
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