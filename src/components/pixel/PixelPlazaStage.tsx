import { useState } from 'react';
import { useQuest } from '../../context/QuestContext';

const GRINCH_LINES = [
    '“¡Hey! Solo estaba revisando si sobraba un cupón del Nivel 22...”',
    '“Demasiado amor navideño en esta plaza... pero admito que el árbol quedó bien.”',
    '“¿Me vieron? Bueno, feliz cumpleaños Mich, pero no le digan a nadie.”',
];

export function PixelPlazaStage() {
    const { playBeep, triggerAchievement } = useQuest();
    const [grinchClicks, setGrinchClicks] = useState(0);

    const handleCatchGrinch = () => {
        const next = grinchClicks + 1;
        setGrinchClicks(next);
        playBeep('unlock');
        triggerAchievement(
            next === 1 ? '¡CACHASTE AL GRINCH!' : 'EL GRINCH SE RINDE',
            GRINCH_LINES[(next - 1) % GRINCH_LINES.length],
        );
    };

    return (
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
            {/* Panorama de la Plaza Central Navideña (640x320) */}
            <svg
                viewBox="0 0 640 320"
                preserveAspectRatio="xMidYMax slice"
                className="pixel-art absolute inset-x-0 bottom-0 h-full w-full"
                shapeRendering="crispEdges"
            >
                {/* Estrellas nocturnas */}
                {[
                    [32, 22, '#f4f7fb'],
                    [94, 38, '#a8e6ff'],
                    [164, 18, '#ffe169'],
                    [242, 32, '#f4f7fb'],
                    [398, 24, '#a8e6ff'],
                    [476, 36, '#ffe169'],
                    [554, 18, '#f4f7fb'],
                    [608, 30, '#a8e6ff'],
                ].map(([x, y, c], i) => (
                    <rect
                        key={i}
                        x={x as number}
                        y={y as number}
                        width="2"
                        height="2"
                        fill={c as string}
                        style={{
                            animation: 'bulb-blink 2.3s steps(2, end) infinite',
                            animationDelay: `${i * 0.27}s`,
                        }}
                    />
                ))}

                {/* Montañas nevadas rodeando el claro del bosque */}
                <path
                    d="M0 245 V138 H44 V120 H94 V102 H148 V126 H204 V148 H266 V128 H320 V116 H376 V132 H436 V146 H496 V112 H554 V98 H606 V122 H640 V245 Z"
                    fill="#0f2347"
                />
                <path
                    d="M94 102 H148 V108 H116 V114 H94 Z M320 116 H376 V122 H346 V128 H320 Z M554 98 H606 V104 H576 V110 H554 Z"
                    fill="#2d5f94"
                />

                {/* Bosque espeso de pinos nevados rodeando la plaza */}
                {[8, 52, 108, 174, 232, 404, 466, 528, 588].map((px, i) => {
                    const topY = i % 2 === 0 ? 124 : 138;
                    return (
                        <g key={`fp-${i}`}>
                            <rect x={px + 12} y={topY} width="6" height="14" fill="#0d293d" />
                            <rect x={px + 6} y={topY + 14} width="18" height="18" fill="#12364f" />
                            <rect x={px} y={topY + 32} width="30" height="24" fill="#0d293d" />
                            <rect x={px - 6} y={topY + 56} width="42" height="36" fill="#091f30" />
                            {/* Nieve sobre el bosque */}
                            <rect x={px + 6} y={topY + 14} width="18" height="3" fill="#a8e6ff" opacity="0.65" />
                            <rect x={px} y={topY + 32} width="12" height="3" fill="#d9f0ff" opacity="0.65" />
                            <rect x={px + 18} y={topY + 32} width="12" height="3" fill="#d9f0ff" opacity="0.65" />
                        </g>
                    );
                })}

                {/* ==================== SERIES DE LUCES CRUZANDO LA PLAZA ==================== */}
                <g>
                    {/* Guirnalda izquierda hacia el centro */}
                    <path d="M98 162 Q196 186 290 132" fill="none" stroke="#070d1f" strokeWidth="1.4" />
                    {[
                        [118, 168, '#ffe169'],
                        [144, 172, '#ff4d6d'],
                        [172, 174, '#ffe169'],
                        [200, 171, '#4cc9f0'],
                        [228, 163, '#ffe169'],
                        [256, 151, '#ff4d6d'],
                        [280, 138, '#ffe169'],
                    ].map(([lx, ly, lc], i) => (
                        <rect
                            key={`sl-${i}`}
                            x={lx as number}
                            y={ly as number}
                            width="3"
                            height="3"
                            fill={lc as string}
                            style={{
                                animation: 'bulb-blink 1.25s steps(2, end) infinite',
                                animationDelay: `${i * 0.16}s`,
                            }}
                        />
                    ))}

                    {/* Guirnalda derecha hacia el centro */}
                    <path d="M350 132 Q444 186 542 162" fill="none" stroke="#070d1f" strokeWidth="1.4" />
                    {[
                        [360, 138, '#ffe169'],
                        [384, 151, '#52b788'],
                        [412, 163, '#ffe169'],
                        [440, 171, '#ff4d6d'],
                        [468, 174, '#ffe169'],
                        [496, 172, '#4cc9f0'],
                        [522, 168, '#ffe169'],
                    ].map(([lx, ly, lc], i) => (
                        <rect
                            key={`sr-${i}`}
                            x={lx as number}
                            y={ly as number}
                            width="3"
                            height="3"
                            fill={lc as string}
                            style={{
                                animation: 'bulb-blink 1.25s steps(2, end) infinite',
                                animationDelay: `${i * 0.18}s`,
                            }}
                        />
                    ))}
                </g>

                {/* ==================== PUESTO IZQUIERDO: MERCADO "ELOTES & CACAO" ==================== */}
                <g>
                    {/* Estructura de madera */}
                    <rect x="20" y="182" width="114" height="68" fill="#070d1f" />
                    <rect x="22" y="184" width="110" height="64" fill="#4a2518" />
                    {/* Interior cálido iluminado del puesto */}
                    <g style={{ animation: 'warm-glow 2.5s ease-in-out infinite' }}>
                        <rect x="26" y="196" width="102" height="32" fill="#ffb703" opacity="0.25" />
                        <rect x="30" y="198" width="94" height="28" fill="#7c361a" />
                        <rect x="32" y="200" width="90" height="24" fill="#f48c06" opacity="0.65" />
                        <rect x="44" y="204" width="66" height="16" fill="#ffe169" opacity="0.7" />
                    </g>
                    {/* Mostrador con tazas, olla de elotes y botanas */}
                    <rect x="22" y="224" width="110" height="24" fill="#5c2c1b" />
                    <rect x="22" y="224" width="110" height="4" fill="#8f4b2f" />
                    {/* Tazas y frascos sobre el mostrador */}
                    <rect x="38" y="216" width="8" height="8" fill="#d62828" />
                    <rect x="52" y="217" width="8" height="7" fill="#f4f7fb" />
                    <rect x="68" y="214" width="16" height="10" fill="#495057" />
                    <rect x="70" y="211" width="12" height="3" fill="#ffe169" />
                    <rect x="94" y="216" width="10" height="8" fill="#2d6a4f" />
                    <rect x="108" y="217" width="8" height="7" fill="#ffb703" />

                    {/* Techo inclinado cubierto de nieve + guirnalda de focos */}
                    <path d="M12 186 V176 H24 V166 H130 V176 H142 V186 Z" fill="#070d1f" />
                    <path d="M14 184 V178 H26 V168 H128 V178 H140 V184 Z" fill="#d9f0ff" />
                    <rect x="26" y="168" width="102" height="6" fill="#ffffff" />
                    {/* Guirnalda verde y focos en el alero */}
                    <rect x="18" y="185" width="118" height="6" fill="#1b4332" />
                    {[26, 44, 62, 80, 98, 116, 128].map((fx, i) => (
                        <rect
                            key={`st1-${i}`}
                            x={fx}
                            y="188"
                            width="4"
                            height="4"
                            fill={i % 2 === 0 ? '#ffe169' : '#ff4d6d'}
                            style={{
                                animation: 'bulb-blink 1.1s steps(2, end) infinite',
                                animationDelay: `${i * 0.2}s`,
                            }}
                        />
                    ))}
                    {/* Letrerito de madera del puesto */}
                    <rect x="44" y="232" width="66" height="10" fill="#24130d" />
                    <rect x="48" y="235" width="58" height="4" fill="#ffb703" opacity="0.85" />
                    {/* Luz reflejada en la nieve */}
                    <rect x="18" y="248" width="118" height="12" fill="#ffb703" opacity="0.28" />
                </g>

                {/* ==================== PUESTO DERECHO: MERCADO "LIBROS & REGALOS" ==================== */}
                <g>
                    <rect x="506" y="182" width="114" height="68" fill="#070d1f" />
                    <rect x="508" y="184" width="110" height="64" fill="#3a2318" />
                    {/* Interior cálido */}
                    <g style={{ animation: 'warm-glow 2.7s ease-in-out infinite 0.4s' }}>
                        <rect x="512" y="196" width="102" height="32" fill="#ffb703" opacity="0.25" />
                        <rect x="516" y="198" width="94" height="28" fill="#6b2d22" />
                        <rect x="518" y="200" width="90" height="24" fill="#f48c06" opacity="0.6" />
                        <rect x="530" y="204" width="66" height="16" fill="#ffe169" opacity="0.65" />
                    </g>
                    {/* Mostrador con regalitos y libritos apilados */}
                    <rect x="508" y="224" width="110" height="24" fill="#5c2c1b" />
                    <rect x="508" y="224" width="110" height="4" fill="#8f4b2f" />
                    <rect x="522" y="214" width="12" height="10" fill="#d62828" />
                    <rect x="527" y="214" width="2" height="10" fill="#ffe169" />
                    <rect x="540" y="215" width="10" height="9" fill="#219ebc" />
                    <rect x="554" y="216" width="10" height="8" fill="#2d6a4f" />
                    <rect x="574" y="214" width="14" height="10" fill="#ef476f" />
                    <rect x="594" y="215" width="12" height="9" fill="#ffb703" />

                    {/* Techo nevado + guirnalda */}
                    <path d="M498 186 V176 H510 V166 H616 V176 H628 V186 Z" fill="#070d1f" />
                    <path d="M500 184 V178 H512 V168 H614 V178 H626 V184 Z" fill="#d9f0ff" />
                    <rect x="512" y="168" width="102" height="6" fill="#ffffff" />
                    <rect x="504" y="185" width="118" height="6" fill="#1b4332" />
                    {[512, 530, 548, 566, 584, 602, 614].map((fx, i) => (
                        <rect
                            key={`st2-${i}`}
                            x={fx}
                            y="188"
                            width="4"
                            height="4"
                            fill={i % 2 === 0 ? '#4cc9f0' : '#ffe169'}
                            style={{
                                animation: 'bulb-blink 1.15s steps(2, end) infinite',
                                animationDelay: `${i * 0.18}s`,
                            }}
                        />
                    ))}
                    <rect x="530" y="232" width="66" height="10" fill="#24130d" />
                    <rect x="534" y="235" width="58" height="4" fill="#a8e6ff" opacity="0.85" />
                    <rect x="504" y="248" width="118" height="12" fill="#ffb703" opacity="0.28" />
                </g>

                {/* ==================== FAROLAS DE LA PLAZA ==================== */}
                {[164, 470].map((lx, i) => (
                    <g key={`plaza-lamp-${i}`}>
                        <g style={{ animation: 'warm-glow 2.4s ease-in-out infinite', animationDelay: `${i * 0.5}s` }}>
                            <rect x={lx - 10} y="168" width="24" height="22" fill="#ffb703" opacity="0.24" />
                            <rect x={lx - 14} y="248" width="32" height="8" fill="#ffb703" opacity="0.26" />
                        </g>
                        <rect x={lx - 2} y="244" width="8" height="6" fill="#070d1f" />
                        <rect x={lx} y="184" width="4" height="62" fill="#070d1f" />
                        <rect x={lx + 1} y="184" width="2" height="62" fill="#2b3d59" />
                        <rect x={lx - 4} y="172" width="12" height="12" fill="#070d1f" />
                        <rect x={lx - 3} y="173" width="10" height="10" fill="#ffb703" />
                        <rect x={lx - 1} y="175" width="6" height="6" fill="#ffffff" />
                        <rect x={lx - 3} y="170" width="10" height="2" fill="#f4f7fb" />
                        <rect x={lx - 1} y="194" width="6" height="4" fill="#d62828" />
                    </g>
                ))}

                {/* ==================== SUELO NEVADO DE LA PLAZA CENTRAL ==================== */}
                <rect x="0" y="248" width="640" height="72" fill="#d9f0ff" />
                <path
                    d="M0 248 H78 V244 H178 V249 H292 V245 H386 V249 H496 V244 H582 V248 H640 V262 H0 Z"
                    fill="#f4f7fb"
                />
                {/* Adoquines sutiles asomando entre la nieve */}
                {[
                    [190, 266],
                    [214, 272],
                    [246, 264],
                    [388, 268],
                    [418, 262],
                    [444, 274],
                ].map(([cx, cy], i) => (
                    <rect key={`cob-${i}`} x={cx} y={cy} width="12" height="4" fill="#b7d8f0" />
                ))}
                {/* Capa inferior que conecta exacto con PixelIceBorder (#a8e6ff) */}
                <rect x="0" y="286" width="640" height="34" fill="#a8e6ff" />
            </svg>

            {/* ==================== EASTER EGG: EL GRINCH ASOMÁNDOSE DETRÁS DE UN PINO ==================== */}
            <div className="pointer-events-none absolute right-2 bottom-28 z-20 sm:right-6 sm:bottom-36 lg:right-10">
                <div className="relative h-24 w-24 overflow-hidden sm:h-28 sm:w-28">
                    {/* El Grinch asomándose desde detrás del pino (clicable!) */}
                    <button
                        type="button"
                        onClick={handleCatchGrinch}
                        title="¿Quién se está asomando ahí...?"
                        aria-label="El Grinch asomándose en la plaza"
                        className="pointer-events-auto absolute top-4 left-1 cursor-pointer focus:outline-none"
                        style={{ animation: 'grinch-peek 9s steps(4, end) infinite' }}
                    >
                        <svg viewBox="0 0 24 28" className="pixel-art h-16 w-14 sm:h-20 sm:w-16" shapeRendering="crispEdges">
                            {/* Gorro de Santa robado */}
                            <rect x="5" y="1" width="4" height="3" fill="#ffffff" />
                            <rect x="8" y="2" width="10" height="5" fill="#070d1f" />
                            <rect x="9" y="3" width="8" height="4" fill="#d62828" />
                            <rect x="7" y="7" width="12" height="3" fill="#f4f7fb" />

                            {/* Cabeza verde peluda del Grinch */}
                            <rect x="6" y="10" width="13" height="11" fill="#070d1f" />
                            <rect x="7" y="10" width="11" height="10" fill="#70e000" />
                            <rect x="6" y="14" width="2" height="4" fill="#55a630" />
                            <rect x="17" y="14" width="2" height="4" fill="#55a630" />

                            {/* Cejas fruncidas y ojitos amarillos pícaros */}
                            <rect x="8" y="12" width="4" height="1" fill="#1b4332" />
                            <rect x="13" y="12" width="4" height="1" fill="#1b4332" />
                            <rect x="9" y="13" width="3" height="2" fill="#ffe169" />
                            <rect x="13" y="13" width="3" height="2" fill="#ffe169" />
                            <rect x="10" y="13" width="1" height="2" fill="#d62828" />
                            <rect x="14" y="13" width="1" height="2" fill="#d62828" />

                            {/* Sonrisa traviesa */}
                            <rect x="9" y="17" width="7" height="1" fill="#1b4332" />
                            <rect x="8" y="16" width="1" height="1" fill="#1b4332" />
                            <rect x="16" y="16" width="1" height="1" fill="#1b4332" />

                            {/* Traje rojo de Santa + manita verde agarrando el pino */}
                            <rect x="7" y="21" width="12" height="6" fill="#070d1f" />
                            <rect x="8" y="21" width="10" height="5" fill="#d62828" />
                            <rect x="12" y="21" width="2" height="5" fill="#f4f7fb" />
                            <rect x="5" y="21" width="3" height="3" fill="#70e000" />
                        </svg>
                    </button>

                    {/* Pino nevado en primer plano que oculta al Grinch cuando se esconde */}
                    <svg
                        viewBox="0 0 28 40"
                        className="pixel-art pointer-events-none absolute right-0 bottom-0 h-24 w-16 sm:h-28 sm:w-18"
                        shapeRendering="crispEdges"
                    >
                        <rect x="12" y="34" width="6" height="6" fill="#3a1f16" />
                        <path
                            d="M2 34 H28 V28 H24 V22 H28 V16 H22 V10 H24 V6 H18 V2 H12 V6 H8 V10 H10 V16 H4 V22 H8 V28 H2 Z"
                            fill="#061710"
                        />
                        <path
                            d="M4 33 H26 V28 H22 V22 H26 V17 H20 V11 H22 V7 H17 V4 H13 V7 H10 V11 H12 V17 H6 V22 H10 V28 H4 Z"
                            fill="#1b4332"
                        />
                        <rect x="10" y="10" width="10" height="3" fill="#2d6a4f" />
                        <rect x="8" y="20" width="14" height="4" fill="#2d6a4f" />
                        <rect x="6" y="29" width="18" height="4" fill="#2d6a4f" />
                        {/* Nieve en el pino */}
                        <rect x="10" y="7" width="10" height="2" fill="#f4f7fb" />
                        <rect x="6" y="17" width="8" height="2" fill="#d9f0ff" />
                        <rect x="4" y="28" width="10" height="2" fill="#f4f7fb" />
                        <rect x="14" y="14" width="2" height="2" fill="#ff4d6d" />
                        <rect x="18" y="24" width="2" height="2" fill="#ffe169" />
                    </svg>
                </div>
            </div>
        </div>
    );
}