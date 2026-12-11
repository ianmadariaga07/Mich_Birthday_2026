import { TREE_ORBS } from '../../data/michData';
import { useQuest } from '../../context/QuestContext';

interface PixelTreeProps {
    selectedOrbId: string | null;
    onSelectOrb: (id: string) => void;
    starClicks: number;
    onStarClick: () => void;
}

const LIGHTS = [
    { x: 43, y: 28, c: '#ffe169', d: '0s' },
    { x: 53, y: 31, c: '#4cc9f0', d: '0.4s' },
    { x: 38, y: 42, c: '#ff4d6d', d: '0.2s' },
    { x: 50, y: 44, c: '#ffe169', d: '0.7s' },
    { x: 59, y: 46, c: '#52b788', d: '0.1s' },
    { x: 31, y: 58, c: '#4cc9f0', d: '0.5s' },
    { x: 44, y: 60, c: '#ff4d6d', d: '0.3s' },
    { x: 62, y: 61, c: '#ffe169', d: '0.8s' },
    { x: 26, y: 76, c: '#ffe169', d: '0.25s' },
    { x: 40, y: 78, c: '#4cc9f0', d: '0.6s' },
    { x: 55, y: 80, c: '#ff4d6d', d: '0.15s' },
    { x: 70, y: 77, c: '#ffe169', d: '0.45s' },
];

