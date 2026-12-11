import { useState } from 'react';
import { useQuest } from '../../context/QuestContext';

interface VillagerSpriteProps {
    hatColor: string;
    hatTrim?: string;
    hairColor: string;
    coatColor: string;
    coatDark: string;
    scarfColor: string;
    carryingGift?: boolean;
    flip?: boolean;
    stepDelay?: string;
    className?: string;
}

/** Personita pixel art detallada (16x22) con contorno, gorro con pompón, bufanda y botas */
function PixelVillager({
                           hatColor,
                           hatTrim = '#f4f7fb',
                           hairColor,
                           coatColor,
                           coatDark,
                           scarfColor,
                           carryingGift = false,
                           flip = false,
                           stepDelay = '0s',
                           className = 'h-12 w-9',
                       }: VillagerSpriteProps) {
    return (
        <svg
            viewBox="0 0 16 22"
            className={`pixel-art ${className}`}
            shapeRendering="crispEdges"
            style={{
                transform: flip ? 'scaleX(-1)' : undefined,
                animation: `pixel-step 0.55s steps(2, end) infinite ${stepDelay}`,
            }}
        >
            {/* Sombra sobre la nieve */}
            <rect x="3" y="20" width="10" height="2" fill="#4f86b5" opacity="0.5" />

            {/* Pompón + gorro invernal con contorno */}
            <rect x="7" y="0" width="2" height="2" fill="#ffffff" />
            <rect x="5" y="1" width="6" height="1" fill="#070d1f" />
            <rect x="4" y="2" width="8" height="3" fill="#070d1f" />
            <rect x="5" y="2" width="6" height="2" fill={hatColor} />
            <rect x="4" y="4" width="8" height="2" fill={hatTrim} />

            {/* Cabeza, pelo, ojitos y chapitas */}
            <rect x="4" y="6" width="8" height="4" fill="#070d1f" />
            <rect x="5" y="6" width="6" height="4" fill="#ffd6ba" />
            <rect x="4" y="6" width="1" height="3" fill={hairColor} />
            <rect x="11" y="6" width="1" height="2" fill={hairColor} />
            <rect x="6" y="7" width="1" height="1" fill="#070d1f" />
            <rect x="9" y="7" width="1" height="1" fill="#070d1f" />
            <rect x="5" y="8" width="1" height="1" fill="#ff8fa3" />
            <rect x="10" y="8" width="1" height="1" fill="#ff8fa3" />

            {/* Bufanda con puntita colgando */}
            <rect x="4" y="10" width="8" height="2" fill={scarfColor} />
            <rect x="3" y="11" width="2" height="3" fill={scarfColor} />

            {/* Abrigo con contorno, sombra y ribete inferior */}
            <rect x="3" y="12" width="10" height="6" fill="#070d1f" />
            <rect x="4" y="12" width="8" height="5" fill={coatColor} />
            <rect x="4" y="12" width="2" height="5" fill={coatDark} />
            <rect x="8" y="13" width="1" height="1" fill="#ffe169" />
            <rect x="8" y="15" width="1" height="1" fill="#ffe169" />
            <rect x="4" y="16" width="8" height="1" fill="#f4f7fb" opacity="0.85" />

            {/* Manopla delantera */}
            <rect x="11" y="14" width="2" height="2" fill={scarfColor} />

            {/* Regalito navideño opcional en los brazos */}
            {carryingGift && (
                <g>
                    <rect x="11" y="10" width="5" height="5" fill="#070d1f" />
                    <rect x="12" y="11" width="3" height="3" fill="#ffb703" />
                    <rect x="13" y="11" width="1" height="3" fill="#d62828" />
                    <rect x="12" y="12" width="3" height="1" fill="#d62828" />
                </g>
            )}

            {/* Piernas y botitas */}
            <rect x="5" y="18" width="2" height="2" fill="#162447" />
            <rect x="9" y="18" width="2" height="2" fill="#162447" />
            <rect x="4" y="19" width="3" height="2" fill="#2b1710" />
            <rect x="9" y="19" width="3" height="2" fill="#2b1710" />
        </svg>
    );
}

