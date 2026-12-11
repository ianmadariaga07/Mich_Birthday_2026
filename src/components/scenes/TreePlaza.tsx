import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { GIFT_COUPONS, TREE_ORBS } from '../../data/michData';
import { useQuest } from '../../context/QuestContext';
import { PixelTree } from '../pixel/PixelTree';
import { PixelPlazaStage } from '../pixel/PixelPlazaStage';
import { PixelIceBorder } from '../pixel/PixelIceBorder';

const FIREWORK_PARTICLES = Array.from({ length: 22 }, (_, i) => {
    const angle = (i / 22) * Math.PI * 2;
    const dist = 70 + (i % 3) * 32;
    const colors = ['#ffb703', '#ff4d6d', '#4cc9f0', '#52b788', '#ffffff'];
    return {
        id: i,
        x: Math.round(Math.cos(angle) * dist),
        y: Math.round(Math.sin(angle) * dist),
        color: colors[i % colors.length],
    };
});

export function TreePlaza() {
    const { playBeep, triggerAchievement } = useQuest();
    const [selectedOrbId, setSelectedOrbId] = useState<string>(TREE_ORBS[0].id);
    const [openedGifts, setOpenedGifts] = useState<string[]>([]);
    const [starClicks, setStarClicks] = useState(0);
    const [showFireworks, setShowFireworks] = useState(false);

    const selectedOrb = TREE_ORBS.find((o) => o.id === selectedOrbId) ?? TREE_ORBS[0];

    const handleSelectOrb = (id: string) => {
        setSelectedOrbId(id);
        playBeep('click');
    };

    const handleStarClick = () => {
        const next = starClicks + 1;
        setStarClicks(next);

        if (next === 22) {
            playBeep('unlock');
            setShowFireworks(true);
            triggerAchievement(
                '★ 22 DESTELLOS PARA MICH ★',
                'Encendiste los fuegos artificiales de tu Nivel 22.',
            );
            window.setTimeout(() => setShowFireworks(false), 1800);
        } else if (next > 22) {
            playBeep('coin');
            setShowFireworks(true);
            window.setTimeout(() => setShowFireworks(false), 1200);
        } else {
            playBeep('click');
        }
    };

    const toggleGift = (id: string, title: string) => {
        if (!openedGifts.includes(id)) {
            setOpenedGifts((prev) => [...prev, id]);
            playBeep('coin');
            triggerAchievement('REGALO ABIERTO', title);
        } else {
            playBeep('click');
        }
    };

    return (
        <section
            id="tree"
            className="relative overflow-hidden"
            style={{
                background: 'linear-gradient(180deg, #0b132b 0%, #0f1f42 42%, #142c57 78%, #a8e6ff 100%)',
            }}
        >
            {/* Escenario principal: Plaza Central con el Gran Árbol en el centro */}
            <div className="relative px-4 pt-14 pb-16 sm:px-6 md:pt-20 md:pb-20">
                <PixelPlazaStage />

                <div className="relative z-10 mx-auto max-w-5xl">
                    {/* Encabezado de escena */}
                    <div className="mb-6 text-center">
            <span className="inline-block border-2 border-[#a8e6ff] bg-[#0b132b]/90 px-3 py-1 font-(--font-arcade) text-[10px] text-[#a8e6ff]">
              ESCENA 03 • PLAZA CENTRAL NAVIDEÑA
            </span>
                        <h2 className="mt-3 font-(--font-arcade) text-xl leading-relaxed text-white drop-shadow-[0_3px_0_#070d1f] sm:text-2xl md:text-3xl">
                            EL GRAN ÁRBOL DEL NIVEL 22
                        </h2>
                        <p className="mx-auto mt-2 max-w-xl text-base text-[#d9f0ff] drop-shadow-[0_2px_0_#070d1f] sm:text-lg">
                            Toca las esferas del árbol, enciende su estrella, revisa bien las ramas... y cuidado con quién se asoma a la derecha.
                        </p>
                    </div>

                    {/* Árbol protagonista centrado en la plaza + fuegos artificiales */}
                    <div className="relative mx-auto my-2 flex justify-center">
                        <AnimatePresence>
                            {showFireworks && (
                                <div className="pointer-events-none absolute top-10 left-1/2 z-30 -translate-x-1/2">
                                    {FIREWORK_PARTICLES.map((p) => (
                                        <motion.span
                                            key={p.id}
                                            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                                            animate={{ x: p.x, y: p.y, opacity: 0, scale: 1.5 }}
                                            exit={{ opacity: 0 }}
                                            transition={{ duration: 1.15, ease: 'easeOut' }}
                                            style={{ backgroundColor: p.color }}
                                            className="absolute block h-2.5 w-2.5 shadow-[2px_2px_0_#070d1f]"
                                        />
                                    ))}
                                </div>
                            )}
                        </AnimatePresence>

                        <PixelTree
                            selectedOrbId={selectedOrbId}
                            onSelectOrb={handleSelectOrb}
                            starClicks={starClicks}
                            onStarClick={handleStarClick}
                        />
                    </div>

                    {/* Panel de esfera seleccionada + 3 regalos sobre la nieve de la plaza */}
                    <div className="mx-auto mt-6 max-w-4xl space-y-6">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={selectedOrb.id}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.18 }}
                                className="pixel-box p-5 sm:p-6"
                            >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div className="flex items-center gap-3">
                    <span
                        className="inline-block h-4 w-4 shrink-0 border-2 border-white"
                        style={{ backgroundColor: selectedOrb.color }}
                    />
                                        <span className="font-(--font-arcade) text-[10px] text-[#ffb703]">
                      ESFERA SELECCIONADA
                    </span>
                                    </div>
                                    <div className="flex gap-1.5">
                                        {TREE_ORBS.map((o) => (
                                            <button
                                                key={o.id}
                                                type="button"
                                                onClick={() => handleSelectOrb(o.id)}
                                                aria-label={`Ver esfera: ${o.title}`}
                                                style={{ backgroundColor: o.color }}
                                                className={`h-3.5 w-3.5 cursor-pointer border-2 transition-transform hover:scale-110 ${
                                                    o.id === selectedOrb.id ? 'border-white scale-110' : 'border-[#070d1f] opacity-65'
                                                }`}
                                            />
                                        ))}
                                    </div>
                                </div>
                                <h3 className="mt-3 font-(--font-arcade) text-sm leading-relaxed text-white sm:text-base">
                                    {selectedOrb.title}
                                </h3>
                                <p className="mt-2 text-lg leading-relaxed text-[#d9f0ff]">{selectedOrb.note}</p>
                            </motion.div>
                        </AnimatePresence>

                        {/* 3 Regalos de cumpleaños interactivos */}
                        <div className="border-4 border-[#070d1f] bg-[#0b132b]/90 p-4 shadow-[0_6px_0_rgba(7,13,31,0.75)] sm:p-5">
                            <p className="mb-4 text-center font-(--font-arcade) text-[10px] text-[#ffe169] sm:text-left">
                                TUS REGALOS BAJO EL ÁRBOL ({openedGifts.length}/{GIFT_COUPONS.length} ABIERTOS)
                            </p>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                {GIFT_COUPONS.map((gift) => {
                                    const isOpen = openedGifts.includes(gift.id);
                                    return (
                                        <motion.button
                                            key={gift.id}
                                            type="button"
                                            whileHover={{ y: -3 }}
                                            whileTap={{ scale: 0.97 }}
                                            onClick={() => toggleGift(gift.id, gift.title)}
                                            className={`cursor-pointer border-4 p-4 text-left transition-colors ${
                                                isOpen
                                                    ? 'border-[#ffb703] bg-[#162447]'
                                                    : 'border-[#f4f7fb] bg-[#0d1834] hover:border-[#ffe169]'
                                            }`}
                                        >
                                            {!isOpen ? (
                                                <div className="flex flex-col items-center py-2 text-center">
                                                    <svg
                                                        viewBox="0 0 24 24"
                                                        className="pixel-art h-14 w-14"
                                                        shapeRendering="crispEdges"
                                                    >
                                                        <rect x="7" y="3" width="4" height="3" fill={gift.ribbonColor} />
                                                        <rect x="13" y="3" width="4" height="3" fill={gift.ribbonColor} />
                                                        <rect x="10" y="5" width="4" height="2" fill={gift.ribbonColor} />
                                                        <rect x="3" y="7" width="18" height="4" fill={gift.boxColor} />
                                                        <rect x="10" y="7" width="4" height="4" fill={gift.ribbonColor} />
                                                        <rect x="4" y="11" width="16" height="10" fill={gift.boxColor} />
                                                        <rect x="10" y="11" width="4" height="10" fill={gift.ribbonColor} />
                                                        <rect x="4" y="11" width="16" height="1" fill="#070d1f" opacity="0.35" />
                                                    </svg>
                                                    <span className="mt-3 font-(--font-arcade) text-[9px] text-[#ffe169]">
                            {gift.label}
                          </span>
                                                    <span className="mt-1 text-xs text-[#a8e6ff]">Toca para abrir</span>
                                                </div>
                                            ) : (
                                                <motion.div
                                                    initial={{ opacity: 0, scale: 0.92 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                >
                          <span className="font-(--font-arcade) text-[8px] text-[#ffb703]">
                            {gift.code}
                          </span>
                                                    <h4 className="mt-1.5 font-(--font-arcade) text-[10px] leading-snug text-white">
                                                        {gift.title}
                                                    </h4>
                                                    <p className="mt-2 text-sm leading-snug text-[#d9f0ff]">{gift.detail}</p>
                                                </motion.div>
                                            )}
                                        </motion.button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Transición Escena 3 → Escena 4: Estalactitas y picos de hielo */}
            <PixelIceBorder />
        </section>
    );
}