import { TREE_ORBS } from '../../data/michData';
import { useQuest } from '../../context/QuestContext';

interface PixelTreeProps {
    selectedOrbId: string | null;
    onSelectOrb: (id: string) => void;
    starClicks: number;
    onStarClick: () => void;
    userWish: string | null;
}

// Posiciones ajustadas para el árbol imponente 160x204
const ORB_COORDS: Record<string, { x: number; y: number }> = {
    'orb-1': { x: 80, y: 60 },
    'orb-2': { x: 62, y: 88 },
    'orb-3': { x: 98, y: 94 },
    'orb-4': { x: 50, y: 122 },
    'orb-5': { x: 84, y: 130 },
    'orb-6': { x: 110, y: 148 },
};

const TWINKLE_LIGHTS = [
    { x: 76, y: 44, c: '#ffe169', d: '0s' },
    { x: 84, y: 48, c: '#ff4d6d', d: '0.35s' },
    { x: 70, y: 66, c: '#4cc9f0', d: '0.6s' },
    { x: 90, y: 68, c: '#ffe169', d: '0.2s' },
    { x: 64, y: 76, c: '#ff4d6d', d: '0.75s' },
    { x: 80, y: 78, c: '#ffffff', d: '0.1s' },
    { x: 96, y: 80, c: '#52b788', d: '0.5s' },
    { x: 54, y: 98, c: '#ffe169', d: '0.3s' },
    { x: 74, y: 96, c: '#4cc9f0', d: '0.85s' },
    { x: 88, y: 102, c: '#ff4d6d', d: '0.15s' },
    { x: 108, y: 104, c: '#ffe169', d: '0.65s' },
    { x: 46, y: 114, c: '#4cc9f0', d: '0.4s' },
    { x: 66, y: 114, c: '#ffe169', d: '0.9s' },
    { x: 92, y: 116, c: '#ffffff', d: '0.25s' },
    { x: 114, y: 118, c: '#ff4d6d', d: '0.7s' },
    { x: 38, y: 134, c: '#ff4d6d', d: '0.2s' },
    { x: 58, y: 138, c: '#ffe169', d: '0.55s' },
    { x: 74, y: 140, c: '#4cc9f0', d: '0.8s' },
    { x: 98, y: 136, c: '#ffe169', d: '0.1s' },
    { x: 120, y: 138, c: '#52b788', d: '0.45s' },
    { x: 30, y: 156, c: '#ffe169', d: '0.35s' },
    { x: 48, y: 158, c: '#4cc9f0', d: '0.7s' },
    { x: 68, y: 156, c: '#ff4d6d', d: '0.15s' },
    { x: 86, y: 160, c: '#ffe169', d: '0.6s' },
    { x: 102, y: 162, c: '#ffffff', d: '0.9s' },
    { x: 128, y: 158, c: '#ff4d6d', d: '0.25s' },
];

