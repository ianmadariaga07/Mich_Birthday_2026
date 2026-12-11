import { useState } from 'react';
import { useQuest } from '../../context/QuestContext';

const WINDOW_FLAKES = [
    { x: 206, y: 36, size: 2, dur: '4.6s', delay: '0s' },
    { x: 228, y: 52, size: 3, dur: '5.4s', delay: '-1.4s' },
    { x: 262, y: 40, size: 2, dur: '4.2s', delay: '-2.6s' },
    { x: 286, y: 66, size: 2, dur: '5.1s', delay: '-0.8s' },
    { x: 320, y: 42, size: 3, dur: '4.9s', delay: '-3.1s' },
    { x: 344, y: 58, size: 2, dur: '4.4s', delay: '-1.9s' },
    { x: 374, y: 38, size: 2, dur: '5.5s', delay: '-0.5s' },
    { x: 398, y: 62, size: 3, dur: '4.8s', delay: '-2.2s' },
];

export function PixelCabinRoom() {
    const { foundIds, collectItem, playBeep, triggerAchievement } = useQuest();
    const [michaelPets, setMichaelPets] = useState(0);
    const [cocoaSips, setCocoaSips] = useState(0);

    const keyFound = foundIds.includes('book-key');

    const handlePetMichael = () => {
        const next = michaelPets + 1;
        setMichaelPets(next);
        playBeep('meow');
        if (next === 1) {
            triggerAchievement(
                'RONRONEO DEL LIC. MICHAEL',
                'Acariciaste a Michael frente a la chimenea. +100 calidez.',
            );
        } else if (next === 5) {
            triggerAchievement('GATO CONSENTIDO', 'Michael se acomodó aún más feliz en su cojín.');
        }
    };

    const handleCocoaClick = () => {
        setCocoaSips((prev) => prev + 1);
        playBeep('click');
        if (cocoaSips === 0) {
            triggerAchievement('CHOCOLATE Y GALLETAS', 'HP restaurado al 100% para ver el Wrapped 2026.');
        }
    };

    return (
        <div className="relative mx-auto w-full max-w-5xl select-none">
            {/* Marco rústico de madera alrededor de la habitación */}
            <div className="border-4 border-[#6b3420] bg-[#1a0c08] p-1.5 shadow-[0_10px_0_rgba(10,4,2,0.8)] sm:p-2">
                <svg
                    viewBox="0 0 640 232"
                    className="pixel-art block h-auto w-full"
                    shapeRendering="crispEdges"
                >
                    <defs>
                        {/* Recorte exacto del interior del ventanal para la nieve exterior */}
                        <clipPath id="cabin-window-clip">
                            <rect x="196" y="30" width="218" height="108" />
                        </clipPath>
                    </defs>

                    {/* ==================== PARED Y TECHO DE LA CABAÑA ==================== */}
                    <rect x="0" y="0" width="640" height="174" fill="#2c1510" />
                    {/* Tablones sutiles de madera */}
                    {[28, 52, 76, 100, 124, 148].map((py) => (
                        <rect key={py} x="0" y={py} width="640" height="2" fill="#220f0b" />
                    ))}
                    {/* Sombra cálida lateral y viga superior */}
                    <rect x="0" y="0" width="640" height="12" fill="#170a07" />
                    <rect x="0" y="10" width="640" height="3" fill="#4a2518" />
                    <rect x="0" y="13" width="640" height="2" fill="#120705" />
                    {/* Zócalo de madera */}
                    <rect x="0" y="168" width="640" height="6" fill="#4a2518" />
                    <rect x="0" y="168" width="640" height="2" fill="#6b3420" />

                    {/* Resplandor ambiental cálido de la chimenea sobre la pared */}
                    <g style={{ animation: 'warm-glow 2.4s ease-in-out infinite' }}>
                        <rect x="0" y="74" width="184" height="100" fill="#ff9f1c" opacity="0.09" />
                        <rect x="16" y="104" width="146" height="70" fill="#ffb703" opacity="0.1" />
                    </g>

                    {/* Resplandor detrás de la estrella del arbolito derecho */}
                    <rect x="516" y="14" width="48" height="40" fill="#ffb703" opacity="0.12" />
                    <rect x="524" y="20" width="32" height="28" fill="#ffe169" opacity="0.14" />

                    {/* ==================== PISO DE MADERA + ALFOMBRA NAVIDEÑA ==================== */}
                    <rect x="0" y="174" width="640" height="58" fill="#4a2518" />
                    <rect x="0" y="186" width="640" height="2" fill="#32160d" />
                    <rect x="0" y="200" width="640" height="2" fill="#32160d" />
                    <rect x="0" y="216" width="640" height="2" fill="#32160d" />
                    {/* Uniones verticales de tablones */}
                    {[64, 152, 240, 344, 464, 558].map((px, i) => (
                        <rect key={px} x={px} y={174 + (i % 2) * 14} width="2" height="14" fill="#32160d" />
                    ))}

                    {/* Reflejo naranja de la fogata sobre el piso */}
                    <g style={{ animation: 'warm-glow 2s ease-in-out infinite' }}>
                        <rect x="26" y="188" width="140" height="30" fill="#ff9f1c" opacity="0.2" />
                        <rect x="44" y="194" width="96" height="18" fill="#ffe169" opacity="0.16" />
                    </g>

                    {/* Alfombra tejida navideña (rojo, dorado y verde pino) */}
                    <rect x="174" y="184" width="270" height="44" fill="#170a07" />
                    <rect x="176" y="186" width="266" height="40" fill="#7a161c" />
                    <rect x="180" y="190" width="258" height="32" fill="none" stroke="#ffb703" strokeWidth="2" />
                    <rect x="186" y="195" width="246" height="22" fill="#8c1d24" />
                    {/* Flecos de la alfombra */}
                    {[188, 194, 200, 206, 212, 218, 224].map((fy) => (
                        <g key={fy}>
                            <rect x="170" y={fy} width="4" height="2" fill="#f4d5b8" />
                            <rect x="444" y={fy} width="4" height="2" fill="#f4d5b8" />
                        </g>
                    ))}
                    {/* Detalles verdes geométricos en las esquinas de la alfombra */}
                    <rect x="188" y="197" width="10" height="18" fill="#1b4332" />
                    <rect x="420" y="197" width="10" height="18" fill="#1b4332" />

                    {/* ==================== 1. GRAN CHIMENEA DE LADRILLO (IZQUIERDA) ==================== */}
                    <g>
                        {/* Columna superior de ladrillos */}
                        <rect x="34" y="12" width="98" height="74" fill="#140906" />
                        <rect x="36" y="12" width="94" height="74" fill="#5e2820" />
                        {/* Textura de ladrillos alternados */}
                        {[
                            [40, 18],
                            [62, 18],
                            [84, 18],
                            [106, 18],
                            [48, 28],
                            [70, 28],
                            [92, 28],
                            [114, 28],
                            [40, 38],
                            [108, 38],
                            [40, 58],
                            [106, 58],
                            [48, 68],
                            [72, 68],
                            [96, 68],
                        ].map(([bx, by], i) => (
                            <rect key={`tb-${i}`} x={bx} y={by} width="14" height="5" fill="#78352a" />
                        ))}

                        {/* Corona navideña colgada en la chimenea */}
                        <g>
                            <rect x="70" y="26" width="26" height="26" fill="#0d1f16" />
                            <rect x="68" y="30" width="30" height="18" fill="#0d1f16" />
                            <rect x="72" y="28" width="22" height="22" fill="#1b4332" />
                            <rect x="70" y="32" width="26" height="14" fill="#2d6a4f" />
                            {/* Centro hueco de la corona */}
                            <rect x="77" y="34" width="12" height="10" fill="#5e2820" />
                            {/* Bayas rojas y lucecitas en la corona */}
                            <rect x="73" y="31" width="3" height="3" fill="#d62828" />
                            <rect x="90" y="32" width="3" height="3" fill="#ffb703" />
                            <rect x="74" y="44" width="3" height="3" fill="#ffb703" />
                            <rect x="89" y="44" width="3" height="3" fill="#d62828" />
                            {/* Moño rojo inferior */}
                            <rect x="78" y="46" width="10" height="5" fill="#d62828" />
                            <rect x="81" y="47" width="4" height="3" fill="#ff6b6b" />
                            <rect x="78" y="51" width="3" height="5" fill="#a81c1c" />
                            <rect x="85" y="51" width="3" height="5" fill="#a81c1c" />
                        </g>

                        {/* Cuerpo inferior de la chimenea (pilares de ladrillo) */}
                        <rect x="18" y="96" width="130" height="86" fill="#140906" />
                        <rect x="20" y="96" width="126" height="84" fill="#6b2d22" />
                        {/* Ladrillos en pilares izquierdo y derecho */}
                        {[
                            [24, 102],
                            [38, 102],
                            [120, 102],
                            [132, 102],
                            [22, 114],
                            [36, 114],
                            [122, 114],
                            [24, 128],
                            [38, 128],
                            [120, 128],
                            [132, 128],
                            [22, 142],
                            [36, 142],
                            [122, 142],
                            [24, 156],
                            [38, 156],
                            [120, 156],
                            [132, 156],
                            [22, 168],
                            [36, 168],
                            [122, 168],
                        ].map(([bx, by], i) => (
                            <rect key={`lb-${i}`} x={bx} y={by} width="10" height="6" fill="#8a3d2f" />
                        ))}
                        {/* Escalón de piedra de la base */}
                        <rect x="12" y="180" width="142" height="12" fill="#140906" />
                        <rect x="14" y="182" width="138" height="8" fill="#82382b" />
                        <rect x="14" y="182" width="138" height="2" fill="#a84e3d" />

                        {/* Hueco de la fogata + reja de hierro + troncos */}
                        <rect x="50" y="118" width="66" height="62" fill="#120705" />
                        <rect x="54" y="122" width="58" height="58" fill="#1f0d09" />
                        {/* Resplandor interior del fuego */}
                        <rect x="56" y="132" width="54" height="46" fill="#9d0208" opacity="0.45" />
                        {/* Troncos ardiendo */}
                        <rect x="58" y="166" width="50" height="8" fill="#4a2518" />
                        <rect x="64" y="162" width="38" height="6" fill="#6b3420" />
                        <rect x="70" y="170" width="26" height="3" fill="#e85d04" />

                        {/* FUEGO HOGAREÑO MULTICAPA ANIMADO */}
                        <g style={{ transformOrigin: '83px 172px', animation: 'fire-dance 0.48s steps(2, end) infinite' }}>
                            <path
                                d="M62 172 V156 H66 V146 H72 V136 H78 V128 H84 V134 H90 V144 H96 V154 H102 V172 Z"
                                fill="#e85d04"
                            />
                            <path
                                d="M66 172 V158 H72 V148 H78 V138 H86 V146 H92 V156 H98 V172 Z"
                                fill="#f48c06"
                            />
                        </g>
                        <g style={{ transformOrigin: '83px 172px', animation: 'fire-core 0.36s steps(2, end) infinite 0.1s' }}>
                            <path
                                d="M72 172 V160 H76 V150 H82 V144 H88 V154 H92 V172 Z"
                                fill="#ffba08"
                            />
                            <rect x="78" y="158" width="10" height="14" fill="#fff3b0" />
                        </g>

                        {/* Chispas subiendo */}
                        <rect
                            x="74"
                            y="148"
                            width="2"
                            height="2"
                            fill="#ffe169"
                            style={{ animation: 'ember-rise 1.9s steps(6, end) infinite' }}
                        />
                        <rect
                            x="88"
                            y="144"
                            width="2"
                            height="2"
                            fill="#ffba08"
                            style={{ animation: 'ember-rise 2.3s steps(6, end) infinite 0.8s' }}
                        />
                        <rect
                            x="82"
                            y="152"
                            width="2"
                            height="2"
                            fill="#fff3b0"
                            style={{ animation: 'ember-rise 1.6s steps(6, end) infinite 1.3s' }}
                        />

                        {/* Rejilla metálica frontal */}
                        <rect x="54" y="174" width="58" height="3" fill="#070d1f" />
                        <rect x="60" y="166" width="3" height="12" fill="#070d1f" />
                        <rect x="103" y="166" width="3" height="12" fill="#070d1f" />

                        {/* Repisa de madera gruesa */}
                        <rect x="14" y="84" width="138" height="12" fill="#140906" />
                        <rect x="16" y="86" width="134" height="8" fill="#7c4223" />
                        <rect x="16" y="86" width="134" height="3" fill="#a85e36" />

                        {/* Guirnalda / hiedra con focos sobre la repisa */}
                        <path
                            d="M16 90 H150 V96 H140 V100 H128 V95 H112 V100 H96 V95 H80 V100 H64 V95 H48 V100 H32 V95 H16 Z"
                            fill="#1b4332"
                        />
                        <path d="M22 90 H38 V94 H22 Z M56 91 H76 V95 H56 Z M94 90 H114 V94 H94 Z M128 91 H144 V95 H128 Z" fill="#2d6a4f" />
                        {[
                            [26, 94, '#ffb703'],
                            [46, 96, '#ff4d6d'],
                            [66, 94, '#4cc9f0'],
                            [86, 96, '#ffe169'],
                            [106, 94, '#ff4d6d'],
                            [126, 96, '#52b788'],
                            [142, 94, '#ffb703'],
                        ].map(([lx, ly, lc], i) => (
                            <rect
                                key={`mg-${i}`}
                                x={lx as number}
                                y={ly as number}
                                width="3"
                                height="3"
                                fill={lc as string}
                                style={{
                                    animation: 'bulb-blink 1.2s steps(2, end) infinite',
                                    animationDelay: `${i * 0.2}s`,
                                }}
                            />
                        ))}

                        {/* Vela encendida sobre la repisa (izquierda) */}
                        <g>
                            <rect x="20" y="54" width="18" height="18" fill="#ffb703" opacity="0.22" />
                            <rect x="25" y="70" width="8" height="14" fill="#070d1f" />
                            <rect x="26" y="71" width="6" height="13" fill="#f4f7fb" />
                            <rect x="26" y="71" width="2" height="5" fill="#d9f0ff" />
                            <rect
                                x="28"
                                y="63"
                                width="3"
                                height="7"
                                fill="#ffb703"
                                style={{ animation: 'fire-core 0.4s steps(2, end) infinite' }}
                            />
                            <rect x="29" y="65" width="1" height="4" fill="#ffffff" />
                        </g>

                        {/* Libritos de Alicia, Marx y Sun Tzu sobre la repisa (derecha) */}
                        <rect x="118" y="73" width="12" height="11" fill="#070d1f" />
                        <rect x="119" y="74" width="10" height="9" fill="#219ebc" />
                        <rect x="120" y="76" width="8" height="2" fill="#a8e6ff" />
                        <rect x="130" y="75" width="11" height="9" fill="#070d1f" />
                        <rect x="131" y="76" width="9" height="7" fill="#d62828" />
                        <rect x="132" y="78" width="7" height="2" fill="#ffb703" />

                        {/* OBJETO OCULTO 3/5: Llave dorada de Alicia junto a los libros en la repisa */}
                        {!keyFound && (
                            <g
                                onClick={() => collectItem('book-key')}
                                className="cursor-pointer"
                                role="button"
                                aria-label="Llave dorada de Alicia en la repisa"
                            >
                                <rect x="96" y="74" width="7" height="7" fill="#070d1f" />
                                <rect x="97" y="75" width="5" height="5" fill="#ffe169" />
                                <rect x="98" y="76" width="3" height="3" fill="#2c1510" />
                                <rect x="103" y="77" width="10" height="3" fill="#ffe169" />
                                <rect x="109" y="80" width="2" height="3" fill="#ffb703" />
                                <rect x="106" y="80" width="2" height="2" fill="#ffb703" />
                                <rect
                                    x="94"
                                    y="72"
                                    width="21"
                                    height="12"
                                    fill="none"
                                    stroke="#ffe169"
                                    strokeWidth="1"
                                    style={{ animation: 'bulb-blink 0.85s steps(2, end) infinite' }}
                                />
                                <title>¡La Llave de Alicia brilla junto a los libros! Dale clic</title>
                            </g>
                        )}

                        {/* 3 Botas navideñas detalladas colgando */}
                        {[
                            { x: 26, body: '#d62828', trim: '#f4f7fb', heel: '#ffb703' },
                            { x: 74, body: '#2d6a4f', trim: '#f4f7fb', heel: '#d62828' },
                            { x: 120, body: '#d62828', trim: '#ffe169', heel: '#52b788' },
                        ].map((sock, idx) => (
                            <g key={`sock-${idx}`}>
                                <rect x={sock.x} y="98" width="12" height="17" fill="#070d1f" />
                                <rect x={sock.x - 5} y="109" width="17" height="9" fill="#070d1f" />
                                <rect x={sock.x + 1} y="99" width="10" height="4" fill={sock.trim} />
                                <rect x={sock.x + 1} y="103" width="10" height="11" fill={sock.body} />
                                <rect x={sock.x - 4} y="110" width="14" height="7" fill={sock.body} />
                                <rect x={sock.x - 4} y="112" width="4" height="5" fill={sock.heel} />
                            </g>
                        ))}
                    </g>

                    {/* ==================== 2. VENTANAL NEVADO AL EXTERIOR (CENTRO) ==================== */}
                    <g>
                        {/* Marco exterior de madera oscura */}
                        <rect x="188" y="22" width="234" height="126" fill="#120705" />
                        <rect x="191" y="25" width="228" height="120" fill="#5e3020" />
                        <rect x="194" y="28" width="222" height="114" fill="#3a1c12" />

                        {/* Paisaje invernal nocturno dentro del cristal */}
                        <g clipPath="url(#cabin-window-clip)">
                            {/* Cielo nocturno azul en franjas */}
                            <rect x="196" y="30" width="218" height="108" fill="#07142b" />
                            <rect x="196" y="64" width="218" height="74" fill="#0e2447" />
                            <rect x="196" y="96" width="218" height="42" fill="#173866" />

                            {/* Estrellas lejanas */}
                            {[
                                [214, 40],
                                [238, 56],
                                [268, 44],
                                [294, 52],
                                [328, 42],
                                [352, 58],
                                [384, 44],
                                [404, 54],
                            ].map(([sx, sy], i) => (
                                <rect
                                    key={`ws-${i}`}
                                    x={sx}
                                    y={sy}
                                    width="2"
                                    height="2"
                                    fill="#d9f0ff"
                                    style={{
                                        animation: 'bulb-blink 2.2s steps(2, end) infinite',
                                        animationDelay: `${i * 0.3}s`,
                                    }}
                                />
                            ))}

                            {/* Colinas nevadas exteriores */}
                            <path
                                d="M196 138 V118 H228 V114 H268 V118 H322 V113 H370 V118 H414 V138 Z"
                                fill="#89c2e8"
                            />
                            <path
                                d="M196 138 V124 H244 V120 H308 V124 H364 V121 H414 V138 Z"
                                fill="#d9f0ff"
                            />

                            {/* Bosque de pinos nevados afuera */}
                            {[204, 232, 266, 316, 354, 386].map((tx, i) => {
                                const topY = i % 2 === 0 ? 58 : 68;
                                return (
                                    <g key={`wp-${i}`}>
                                        <rect x={tx + 8} y={topY} width="4" height="10" fill="#14365c" />
                                        <rect x={tx + 4} y={topY + 10} width="12" height="12" fill="#1a436e" />
                                        <rect x={tx} y={topY + 22} width="20" height="16" fill="#14365c" />
                                        <rect x={tx - 4} y={topY + 38} width="28" height="22" fill="#0f2d4f" />
                                        {/* Nieve gruesa sobre los pinos */}
                                        <rect x={tx + 4} y={topY + 10} width="12" height="3" fill="#f4f7fb" />
                                        <rect x={tx} y={topY + 22} width="8" height="3" fill="#d9f0ff" />
                                        <rect x={tx + 12} y={topY + 22} width="8" height="3" fill="#d9f0ff" />
                                        <rect x={tx - 4} y={topY + 38} width="10" height="3" fill="#f4f7fb" />
                                        <rect x={tx + 14} y={topY + 38} width="10" height="3" fill="#f4f7fb" />
                                    </g>
                                );
                            })}

                            {/* Nieve cayendo en tiempo real por fuera de la ventana */}
                            {WINDOW_FLAKES.map((f, i) => (
                                <rect
                                    key={`wf-${i}`}
                                    x={f.x}
                                    y={f.y - 30}
                                    width={f.size}
                                    height={f.size}
                                    fill="#ffffff"
                                    opacity="0.9"
                                    style={{
                                        animation: `window-snow ${f.dur} linear infinite`,
                                        animationDelay: f.delay,
                                    }}
                                />
                            ))}

                            {/* Nieve y escarcha acumulada en los bordes inferiores de cada vidrio */}
                            {[196, 252, 308, 362].map((paneX) => (
                                <g key={`frost-${paneX}`}>
                                    <rect x={paneX} y="78" width="52" height="4" fill="#d9f0ff" opacity="0.85" />
                                    <rect x={paneX + 4} y="76" width="16" height="2" fill="#ffffff" />
                                    <rect x={paneX + 32} y="76" width="14" height="2" fill="#ffffff" />
                                    <rect x={paneX} y="133" width="52" height="5" fill="#f4f7fb" />
                                    <rect x={paneX + 6} y="130" width="18" height="3" fill="#ffffff" />
                                    <rect x={paneX + 34} y="131" width="12" height="2" fill="#d9f0ff" />
                                </g>
                            ))}
                        </g>

                        {/* Divisiones de madera del ventanal (4 paneles x 2 filas) */}
                        <rect x="248" y="30" width="4" height="108" fill="#4a2518" />
                        <rect x="302" y="28" width="6" height="112" fill="#5e3020" />
                        <rect x="304" y="28" width="2" height="112" fill="#170a07" />
                        <rect x="358" y="30" width="4" height="108" fill="#4a2518" />
                        <rect x="196" y="82" width="218" height="5" fill="#4a2518" />
                        <rect x="196" y="82" width="218" height="2" fill="#6b3420" />

                        {/* Alféizar inferior del ventanal */}
                        <rect x="182" y="144" width="246" height="10" fill="#120705" />
                        <rect x="184" y="146" width="242" height="6" fill="#6b3420" />
                        <rect x="184" y="146" width="242" height="2" fill="#8f4b2f" />

                        {/* Guirnalda navideña colgando sobre el marco + laterales */}
                        <path
                            d="M180 20 H430 V32 H420 V38 H406 V32 H388 V36 H368 V31 H346 V36 H324 V32 H305 V37 H286 V32 H264 V36 H242 V31 H222 V36 H204 V32 H190 V38 H180 Z"
                            fill="#123524"
                        />
                        <path
                            d="M182 22 H428 V28 H416 V32 H396 V28 H372 V32 H346 V28 H318 V32 H292 V28 H266 V32 H240 V28 H214 V32 H194 V28 H182 Z"
                            fill="#1b4332"
                        />
                        {/* Caídas laterales de la guirnalda */}
                        <rect x="180" y="32" width="12" height="44" fill="#123524" />
                        <rect x="182" y="34" width="8" height="38" fill="#2d6a4f" />
                        <rect x="418" y="32" width="12" height="44" fill="#123524" />
                        <rect x="420" y="34" width="8" height="38" fill="#2d6a4f" />

                        {/* Focos y esferas en la guirnalda de la ventana */}
                        {[
                            [186, 48, '#ffb703'],
                            [186, 66, '#ff4d6d'],
                            [206, 33, '#ff4d6d'],
                            [232, 31, '#ffe169'],
                            [258, 33, '#4cc9f0'],
                            [284, 31, '#52b788'],
                            [326, 31, '#ff4d6d'],
                            [352, 33, '#ffe169'],
                            [378, 31, '#4cc9f0'],
                            [404, 33, '#52b788'],
                            [424, 48, '#4cc9f0'],
                            [424, 66, '#ffb703'],
                        ].map(([gx, gy, gc], i) => (
                            <rect
                                key={`wg-${i}`}
                                x={gx as number}
                                y={gy as number}
                                width="4"
                                height="4"
                                fill={gc as string}
                                style={{
                                    animation: 'bulb-blink 1.15s steps(2, end) infinite',
                                    animationDelay: `${i * 0.16}s`,
                                }}
                            />
                        ))}

                        {/* Campanas doradas gemelas + moño rojo en el centro superior de la ventana */}
                        <g>
                            <rect x="296" y="18" width="18" height="7" fill="#d62828" />
                            <rect x="302" y="19" width="6" height="5" fill="#ff6b6b" />
                            {/* Campana izquierda */}
                            <rect x="294" y="25" width="9" height="10" fill="#070d1f" />
                            <rect x="295" y="26" width="7" height="8" fill="#ffb703" />
                            <rect x="296" y="27" width="2" height="5" fill="#fff3b0" />
                            <rect x="298" y="34" width="2" height="2" fill="#e09f1f" />
                            {/* Campana derecha */}
                            <rect x="307" y="25" width="9" height="10" fill="#070d1f" />
                            <rect x="308" y="26" width="7" height="8" fill="#ffb703" />
                            <rect x="309" y="27" width="2" height="5" fill="#fff3b0" />
                            <rect x="310" y="34" width="2" height="2" fill="#e09f1f" />
                        </g>
                    </g>

                    {/* ==================== 3. ARBOLITO HOGAREÑO Y REGALOS (DERECHA) ==================== */}
                    <g>
                        {/* Tronco */}
                        <rect x="532" y="162" width="16" height="20" fill="#3a1f16" />
                        <rect x="535" y="162" width="5" height="20" fill="#5c2c24" />

                        {/* 5 capas de pino tupido con contorno */}
                        <path
                            d="M474 166 H606 V158 H598 V150 H590 V142 H582 V132 H594 V124 H584 V114 H574 V104 H584 V96 H574 V86 H564 V76 H572 V68 H562 V58 H552 V46 H546 V36 H534 V46 H528 V58 H518 V68 H508 V76 H516 V86 H506 V96 H496 V104 H506 V114 H496 V124 H486 V132 H498 V142 H490 V150 H482 V158 H474 Z"
                            fill="#071810"
                        />
                        <path
                            d="M478 164 H602 V156 H594 V148 H586 V140 H578 V130 H590 V122 H580 V112 H570 V102 H580 V94 H570 V84 H560 V74 H568 V66 H558 V56 H548 V46 H532 V56 H522 V66 H512 V74 H520 V84 H510 V94 H500 V102 H510 V112 H500 V122 H490 V130 H502 V140 H494 V148 H486 V156 H478 Z"
                            fill="#1b4332"
                        />
                        {/* Brillos verde hoja */}
                        <rect x="528" y="54" width="24" height="6" fill="#2d6a4f" />
                        <rect x="516" y="76" width="48" height="8" fill="#2d6a4f" />
                        <rect x="504" y="102" width="72" height="8" fill="#2d6a4f" />
                        <rect x="492" y="130" width="96" height="10" fill="#2d6a4f" />
                        <rect x="484" y="152" width="112" height="8" fill="#2d6a4f" />

                        {/* Guirnalda dorada y roja diagonal en el árbol */}
                        <path d="M524 64 L560 74" stroke="#ffb703" strokeWidth="3" />
                        <path d="M510 92 L572 106" stroke="#d62828" strokeWidth="3" />
                        <path d="M498 120 L584 136" stroke="#ffb703" strokeWidth="3" />
                        <path d="M484 148 L594 160" stroke="#d62828" strokeWidth="3" />

                        {/* Estrella brillante superior */}
                        <rect x="538" y="16" width="4" height="20" fill="#ffb703" />
                        <rect x="530" y="24" width="20" height="4" fill="#ffb703" />
                        <rect x="534" y="20" width="12" height="12" fill="#ffe169" />
                        <rect x="537" y="23" width="6" height="6" fill="#ffffff" />

                        {/* Esferas y focos parpadeantes */}
                        {[
                            [536, 54, '#ff4d6d'],
                            [548, 62, '#4cc9f0'],
                            [524, 80, '#ffe169'],
                            [542, 86, '#ff4d6d'],
                            [558, 84, '#52b788'],
                            [514, 110, '#4cc9f0'],
                            [534, 114, '#ffe169'],
                            [554, 112, '#ff4d6d'],
                            [570, 118, '#4cc9f0'],
                            [500, 138, '#ff4d6d'],
                            [522, 144, '#ffe169'],
                            [546, 142, '#4cc9f0'],
                            [568, 146, '#ff4d6d'],
                            [586, 152, '#ffe169'],
                        ].map(([ox, oy, oc], i) => (
                            <rect
                                key={`to-${i}`}
                                x={ox as number}
                                y={oy as number}
                                width="4"
                                height="4"
                                fill={oc as string}
                                style={{
                                    animation: 'bulb-blink 1.25s steps(2, end) infinite',
                                    animationDelay: `${i * 0.14}s`,
                                }}
                            />
                        ))}

                        {/* 4 Regalos envueltos alrededor de la base */}
                        {[
                            { x: 462, y: 170, w: 28, h: 24, box: '#d62828', rib: '#ffb703' },
                            { x: 494, y: 176, w: 26, h: 22, box: '#2d6a4f', rib: '#ff4d6d' },
                            { x: 556, y: 174, w: 26, h: 24, box: '#219ebc', rib: '#f4f7fb' },
                            { x: 586, y: 168, w: 30, h: 26, box: '#7209b7', rib: '#ffe169' },
                        ].map((g, i) => (
                            <g key={`gift-${i}`}>
                                <rect x={g.x} y={g.y} width={g.w} height={g.h} fill="#070d1f" />
                                <rect x={g.x + 2} y={g.y + 2} width={g.w - 4} height={g.h - 4} fill={g.box} />
                                <rect x={g.x + Math.floor(g.w / 2) - 2} y={g.y + 2} width="4" height={g.h - 4} fill={g.rib} />
                                <rect x={g.x + 2} y={g.y + Math.floor(g.h / 2) - 2} width={g.w - 4} height="4" fill={g.rib} />
                                {/* Moño superior */}
                                <rect x={g.x + Math.floor(g.w / 2) - 6} y={g.y - 4} width="5" height="4" fill={g.rib} />
                                <rect x={g.x + Math.floor(g.w / 2) + 1} y={g.y - 4} width="5" height="4" fill={g.rib} />
                            </g>
                        ))}
                    </g>

                    {/* ==================== 4. MICHAEL (GATITO NEGRO ANIMADO) EN COJÍN ==================== */}
                    <g
                        onClick={handlePetMichael}
                        className="cursor-pointer"
                        role="button"
                        aria-label="Acariciar a Michael el gatito negro"
                    >
                        {/* Cojín acogedor de retazos */}
                        <rect x="256" y="192" width="76" height="28" fill="#120705" />
                        <rect x="258" y="194" width="72" height="24" fill="#9e2a2b" />
                        <rect x="260" y="196" width="22" height="10" fill="#c44536" />
                        <rect x="284" y="196" width="22" height="10" fill="#d4a373" />
                        <rect x="308" y="196" width="20" height="10" fill="#2d6a4f" />
                        <rect x="260" y="208" width="26" height="8" fill="#ffb703" opacity="0.6" />
                        <rect x="290" y="208" width="38" height="8" fill="#7a161c" />

                        {/* Cuerpo de Michael acurrucado con respiración suave */}
                        <g style={{ animation: 'cat-breathe 2.6s steps(2, end) infinite' }}>
                            {/* Contorno negro profundo */}
                            <rect x="272" y="182" width="44" height="26" fill="#05070c" />
                            <rect x="268" y="186" width="52" height="18" fill="#05070c" />
                            {/* Pelaje negro + brillo azulado sutil */}
                            <rect x="270" y="186" width="48" height="18" fill="#131826" />
                            <rect x="276" y="184" width="34" height="12" fill="#1c2336" />
                            <rect x="282" y="185" width="18" height="4" fill="#2b3654" />

                            {/* Cabeza + orejitas puntiagudas */}
                            <rect x="268" y="178" width="18" height="18" fill="#05070c" />
                            <rect x="270" y="174" width="5" height="6" fill="#05070c" />
                            <rect x="279" y="174" width="5" height="6" fill="#05070c" />
                            <rect x="270" y="180" width="14" height="14" fill="#131826" />
                            {/* Interior rosita de las orejas */}
                            <rect x="271" y="176" width="3" height="3" fill="#ff8fa3" />
                            <rect x="280" y="176" width="3" height="3" fill="#ff8fa3" />
                            {/* Ojitos felices / dormidos (o dorados si lo acariciaste) */}
                            {michaelPets > 0 ? (
                                <>
                                    <rect x="272" y="185" width="3" height="2" fill="#ffe169" />
                                    <rect x="279" y="185" width="3" height="2" fill="#ffe169" />
                                </>
                            ) : (
                                <>
                                    <rect x="272" y="186" width="3" height="1" fill="#a8e6ff" />
                                    <rect x="279" y="186" width="3" height="1" fill="#a8e6ff" />
                                </>
                            )}
                            {/* Naricita rosa y patitas metidas */}
                            <rect x="276" y="188" width="2" height="2" fill="#ff8fa3" />
                            <rect x="272" y="196" width="6" height="4" fill="#1c2336" />
                            <rect x="280" y="196" width="6" height="4" fill="#1c2336" />

                            {/* Collar navideño rojo con cascabel dorado */}
                            <rect x="271" y="193" width="12" height="2" fill="#d62828" />
                            <rect x="276" y="194" width="3" height="3" fill="#ffb703" />
                        </g>

                        {/* Colita de Michael moviéndose periódicamente */}
                        <g style={{ animation: 'cat-tail 3.6s steps(2, end) infinite' }}>
                            <rect x="314" y="198" width="12" height="5" fill="#05070c" />
                            <rect x="315" y="199" width="10" height="3" fill="#1c2336" />
                            <rect x="322" y="195" width="5" height="5" fill="#131826" />
                        </g>

                        {/* Corazoncito si lo acariciaste, o "z" si duerme */}
                        {michaelPets > 0 ? (
                            <g style={{ animation: 'steam-rise 1.8s steps(5, end) infinite' }}>
                                <rect x="274" y="168" width="2" height="2" fill="#ff4d6d" />
                                <rect x="278" y="168" width="2" height="2" fill="#ff4d6d" />
                                <rect x="275" y="170" width="4" height="2" fill="#ff4d6d" />
                                <rect x="276" y="172" width="2" height="1" fill="#ff4d6d" />
                            </g>
                        ) : (
                            <rect
                                x="288"
                                y="172"
                                width="4"
                                height="4"
                                fill="#ffe169"
                                opacity="0.7"
                                style={{ animation: 'steam-rise 2.8s steps(5, end) infinite' }}
                            />
                        )}
                        <title>¡Es Michael! Haz clic para acariciarlo</title>
                    </g>

                    {/* ==================== 5. TAZAS HUMEANTES + MESITA CON GALLETAS ==================== */}
                    {/* Taza roja con copo de nieve (izquierda de Michael) */}
                    <g
                        onClick={handleCocoaClick}
                        className="cursor-pointer"
                        role="button"
                        aria-label="Taza de chocolate caliente"
                    >
                        {/* Vapor animado */}
                        <rect
                            x="212"
                            y="182"
                            width="3"
                            height="5"
                            fill="#f4f7fb"
                            style={{ animation: 'steam-rise 2.4s steps(5, end) infinite' }}
                        />
                        <rect
                            x="217"
                            y="179"
                            width="2"
                            height="4"
                            fill="#d9f0ff"
                            style={{ animation: 'steam-rise 2.8s steps(5, end) infinite 0.9s' }}
                        />
                        {/* Cuerpo de la taza roja */}
                        <rect x="204" y="190" width="20" height="20" fill="#120705" />
                        <rect x="200" y="194" width="4" height="10" fill="#120705" />
                        <rect x="202" y="196" width="2" height="6" fill="#d62828" />
                        <rect x="206" y="192" width="16" height="16" fill="#d62828" />
                        <rect x="207" y="192" width="14" height="3" fill="#4a2518" />
                        {/* Copo blanco pixelado */}
                        <rect x="213" y="197" width="2" height="8" fill="#ffffff" />
                        <rect x="210" y="200" width="8" height="2" fill="#ffffff" />
                        <title>Chocolate caliente navideño</title>
                    </g>

                    {/* Mesita de madera derecha con taza blanca, galletas y leche */}
                    <g
                        onClick={handleCocoaClick}
                        className="cursor-pointer"
                        role="button"
                        aria-label="Mesita con galletas y taza navideña"
                    >
                        {/* Patas y cubierta de la mesa */}
                        <rect x="374" y="188" width="66" height="8" fill="#120705" />
                        <rect x="376" y="190" width="62" height="5" fill="#7c4223" />
                        <rect x="376" y="190" width="62" height="2" fill="#a85e36" />
                        <rect x="380" y="196" width="6" height="28" fill="#4a2518" />
                        <rect x="428" y="196" width="6" height="28" fill="#4a2518" />

                        {/* Taza blanca humeante */}
                        <rect
                            x="388"
                            y="164"
                            width="3"
                            height="5"
                            fill="#f4f7fb"
                            style={{ animation: 'steam-rise 2.5s steps(5, end) infinite 0.4s' }}
                        />
                        <rect x="380" y="172" width="18" height="18" fill="#120705" />
                        <rect x="398" y="176" width="4" height="9" fill="#120705" />
                        <rect x="398" y="178" width="2" height="5" fill="#f4f7fb" />
                        <rect x="382" y="174" width="14" height="14" fill="#f4f7fb" />
                        <rect x="383" y="174" width="12" height="3" fill="#4a2518" />
                        {/* Copo rojo en taza blanca */}
                        <rect x="388" y="179" width="2" height="6" fill="#d62828" />
                        <rect x="386" y="181" width="6" height="2" fill="#d62828" />

                        {/* Plato con galletas de chispas de chocolate */}
                        <rect x="404" y="186" width="22" height="4" fill="#d9f0ff" />
                        <rect x="406" y="182" width="8" height="4" fill="#d4a373" />
                        <rect x="408" y="183" width="2" height="2" fill="#3a1f16" />
                        <rect x="415" y="183" width="8" height="4" fill="#c68b59" />
                        <rect x="418" y="184" width="2" height="2" fill="#3a1f16" />

                        {/* Botellita de leche */}
                        <rect x="428" y="174" width="8" height="16" fill="#120705" />
                        <rect x="429" y="176" width="6" height="13" fill="#f4f7fb" />
                        <rect x="430" y="172" width="4" height="3" fill="#a8e6ff" />
                        <title>Taza de chocolate, leche y galletas</title>
                    </g>
                </svg>
            </div>
        </div>
    );
}