import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BIRTHDAY_CONFIG, BIRTHDAY_LETTER } from '../../data/michData';
import { useQuest } from '../../context/QuestContext';

const SNOWMAN_LINES = [
    '¡Feliz Nivel 22, Mich! Hace frío pero vale la pena.',
    '¿Ya le diste 22 clics a la estrella del árbol?',
    'Dicen que el Lic. Michael dejó algo cerca de mí...',
    'Si tocas la luna arriba en el pueblo aparece una aurora.',
];

const HAT_COLORS = ['#162447', '#d62828', '#219ebc', '#ffb703'];

export function FinalLetter() {
    const { foundIds, totalItems, isQuestComplete, collectItem, playBeep, triggerAchievement } =
        useQuest();
    const [envelopeOpen, setEnvelopeOpen] = useState(false);
    const [typedChars, setTypedChars] = useState(0);
    const [snowmanClicks, setSnowmanClicks] = useState(0);
    const [chestOpened, setChestOpened] = useState(false);

    const fullText = BIRTHDAY_LETTER.paragraphs.join('\n\n');
    const michaelFound = foundIds.includes('michael-charm');

    useEffect(() => {
        if (!envelopeOpen || typedChars >= fullText.length) return;
        const timer = window.setTimeout(() => {
            setTypedChars((prev) => Math.min(prev + 2, fullText.length));
        }, 24);
        return () => window.clearTimeout(timer);
    }, [envelopeOpen, typedChars, fullText.length]);

    const handleOpenEnvelope = () => {
        setEnvelopeOpen(true);
        playBeep('unlock');
    };

    const handleSnowmanClick = () => {
        const next = snowmanClicks + 1;
        setSnowmanClicks(next);
        playBeep('click');
        if (next === 1) {
            triggerAchievement('AMIGO DE NIEVE', 'El muñeco de nieve ahora cambia de sombrero.');
        }
    };

    const visibleParagraphs = fullText.slice(0, typedChars).split('\n\n');
    const isTypingDone = typedChars >= fullText.length;

    return (
        <section
            id="letter"
            className="relative overflow-hidden bg-[#070d1f] px-4 py-16 sm:px-6 md:py-24"
        >
            <div className="mx-auto max-w-4xl">
                {/* Encabezado */}
                <div className="mb-10 text-center">
          <span className="inline-block border-2 border-[#ffb703] bg-[#111c3a] px-3 py-1 font-(--font-arcade) text-[10px] text-[#ffb703]">
            ESCENA 04 • FINAL DEL RECORRIDO
          </span>
                    <h2 className="mt-3 font-(--font-arcade) text-xl leading-relaxed text-white sm:text-2xl md:text-3xl">
                        UNA CARTA PARA TI
                    </h2>
                </div>

                {/* Sobre interactivo / Carta abierta */}
                <div className="pixel-box mx-auto max-w-3xl p-6 sm:p-8">
                    <AnimatePresence mode="wait">
                        {!envelopeOpen ? (
                            <motion.div
                                key="sealed"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="flex flex-col items-center py-6 text-center"
                            >
                                {/* Sobre pixel art sellado */}
                                <button
                                    type="button"
                                    onClick={handleOpenEnvelope}
                                    className="group cursor-pointer focus:outline-none"
                                    aria-label="Abrir carta de cumpleaños"
                                >
                                    <svg
                                        viewBox="0 0 48 32"
                                        className="pixel-art h-32 w-48 transition-transform group-hover:scale-105 sm:h-40 sm:w-60"
                                        shapeRendering="crispEdges"
                                    >
                                        <rect x="2" y="2" width="44" height="28" fill="#f4f7fb" />
                                        <rect x="0" y="2" width="2" height="28" fill="#a8e6ff" />
                                        <rect x="46" y="2" width="2" height="28" fill="#a8e6ff" />
                                        <rect x="2" y="0" width="44" height="2" fill="#a8e6ff" />
                                        <rect x="2" y="30" width="44" height="2" fill="#a8e6ff" />
                                        {/* Solapa */}
                                        <path
                                            d="M2 2 H46 V6 H42 V10 H36 V14 H30 V18 H18 V14 H12 V10 H6 V6 H2 Z"
                                            fill="#d9f0ff"
                                        />
                                        {/* Sello de cera rojo con corazón */}
                                        <rect x="20" y="13" width="8" height="8" fill="#d62828" />
                                        <rect x="22" y="15" width="1" height="2" fill="#ffd6e0" />
                                        <rect x="25" y="15" width="1" height="2" fill="#ffd6e0" />
                                        <rect x="23" y="16" width="2" height="3" fill="#ffd6e0" />
                                    </svg>
                                </button>

                                <p className="mt-5 font-(--font-arcade) text-xs text-[#ffe169]">
                                    PARA: {BIRTHDAY_CONFIG.nickname.toUpperCase()} — NIVEL {BIRTHDAY_CONFIG.age}
                                </p>

                                <button
                                    type="button"
                                    onClick={handleOpenEnvelope}
                                    className="pixel-btn mt-5 bg-[#d62828] px-5 py-3 text-[10px] text-white sm:text-xs"
                                >
                                    ABRIR SOBRE ✉
                                </button>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="opened"
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-left"
                            >
                                <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#273763] pb-3">
                                    <h3 className="font-(--font-arcade) text-xs text-[#ffb703] sm:text-sm">
                                        {BIRTHDAY_LETTER.heading}
                                    </h3>
                                    {!isTypingDone && (
                                        <button
                                            type="button"
                                            onClick={() => setTypedChars(fullText.length)}
                                            className="border border-[#a8e6ff]/60 bg-[#070d1f] px-2.5 py-1 text-xs text-[#a8e6ff] hover:text-white"
                                        >
                                            Mostrar completa
                                        </button>
                                    )}
                                </div>

                                <div className="mt-5 space-y-4 text-lg leading-relaxed text-[#f4f7fb] sm:text-xl">
                                    {visibleParagraphs.map((paragraph, i) => (
                                        <p key={i}>{paragraph}</p>
                                    ))}
                                </div>

                                {isTypingDone && (
                                    <motion.p
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="mt-6 border-t-2 border-[#273763] pt-4 font-(--font-arcade) text-[10px] text-[#ffe169] sm:text-xs"
                                    >
                                        {BIRTHDAY_LETTER.signature}
                                    </motion.p>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Fila inferior: Muñeco de nieve parlante (+ Objeto 5/5) + Cofre Secreto */}
                <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
                    {/* Muñeco de nieve interactivo + Birrete de Michael (5/5) */}
                    <div className="pixel-box flex items-center gap-4 p-5">
                        <div className="relative shrink-0">
                            <svg
                                viewBox="0 0 36 40"
                                className="pixel-art h-24 w-24"
                                shapeRendering="crispEdges"
                            >
                                {/* Sombrero clicable (cambia de color/estilo) */}
                                <g onClick={handleSnowmanClick} className="cursor-pointer">
                                    <rect
                                        x="11"
                                        y="2"
                                        width="14"
                                        height="6"
                                        fill={HAT_COLORS[snowmanClicks % HAT_COLORS.length]}
                                    />
                                    <rect
                                        x="8"
                                        y="8"
                                        width="20"
                                        height="2"
                                        fill={HAT_COLORS[snowmanClicks % HAT_COLORS.length]}
                                    />
                                    {/* Cabeza */}
                                    <rect x="11" y="10" width="14" height="10" fill="#f4f7fb" />
                                    <rect x="14" y="13" width="2" height="2" fill="#070d1f" />
                                    <rect x="20" y="13" width="2" height="2" fill="#070d1f" />
                                    {/* Nariz zanahoria */}
                                    <rect x="17" y="15" width="4" height="2" fill="#e85d04" />
                                    {/* Bufanda roja */}
                                    <rect x="10" y="20" width="16" height="3" fill="#d62828" />
                                    <rect x="21" y="23" width="3" height="5" fill="#d62828" />
                                    {/* Cuerpo */}
                                    <rect x="8" y="23" width="20" height="14" fill="#d9f0ff" />
                                    <rect x="10" y="24" width="16" height="12" fill="#f4f7fb" />
                                    <rect x="17" y="26" width="2" height="2" fill="#070d1f" />
                                    <rect x="17" y="30" width="2" height="2" fill="#070d1f" />
                                    <title>Toca al muñeco de nieve</title>
                                </g>

                                {/* Objeto oculto 5/5: Birrete del Lic. Michael junto al muñeco */}
                                {!michaelFound && (
                                    <g
                                        onClick={() => collectItem('michael-charm')}
                                        className="cursor-pointer"
                                        role="button"
                                        aria-label="Birrete de Michael escondido"
                                    >
                                        <rect x="1" y="31" width="9" height="3" fill="#070d1f" />
                                        <rect x="3" y="34" width="5" height="3" fill="#1b263b" />
                                        <rect
                                            x="8"
                                            y="33"
                                            width="2"
                                            height="4"
                                            fill="#ffb703"
                                            style={{ animation: 'bulb-blink 0.8s steps(2, end) infinite' }}
                                        />
                                        <title>¡El birrete de Michael está escondido aquí!</title>
                                    </g>
                                )}
                            </svg>
                        </div>

                        <div>
                            <p className="font-(--font-arcade) text-[9px] text-[#a8e6ff]">
                                MUÑECO DE NIEVE (TÓCALO)
                            </p>
                            <p className="mt-2 text-base leading-snug text-white">
                                “{SNOWMAN_LINES[snowmanClicks % SNOWMAN_LINES.length]}”
                            </p>
                        </div>
                    </div>

                    {/* Cofre secreto (Recompensa 5/5) */}
                    <div
                        className={`pixel-box flex flex-col justify-between p-5 ${
                            isQuestComplete ? 'border-[#ffb703]' : ''
                        }`}
                    >
                        <div>
                            <p className="font-(--font-arcade) text-[9px] text-[#ffb703]">
                                COFRE DE LA BÚSQUEDA ({foundIds.length}/{totalItems})
                            </p>

                            {!isQuestComplete ? (
                                <p className="mt-2 text-base text-[#a8e6ff]">
                                    Aún faltan {totalItems - foundIds.length} objetos ocultos por el mapa. Abre el botón{' '}
                                    <strong className="text-white">OBJETOS</strong> abajo a la derecha para ver las pistas.
                                </p>
                            ) : !chestOpened ? (
                                <div className="mt-3">
                                    <p className="text-base text-[#52b788]">
                                        ¡Conseguiste los 5 objetos secretos del pueblo!
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setChestOpened(true);
                                            playBeep('unlock');
                                            triggerAchievement('COFRE ABIERTO', 'Completaste el 100% de Mich_Birthday_2026.');
                                        }}
                                        className="pixel-btn mt-3 bg-[#2d6a4f] px-4 py-2.5 text-[10px] text-[#ffe169]"
                                    >
                                        DESBLOQUEAR COFRE ★
                                    </button>
                                </div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.96 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="mt-2"
                                >
                                    <p className="font-(--font-arcade) text-[10px] text-[#52b788]">
                                        {BIRTHDAY_LETTER.secretChestTitle}
                                    </p>
                                    <p className="mt-2 text-base leading-snug text-white">
                                        {BIRTHDAY_LETTER.secretChestText}
                                    </p>
                                </motion.div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Footer final */}
                <footer className="mt-14 border-t-2 border-[#162447] pt-6 text-center text-sm text-[#a8e6ff]/70">
                    Hecho a mano píxel por píxel para Mich • 11 de diciembre de 2026
                </footer>
            </div>
        </section>
    );
}