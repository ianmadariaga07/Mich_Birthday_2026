import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { PanInfo } from 'motion/react';
import { WRAPPED_MEMORIES } from '../../data/michData';
import type { MemoryMoment } from '../../data/michData';
import { useQuest } from '../../context/QuestContext';

const ACCENT_STYLES: Record<
    MemoryMoment['accent'],
    { tagBg: string; tagText: string; border: string }
> = {
    berry: { tagBg: 'bg-[#d62828]', tagText: 'text-white', border: 'border-[#ff6b6b]' },
    amber: { tagBg: 'bg-[#ffb703]', tagText: 'text-[#24130d]', border: 'border-[#ffe169]' },
    snow: { tagBg: 'bg-[#219ebc]', tagText: 'text-white', border: 'border-[#a8e6ff]' },
    pine: { tagBg: 'bg-[#2d6a4f]', tagText: 'text-white', border: 'border-[#52b788]' },
};

export function CabinWrapped() {
    const { foundIds, collectItem, playBeep } = useQuest();
    const [index, setIndex] = useState(0);
    const [direction, setDirection] = useState(1);
    const [missingPhotos, setMissingPhotos] = useState<Record<string, boolean>>({});

    const keyFound = foundIds.includes('book-key');
    const current = WRAPPED_MEMORIES[index];
    const accent = ACCENT_STYLES[current.accent];

    const goTo = (nextIndex: number) => {
        const wrapped = (nextIndex + WRAPPED_MEMORIES.length) % WRAPPED_MEMORIES.length;
        setDirection(nextIndex >= index ? 1 : -1);
        setIndex(wrapped);
        playBeep('click');
    };

    const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
        if (info.offset.x < -50) {
            goTo(index + 1);
        } else if (info.offset.x > 50) {
            goTo(index - 1);
        }
    };

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight') goTo(index + 1);
            if (e.key === 'ArrowLeft') goTo(index - 1);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    });

    return (
        <section
            id="wrapped"
            className="relative overflow-hidden border-t-8 border-[#4a2518] px-4 py-16 sm:px-6 md:py-24"
            style={{
                backgroundColor: '#24130d',
                backgroundImage:
                    'repeating-linear-gradient(180deg, #24130d 0px, #24130d 28px, #1c0e09 28px, #1c0e09 32px)',
            }}
        >
            {/* Decoración superior de cabaña: ventana nevada + chimenea pixel art */}
            <div className="mx-auto max-w-5xl">
                <div className="mb-10 flex flex-col items-center justify-between gap-6 md:flex-row md:items-end">
                    {/* Título de escena */}
                    <div className="text-center md:text-left">
            <span className="inline-block border-2 border-[#ffb703] bg-[#3a1f16] px-3 py-1 font-(--font-arcade) text-[10px] text-[#ffb703]">
              ESCENA 02 • LA CABAÑA
            </span>
                        <h2 className="mt-3 font-(--font-arcade) text-xl leading-relaxed text-[#fff3b0] sm:text-2xl md:text-3xl">
                            MICH WRAPPED 2026
                        </h2>
                        <p className="mt-2 max-w-md text-base text-[#f4d5b8] sm:text-lg">
                            8 capítulos reales de nuestra vuelta al sol. Desliza o usa las flechas para recorrerlos.
                        </p>
                    </div>

                    {/* Chimenea pixel art con fuego animado + Objeto 3/5 (Llave de Alicia) */}
                    <div className="relative shrink-0">
                        <svg
                            viewBox="0 0 96 64"
                            className="pixel-art h-28 w-44 sm:h-32 sm:w-48"
                            shapeRendering="crispEdges"
                        >
                            {/* Ladrillos */}
                            <rect x="8" y="16" width="80" height="48" fill="#5c2c24" />
                            <rect x="12" y="20" width="12" height="5" fill="#73392f" />
                            <rect x="30" y="20" width="14" height="5" fill="#73392f" />
                            <rect x="52" y="20" width="14" height="5" fill="#73392f" />
                            <rect x="72" y="20" width="12" height="5" fill="#73392f" />
                            <rect x="16" y="30" width="10" height="5" fill="#73392f" />
                            <rect x="70" y="30" width="10" height="5" fill="#73392f" />

                            {/* Repisa de madera */}
                            <rect x="4" y="12" width="88" height="6" fill="#8b4f2f" />
                            <rect x="4" y="12" width="88" height="2" fill="#b06b43" />

                            {/* Librito azul sobre la repisa (guiño a Alicia) */}
                            <rect x="14" y="4" width="10" height="8" fill="#219ebc" />
                            <rect x="15" y="5" width="8" height="2" fill="#a8e6ff" />
                            <rect x="24" y="6" width="8" height="6" fill="#d62828" />

                            {/* Calcetines navideños colgando */}
                            <rect x="68" y="18" width="6" height="9" fill="#d62828" />
                            <rect x="68" y="18" width="6" height="2" fill="#f4f7fb" />
                            <rect x="65" y="25" width="4" height="3" fill="#d62828" />

                            <rect x="78" y="18" width="6" height="9" fill="#2d6a4f" />
                            <rect x="78" y="18" width="6" height="2" fill="#f4f7fb" />
                            <rect x="75" y="25" width="4" height="3" fill="#2d6a4f" />

                            {/* Hueco de la chimenea */}
                            <rect x="28" y="34" width="40" height="30" fill="#140906" />

                            {/* Troncos */}
                            <rect x="34" y="56" width="28" height="5" fill="#4a2518" />
                            <rect x="38" y="54" width="20" height="3" fill="#6b3420" />

                            {/* Fuego animado por pasos */}
                            <g style={{ animation: 'bulb-blink 0.55s steps(2, end) infinite' }}>
                                <rect x="40" y="44" width="16" height="12" fill="#e85d04" />
                                <rect x="43" y="40" width="10" height="6" fill="#f48c06" />
                                <rect x="46" y="36" width="4" height="5" fill="#ffba08" />
                                <rect x="44" y="48" width="8" height="6" fill="#ffe169" />
                            </g>

                            {/* Objeto oculto 3/5: Llave dorada de Alicia en la repisa */}
                            {!keyFound && (
                                <g
                                    onClick={() => collectItem('book-key')}
                                    className="cursor-pointer"
                                >
                                    <rect x="45" y="5" width="5" height="5" fill="#ffe169" />
                                    <rect x="46" y="6" width="3" height="3" fill="#24130d" />
                                    <rect x="50" y="7" width="8" height="2" fill="#ffe169" />
                                    <rect x="55" y="9" width="2" height="2" fill="#ffb703" />
                                    <rect x="52" y="9" width="1" height="2" fill="#ffb703" />
                                    <rect
                                        x="43"
                                        y="3"
                                        width="17"
                                        height="9"
                                        fill="none"
                                        stroke="#ffe169"
                                        strokeWidth="0.8"
                                        style={{ animation: 'bulb-blink 0.85s steps(2, end) infinite' }}
                                    />
                                    <title>Una llave dorada brilla junto a los libros en la repisa...</title>
                                </g>
                            )}
                        </svg>
                    </div>
                </div>

                {/* Cartucho interactivo del Wrapped */}
                <div className="pixel-box-warm relative mx-auto max-w-4xl p-4 sm:p-6 md:p-8">
                    {/* Barras de progreso estilo Stories (8 segmentos) */}
                    <div className="mb-6 grid grid-cols-8 gap-1.5 sm:gap-2">
                        {WRAPPED_MEMORIES.map((item, idx) => (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => goTo(idx)}
                                aria-label={`Ir al recuerdo ${idx + 1}: ${item.title}`}
                                className={`h-2.5 cursor-pointer border border-[#070d1f] transition-colors ${
                                    idx === index
                                        ? 'bg-[#ffb703]'
                                        : idx < index
                                            ? 'bg-[#d62828]'
                                            : 'bg-[#1a0d09] hover:bg-[#5c2c24]'
                                }`}
                            />
                        ))}
                    </div>

                    {/* Contenido deslizable */}
                    <div className="relative min-h-[430px] overflow-hidden sm:min-h-[380px]">
                        <AnimatePresence mode="wait" custom={direction}>
                            <motion.article
                                key={current.id}
                                custom={direction}
                                initial={{ opacity: 0, x: direction > 0 ? 48 : -48 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: direction > 0 ? -48 : 48 }}
                                transition={{ duration: 0.24 }}
                                drag="x"
                                dragConstraints={{ left: 0, right: 0 }}
                                dragElastic={0.18}
                                onDragEnd={handleDragEnd}
                                className="grid cursor-grab grid-cols-1 items-center gap-6 active:cursor-grabbing md:grid-cols-12"
                            >
                                {/* Columna de foto real / collage */}
                                <div className="md:col-span-5">
                                    <div className={`border-4 ${accent.border} bg-[#140906] p-2 shadow-[6px_6px_0_#0f0704]`}>
                                        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#1c0e09]">
                                            {!missingPhotos[current.id] ? (
                                                <img
                                                    src={current.photo}
                                                    alt={current.title}
                                                    loading="lazy"
                                                    decoding="async"
                                                    onError={() =>
                                                        setMissingPhotos((prev) => ({ ...prev, [current.id]: true }))
                                                    }
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
                          <span className="font-(--font-arcade) text-[10px] text-[#ffb703]">
                            FOTO REAL AQUÍ
                          </span>
                                                    <p className="mt-3 text-sm text-[#f4d5b8]">
                                                        Guarda tu collage/foto en:
                                                    </p>
                                                    <code className="mt-2 break-all border border-[#ffb703]/40 bg-[#0f0704] px-2 py-1 text-xs text-[#a8e6ff]">
                                                        public{current.photo}
                                                    </code>
                                                </div>
                                            )}

                                            {/* Etiqueta de capítulo sobre la esquina */}
                                            <span className="absolute top-2 left-2 border-2 border-[#070d1f] bg-[#0b132b]/90 px-2 py-1 font-(--font-arcade) text-[9px] text-[#ffe169]">
                        {current.order}
                      </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Columna de texto y stat RPG */}
                                <div className="flex flex-col justify-between md:col-span-7">
                                    <div>
                                        <div className="flex flex-wrap items-center gap-2">
                      <span
                          className={`${accent.tagBg} ${accent.tagText} border-2 border-[#070d1f] px-2.5 py-1 font-(--font-arcade) text-[9px]`}
                      >
                        {current.badge}
                      </span>
                                            <span className="font-(--font-arcade) text-[10px] text-[#f4d5b8]/80">
                        {current.era}
                      </span>
                                        </div>

                                        <h3 className="mt-4 font-(--font-arcade) text-lg leading-relaxed text-white sm:text-xl md:text-2xl">
                                            {current.title}
                                        </h3>

                                        <p className="mt-4 text-lg leading-relaxed text-[#f7e7d4]">
                                            {current.caption}
                                        </p>
                                    </div>

                                    {/* Tarjeta de estadística tipo RPG */}
                                    <div className="mt-6 flex items-center justify-between border-2 border-[#ffb703]/50 bg-[#1a0d09] px-4 py-3">
                    <span className="font-(--font-arcade) text-[9px] text-[#f4d5b8]">
                      {current.statLabel}
                    </span>
                                        <span className="font-(--font-arcade) text-xs text-[#ffe169] sm:text-sm">
                      {current.statValue}
                    </span>
                                    </div>
                                </div>
                            </motion.article>
                        </AnimatePresence>
                    </div>

                    {/* Controles inferiores */}
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#5c2c24] pt-5">
                        <button
                            type="button"
                            onClick={() => goTo(index - 1)}
                            className="pixel-btn bg-[#3a1f16] px-4 py-2.5 text-[10px] text-[#ffe169]"
                        >
                            ◀ ANTERIOR
                        </button>

                        <span className="font-(--font-arcade) text-[10px] text-[#f4d5b8]">
              {index + 1} / {WRAPPED_MEMORIES.length}
            </span>

                        <button
                            type="button"
                            onClick={() => goTo(index + 1)}
                            className="pixel-btn bg-[#d62828] px-4 py-2.5 text-[10px] text-white"
                        >
                            SIGUIENTE ▶
                        </button>
                    </div>
                </div>

                {/* Transición a Escena 3 */}
                <div className="mt-10 text-center">
                    <a
                        href="#tree"
                        onClick={() => playBeep('coin')}
                        className="inline-block border-2 border-[#ffb703]/70 bg-[#1a0d09] px-4 py-2 font-(--font-arcade) text-[10px] text-[#ffe169] hover:border-white hover:text-white"
                    >
                        SALIR A LA PLAZA DEL ÁRBOL ▼
                    </a>
                </div>
            </div>
        </section>
    );
}