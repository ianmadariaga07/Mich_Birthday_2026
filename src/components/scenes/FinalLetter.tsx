import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BIRTHDAY_CONFIG, BIRTHDAY_LETTER } from '../../data/michData';
import { useQuest } from '../../context/QuestContext';
import { MinecraftChristmasChest } from '../pixel/MinecraftChristmasChest';
import { PixelFireworksCanvas } from '../canvas/PixelFireworksCanvas';
import { PixelNativityTransition } from '../pixel/PixelNativityTransition';

const SNOWMAN_LINES = [
    '¡Feliz Nivel 22, Mich! Qué cómodo está este tapete navideño.',
    '¿Ya le diste 22 clics a la estrella del Gran Árbol?',
    'Dicen que el Lic. Michael dejó su birrete justo junto a mí...',
    'Cuando juntes 5/5 abre el cofre de Minecraft para ver el show en el cielo.',
];

const HAT_COLORS = ['#162447', '#d62828', '#219ebc', '#ffb703'];

export function FinalLetter() {
    const { foundIds, totalItems, isQuestComplete, collectItem, playBeep, triggerAchievement } =
        useQuest();
    const [envelopeOpen, setEnvelopeOpen] = useState(false);
    const [typedChars, setTypedChars] = useState(0);
    const [snowmanClicks, setSnowmanClicks] = useState(0);
    const [chestOpened, setChestOpened] = useState(false);
    const [fireworksKey, setFireworksKey] = useState(0);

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
        playBeep('jingle');
        if (next === 1) {
            triggerAchievement('AMIGO DE NIEVE', 'El muñeco de nieve ahora cambia de sombrero.');
        }
    };

    const handleChestClick = () => {
        if (!isQuestComplete) return;
        setFireworksKey((prev) => prev + 1);
        playBeep('magic');
        if (!chestOpened) {
            setChestOpened(true);
            triggerAchievement(
                '★ COFRE NAVIDEÑO ABIERTO ★',
                '¡Mira el cielo! Fuegos artificiales de MICHI y gatitos activados.',
            );
        } else {
            triggerAchievement('¡OTRA RONDA!', 'Lanzando más fuegos artificiales para Michi.');
        }
    };

    const visibleParagraphs = fullText.slice(0, typedChars).split('\n\n');
    const isTypingDone = typedChars >= fullText.length;

    return (
        <section id="letter" className="christmas-rug-bg relative overflow-hidden">
            {/* Canvas de fuegos artificiales pixelados (MICHI, gatito, corazón) */}
            <PixelFireworksCanvas triggerKey={fireworksKey} />

            <div className="mx-auto max-w-4xl px-4 pt-14 pb-12 sm:px-6 md:pt-20 md:pb-16">
                {/* Encabezado */}
                <div className="mb-10 text-center">
          <span className="inline-block border-2 border-[#ffb703] bg-[#2b070d]/90 px-3 py-1 font-(--font-arcade) text-[10px] text-[#ffe169]">
            ESCENA 04 • CORREO OFICIAL DEL POLO NORTE
          </span>
                    <h2 className="mt-3 font-(--font-arcade) text-xl leading-relaxed text-[#fff3b0] drop-shadow-[0_3px_0_#240409] sm:text-2xl md:text-3xl">
                        UNA CARTA PARA TI
                    </h2>
                </div>

                {/* Carta con marco postal de Navidad / Polo Norte */}
                <div className="north-pole-mail-frame mx-auto max-w-3xl">
                    <div className="north-pole-paper relative p-5 text-[#2b1710] sm:p-8">
                        <AnimatePresence mode="wait">
                            {!envelopeOpen ? (
                                <motion.div
                                    key="sealed"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0, scale: 0.96 }}
                                    className="flex flex-col items-center py-5 text-center"
                                >
                                    {/* Estampilla + sello postal del Polo Norte en la esquina del sobre */}
                                    <div className="mb-4 flex w-full items-start justify-between gap-2 border-b-2 border-dashed border-[#8f4b2f]/45 pb-3">
                                        <div className="text-left">
                      <span className="inline-block border-2 border-[#d62828] px-2 py-0.5 font-(--font-arcade) text-[8px] text-[#d62828]">
                        AIR MAIL • POLO NORTE
                      </span>
                                            <p className="mt-1.5 text-sm font-bold text-[#5c2c1b]">
                                                PARA: {BIRTHDAY_CONFIG.nickname.toUpperCase()} (NIVEL {BIRTHDAY_CONFIG.age})
                                            </p>
                                            <p className="text-xs text-[#7c4223]">
                                                ENTREGA ESPECIAL • 11 DIC 2026 • {BIRTHDAY_CONFIG.birthTimeLabel}
                                            </p>
                                        </div>

                                        {/* Estampilla navideña pixel art */}
                                        <svg
                                            viewBox="0 0 28 32"
                                            className="pixel-art h-14 w-12 shrink-0 drop-shadow-[2px_2px_0_rgba(43,23,16,0.3)]"
                                            shapeRendering="crispEdges"
                                        >
                                            <rect x="0" y="0" width="28" height="32" fill="#d4a373" />
                                            <rect x="2" y="2" width="24" height="28" fill="#0b132b" />
                                            {/* Pinito en la estampilla */}
                                            <rect x="13" y="6" width="2" height="2" fill="#ffe169" />
                                            <rect x="12" y="8" width="4" height="4" fill="#2d6a4f" />
                                            <rect x="9" y="12" width="10" height="5" fill="#1b4332" />
                                            <rect x="7" y="17" width="14" height="6" fill="#2d6a4f" />
                                            <rect x="12" y="23" width="4" height="4" fill="#8f4b2f" />
                                            <rect x="11" y="14" width="2" height="2" fill="#ff4d6d" />
                                            <rect x="15" y="19" width="2" height="2" fill="#ffe169" />
                                        </svg>
                                    </div>

                                    {/* Sobre sellado interactivo */}
                                    <button
                                        type="button"
                                        onClick={handleOpenEnvelope}
                                        className="group my-2 cursor-pointer focus:outline-none"
                                        aria-label="Abrir carta del Polo Norte"
                                    >
                                        <svg
                                            viewBox="0 0 56 36"
                                            className="pixel-art h-32 w-48 drop-shadow-[0_6px_0_rgba(43,23,16,0.35)] transition-transform group-hover:scale-105 sm:h-36 sm:w-56"
                                            shapeRendering="crispEdges"
                                        >
                                            <rect x="2" y="2" width="52" height="32" fill="#fffaf0" />
                                            <rect x="0" y="2" width="2" height="32" fill="#8f4b2f" />
                                            <rect x="54" y="2" width="2" height="32" fill="#8f4b2f" />
                                            <rect x="2" y="0" width="52" height="2" fill="#8f4b2f" />
                                            <rect x="2" y="34" width="52" height="2" fill="#8f4b2f" />
                                            {/* Solapa */}
                                            <path
                                                d="M2 2 H54 V6 H48 V10 H42 V14 H36 V18 H20 V14 H14 V10 H8 V6 H2 Z"
                                                fill="#efe0c2"
                                            />
                                            {/* Sello de cera rojo del Polo Norte con corazón */}
                                            <rect x="23" y="13" width="10" height="10" fill="#8c1616" />
                                            <rect x="24" y="14" width="8" height="8" fill="#d62828" />
                                            <rect x="26" y="16" width="1" height="2" fill="#ffe169" />
                                            <rect x="29" y="16" width="1" height="2" fill="#ffe169" />
                                            <rect x="27" y="17" width="2" height="3" fill="#ffe169" />
                                        </svg>
                                    </button>

                                    <p className="mt-2 font-(--font-arcade) text-[10px] text-[#8c1d24]">
                                        ★ SELLO DE CERA INTACTO • VERIFICADO POR SANTA ★
                                    </p>

                                    <button
                                        type="button"
                                        onClick={handleOpenEnvelope}
                                        className="pixel-btn mt-5 bg-[#d62828] px-5 py-3 text-[10px] text-white sm:text-xs"
                                    >
                                        ROMPER SELLO Y LEER ✉
                                    </button>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="opened"
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-left"
                                >
                                    {/* Encabezado postal oficial de la carta */}
                                    <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-[#8f4b2f]/50 pb-4">
                                        <div>
                      <span className="inline-block border-2 border-[#2d6a4f] bg-[#2d6a4f]/10 px-2 py-0.5 font-(--font-arcade) text-[8px] text-[#1b4332]">
                        OFICINA POSTAL DEL POLO NORTE
                      </span>
                                            <h3 className="mt-2 font-(--font-arcade) text-xs leading-relaxed text-[#8c1d24] sm:text-sm">
                                                {BIRTHDAY_LETTER.heading}
                                            </h3>
                                            <p className="mt-1 text-xs font-semibold text-[#6b3420]">
                                                Expedido el 11 de diciembre de 2026 • {BIRTHDAY_CONFIG.birthTimeLabel}
                                            </p>
                                        </div>

                                        {/* Sello circular rojo del Polo Norte + Estampilla */}
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-16 w-16 -rotate-12 flex-col items-center justify-center border-2 border-dashed border-[#b51d1d] bg-[#d62828]/8 p-1 text-center">
                        <span className="font-(--font-arcade) text-[6px] leading-tight text-[#b51d1d]">
                          POLO NORTE
                        </span>
                                                <span className="my-0.5 font-(--font-arcade) text-[8px] text-[#8c1d24]">
                          ★ 22 ★
                        </span>
                                                <span className="font-(--font-arcade) text-[5px] text-[#b51d1d]">
                          11·DIC·26
                        </span>
                                            </div>

                                            {!isTypingDone && (
                                                <button
                                                    type="button"
                                                    onClick={() => setTypedChars(fullText.length)}
                                                    className="border-2 border-[#8f4b2f] bg-[#fffaf0] px-2.5 py-1 text-xs font-bold text-[#5c2c1b] hover:bg-[#ffe8a3]"
                                                >
                                                    Mostrar completa
                                                </button>
                                            )}
                                        </div>
                                    </div>

                                    {/* Cuerpo de la carta con tinta cálida oscura sobre pergamino */}
                                    <div className="mt-5 space-y-5 text-lg leading-8 text-[#2b1710] sm:text-xl">
                                        {visibleParagraphs.map((paragraph, i) => (
                                            <p key={i}>{paragraph}</p>
                                        ))}
                                    </div>

                                    {/* Firma + sello de lacre inferior */}
                                    {isTypingDone && (
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t-2 border-dashed border-[#8f4b2f]/50 pt-4"
                                        >
                                            <p className="font-(--font-arcade) text-[10px] leading-relaxed text-[#8c1d24] sm:text-xs">
                                                {BIRTHDAY_LETTER.signature}
                                            </p>

                                            <div className="flex items-center gap-2">
                        <span className="inline-flex h-8 w-8 items-center justify-center border-2 border-[#6b0d12] bg-[#d62828] font-(--font-arcade) text-[10px] text-[#ffe169] shadow-[2px_2px_0_#2b1710]">
                          ♥
                        </span>
                                                <span className="font-(--font-arcade) text-[7px] text-[#5c2c1b]">
                          APROBADO
                          <br />
                          POR SANTA
                        </span>
                                            </div>
                                        </motion.div>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Fila inferior: Muñeco de nieve (+ Birrete 5/5) + Cofre Minecraft Java */}
                <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
                    {/* Muñeco de nieve interactivo + Birrete de Michael (5/5) */}
                    <div className="pixel-box-warm flex items-center gap-4 p-5 md:col-span-5">
                        <div className="relative shrink-0">
                            <svg
                                viewBox="0 0 36 40"
                                className="pixel-art h-24 w-24"
                                shapeRendering="crispEdges"
                            >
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
                                    <rect x="11" y="10" width="14" height="10" fill="#f4f7fb" />
                                    <rect x="14" y="13" width="2" height="2" fill="#070d1f" />
                                    <rect x="20" y="13" width="2" height="2" fill="#070d1f" />
                                    <rect x="17" y="15" width="4" height="2" fill="#e85d04" />
                                    <rect x="10" y="20" width="16" height="3" fill="#d62828" />
                                    <rect x="21" y="23" width="3" height="5" fill="#d62828" />
                                    <rect x="8" y="23" width="20" height="14" fill="#d9f0ff" />
                                    <rect x="10" y="24" width="16" height="12" fill="#f4f7fb" />
                                    <rect x="17" y="26" width="2" height="2" fill="#070d1f" />
                                    <rect x="17" y="30" width="2" height="2" fill="#070d1f" />
                                    <title>Toca al muñeco de nieve</title>
                                </g>

                                {/* Objeto oculto 5/5: Birrete del Lic. Michael */}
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
                            <p className="font-(--font-arcade) text-[9px] text-[#ffe169]">
                                MUÑECO DE NIEVE (TÓCALO)
                            </p>
                            <p className="mt-2 text-base leading-snug text-[#fff8eb]">
                                “{SNOWMAN_LINES[snowmanClicks % SNOWMAN_LINES.length]}”
                            </p>
                        </div>
                    </div>

                    {/* Cofre Navideño estilo Minecraft Java (Recompensa 5/5 + Fuegos artificiales) */}
                    <div className="pixel-box-warm flex flex-col items-center gap-4 p-5 text-center sm:flex-row sm:text-left md:col-span-7">
                        <div className="shrink-0">
                            <MinecraftChristmasChest
                                isUnlocked={isQuestComplete}
                                isOpen={chestOpened}
                                onOpen={handleChestClick}
                            />
                        </div>

                        <div className="flex-1">
                            <p className="font-(--font-arcade) text-[9px] text-[#ffb703]">
                                COFRE NAVIDEÑO ({foundIds.length}/{totalItems})
                            </p>

                            {!isQuestComplete ? (
                                <p className="mt-2 text-base leading-snug text-[#f4d5b8]">
                                    Aún faltan {totalItems - foundIds.length} objetos por encontrar para destrabar el cofre. Abre{' '}
                                    <strong className="text-white">OBJETOS</strong> abajo a la derecha para ver pistas.
                                </p>
                            ) : !chestOpened ? (
                                <div className="mt-2">
                                    <p className="text-base text-[#74c69d]">
                                        ¡Juntaste los 5 objetos! Toca el cofre navideño para abrirlo y encender el cielo.
                                    </p>
                                    <button
                                        type="button"
                                        onClick={handleChestClick}
                                        className="pixel-btn mt-3 bg-[#2d6a4f] px-4 py-2.5 text-[10px] text-[#ffe169]"
                                    >
                                        ABRIR COFRE ★
                                    </button>
                                </div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.96 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="mt-2"
                                >
                                    <p className="font-(--font-arcade) text-[10px] text-[#74c69d]">
                                        {BIRTHDAY_LETTER.secretChestTitle}
                                    </p>
                                    <p className="mt-2 text-base leading-snug text-[#fff8eb]">
                                        {BIRTHDAY_LETTER.secretChestText}
                                    </p>
                                    <button
                                        type="button"
                                        onClick={handleChestClick}
                                        className="mt-3 border-2 border-[#ffb703] bg-[#1a0906] px-3 py-1.5 font-(--font-arcade) text-[8px] text-[#ffe169] hover:border-white hover:text-white"
                                    >
                                        ✦ REPETIR FUEGOS ARTIFICIALES
                                    </button>
                                </motion.div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Transición Escena 4 → Escena 5: Nacimiento tradicional + juguetes de Santa */}
            <PixelNativityTransition />
        </section>
    );
}