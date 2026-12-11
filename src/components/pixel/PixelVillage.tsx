import { useState } from 'react';
import { useQuest } from '../../context/QuestContext';

export function PixelVillage() {
    const { foundIds, collectItem, triggerAchievement, playBeep } = useQuest();
    const [auroraOn, setAuroraOn] = useState(false);

    const pinFound = foundIds.includes('spidey-pin');

    const handleMoonClick = () => {
        const next = !auroraOn;
        setAuroraOn(next);
        playBeep('coin');
        if (next) {
            triggerAchievement('AURORA BOREAL DESBLOQUEADA', 'Tocaste la luna sobre el pueblo nevado.');
        }
    };

    return (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-full w-full overflow-hidden">
            {/* Cielo nocturno + aurora opcional */}
            <div
                className="absolute inset-0 transition-colors duration-700"
                style={{
                    background: auroraOn
                        ? 'linear-gradient(180deg, #061826 0%, #0e3b43 38%, #162447 75%, #0b132b 100%)'
                        : 'linear-gradient(180deg, #050a18 0%, #0b132b 55%, #162447 100%)',
                }}
            />

            {/* Franjas escalonadas de aurora pixelada */}
            {auroraOn && (
                <svg
                    viewBox="0 0 320 90"
                    preserveAspectRatio="none"
                    className="pixel-art absolute inset-x-0 top-6 h-36 w-full opacity-55 sm:h-48"
                    shapeRendering="crispEdges"
                >
                    <path
                        d="M0 32 H40 V26 H85 V20 H140 V28 H195 V18 H260 V26 H320 V42 H250 V34 H185 V44 H125 V36 H65 V46 H0 Z"
                        fill="#52b788"
                    />
                    <path
                        d="M20 42 H75 V36 H135 V44 H210 V32 H285 V40 H320 V52 H240 V46 H165 V56 H95 V48 H20 Z"
                        fill="#4cc9f0"
                        opacity="0.7"
                    />
                </svg>
            )}

            {/* Luna clicable (Easter egg) */}
            <button
                type="button"
                onClick={handleMoonClick}
                title="¿Qué pasa si tocas la luna?"
                className="pointer-events-auto absolute top-8 right-6 z-10 cursor-pointer transition-transform hover:scale-110 sm:top-10 sm:right-14"
                aria-label="Activar aurora boreal en la luna"
            >
                <svg viewBox="0 0 16 16" className="pixel-art h-12 w-12 sm:h-16 sm:w-16" shapeRendering="crispEdges">
                    <rect x="4" y="2" width="8" height="12" fill="#ffe169" />
                    <rect x="2" y="4" width="12" height="8" fill="#ffe169" />
                    <rect x="3" y="3" width="10" height="10" fill="#fff3b0" />
                    <rect x="5" y="5" width="2" height="2" fill="#e09f1f" />
                    <rect x="10" y="9" width="2" height="2" fill="#e09f1f" />
                    <rect x="8" y="6" width="1" height="1" fill="#e09f1f" />
                </svg>
            </button>

            {/* Horizonte del pueblo nevado en pixel art (sin recorte superior) */}
            <svg
                viewBox="0 0 420 110"
                preserveAspectRatio="xMidYMax slice"
                className="pixel-art absolute inset-x-0 bottom-0 h-[32vw] min-h-[240px] max-h-[420px] w-full"
                shapeRendering="crispEdges"
            >
                {/* Estrellas */}
                <rect x="28" y="8" width="2" height="2" fill="#f4f7fb" opacity="0.7" />
                <rect x="92" y="16" width="2" height="2" fill="#a8e6ff" opacity="0.8" />
                <rect x="164" y="6" width="2" height="2" fill="#ffe169" opacity="0.7" />
                <rect x="248" y="12" width="2" height="2" fill="#f4f7fb" opacity="0.8" />
                <rect x="334" y="8" width="2" height="2" fill="#a8e6ff" opacity="0.6" />
                <rect x="392" y="18" width="2" height="2" fill="#f4f7fb" opacity="0.7" />

                {/* Montañas lejanas */}
                <path
                    d="M0 90 V58 H32 V48 H64 V40 H98 V50 H136 V62 H184 V48 H222 V36 H260 V48 H306 V58 H348 V44 H390 V54 H420 V90 Z"
                    fill="#102042"
                />
                <path
                    d="M64 40 H98 V44 H76 V48 H64 Z M222 36 H260 V40 H240 V44 H222 Z M348 44 H374 V48 H348 Z"
                    fill="#284b7a"
                />

                {/* Pinos nevados */}
                {[18, 48, 128, 206, 296, 376].map((x, idx) => (
                    <g key={idx}>
                        <rect x={x + 4} y="56" width="4" height="6" fill="#133328" />
                        <rect x={x + 2} y="62" width="8" height="8" fill="#1b4332" />
                        <rect x={x} y="70" width="12" height="14" fill="#133328" />
                        <rect x={x + 2} y="62" width="8" height="2" fill="#a8e6ff" opacity="0.75" />
                    </g>
                ))}

                {/* Cabaña izquierda */}
                <rect x="66" y="64" width="46" height="28" fill="#4a2518" />
                <rect x="62" y="60" width="54" height="6" fill="#d9f0ff" />
                <rect x="68" y="56" width="42" height="4" fill="#f4f7fb" />
                <rect x="98" y="48" width="7" height="10" fill="#6b3420" />
                <rect x="97" y="46" width="9" height="3" fill="#f4f7fb" />
                <rect x="74" y="70" width="10" height="10" fill={auroraOn ? '#ffd166' : '#ffb703'} />
                <rect x="78" y="70" width="2" height="10" fill="#4a2518" />
                <rect x="74" y="74" width="10" height="2" fill="#4a2518" />
                <rect x="94" y="74" width="9" height="18" fill="#2b1710" />

                {/* Torre central */}
                <rect x="160" y="56" width="32" height="36" fill="#1f355e" />
                <rect x="156" y="52" width="40" height="5" fill="#d9f0ff" />
                <rect x="168" y="40" width="16" height="12" fill="#d62828" />
                <rect x="172" y="34" width="8" height="6" fill="#f4f7fb" />
                <rect x="173" y="43" width="6" height="6" fill="#ffe169" />
                <rect x="166" y="64" width="6" height="8" fill="#ffb703" />
                <rect x="180" y="64" width="6" height="8" fill="#ffb703" />
                <rect x="166" y="76" width="6" height="8" fill="#ffb703" />
                <rect x="180" y="76" width="6" height="8" fill="#ffb703" />

                {/* Casa roja derecha (visible tanto en móvil como en PC) */}
                <rect x="228" y="60" width="58" height="32" fill="#8c1d24" />
                <rect x="224" y="56" width="66" height="6" fill="#d9f0ff" />
                <rect x="232" y="52" width="50" height="4" fill="#f4f7fb" />
                <rect x="236" y="68" width="12" height="10" fill="#ffb703" />
                <rect x="241" y="68" width="2" height="10" fill="#8c1d24" />
                <rect x="266" y="68" width="12" height="10" fill="#ffb703" />
                <rect x="271" y="68" width="2" height="10" fill="#8c1d24" />

                {/* Casa extra derecha (solo se ve en pantallas anchas) */}
                <rect x="318" y="66" width="44" height="26" fill="#2b4570" />
                <rect x="314" y="62" width="52" height="5" fill="#d9f0ff" />
                <rect x="326" y="72" width="8" height="8" fill="#ffb703" />
                <rect x="344" y="72" width="8" height="8" fill="#ffb703" />

                {/* Objeto oculto 2/5: Pin Spider-Verse entre las dos ventanas de la casa roja */}
                {!pinFound && (
                    <g
                        onClick={() => collectItem('spidey-pin')}
                        className="pointer-events-auto cursor-pointer"
                    >
                        <rect x="252" y="69" width="10" height="10" fill="#070d1f" />
                        <rect x="253" y="70" width="8" height="8" fill="#e63946" />
                        <rect x="254" y="72" width="2" height="3" fill="#ffffff" />
                        <rect x="258" y="72" width="2" height="3" fill="#ffffff" />
                        <rect
                            x="251"
                            y="68"
                            width="12"
                            height="12"
                            fill="none"
                            stroke="#4cc9f0"
                            strokeWidth="1"
                            style={{ animation: 'bulb-blink 0.9s steps(2, end) infinite' }}
                        />
                        <title>Algo rojo y azul brilla en la pared de la casa roja...</title>
                    </g>
                )}

                {/* Suelo nevado */}
                <rect x="0" y="90" width="420" height="20" fill="#d9f0ff" />
                <path
                    d="M0 90 H48 V87 H112 V90 H196 V86 H274 V90 H348 V87 H420 V96 H0 Z"
                    fill="#f4f7fb"
                />
                <rect x="0" y="100" width="420" height="10" fill="#a8e6ff" />
            </svg>
        </div>
    );
}