/** Farola navideña pixel art detallada con luz cálida y nieve en el techo */
function ForegroundLantern({
                               mirror = false,
                               showPin = false,
                               onCollectPin,
                           }: {
    mirror?: boolean;
    showPin?: boolean;
    onCollectPin?: () => void;
}) {
    return (
        <svg
            viewBox="0 0 42 84"
            className="pixel-art h-32 w-16 sm:h-40 sm:w-20"
            shapeRendering="crispEdges"
            style={{ transform: mirror ? 'scaleX(-1)' : undefined }}
        >
            {/* Halo de luz cálida en capas */}
            <g style={{ animation: 'warm-glow 2.4s ease-in-out infinite' }}>
                <rect x="2" y="2" width="28" height="26" fill="#ffb703" opacity="0.14" />
                <rect x="5" y="5" width="22" height="20" fill="#ffe169" opacity="0.22" />
                {/* Charco de luz cálida reflejado en la nieve */}
                <rect x="2" y="75" width="28" height="6" fill="#ffb703" opacity="0.25" />
                <rect x="6" y="77" width="20" height="3" fill="#ffe169" opacity="0.28" />
            </g>

            {/* Base de hierro forjado */}
            <rect x="9" y="74" width="14" height="5" fill="#070d1f" />
            <rect x="10" y="75" width="12" height="3" fill="#1b263b" />
            <rect x="11" y="70" width="10" height="4" fill="#070d1f" />
            <rect x="12" y="71" width="8" height="3" fill="#2b3d59" />

            {/* Poste vertical con volumen */}
            <rect x="13" y="22" width="6" height="49" fill="#070d1f" />
            <rect x="14" y="22" width="4" height="49" fill="#1b263b" />
            <rect x="15" y="22" width="1" height="49" fill="#415a77" />

            {/* Brazo lateral decorativo */}
            <rect x="19" y="26" width="15" height="3" fill="#070d1f" />
            <rect x="19" y="27" width="14" height="1" fill="#415a77" />
            <rect x="19" y="29" width="4" height="2" fill="#1b263b" />

            {/* Corona navideña + moño rojo en el poste */}
            <rect x="12" y="34" width="8" height="6" fill="#070d1f" />
            <rect x="13" y="35" width="6" height="4" fill="#2d6a4f" />
            <rect x="15" y="36" width="2" height="2" fill="#d62828" />
            <rect x="14" y="40" width="1" height="3" fill="#d62828" />
            <rect x="17" y="40" width="1" height="3" fill="#d62828" />

            {/* Farol de cristal iluminado + techito con nieve */}
            <rect x="10" y="7" width="12" height="3" fill="#070d1f" />
            <rect x="12" y="5" width="8" height="2" fill="#f4f7fb" />
            <rect x="14" y="3" width="4" height="2" fill="#070d1f" />
            <rect x="10" y="10" width="12" height="12" fill="#070d1f" />
            <rect x="11" y="11" width="10" height="10" fill="#ffb703" />
            <rect x="12" y="12" width="8" height="8" fill="#ffe169" />
            <rect x="14" y="13" width="4" height="6" fill="#ffffff" />
            <rect x="15" y="11" width="1" height="10" fill="#1b263b" opacity="0.5" />
            <rect x="11" y="21" width="10" height="2" fill="#1b263b" />

            {/* Objeto oculto 2/5: Pin Spider-Verse colgando del brazo de la farola izquierda */}
            {showPin && onCollectPin && (
                <g
                    onClick={onCollectPin}
                    className="pointer-events-auto cursor-pointer"
                    role="button"
                    aria-label="Pin Spider-Verse escondido en la farola"
                >
                    <rect x="29" y="29" width="1" height="5" fill="#a8e6ff" />
                    <rect x="24" y="34" width="11" height="11" fill="#070d1f" />
                    <rect x="25" y="35" width="9" height="9" fill="#e63946" />
                    <rect x="26" y="37" width="3" height="3" fill="#ffffff" />
                    <rect x="30" y="37" width="3" height="3" fill="#ffffff" />
                    <rect
                        x="23"
                        y="33"
                        width="13"
                        height="13"
                        fill="none"
                        stroke="#4cc9f0"
                        strokeWidth="1"
                        style={{ animation: 'bulb-blink 0.8s steps(2, end) infinite' }}
                    />
                    <title>¡Aquí está el Pin Spider-Verse! Dale clic</title>
                </g>
            )}
        </svg>
    );
}