export function PixelTree({
                              selectedOrbId,
                              onSelectOrb,
                              starClicks,
                              onStarClick,
                              userWish,
                          }: PixelTreeProps) {
    const { foundIds, collectItem } = useQuest();
    const chameleonFound = foundIds.includes('chameleon-badge');
    const starMaxed = starClicks >= 22;

    return (
        <div className="relative mx-auto w-full max-w-[330px] select-none sm:max-w-[400px] md:max-w-[430px]">
            <svg
                viewBox="0 0 160 204"
                className="pixel-art h-auto w-full drop-shadow-[0_8px_0_rgba(7,13,31,0.55)]"
                shapeRendering="crispEdges"
            >
                {/* Resplandor cálido dorado derramado sobre la nieve bajo el árbol */}
                <g style={{ animation: 'warm-glow 2.8s ease-in-out infinite' }}>
                    <rect x="20" y="180" width="120" height="16" fill="#ffb703" opacity="0.22" />
                    <rect x="34" y="183" width="92" height="10" fill="#ffe169" opacity="0.28" />
                    <rect x="48" y="185" width="64" height="6" fill="#fff3b0" opacity="0.3" />
                </g>

                {/* Sombra proyectada por el árbol */}
                <rect x="34" y="182" width="92" height="6" fill="#102042" opacity="0.45" />
                <rect x="46" y="188" width="68" height="3" fill="#102042" opacity="0.3" />

                {/* Halo detrás de la estrella superior */}
                <g style={{ animation: 'warm-glow 2s ease-in-out infinite' }}>
                    <rect x="64" y="4" width="32" height="30" fill="#ffb703" opacity="0.16" />
                    <rect x="68" y="8" width="24" height="22" fill="#ffe169" opacity="0.24" />
                </g>

                {/* Tronco robusto con corteza en 3 tonos */}
                <rect x="68" y="166" width="24" height="22" fill="#070d1f" />
                <rect x="70" y="166" width="20" height="20" fill="#5c2c24" />
                <rect x="72" y="166" width="6" height="20" fill="#7c4223" />
                <rect x="76" y="170" width="2" height="10" fill="#4a2518" />
                <rect x="84" y="166" width="6" height="20" fill="#3a1f16" />

                {/* ==================== 7 CAPAS FRONDOSAS DEL ABETO ==================== */}
                {/* Contorno exterior oscuro completo */}
                <path
                    d="M16 170 H144 V162 H138 V154 H130 V146 H138 V138 H130 V130 H122 V122 H130 V114 H122 V106 H114 V98 H122 V90 H114 V82 H106 V74 H112 V66 H104 V58 H96 V50 H100 V44 H92 V36 H86 V28 H74 V36 H68 V44 H60 V50 H64 V58 H56 V66 H48 V74 H54 V82 H46 V90 H38 V98 H46 V106 H38 V114 H30 V122 H38 V130 H30 V138 H22 V146 H30 V154 H22 V162 H16 Z"
                    fill="#061710"
                />

                {/* Follaje base verde pino profundo */}
                <path
                    d="M20 168 H140 V160 H134 V152 H126 V144 H134 V136 H126 V128 H118 V120 H126 V112 H118 V104 H110 V96 H118 V88 H110 V80 H102 V72 H108 V64 H100 V56 H92 V48 H96 V44 H88 V36 H84 V30 H76 V36 H72 V44 H64 V48 H68 V56 H60 V64 H52 V72 H58 V80 H50 V88 H42 V96 H50 V104 H42 V112 H34 V120 H42 V128 H34 V136 H26 V144 H34 V152 H26 V160 H20 Z"
                    fill="#123a27"
                />

                {/* Sombreado medio verde bosque (textura de ramas) */}
                <path
                    d="M26 164 H134 V156 H124 V148 H36 V156 H26 Z
             M32 142 H128 V134 H118 V126 H42 V134 H32 Z
             M38 120 H122 V112 H112 V104 H48 V112 H38 Z
             M46 96 H114 V88 H104 V82 H56 V88 H46 Z
             M54 74 H106 V66 H98 V60 H62 V66 H54 Z
             M64 52 H96 V46 H88 V38 H72 V46 H64 Z"
                    fill="#1e563c"
                />

                {/* Luces verdes en el centro de cada nivel */}
                <rect x="70" y="42" width="20" height="6" fill="#2d7a55" />
                <rect x="62" y="64" width="36" height="6" fill="#2d7a55" />
                <rect x="54" y="86" width="52" height="7" fill="#2d7a55" />
                <rect x="46" y="108" width="68" height="8" fill="#2d7a55" />
                <rect x="38" y="132" width="84" height="8" fill="#2d7a55" />
                <rect x="30" y="154" width="100" height="8" fill="#2d7a55" />

                {/* ==================== MONTÍCULOS DE NIEVE EN LAS RAMAS ==================== */}
                {/* Sombra azulada bajo la nieve */}
                <g fill="#a8e6ff">
                    <rect x="66" y="46" width="14" height="3" />
                    <rect x="88" y="54" width="12" height="3" />
                    <rect x="52" y="70" width="22" height="4" />
                    <rect x="92" y="74" width="18" height="4" />
                    <rect x="42" y="94" width="26" height="4" />
                    <rect x="96" y="96" width="24" height="4" />
                    <rect x="34" y="118" width="30" height="5" />
                    <rect x="94" y="120" width="32" height="5" />
                    <rect x="26" y="142" width="36" height="6" />
                    <rect x="86" y="144" width="42" height="6" />
                    <rect x="20" y="162" width="28" height="5" />
                    <rect x="112" y="162" width="28" height="5" />
                </g>

                {/* Nieve blanca superior brillante */}
                <g fill="#f4f7fb">
                    <rect x="74" y="30" width="12" height="4" />
                    <rect x="68" y="44" width="12" height="3" />
                    <rect x="88" y="52" width="10" height="3" />
                    <rect x="54" y="68" width="18" height="3" />
                    <rect x="94" y="72" width="14" height="3" />
                    <rect x="44" y="92" width="22" height="3" />
                    <rect x="98" y="94" width="20" height="3" />
                    <rect x="36" y="116" width="26" height="4" />
                    <rect x="96" y="118" width="28" height="4" />
                    <rect x="28" y="140" width="32" height="4" />
                    <rect x="88" y="142" width="38" height="4" />
                    <rect x="22" y="160" width="24" height="4" />
                    <rect x="114" y="160" width="24" height="4" />
                </g>

                {/* ==================== GUIRNALDAS DORADAS Y ROJAS ==================== */}
                <path d="M68 54 L94 62" stroke="#ffb703" strokeWidth="2.5" />
                <path d="M56 78 L106 88" stroke="#d62828" strokeWidth="2.5" />
                <path d="M46 102 L116 114" stroke="#ffb703" strokeWidth="2.5" />
                <path d="M36 128 L126 140" stroke="#d62828" strokeWidth="2.5" />
                <path d="M28 152 L132 162" stroke="#ffb703" strokeWidth="2.5" />

                {/* ==================== 26 LUCES PARPADEANTES ==================== */}
                {TWINKLE_LIGHTS.map((l, idx) => (
                    <rect
                        key={idx}
                        x={l.x}
                        y={l.y}
                        width="3"
                        height="3"
                        fill={l.c}
                        style={{
                            animation: 'bulb-blink 1.15s steps(2, end) infinite',
                            animationDelay: l.d,
                        }}
                    />
                ))}

                {/* ==================== ESTRELLA GIGANTE (EASTER EGG 22 CLICS) ==================== */}
                <g
                    onClick={onStarClick}
                    className="cursor-pointer"
                    role="button"
                    aria-label="Estrella navideña del gran árbol"
                    style={{
                        transformOrigin: '80px 18px',
                        animation: 'star-pulse 1.8s steps(2, end) infinite',
                    }}
                >
                    {starMaxed && (
                        <rect
                            x="66"
                            y="4"
                            width="28"
                            height="28"
                            fill="#ffe169"
                            opacity="0.32"
                            style={{ animation: 'bulb-blink 0.45s steps(2, end) infinite' }}
                        />
                    )}
                    {/* Contorno de estrella */}
                    <rect x="77" y="4" width="6" height="26" fill="#855306" />
                    <rect x="67" y="14" width="26" height="6" fill="#855306" />
                    <rect x="71" y="9" width="18" height="16" fill="#855306" />
                    {/* Cuerpo dorado */}
                    <rect x="78" y="6" width="4" height="22" fill="#ffb703" />
                    <rect x="69" y="15" width="22" height="4" fill="#ffb703" />
                    <rect x="73" y="11" width="14" height="12" fill="#ffe169" />
                    <rect x="76" y="14" width="8" height="6" fill="#ffffff" />
                    <title>Estrella del Nivel 22 — ¡tócala varias veces!</title>
                </g>

                {/* ==================== 6 ESFERAS GRANDES INTERACTIVAS ==================== */}
                {TREE_ORBS.map((orb) => {
                    const pos = ORB_COORDS[orb.id] ?? { x: orb.x, y: orb.y };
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
                                    x={pos.x - 7}
                                    y={pos.y - 7}
                                    width="15"
                                    height="15"
                                    fill="none"
                                    stroke="#ffffff"
                                    strokeWidth="1.5"
                                    style={{ animation: 'bulb-blink 0.65s steps(2, end) infinite' }}
                                />
                            )}
                            {/* Casquillo */}
                            <rect x={pos.x - 2} y={pos.y - 6} width="5" height="2" fill="#ffb703" />
                            {/* Contorno esfera */}
                            <rect x={pos.x - 5} y={pos.y - 4} width="11" height="11" fill="#070d1f" />
                            {/* Cuerpo */}
                            <rect x={pos.x - 4} y={pos.y - 3} width="9" height="9" fill={orb.color} />
                            {/* Brillo */}
                            <rect x={pos.x - 3} y={pos.y - 2} width="3" height="3" fill={orb.highlight} />
                            <rect x={pos.x - 2} y={pos.y - 1} width="1" height="1" fill="#ffffff" />
                            <title>{orb.title} (clic para leer)</title>
                        </g>
                    );
                })}

                {/* ==================== 7ª ESFERA ESPECIAL: DESEO DE MICH (LOCALSTORAGE) ==================== */}
                {userWish && (
                    <g
                        onClick={() => onSelectOrb('orb-wish')}
                        className="cursor-pointer"
                        role="button"
                        aria-label="Tu esfera de deseo del Nivel 22"
                    >
                        {/* Halo dorado pulsante */}
                        <rect
                            x="71"
                            y="98"
                            width="19"
                            height="19"
                            fill="#ffe169"
                            opacity="0.28"
                            style={{ animation: 'bulb-blink 0.9s steps(2, end) infinite' }}
                        />
                        {selectedOrbId === 'orb-wish' && (
                            <rect
                                x="72"
                                y="99"
                                width="17"
                                height="17"
                                fill="none"
                                stroke="#ffffff"
                                strokeWidth="1.5"
                                style={{ animation: 'bulb-blink 0.65s steps(2, end) infinite' }}
                            />
                        )}
                        <rect x="78" y="100" width="5" height="2" fill="#ffffff" />
                        <rect x="74" y="102" width="13" height="13" fill="#070d1f" />
                        <rect x="75" y="103" width="11" height="11" fill="#ffb703" />
                        <rect x="76" y="104" width="9" height="9" fill="#ffe169" />
                        {/* Corazón pixelado rojo en el centro de la esfera de deseo */}
                        <rect x="78" y="106" width="2" height="2" fill="#d62828" />
                        <rect x="81" y="106" width="2" height="2" fill="#d62828" />
                        <rect x="78" y="108" width="5" height="2" fill="#d62828" />
                        <rect x="79" y="110" width="3" height="1" fill="#d62828" />
                        <rect x="80" y="111" width="1" height="1" fill="#d62828" />
                        <title>★ Tu deseo del Nivel 22 (clic para leer o editar)</title>
                    </g>
                )}

                {/* ==================== OBJETO OCULTO 4/5: CAMALEÓN DEL ACUARIO ==================== */}
                {!chameleonFound && (
                    <g
                        onClick={() => collectItem('chameleon-badge')}
                        className="cursor-pointer"
                        role="button"
                        aria-label="Camaleón escondido en el árbol"
                    >
                        {/* Contorno */}
                        <rect x="114" y="150" width="18" height="11" fill="#070d1f" />
                        {/* Cuerpo verde lima + cresta */}
                        <rect x="116" y="152" width="11" height="7" fill="#70e000" />
                        <rect x="118" y="151" width="6" height="2" fill="#9ef01a" />
                        {/* Colita enrollada */}
                        <rect x="127" y="154" width="4" height="5" fill="#38b000" />
                        <rect x="128" y="155" width="2" height="2" fill="#70e000" />
                        {/* Patitas */}
                        <rect x="117" y="159" width="2" height="2" fill="#38b000" />
                        <rect x="123" y="159" width="2" height="2" fill="#38b000" />
                        {/* Ojito amarillo parpadeante */}
                        <rect
                            x="117"
                            y="153"
                            width="3"
                            height="3"
                            fill="#ffe169"
                            style={{ animation: 'bulb-blink 0.85s steps(2, end) infinite' }}
                        />
                        <rect x="118" y="154" width="1" height="1" fill="#070d1f" />
                        <title>¿Un camaleón camuflado en la rama...? ¡Dale clic!</title>
                    </g>
                )}

                {/* ==================== REGALITOS DECORATIVOS AL PIE DEL TRONCO ==================== */}
                {[
                    { x: 40, y: 172, w: 18, h: 15, box: '#d62828', rib: '#ffb703' },
                    { x: 56, y: 176, w: 14, h: 12, box: '#219ebc', rib: '#f4f7fb' },
                    { x: 90, y: 175, w: 16, h: 13, box: '#2d6a4f', rib: '#ff4d6d' },
                    { x: 105, y: 170, w: 18, h: 17, box: '#7209b7', rib: '#ffe169' },
                ].map((g, i) => (
                    <g key={`base-gift-${i}`}>
                        <rect x={g.x} y={g.y} width={g.w} height={g.h} fill="#070d1f" />
                        <rect x={g.x + 1} y={g.y + 1} width={g.w - 2} height={g.h - 2} fill={g.box} />
                        <rect x={g.x + Math.floor(g.w / 2) - 1} y={g.y + 1} width="3" height={g.h - 2} fill={g.rib} />
                        <rect x={g.x + 1} y={g.y + Math.floor(g.h / 2) - 1} width={g.w - 2} height="3" fill={g.rib} />
                        <rect x={g.x + Math.floor(g.w / 2) - 4} y={g.y - 3} width="3" height="3" fill={g.rib} />
                        <rect x={g.x + Math.floor(g.w / 2) + 1} y={g.y - 3} width="3" height="3" fill={g.rib} />
                    </g>
                ))}
            </svg>

            {/* Contador de destellos de la estrella */}
            {starClicks > 0 && (
                <div className="mt-1 text-center font-(--font-arcade) text-[9px] text-[#ffe169] drop-shadow-[1px_1px_0_#070d1f]">
                    {starMaxed
                        ? '★ ESTRELLA AL MÁXIMO (22/22) ★'
                        : `★ DESTELLOS DE ESTRELLA: ${starClicks} / 22`}
                </div>
            )}
        </div>
    );
}