export function PixelTree({
                              selectedOrbId,
                              onSelectOrb,
                              starClicks,
                              onStarClick,
                          }: PixelTreeProps) {
    const { foundIds, collectItem } = useQuest();
    const chameleonFound = foundIds.includes('chameleon-badge');
    const starMaxed = starClicks >= 22;

    return (
        <div className="relative mx-auto w-full max-w-[340px] select-none sm:max-w-[380px]">
            <svg
                viewBox="0 0 96 112"
                className="pixel-art h-auto w-full drop-shadow-[0_10px_0_rgba(7,13,31,0.65)]"
                shapeRendering="crispEdges"
            >
                {/* Sombra sobre la nieve */}
                <rect x="24" y="102" width="48" height="4" fill="#102042" opacity="0.55" />
                <rect x="30" y="106" width="36" height="2" fill="#102042" opacity="0.35" />

                {/* Tronco pixelado */}
                <rect x="42" y="88" width="12" height="16" fill="#5c2c24" />
                <rect x="44" y="88" width="4" height="16" fill="#73392f" />
                <rect x="51" y="88" width="3" height="16" fill="#3a1f16" />

                {/* Capa 4 (base más ancha) */}
                <path
                    d="M18 88 H78 V84 H74 V80 H70 V76 H66 V72 H30 V76 H26 V80 H22 V84 H18 Z"
                    fill="#123524"
                />
                <path
                    d="M22 86 H74 V82 H70 V78 H66 V74 H30 V78 H26 V82 H22 Z"
                    fill="#1b4332"
                />
                <rect x="26" y="78" width="44" height="4" fill="#2d6a4f" />
                {/* Nieve en bordes capa 4 */}
                <rect x="18" y="84" width="6" height="2" fill="#d9f0ff" />
                <rect x="72" y="84" width="6" height="2" fill="#d9f0ff" />
                <rect x="22" y="80" width="5" height="2" fill="#f4f7fb" />
                <rect x="69" y="80" width="5" height="2" fill="#f4f7fb" />

                {/* Capa 3 */}
                <path
                    d="M24 72 H72 V68 H68 V64 H64 V60 H60 V56 H36 V60 H32 V64 H28 V68 H24 Z"
                    fill="#123524"
                />
                <path
                    d="M28 70 H68 V66 H64 V62 H60 V58 H36 V62 H32 V66 H28 Z"
                    fill="#1b4332"
                />
                <rect x="32" y="62" width="32" height="4" fill="#2d6a4f" />
                <rect x="24" y="68" width="6" height="2" fill="#f4f7fb" />
                <rect x="66" y="68" width="6" height="2" fill="#f4f7fb" />

                {/* Capa 2 */}
                <path
                    d="M30 56 H66 V52 H62 V48 H58 V44 H54 V40 H42 V44 H38 V48 H34 V52 H30 Z"
                    fill="#123524"
                />
                <path
                    d="M34 54 H62 V50 H58 V46 H54 V42 H42 V46 H38 V50 H34 Z"
                    fill="#1b4332"
                />
                <rect x="38" y="46" width="20" height="4" fill="#2d6a4f" />
                <rect x="30" y="52" width="5" height="2" fill="#f4f7fb" />
                <rect x="61" y="52" width="5" height="2" fill="#f4f7fb" />

                {/* Capa 1 (punta) */}
                <path
                    d="M36 40 H60 V36 H56 V32 H54 V28 H52 V24 H44 V28 H42 V32 H40 V36 H36 Z"
                    fill="#123524"
                />
                <path
                    d="M40 38 H56 V34 H54 V30 H52 V26 H44 V30 H42 V34 H40 Z"
                    fill="#2d6a4f"
                />
                <rect x="36" y="36" width="5" height="2" fill="#f4f7fb" />
                <rect x="55" y="36" width="5" height="2" fill="#f4f7fb" />
                <rect x="44" y="24" width="8" height="2" fill="#f4f7fb" />

                {/* Serie de lucecitas parpadeantes */}
                {LIGHTS.map((l, idx) => (
                    <rect
                        key={idx}
                        x={l.x}
                        y={l.y}
                        width="2"
                        height="2"
                        fill={l.c}
                        style={{
                            animation: 'bulb-blink 1.1s steps(2, end) infinite',
                            animationDelay: l.d,
                        }}
                    />
                ))}

                {/* Estrella superior (Easter egg: 22 clics) */}
                <g
                    onClick={onStarClick}
                    className="cursor-pointer"
                    role="button"
                    aria-label="Estrella navideña del árbol"
                >
                    {starMaxed && (
                        <rect
                            x="40"
                            y="6"
                            width="16"
                            height="16"
                            fill="#ffe169"
                            opacity="0.25"
                            style={{ animation: 'bulb-blink 0.5s steps(2, end) infinite' }}
                        />
                    )}
                    <rect x="47" y="7" width="2" height="14" fill="#ffb703" />
                    <rect x="41" y="13" width="14" height="2" fill="#ffb703" />
                    <rect x="44" y="10" width="8" height="8" fill="#ffe169" />
                    <rect x="46" y="12" width="4" height="4" fill="#ffffff" />
                    <title>Estrella del Nivel 22 — ¡tócala varias veces!</title>
                </g>

                {/* 6 Esferas interactivas de recuerdos */}
                {TREE_ORBS.map((orb) => {
                    const isSelected = selectedOrbId === orb.id;
                    return (
                        <g
                            key={orb.id}
                            onClick={() => onSelectOrb(orb.id)}
                            className="cursor-pointer"
                            role="button"
                            aria-label={orb.title}
                        >
                            {isSelected && (
                                <rect
                                    x={orb.x - 4}
                                    y={orb.y - 4}
                                    width="9"
                                    height="9"
                                    fill="none"
                                    stroke="#ffffff"
                                    strokeWidth="1"
                                    style={{ animation: 'bulb-blink 0.7s steps(2, end) infinite' }}
                                />
                            )}
                            <rect x={orb.x - 1} y={orb.y - 3} width="3" height="1" fill="#ffb703" />
                            <rect x={orb.x - 3} y={orb.y - 2} width="7" height="7" fill="#070d1f" />
                            <rect x={orb.x - 2} y={orb.y - 1} width="5" height="5" fill={orb.color} />
                            <rect x={orb.x - 1} y={orb.y} width="2" height="2" fill={orb.highlight} />
                            <title>{orb.title} (clic para abrir)</title>
                        </g>
                    );
                })}

                {/* Objeto oculto 4/5: Camaleón camuflado en la rama inferior derecha */}
                {!chameleonFound && (
                    <g
                        onClick={() => collectItem('chameleon-badge')}
                        className="cursor-pointer"
                        role="button"
                        aria-label="Camaleón escondido en el árbol"
                    >
                        {/* Cuerpo verde lima pixelado + colita enrollada */}
                        <rect x="65" y="81" width="7" height="4" fill="#70e000" />
                        <rect x="63" y="82" width="2" height="3" fill="#38b000" />
                        <rect x="72" y="82" width="2" height="2" fill="#38b000" />
                        <rect x="71" y="84" width="2" height="2" fill="#70e000" />
                        {/* Ojito parpadeante del camaleón */}
                        <rect
                            x="66"
                            y="81"
                            width="2"
                            height="2"
                            fill="#ffe169"
                            style={{ animation: 'bulb-blink 0.9s steps(2, end) infinite' }}
                        />
                        <rect x="66" y="82" width="1" height="1" fill="#070d1f" />
                        <title>¿Eso que parpadea entre las ramas es un camaleón...?</title>
                    </g>
                )}
            </svg>

            {/* Contador discreto cuando descubre que la estrella responde */}
            {starClicks > 0 && (
                <div className="mt-2 text-center font-(--font-arcade) text-[9px] text-[#ffe169]">
                    {starMaxed
                        ? '★ ESTRELLA AL MÁXIMO (22/22) ★'
                        : `★ DESTELLOS DE ESTRELLA: ${starClicks} / 22`}
                </div>
            )}
        </div>
    );
}