export function PixelVillage() {
    const { foundIds, collectItem, triggerAchievement, playBeep } = useQuest();
    const [auroraOn, setAuroraOn] = useState(false);

    const pinFound = foundIds.includes('spidey-pin');

    const handleMoonClick = () => {
        const next = !auroraOn;
        setAuroraOn(next);
        playBeep('chime');
        if (next) {
            triggerAchievement('AURORA BOREAL DESBLOQUEADA', 'Tocaste la luna sobre la aldea navideña.');
        }
    };

    const handleSantaClick = () => {
        playBeep('santa');
        triggerAchievement('¡HO HO HO!', 'Atrapaste a Santa sobrevolando el Nivel 22.');
    };

    return (
        <div className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-hidden">
            {/* Cielo nocturno */}
            <div
                className="absolute inset-0 transition-colors duration-700"
                style={{
                    background: auroraOn
                        ? 'linear-gradient(180deg, #051622 0%, #0b3948 36%, #132a4f 72%, #0b132b 100%)'
                        : 'linear-gradient(180deg, #040917 0%, #0a1836 48%, #152d57 82%, #1b3b6f 100%)',
                }}
            />

            {/* Aurora boreal pixelada */}
            {auroraOn && (
                <svg
                    viewBox="0 0 320 90"
                    preserveAspectRatio="none"
                    className="pixel-art absolute inset-x-0 top-12 h-40 w-full opacity-55 sm:h-52"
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

            {/* Gran luna pixelada clicable */}
            <button
                type="button"
                onClick={handleMoonClick}
                title="¿Qué pasa si tocas la luna?"
                aria-label="Activar aurora boreal en la luna"
                className="pointer-events-auto absolute top-14 right-5 z-10 cursor-pointer transition-transform hover:scale-105 sm:top-16 sm:right-12"
            >
                <svg viewBox="0 0 32 32" className="pixel-art h-20 w-20 sm:h-28 sm:w-28" shapeRendering="crispEdges">
                    <rect x="6" y="2" width="20" height="28" fill="#a8e6ff" opacity="0.14" />
                    <rect x="2" y="6" width="28" height="20" fill="#a8e6ff" opacity="0.14" />
                    <rect x="8" y="5" width="16" height="22" fill="#ffe169" opacity="0.22" />
                    <rect x="5" y="8" width="22" height="16" fill="#ffe169" opacity="0.22" />
                    <rect x="10" y="7" width="12" height="18" fill="#fff3b0" />
                    <rect x="7" y="10" width="18" height="12" fill="#fff3b0" />
                    <rect x="8" y="8" width="16" height="16" fill="#ffe885" />
                    <rect x="11" y="11" width="3" height="3" fill="#e09f1f" opacity="0.65" />
                    <rect x="18" y="17" width="3" height="3" fill="#e09f1f" opacity="0.65" />
                    <rect x="16" y="12" width="2" height="2" fill="#e09f1f" opacity="0.5" />
                </svg>
            </button>

            {/* Animación periódica: Santa + 3 renos soltando regalos */}
            <div
                className="pointer-events-none absolute top-24 left-0 z-10 sm:top-28"
                style={{ animation: 'santa-flight 24s linear infinite' }}
            >
                <button
                    type="button"
                    onClick={handleSantaClick}
                    className="pointer-events-auto relative cursor-pointer focus:outline-none"
                    title="¡Mira! Es Santa"
                    aria-label="Trineo de Santa"
                >
                    <svg viewBox="0 0 112 24" className="pixel-art h-9 w-40 sm:h-11 sm:w-52" shapeRendering="crispEdges">
                        {/* Reno 1 (Rodolfo) */}
                        <rect x="4" y="10" width="2" height="2" fill="#ff4d6d" />
                        <rect x="6" y="9" width="5" height="3" fill="#8d5524" />
                        <rect x="7" y="6" width="1" height="3" fill="#d4a373" />
                        <rect x="9" y="5" width="1" height="4" fill="#d4a373" />
                        <rect x="9" y="12" width="8" height="4" fill="#8d5524" />
                        <rect x="9" y="16" width="2" height="4" fill="#6f4518" />
                        <rect x="15" y="16" width="2" height="4" fill="#6f4518" />
                        {/* Reno 2 */}
                        <rect x="26" y="10" width="5" height="3" fill="#8d5524" />
                        <rect x="27" y="7" width="1" height="3" fill="#d4a373" />
                        <rect x="29" y="6" width="1" height="4" fill="#d4a373" />
                        <rect x="29" y="13" width="8" height="4" fill="#8d5524" />
                        <rect x="29" y="17" width="2" height="4" fill="#6f4518" />
                        <rect x="35" y="17" width="2" height="4" fill="#6f4518" />
                        {/* Reno 3 */}
                        <rect x="46" y="9" width="5" height="3" fill="#8d5524" />
                        <rect x="47" y="6" width="1" height="3" fill="#d4a373" />
                        <rect x="49" y="5" width="1" height="4" fill="#d4a373" />
                        <rect x="49" y="12" width="8" height="4" fill="#8d5524" />
                        <rect x="49" y="16" width="2" height="4" fill="#6f4518" />
                        <rect x="55" y="16" width="2" height="4" fill="#6f4518" />
                        {/* Riendas */}
                        <rect x="16" y="13" width="58" height="1" fill="#ffe169" opacity="0.85" />
                        {/* Trineo + Santa */}
                        <rect x="74" y="12" width="28" height="7" fill="#d62828" />
                        <rect x="72" y="10" width="6" height="4" fill="#d62828" />
                        <rect x="98" y="9" width="6" height="6" fill="#d62828" />
                        <rect x="70" y="20" width="34" height="2" fill="#ffb703" />
                        <rect x="68" y="18" width="3" height="2" fill="#ffb703" />
                        <rect x="80" y="6" width="6" height="6" fill="#d62828" />
                        <rect x="81" y="4" width="4" height="2" fill="#f4f7fb" />
                        <rect x="81" y="8" width="4" height="2" fill="#ffd6ba" />
                        <rect x="80" y="10" width="4" height="2" fill="#f4f7fb" />
                        <rect x="89" y="5" width="9" height="8" fill="#8d5524" />
                        <rect x="90" y="3" width="3" height="3" fill="#4cc9f0" />
                        <rect x="94" y="4" width="3" height="3" fill="#52b788" />
                    </svg>

                    <span
                        className="absolute top-6 right-5 block h-2.5 w-2.5 border border-[#070d1f] bg-[#ff4d6d]"
                        style={{ animation: 'gift-drop 4.5s steps(12, end) infinite 0.4s' }}
                    />
                    <span
                        className="absolute top-6 right-9 block h-2.5 w-2.5 border border-[#070d1f] bg-[#ffb703]"
                        style={{ animation: 'gift-drop 4.8s steps(12, end) infinite 1.8s' }}
                    />
                    <span
                        className="absolute top-6 right-7 block h-2.5 w-2.5 border border-[#070d1f] bg-[#52b788]"
                        style={{ animation: 'gift-drop 4.3s steps(12, end) infinite 3.1s' }}
                    />
                </button>
            </div>

            {/* PANORAMA 16-BIT DE ALTO DETALLE (640x220) */}
            <svg
                viewBox="0 0 640 220"
                preserveAspectRatio="xMidYMax slice"
                className="pixel-art absolute inset-x-0 bottom-0 h-[58vh] min-h-[320px] max-h-[560px] w-full"
                shapeRendering="crispEdges"
            >
                {/* Estrellas destellantes */}
                {[
                    [26, 14, '#f4f7fb'],
                    [88, 22, '#a8e6ff'],
                    [154, 10, '#ffe169'],
                    [228, 24, '#f4f7fb'],
                    [310, 12, '#a8e6ff'],
                    [392, 18, '#ffe169'],
                    [476, 9, '#f4f7fb'],
                    [554, 22, '#a8e6ff'],
                    [612, 14, '#f4f7fb'],
                ].map(([x, y, c], i) => (
                    <rect
                        key={i}
                        x={x as number}
                        y={y as number}
                        width="2"
                        height="2"
                        fill={c as string}
                        style={{
                            animation: 'bulb-blink 2.4s steps(2, end) infinite',
                            animationDelay: `${i * 0.28}s`,
                        }}
                    />
                ))}

                {/* CAPA 1: Montañas nevadas con nieve escalonada */}
                <path
                    d="M0 172 V102 H42 V88 H84 V74 H130 V90 H182 V106 H244 V82 H294 V66 H344 V84 H404 V98 H464 V74 H514 V60 H566 V78 H610 V94 H640 V172 Z"
                    fill="#0e2245"
                />
                <path
                    d="M84 74 H130 V80 H102 V86 H84 Z M294 66 H344 V72 H316 V78 H294 Z M514 60 H566 V66 H538 V72 H514 Z"
                    fill="#2f669e"
                />

                {/* CAPA 2: Aldea de fondo densa con tejados nevados, campanario y decenas de luces */}
                <g fill="#122b52">
                    <rect x="6" y="114" width="28" height="54" />
                    <path d="M2 114 L20 98 L38 114 Z" />
                    <rect x="42" y="122" width="32" height="46" />
                    <path d="M38 122 L58 108 L78 122 Z" />
                    <rect x="128" y="108" width="34" height="60" />
                    <path d="M124 108 L145 92 L166 108 Z" />
                    <rect x="170" y="118" width="38" height="50" />

                    {/* Campanario rojo/blanco de fondo con reloj encendido */}
                    <rect x="248" y="84" width="24" height="84" fill="#183663" />
                    <rect x="251" y="64" width="18" height="20" fill="#9e2a2b" />
                    <rect x="254" y="52" width="12" height="12" fill="#d62828" />
                    <rect x="257" y="44" width="6" height="8" fill="#f4f7fb" />
                    <rect x="259" y="38" width="2" height="6" fill="#ffe169" />
                    <rect x="255" y="69" width="10" height="10" fill="#070d1f" />
                    <rect x="256" y="70" width="8" height="8" fill="#fff3b0" />
                    <rect x="259" y="71" width="1" height="4" fill="#070d1f" />
                    <rect x="259" y="74" width="3" height="1" fill="#070d1f" />

                    <rect x="282" y="112" width="36" height="56" />
                    <path d="M278 112 L300 96 L322 112 Z" />
                    <rect x="330" y="120" width="34" height="48" />
                    <rect x="382" y="106" width="32" height="62" />
                    <path d="M378 106 L398 90 L418 106 Z" />
                    <rect x="424" y="118" width="36" height="50" />
                    <rect x="518" y="108" width="34" height="60" />
                    <path d="M514 108 L535 92 L556 108 Z" />
                    <rect x="562" y="116" width="42" height="52" />
                    <path d="M558 116 L583 100 L608 116 Z" />
                </g>

                {/* Nieve sobre tejados lejanos */}
                <g fill="#7bb9e8" opacity="0.65">
                    <rect x="10" y="108" width="20" height="3" />
                    <rect x="134" y="102" width="22" height="3" />
                    <rect x="288" y="106" width="24" height="3" />
                    <rect x="388" y="100" width="20" height="3" />
                    <rect x="524" y="102" width="22" height="3" />
                </g>

                {/* Ventanitas cálidas del pueblo de fondo */}
                {[
                    [12, 122],
                    [22, 122],
                    [12, 134],
                    [50, 130],
                    [62, 130],
                    [136, 116],
                    [148, 116],
                    [136, 128],
                    [178, 126],
                    [192, 126],
                    [254, 96],
                    [262, 96],
                    [254, 110],
                    [262, 110],
                    [290, 120],
                    [304, 120],
                    [338, 128],
                    [350, 128],
                    [390, 114],
                    [402, 114],
                    [390, 126],
                    [434, 126],
                    [446, 126],
                    [526, 116],
                    [538, 116],
                    [572, 124],
                    [586, 124],
                ].map(([x, y], i) => (
                    <rect key={i} x={x} y={y} width="4" height="5" fill="#ffb703" opacity="0.82" />
                ))}

                {/* Pinos nevados detallados con contorno oscuro y lucecitas */}
                {[98, 220, 352, 480, 610].map((x, idx) => (
                    <g key={idx}>
                        <rect x={x + 6} y="160" width="6" height="14" fill="#3a1f16" />
                        {/* Contorno */}
                        <path
                            d={`M${x + 7} 112 H${x + 11} V120 H${x + 14} V128 H${x + 17} V138 H${x + 20} V150 H${x + 22} V162 H${x - 4} V150 H${x - 2} V138 H${x + 1} V128 H${x + 4} V120 H${x + 7} Z`}
                            fill="#070d1f"
                        />
                        {/* Capas verdes */}
                        <rect x={x + 7} y="114" width="4" height="8" fill="#1b4332" />
                        <rect x={x + 4} y="122" width="10" height="8" fill="#2d6a4f" />
                        <rect x={x + 1} y="130" width="16" height="10" fill="#1b4332" />
                        <rect x={x - 1} y="140" width="20" height="10" fill="#2d6a4f" />
                        <rect x={x - 3} y="150" width="24" height="11" fill="#1b4332" />
                        {/* Nieve en las ramas */}
                        <rect x={x + 4} y="122" width="10" height="2" fill="#f4f7fb" />
                        <rect x={x + 1} y="130" width="5" height="2" fill="#d9f0ff" />
                        <rect x={x + 12} y="130" width="5" height="2" fill="#d9f0ff" />
                        <rect x={x - 1} y="140" width="6" height="2" fill="#f4f7fb" />
                        <rect x={x + 13} y="140" width="6" height="2" fill="#f4f7fb" />
                        {/* Lucecitas */}
                        <rect x={x + 6} y="134" width="2" height="2" fill="#ff4d6d" />
                        <rect x={x + 12} y="144" width="2" height="2" fill="#ffe169" />
                        <rect x={x + 4} y="154" width="2" height="2" fill="#4cc9f0" />
                        <rect x={x + 14} y="155" width="2" height="2" fill="#ff4d6d" />
                    </g>
                ))}

                {/* CAPA 3: 4 CASAS DETALLADAS CON CONTORNO, TEJADO A DOS AGUAS Y TEXTURAS */}

                {/* CASA A (Izquierda — Cabaña de madera de 2 pisos + mini árbol visible en ventana) */}
                <g>
                    {/* Humo animado */}
                    <g style={{ animation: 'chimney-smoke 3.2s steps(6, end) infinite' }}>
                        <rect x="74" y="78" width="5" height="4" fill="#d9f0ff" />
                        <rect x="78" y="70" width="4" height="4" fill="#a8e6ff" />
                    </g>
                    {/* Chimenea de ladrillo */}
                    <rect x="71" y="88" width="10" height="22" fill="#070d1f" />
                    <rect x="72" y="89" width="8" height="20" fill="#73392f" />
                    <rect x="72" y="94" width="4" height="2" fill="#9c4a3b" />
                    <rect x="76" y="98" width="4" height="2" fill="#9c4a3b" />
                    <rect x="70" y="86" width="12" height="4" fill="#f4f7fb" />

                    {/* Contorno y pared de madera con tablones */}
                    <rect x="18" y="114" width="70" height="60" fill="#070d1f" />
                    <rect x="20" y="116" width="66" height="56" fill="#4a2518" />
                    {/* Tablones horizontales */}
                    <rect x="20" y="124" width="66" height="1" fill="#33170d" />
                    <rect x="20" y="134" width="66" height="2" fill="#2b120a" />
                    <rect x="20" y="146" width="66" height="1" fill="#33170d" />
                    <rect x="20" y="158" width="66" height="1" fill="#33170d" />
                    {/* Zócalo de piedra */}
                    <rect x="20" y="166" width="66" height="6" fill="#33415c" />
                    <rect x="24" y="168" width="8" height="2" fill="#4a5d80" />
                    <rect x="44" y="168" width="10" height="2" fill="#4a5d80" />
                    <rect x="68" y="168" width="10" height="2" fill="#4a5d80" />

                    {/* Tejado a dos aguas nevado con contorno + carámbanos */}
                    <path d="M12 118 V110 H20 V104 H28 V98 H78 V104 H86 V110 H94 V118 Z" fill="#070d1f" />
                    <path d="M14 116 V111 H22 V105 H30 V100 H76 V105 H84 V111 H92 V116 Z" fill="#d9f0ff" />
                    <path d="M22 105 H84 V110 H22 Z" fill="#f4f7fb" />
                    <rect x="30" y="100" width="46" height="5" fill="#ffffff" />
                    <rect x="16" y="116" width="2" height="5" fill="#a8e6ff" />
                    <rect x="36" y="116" width="2" height="4" fill="#a8e6ff" />
                    <rect x="64" y="116" width="2" height="6" fill="#a8e6ff" />
                    <rect x="86" y="116" width="2" height="4" fill="#a8e6ff" />

                    {/* Ventanas cálidas con luz derramada */}
                    <g style={{ animation: 'warm-glow 3s ease-in-out infinite' }}>
                        <rect x="24" y="119" width="20" height="14" fill="#ff9f1c" opacity="0.28" />
                        <rect x="26" y="120" width="16" height="12" fill="#070d1f" />
                        <rect x="27" y="121" width="14" height="10" fill="#ffb703" />
                        <rect x="29" y="122" width="10" height="8" fill="#ffe169" />
                        <rect x="33" y="121" width="2" height="10" fill="#3a1c12" />
                        <rect x="27" y="125" width="14" height="2" fill="#3a1c12" />

                        <rect x="58" y="119" width="20" height="14" fill="#ff9f1c" opacity="0.28" />
                        <rect x="60" y="120" width="16" height="12" fill="#070d1f" />
                        <rect x="61" y="121" width="14" height="10" fill="#ffb703" />
                        <rect x="63" y="122" width="10" height="8" fill="#ffe169" />
                        <rect x="67" y="121" width="2" height="10" fill="#3a1c12" />
                        <rect x="61" y="125" width="14" height="2" fill="#3a1c12" />

                        {/* Ventana grande planta baja con silueta de arbolito navideño dentro */}
                        <rect x="23" y="140" width="26" height="20" fill="#ff9f1c" opacity="0.32" />
                        <rect x="25" y="142" width="22" height="16" fill="#070d1f" />
                        <rect x="26" y="143" width="20" height="14" fill="#ffb703" />
                        <rect x="28" y="144" width="16" height="12" fill="#fff3b0" />
                        {/* Mini árbol dentro de la casa */}
                        <rect x="34" y="147" width="4" height="9" fill="#2d6a4f" />
                        <rect x="32" y="150" width="8" height="6" fill="#1b4332" />
                        <rect x="35" y="145" width="2" height="2" fill="#d62828" />
                        <rect x="35" y="143" width="2" height="14" fill="#3a1c12" />
                        <rect x="26" y="149" width="20" height="2" fill="#3a1c12" />
                        {/* Alféizar con nieve */}
                        <rect x="24" y="158" width="24" height="2" fill="#f4f7fb" />
                        {/* Resplandor cálido en la nieve */}
                        <rect x="20" y="172" width="32" height="7" fill="#ffb703" opacity="0.3" />
                    </g>

                    {/* Puerta de madera con corona navideña y picaporte dorado */}
                    <rect x="59" y="144" width="18" height="28" fill="#070d1f" />
                    <rect x="61" y="146" width="14" height="26" fill="#2b1710" />
                    <rect x="63" y="148" width="10" height="10" fill="#3d2117" />
                    <rect x="65" y="150" width="6" height="6" fill="#2d6a4f" />
                    <rect x="67" y="152" width="2" height="2" fill="#d62828" />
                    <rect x="72" y="159" width="2" height="2" fill="#ffb703" />
                </g>

                {/* CASA B (Centro-izquierda — Cabaña alpina verde pino con techo triangular) */}
                <g>
                    <rect x="132" y="124" width="62" height="50" fill="#070d1f" />
                    <rect x="134" y="126" width="58" height="46" fill="#1b4332" />
                    {/* Vigas de madera en cruz */}
                    <rect x="134" y="126" width="3" height="46" fill="#4a2518" />
                    <rect x="189" y="126" width="3" height="46" fill="#4a2518" />
                    <rect x="134" y="144" width="58" height="3" fill="#4a2518" />
                    <rect x="134" y="166" width="58" height="6" fill="#2b3d59" />

                    {/* Tejado triangular nevado */}
                    <path d="M124 128 L163 102 L202 128 Z" fill="#070d1f" />
                    <path d="M128 126 L163 105 L198 126 Z" fill="#d9f0ff" />
                    <path d="M136 122 L163 106 L190 122 Z" fill="#f4f7fb" />
                    {/* Ventanita redonda del ático */}
                    <rect x="159" y="114" width="8" height="8" fill="#070d1f" />
                    <rect x="160" y="115" width="6" height="6" fill="#ffe169" />

                    {/* Dos ventanas iluminadas */}
                    <rect x="142" y="149" width="16" height="14" fill="#070d1f" />
                    <rect x="143" y="150" width="14" height="12" fill="#ffb703" />
                    <rect x="145" y="151" width="10" height="10" fill="#fff3b0" />
                    <rect x="149" y="150" width="2" height="12" fill="#1b4332" />
                    <rect x="141" y="163" width="18" height="2" fill="#f4f7fb" />

                    <rect x="168" y="149" width="16" height="14" fill="#070d1f" />
                    <rect x="169" y="150" width="14" height="12" fill="#ffb703" />
                    <rect x="171" y="151" width="10" height="10" fill="#fff3b0" />
                    <rect x="175" y="150" width="2" height="12" fill="#1b4332" />
                    <rect x="167" y="163" width="18" height="2" fill="#f4f7fb" />
                    <rect x="138" y="172" width="48" height="6" fill="#ffb703" opacity="0.24" />
                </g>

                {/* Cerca de madera nevada en la plaza central */}
                <g>
                    <rect x="200" y="163" width="48" height="2" fill="#4a2518" />
                    <rect x="200" y="168" width="48" height="2" fill="#4a2518" />
                    {[202, 210, 218, 226, 234, 242].map((fx) => (
                        <g key={fx}>
                            <rect x={fx} y="159" width="4" height="14" fill="#6b3420" />
                            <rect x={fx} y="158" width="4" height="2" fill="#f4f7fb" />
                        </g>
                    ))}
                </g>

                {/* CASA C (Centro-derecha — Casa roja de ladrillo con buhardilla y chimenea) */}
                <g>
                    <g style={{ animation: 'chimney-smoke 3.8s steps(6, end) infinite 1.1s' }}>
                        <rect x="436" y="80" width="5" height="4" fill="#d9f0ff" />
                        <rect x="440" y="72" width="4" height="4" fill="#a8e6ff" />
                    </g>
                    <rect x="433" y="90" width="10" height="20" fill="#070d1f" />
                    <rect x="434" y="91" width="8" height="18" fill="#5c1a1b" />
                    <rect x="432" y="88" width="12" height="4" fill="#f4f7fb" />

                    {/* Cuerpo ladrillo rojo con contorno y ladrillos sutiles */}
                    <rect x="380" y="114" width="76" height="60" fill="#070d1f" />
                    <rect x="382" y="116" width="72" height="56" fill="#8c1d24" />
                    <rect x="386" y="122" width="8" height="3" fill="#a8262e" />
                    <rect x="414" y="128" width="8" height="3" fill="#a8262e" />
                    <rect x="438" y="120" width="8" height="3" fill="#a8262e" />
                    <rect x="392" y="154" width="8" height="3" fill="#70151b" />
                    <rect x="436" y="158" width="8" height="3" fill="#70151b" />
                    <rect x="382" y="166" width="72" height="6" fill="#33415c" />

                    {/* Tejado nevado */}
                    <path d="M372 118 V110 H382 V103 H392 V97 H444 V103 H454 V110 H464 V118 Z" fill="#070d1f" />
                    <path d="M374 116 V111 H384 V104 H394 V99 H442 V104 H452 V111 H462 V116 Z" fill="#d9f0ff" />
                    <rect x="394" y="99" width="48" height="5" fill="#ffffff" />

                    {/* Ventanas cálidas + puerta con techo nevado */}
                    <g style={{ animation: 'warm-glow 2.6s ease-in-out infinite 0.5s' }}>
                        <rect x="388" y="124" width="18" height="16" fill="#070d1f" />
                        <rect x="389" y="125" width="16" height="14" fill="#ffb703" />
                        <rect x="391" y="127" width="12" height="10" fill="#fff3b0" />
                        <rect x="396" y="125" width="2" height="14" fill="#6b141a" />
                        <rect x="389" y="131" width="16" height="2" fill="#6b141a" />
                        <rect x="387" y="140" width="20" height="2" fill="#f4f7fb" />

                        <rect x="430" y="124" width="18" height="16" fill="#070d1f" />
                        <rect x="431" y="125" width="16" height="14" fill="#ffb703" />
                        <rect x="433" y="127" width="12" height="10" fill="#fff3b0" />
                        <rect x="438" y="125" width="2" height="14" fill="#6b141a" />
                        <rect x="431" y="131" width="16" height="2" fill="#6b141a" />
                        <rect x="429" y="140" width="20" height="2" fill="#f4f7fb" />

                        <rect x="384" y="172" width="66" height="7" fill="#ffb703" opacity="0.28" />
                    </g>
                    {/* Puerta central con guirnalda */}
                    <rect x="409" y="144" width="18" height="28" fill="#070d1f" />
                    <rect x="411" y="146" width="14" height="26" fill="#3a1214" />
                    <rect x="407" y="141" width="22" height="4" fill="#2d6a4f" />
                    <rect x="410" y="142" width="2" height="2" fill="#ffb703" />
                    <rect x="417" y="142" width="2" height="2" fill="#ff4d6d" />
                    <rect x="424" y="142" width="2" height="2" fill="#ffb703" />
                </g>

                {/* CASA D (Derecha — Posada azul de 2 pisos con ventanas cálidas) */}
                <g>
                    <rect x="510" y="118" width="84" height="56" fill="#070d1f" />
                    <rect x="512" y="120" width="80" height="52" fill="#223a63" />
                    <rect x="512" y="142" width="80" height="3" fill="#152642" />
                    <rect x="512" y="166" width="80" height="6" fill="#152642" />

                    <path d="M504 122 V114 H514 V108 H524 V103 H580 V108 H590 V114 H600 V122 Z" fill="#070d1f" />
                    <path d="M506 120 V115 H516 V109 H526 V105 H578 V109 H588 V115 H598 V120 Z" fill="#d9f0ff" />
                    <rect x="526" y="105" width="52" height="5" fill="#ffffff" />

                    {[520, 544, 568].map((wx) => (
                        <g key={wx}>
                            <rect x={wx} y="126" width="16" height="12" fill="#070d1f" />
                            <rect x={wx + 1} y="127" width="14" height="10" fill="#ffb703" />
                            <rect x={wx + 3} y="128" width="10" height="8" fill="#ffe169" />
                            <rect x={wx + 7} y="127" width="2" height="10" fill="#223a63" />

                            <rect x={wx} y="149" width="16" height="14" fill="#070d1f" />
                            <rect x={wx + 1} y="150" width="14" height="12" fill="#ffb703" />
                            <rect x={wx + 3} y="151" width="10" height="10" fill="#fff3b0" />
                            <rect x={wx + 7} y="150" width="2" height="12" fill="#223a63" />
                        </g>
                    ))}
                    <rect x="516" y="172" width="72" height="6" fill="#ffb703" opacity="0.26" />
                </g>

                {/* SERIES DE LUCES TENDIDAS DE CASA A CASA */}
                <g>
                    <path d="M88 118 Q110 132 132 126" fill="none" stroke="#070d1f" strokeWidth="1.5" />
                    {[
                        [95, 123, '#ffb703'],
                        [104, 126, '#ff4d6d'],
                        [114, 127, '#4cc9f0'],
                        [123, 126, '#52b788'],
                    ].map(([x, y, c], i) => (
                        <rect
                            key={`ab-${i}`}
                            x={x as number}
                            y={y as number}
                            width="3"
                            height="3"
                            fill={c as string}
                            style={{
                                animation: 'bulb-blink 1.2s steps(2, end) infinite',
                                animationDelay: `${i * 0.22}s`,
                            }}
                        />
                    ))}

                    <path d="M194 126 Q287 148 380 118" fill="none" stroke="#070d1f" strokeWidth="1.5" />
                    {[
                        [212, 131, '#ff4d6d'],
                        [238, 136, '#ffe169'],
                        [264, 138, '#4cc9f0'],
                        [290, 139, '#ffb703'],
                        [316, 137, '#52b788'],
                        [342, 132, '#ff4d6d'],
                        [364, 124, '#ffe169'],
                    ].map(([x, y, c], i) => (
                        <rect
                            key={`bc-${i}`}
                            x={x as number}
                            y={y as number}
                            width="3"
                            height="3"
                            fill={c as string}
                            style={{
                                animation: 'bulb-blink 1.3s steps(2, end) infinite',
                                animationDelay: `${i * 0.18}s`,
                            }}
                        />
                    ))}

                    <path d="M456 118 Q483 132 510 122" fill="none" stroke="#070d1f" strokeWidth="1.5" />
                    {[
                        [465, 123, '#ffe169'],
                        [476, 126, '#4cc9f0'],
                        [488, 126, '#ff4d6d'],
                        [499, 124, '#52b788'],
                    ].map(([x, y, c], i) => (
                        <rect
                            key={`cd-${i}`}
                            x={x as number}
                            y={y as number}
                            width="3"
                            height="3"
                            fill={c as string}
                            style={{
                                animation: 'bulb-blink 1.1s steps(2, end) infinite',
                                animationDelay: `${i * 0.25}s`,
                            }}
                        />
                    ))}
                </g>

                {/* Suelo nevado de la avenida en 3 capas */}
                <rect x="0" y="172" width="640" height="48" fill="#d9f0ff" />
                <path
                    d="M0 172 H62 V169 H152 V173 H256 V168 H366 V173 H486 V169 H574 V172 H640 V184 H0 Z"
                    fill="#f4f7fb"
                />
                <rect x="0" y="194" width="640" height="26" fill="#a8e6ff" />

                {/* 3 FAROLAS MEDIAS A LO LARGO DE LA AVENIDA NEVADA */}
                {[120, 294, 492].map((lx, idx) => (
                    <g key={`lamp-${idx}`}>
                        {/* Halo cálido */}
                        <g style={{ animation: 'warm-glow 2.5s ease-in-out infinite', animationDelay: `${idx * 0.6}s` }}>
                            <rect x={lx - 7} y="133" width="18" height="16" fill="#ffb703" opacity="0.22" />
                            <rect x={lx - 10} y="173" width="24" height="6" fill="#ffb703" opacity="0.24" />
                        </g>
                        {/* Poste y lámpara */}
                        <rect x={lx - 1} y="172" width="6" height="4" fill="#070d1f" />
                        <rect x={lx} y="144" width="4" height="29" fill="#070d1f" />
                        <rect x={lx + 1} y="144" width="2" height="29" fill="#2b3d59" />
                        <rect x={lx - 3} y="135" width="10" height="9" fill="#070d1f" />
                        <rect x={lx - 2} y="136" width="8" height="7" fill="#ffb703" />
                        <rect x={lx - 1} y="137" width="6" height="5" fill="#fff3b0" />
                        <rect x={lx - 2} y="133" width="8" height="2" fill="#f4f7fb" />
                        <rect x={lx} y="150" width="4" height="3" fill="#d62828" />
                    </g>
                ))}

                {/* MUÑECOS DE NIEVE DETALLADOS (con contorno, bufanda y bracitos de rama) */}
                <g>
                    {/* Muñeco 1 (izquierda) */}
                    <rect x="93" y="178" width="16" height="2" fill="#4f86b5" opacity="0.45" />
                    <rect x="94" y="167" width="14" height="12" fill="#070d1f" />
                    <rect x="95" y="168" width="12" height="10" fill="#f4f7fb" />
                    <rect x="95" y="174" width="12" height="4" fill="#d9f0ff" />
                    <rect x="96" y="158" width="10" height="9" fill="#070d1f" />
                    <rect x="97" y="159" width="8" height="7" fill="#f4f7fb" />
                    {/* Bracitos */}
                    <rect x="90" y="169" width="4" height="1" fill="#5c2c24" />
                    <rect x="108" y="169" width="4" height="1" fill="#5c2c24" />
                    {/* Cara + bufanda + sombrero */}
                    <rect x="99" y="161" width="1" height="2" fill="#070d1f" />
                    <rect x="103" y="161" width="1" height="2" fill="#070d1f" />
                    <rect x="101" y="163" width="4" height="2" fill="#e85d04" />
                    <rect x="96" y="166" width="10" height="2" fill="#d62828" />
                    <rect x="103" y="168" width="2" height="4" fill="#d62828" />
                    <rect x="95" y="156" width="12" height="2" fill="#162447" />
                    <rect x="97" y="152" width="8" height="4" fill="#162447" />
                    <rect x="97" y="155" width="8" height="1" fill="#d62828" />

                    {/* Muñeco 2 (derecha) */}
                    <rect x="461" y="178" width="18" height="2" fill="#4f86b5" opacity="0.45" />
                    <rect x="462" y="166" width="16" height="13" fill="#070d1f" />
                    <rect x="463" y="167" width="14" height="11" fill="#f4f7fb" />
                    <rect x="463" y="174" width="14" height="4" fill="#d9f0ff" />
                    <rect x="464" y="156" width="12" height="10" fill="#070d1f" />
                    <rect x="465" y="157" width="10" height="8" fill="#f4f7fb" />
                    <rect x="458" y="168" width="4" height="1" fill="#5c2c24" />
                    <rect x="478" y="168" width="4" height="1" fill="#5c2c24" />
                    <rect x="467" y="159" width="2" height="2" fill="#070d1f" />
                    <rect x="472" y="159" width="2" height="2" fill="#070d1f" />
                    <rect x="469" y="161" width="4" height="2" fill="#e85d04" />
                    <rect x="464" y="165" width="12" height="2" fill="#2d6a4f" />
                    <rect x="465" y="167" width="2" height="4" fill="#2d6a4f" />
                    <rect x="469" y="170" width="2" height="2" fill="#070d1f" />
                    <rect x="469" y="174" width="2" height="2" fill="#070d1f" />
                </g>

                {/* DOS NIÑOS DETALLADOS JUGANDO GUERRA DE BOLAS DE NIEVE */}
                <g>
                    {/* Niño A (izquierda, gorro rojo con pompón, abrigo rojo, bufanda amarilla) */}
                    <rect x="331" y="182" width="10" height="2" fill="#4f86b5" opacity="0.5" />
                    <rect x="335" y="162" width="2" height="2" fill="#ffffff" />
                    <rect x="332" y="164" width="8" height="3" fill="#070d1f" />
                    <rect x="333" y="164" width="6" height="2" fill="#d62828" />
                    <rect x="332" y="166" width="8" height="2" fill="#f4f7fb" />
                    <rect x="332" y="168" width="8" height="4" fill="#070d1f" />
                    <rect x="333" y="168" width="6" height="4" fill="#ffd6ba" />
                    <rect x="337" y="169" width="1" height="1" fill="#070d1f" />
                    <rect x="332" y="172" width="8" height="2" fill="#ffb703" />
                    <rect x="331" y="174" width="10" height="6" fill="#070d1f" />
                    <rect x="332" y="174" width="8" height="5" fill="#d62828" />
                    <rect x="340" y="174" width="3" height="2" fill="#ffb703" />
                    <rect x="333" y="180" width="2" height="2" fill="#162447" />
                    <rect x="337" y="180" width="2" height="2" fill="#162447" />

                    {/* Niño B (derecha, gorro verde, abrigo cian, bufanda roja) */}
                    <rect x="394" y="182" width="10" height="2" fill="#4f86b5" opacity="0.5" />
                    <rect x="398" y="162" width="2" height="2" fill="#ffffff" />
                    <rect x="395" y="164" width="8" height="3" fill="#070d1f" />
                    <rect x="396" y="164" width="6" height="2" fill="#2d6a4f" />
                    <rect x="395" y="166" width="8" height="2" fill="#f4f7fb" />
                    <rect x="395" y="168" width="8" height="4" fill="#070d1f" />
                    <rect x="396" y="168" width="6" height="4" fill="#ffd6ba" />
                    <rect x="397" y="169" width="1" height="1" fill="#070d1f" />
                    <rect x="395" y="172" width="8" height="2" fill="#d62828" />
                    <rect x="394" y="174" width="10" height="6" fill="#070d1f" />
                    <rect x="395" y="174" width="8" height="5" fill="#219ebc" />
                    <rect x="392" y="174" width="3" height="2" fill="#d62828" />
                    <rect x="396" y="180" width="2" height="2" fill="#162447" />
                    <rect x="400" y="180" width="2" height="2" fill="#162447" />

                    {/* Bola de nieve volando en arco */}
                    <rect
                        x="343"
                        y="173"
                        width="4"
                        height="4"
                        fill="#ffffff"
                        stroke="#a8e6ff"
                        strokeWidth="0.6"
                        style={{ animation: 'snowball-toss 4.6s steps(10, end) infinite' }}
                    />
                </g>
            </svg>

            {/* ALDEANOS Y NIÑOS DETALLADOS PASEANDO EN BUCLE POR LA NIEVE */}
            <div className="pointer-events-none absolute inset-x-0 bottom-2 z-10 h-16 overflow-hidden sm:bottom-3">
                {/* Pareja paseando juntos hacia la derecha */}
                <div
                    className="absolute bottom-1 left-0 flex items-end gap-1.5"
                    style={{ animation: 'walk-across-right 30s linear infinite' }}
                >
                    <PixelVillager
                        hatColor="#d62828"
                        hairColor="#2b1710"
                        coatColor="#8c1d24"
                        coatDark="#5c1116"
                        scarfColor="#ffb703"
                        className="h-12 w-9"
                    />
                    <PixelVillager
                        hatColor="#ffb703"
                        hairColor="#3a1f16"
                        coatColor="#2d6a4f"
                        coatDark="#1b4332"
                        scarfColor="#ef476f"
                        stepDelay="0.25s"
                        className="h-11 w-8"
                    />
                </div>

                {/* Niño corriendo con bufanda roja hacia la izquierda */}
                <div
                    className="absolute bottom-0.5 left-0"
                    style={{ animation: 'walk-across-left 22s linear infinite 6s' }}
                >
                    <PixelVillager
                        hatColor="#ef476f"
                        hairColor="#1b263b"
                        coatColor="#219ebc"
                        coatDark="#125e75"
                        scarfColor="#ffe169"
                        flip
                        className="h-10 w-7"
                    />
                </div>

                {/* Aldeano cargando un regalo navideño hacia la derecha */}
                <div
                    className="absolute bottom-1.5 left-0"
                    style={{ animation: 'walk-across-right 34s linear infinite 16s' }}
                >
                    <PixelVillager
                        hatColor="#2d6a4f"
                        hairColor="#4a2518"
                        coatColor="#3a506b"
                        coatDark="#1c2541"
                        scarfColor="#d62828"
                        carryingGift
                        className="h-12 w-9"
                    />
                </div>
            </div>

            {/* Farola en primer plano izquierda + OBJETO OCULTO 2/5 (Pin Spider-Verse) */}
            <div className="pointer-events-none absolute bottom-2 left-2 z-20 sm:bottom-4 sm:left-8">
                <ForegroundLantern
                    showPin={!pinFound}
                    onCollectPin={() => collectItem('spidey-pin')}
                />
            </div>

            {/* Farola en primer plano derecha (equilibra la composición) */}
            <div className="pointer-events-none absolute right-2 bottom-2 z-20 hidden sm:right-8 sm:bottom-4 sm:block">
                <ForegroundLantern mirror />
            </div>
        </div>
    );
}