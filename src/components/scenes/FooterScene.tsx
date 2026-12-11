import { useEffect, useRef, useState } from 'react';
import { BIRTHDAY_CONFIG, FOOTER_CONFIG } from '../../data/michData';
import type { SocialLink } from '../../data/michData';
import { useQuest } from '../../context/QuestContext';
import { PixelIsoVillage } from '../pixel/PixelIsoVillage';

interface FooterSceneProps {
    onReopenSantaLetter: () => void;
}

function PixelSocialIcon({ platform }: { platform: SocialLink['platform'] }) {
    if (platform === 'facebook') {
        return (
            <svg viewBox="0 0 12 12" className="pixel-art h-4 w-4 shrink-0" shapeRendering="crispEdges">
                <rect x="1" y="1" width="10" height="10" fill="#1877f2" />
                <rect x="6" y="3" width="3" height="2" fill="#ffffff" />
                <rect x="5" y="5" width="2" height="6" fill="#ffffff" />
                <rect x="4" y="6" width="4" height="1" fill="#ffffff" />
            </svg>
        );
    }
    if (platform === 'linkedin') {
        return (
            <svg viewBox="0 0 12 12" className="pixel-art h-4 w-4 shrink-0" shapeRendering="crispEdges">
                <rect x="1" y="1" width="10" height="10" fill="#0a66c2" />
                <rect x="3" y="3" width="1" height="1" fill="#ffffff" />
                <rect x="3" y="5" width="1" height="4" fill="#ffffff" />
                <rect x="5" y="5" width="1" height="4" fill="#ffffff" />
                <rect x="6" y="5" width="2" height="1" fill="#ffffff" />
                <rect x="8" y="6" width="1" height="3" fill="#ffffff" />
            </svg>
        );
    }
    if (platform === 'instagram') {
        return (
            <svg viewBox="0 0 12 12" className="pixel-art h-4 w-4 shrink-0" shapeRendering="crispEdges">
                <rect x="1" y="1" width="10" height="10" fill="#ef476f" />
                <rect x="2" y="2" width="8" height="8" fill="#0b132b" />
                <rect x="4" y="4" width="4" height="4" fill="#ffb703" />
                <rect x="5" y="5" width="2" height="2" fill="#0b132b" />
                <rect x="8" y="3" width="1" height="1" fill="#ffffff" />
            </svg>
        );
    }
    if (platform === 'github') {
        return (
            <svg viewBox="0 0 12 12" className="pixel-art h-4 w-4 shrink-0" shapeRendering="crispEdges">
                <rect x="2" y="2" width="2" height="2" fill="#f4f7fb" />
                <rect x="8" y="2" width="2" height="2" fill="#f4f7fb" />
                <rect x="2" y="4" width="8" height="5" fill="#f4f7fb" />
                <rect x="4" y="5" width="1" height="2" fill="#070d1f" />
                <rect x="7" y="5" width="1" height="2" fill="#070d1f" />
                <rect x="4" y="9" width="4" height="2" fill="#a8e6ff" />
            </svg>
        );
    }
    if (platform === 'youtube') {
        return (
            <svg viewBox="0 0 12 12" className="pixel-art h-4 w-4 shrink-0" shapeRendering="crispEdges">
                <rect x="1" y="2" width="10" height="8" fill="#d62828" />
                <rect x="5" y="4" width="2" height="4" fill="#ffffff" />
                <rect x="7" y="5" width="1" height="2" fill="#ffffff" />
            </svg>
        );
    }
    return (
        <svg viewBox="0 0 12 12" className="pixel-art h-4 w-4 shrink-0" shapeRendering="crispEdges">
            <rect x="6" y="1" width="2" height="7" fill="#4cc9f0" />
            <rect x="8" y="2" width="3" height="2" fill="#ff4d6d" />
            <rect x="3" y="6" width="5" height="4" fill="#f4f7fb" />
            <rect x="4" y="7" width="2" height="2" fill="#070d1f" />
        </svg>
    );
}

export function FooterScene({ onReopenSantaLetter }: FooterSceneProps) {
    const { foundIds, totalItems, isQuestComplete, playBeep } = useQuest();
    const [isoView, setIsoView] = useState(true);
    const [playingVideo, setPlayingVideo] = useState(false);

    const stageRef = useRef<HTMLDivElement | null>(null);
    const [stageScale, setStageScale] = useState(1);

    const video = FOOTER_CONFIG.recommendedVideo;

    // Mantiene el texto isométrico sincronizado al píxel con el canvas 960x580
    useEffect(() => {
        const el = stageRef.current;
        if (!el) return;
        const update = () => {
            setStageScale(el.clientWidth / 960);
        };
        update();
        const ro = new ResizeObserver(update);
        ro.observe(el);
        return () => ro.disconnect();
    }, []);

    return (
        <footer
            id="footer"
            className="relative overflow-hidden bg-[#060812] px-4 pt-8 pb-20 sm:px-6 md:pt-12"
        >
            <div className="mx-auto max-w-6xl space-y-12">
                {/* ==================== 1. ALDEA ISOMÉTRICA 3D VOXEL COMPLETA ==================== */}
                <div className="relative overflow-hidden border-4 border-[#1b2b4d] bg-[#050814] shadow-[0_10px_0_#020308]">
                    {/* Barra superior tipo HUD y-n10 */}
                    <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#162447] bg-[#060916]/95 px-4 py-3">
                        <div className="flex items-center gap-3">
              <span className="border-2 border-[#ffb703] bg-[#0b132b] px-2 py-1 font-(--font-arcade) text-[9px] text-[#ffe169]">
                Nº 22
              </span>
                            <div>
                                <p className="font-(--font-arcade) text-[9px] text-[#a8e6ff] sm:text-[10px]">
                                    ESCENA 05 • ALDEA ISOMÉTRICA 2027
                                </p>
                                <p className="hidden text-xs text-[#a8e6ff]/65 sm:block">
                                    Todo nuestro recorrido en 3D voxel • Haz clic en el mapa para lanzar chispas
                                </p>
                            </div>
                        </div>

                        {/* Switcher de vista: ISOMÉTRICA / PLANA */}
                        <div className="flex items-center gap-2">
                            <span className="text-xs text-[#a8e6ff]/70">Vista:</span>
                            <button
                                type="button"
                                onClick={() => {
                                    playBeep('click');
                                    setIsoView(true);
                                }}
                                className={`border-2 px-2.5 py-1 font-(--font-arcade) text-[8px] transition-colors ${
                                    isoView
                                        ? 'border-[#ffe169] bg-[#162447] text-[#ffe169]'
                                        : 'border-[#273763] bg-[#070d1f] text-[#a8e6ff] hover:text-white'
                                }`}
                            >
                                ISOMÉTRICA
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    playBeep('click');
                                    setIsoView(false);
                                }}
                                className={`border-2 px-2.5 py-1 font-(--font-arcade) text-[8px] transition-colors ${
                                    !isoView
                                        ? 'border-[#ffe169] bg-[#162447] text-[#ffe169]'
                                        : 'border-[#273763] bg-[#070d1f] text-[#a8e6ff] hover:text-white'
                                }`}
                            >
                                PLANA
                            </button>
                        </div>
                    </div>

                    {/* Escenario completo 960x580 con toda la aldea voxel rodeando la leyenda 2027 */}
                    <div ref={stageRef} className="relative aspect-[960/580] w-full overflow-hidden">
                        <PixelIsoVillage />

                        {/* Leyenda 2027 incrustada y centrada al píxel dentro del rombo dorado */}
                        <div className="pointer-events-none absolute inset-0">
                            <div
                                style={{
                                    left: '50%',
                                    top: '50.34%',
                                    transform: isoView
                                        ? `translate(-50%, -50%) scale(${stageScale})`
                                        : 'translate(-50%, -50%)',
                                    transformOrigin: 'center center',
                                }}
                                className={isoView ? 'absolute' : 'absolute w-full max-w-lg px-4'}
                            >
                                <div
                                    className={
                                        isoView
                                            ? 'iso-inlaid-text flex w-[280px] flex-col items-center justify-center px-3 py-3 text-center'
                                            : 'iso-flat-card p-5 text-center sm:p-7'
                                    }
                                >
                                    <div className="mb-2.5 inline-flex items-center gap-1.5 border-2 border-[#ffb703] bg-[#8c1d24] px-2.5 py-0.5 shadow-[2px_2px_0_#050914]">
                                        <span className="h-1.5 w-1.5 bg-[#ffe169]" />
                                        <span className="font-(--font-arcade) text-[7px] tracking-widest text-[#fff3b0]">
                      PRÓXIMO CAPÍTULO • 2027
                    </span>
                                        <span className="h-1.5 w-1.5 bg-[#ffe169]" />
                                    </div>

                                    <h3
                                        className={`font-(--font-arcade) leading-snug text-[#ffe169] ${
                                            isoView
                                                ? 'iso-voxel-gold text-[14px]'
                                                : 'flat-voxel-gold text-base sm:text-xl'
                                        }`}
                                    >
                                        {FOOTER_CONFIG.closingQuoteTitle}
                                    </h3>

                                    <p
                                        className={`mt-2.5 leading-snug font-semibold text-[#f4f7fb] ${
                                            isoView
                                                ? 'iso-voxel-text text-[14px]'
                                                : 'flat-voxel-text text-base sm:text-lg'
                                        }`}
                                    >
                                        {FOOTER_CONFIG.closingQuoteBody}
                                    </p>

                                    <div className="mt-3 flex items-center justify-center gap-2" aria-hidden="true">
                                        {['#d62828', '#ffb703', '#2d6a4f', '#4cc9f0', '#ef476f', '#ffe169'].map(
                                            (c, i) => (
                                                <span
                                                    key={i}
                                                    className="inline-block h-2.5 w-2.5 border border-[#070d1f] shadow-[1.5px_1.5px_0_#050914]"
                                                    style={{
                                                        backgroundColor: c,
                                                        animation: 'bulb-blink 1.2s steps(2, end) infinite',
                                                        animationDelay: `${i * 0.16}s`,
                                                    }}
                                                />
                                            ),
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Leyenda flotante discreta en la esquina inferior izquierda (móvil/PC) */}
                        <div className="pointer-events-none absolute bottom-2 left-2 hidden border border-[#273763] bg-[#060916]/85 px-2.5 py-1 text-[10px] text-[#a8e6ff]/80 sm:block">
                            Árbol • Cabaña & Michael • Laguna • Campanario • Grinch • Nacimiento • Cofre Minecraft
                        </div>
                    </div>
                </div>

                {/* ==================== 2. VIDEO RECOMENDADO (LOFI GIRL) + REDES SOCIALES ==================== */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    {/* Tarjeta de Video Recomendado de YouTube (Lofi Girl) */}
                    <div className="pixel-box p-5 sm:p-6 lg:col-span-7">
                        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#273763] pb-3">
              <span className="font-(--font-arcade) text-[9px] text-[#ffb703]">
                ♫ RECOMENDACIÓN NAVIDEÑA DE {FOOTER_CONFIG.authorName.toUpperCase()}
              </span>
                            <span className="border border-[#ff4d6d] bg-[#d62828]/25 px-2 py-0.5 font-(--font-arcade) text-[7px] text-[#ff8fa3]">
                ● EN VIVO • {video.channel.toUpperCase()}
              </span>
                        </div>

                        <div className="relative aspect-video w-full overflow-hidden border-4 border-[#070d1f] bg-[#04060d] shadow-[0_6px_0_#04060d]">
                            {!playingVideo ? (
                                <button
                                    type="button"
                                    onClick={() => {
                                        playBeep('coin');
                                        setPlayingVideo(true);
                                    }}
                                    className="group relative block h-full w-full cursor-pointer focus:outline-none"
                                    aria-label={`Reproducir ${video.title}`}
                                >
                                    <img
                                        src={video.thumbnail}
                                        alt={video.title}
                                        loading="lazy"
                                        decoding="async"
                                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#070d1f]/45 transition-colors group-hover:bg-[#070d1f]/25">
                    <span className="pixel-btn flex h-14 w-16 items-center justify-center bg-[#d62828] text-lg text-white">
                      ▶
                    </span>
                                        <span className="mt-3 border-2 border-[#070d1f] bg-[#0b132b]/90 px-3 py-1 font-(--font-arcade) text-[8px] text-[#ffe169]">
                      REPRODUCIR AQUÍ
                    </span>
                                    </div>
                                </button>
                            ) : (
                                <iframe
                                    src={`https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0`}
                                    title={video.title}
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                    className="h-full w-full border-0"
                                />
                            )}
                        </div>

                        <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                            <div>
                                <h4 className="font-(--font-arcade) text-[11px] leading-relaxed text-white sm:text-xs">
                                    {video.title}
                                </h4>
                                <p className="mt-1.5 text-sm text-[#a8e6ff]">{video.note}</p>
                            </div>

                            <a
                                href={video.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => playBeep('click')}
                                className="pixel-btn shrink-0 bg-[#d62828] px-3.5 py-2.5 text-center text-[9px] text-white"
                            >
                                VER EN YOUTUBE ↗
                            </a>
                        </div>
                    </div>

                    {/* Tarjeta de Redes Sociales (Ian + Michi) + Resumen de Partida */}
                    <div className="pixel-box flex flex-col justify-between p-5 sm:p-6 lg:col-span-5">
                        <div>
                            <p className="border-b-2 border-[#273763] pb-3 font-(--font-arcade) text-[9px] text-[#ffb703]">
                                ★ REDES & CRÉDITOS DEL NIVEL {BIRTHDAY_CONFIG.age}
                            </p>

                            <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1">
                                <div>
                                    <p className="font-(--font-arcade) text-[8px] text-[#a8e6ff]">
                                        {FOOTER_CONFIG.authorName.toUpperCase()}
                                    </p>
                                    <div className="mt-2.5 flex flex-wrap gap-2">
                                        {FOOTER_CONFIG.ianSocials.map((social) => (
                                            <a
                                                key={`${social.platform}-${social.handle}`}
                                                href={social.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                onClick={() => playBeep('click')}
                                                className="inline-flex items-center gap-2 border-2 border-[#273763] bg-[#070d1f] px-3 py-1.5 text-xs text-[#f4f7fb] transition-colors hover:border-[#ffb703] hover:text-[#ffe169]"
                                            >
                                                <PixelSocialIcon platform={social.platform} />
                                                <span>{social.label}</span>
                                            </a>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <p className="font-(--font-arcade) text-[8px] text-[#ff8fa3]">
                                        {BIRTHDAY_CONFIG.nickname.toUpperCase()} ♥ (LA FESTEJADA)
                                    </p>
                                    <div className="mt-2.5 flex flex-wrap gap-2">
                                        {FOOTER_CONFIG.michSocials.map((social) => (
                                            <a
                                                key={`${social.platform}-${social.handle}`}
                                                href={social.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                onClick={() => playBeep('click')}
                                                className="inline-flex items-center gap-2 border-2 border-[#273763] bg-[#070d1f] px-3 py-1.5 text-xs text-[#f4f7fb] transition-colors hover:border-[#ff8fa3] hover:text-[#ffd6e0]"
                                            >
                                                <PixelSocialIcon platform={social.platform} />
                                                <span>{social.handle}</span>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 border-t-2 border-[#273763] pt-5">
                            <div className="flex flex-wrap gap-2">
                <span className="border-2 border-[#273763] bg-[#070d1f] px-2.5 py-1 font-(--font-arcade) text-[8px] text-[#ffe169]">
                  OBJETOS: {foundIds.length}/{totalItems} {isQuestComplete ? '★' : ''}
                </span>
                                <span className="border-2 border-[#273763] bg-[#070d1f] px-2.5 py-1 font-(--font-arcade) text-[8px] text-[#74c69d]">
                  11 DIC 2026 • {BIRTHDAY_CONFIG.birthTimeLabel}
                </span>
                            </div>

                            <div className="mt-4 flex flex-wrap gap-2.5">
                                <a
                                    href="#hero"
                                    onClick={() => playBeep('coin')}
                                    className="pixel-btn bg-[#d62828] px-3.5 py-2 text-[9px] text-white"
                                >
                                    ▲ VOLVER ARRIBA
                                </a>
                                <button
                                    type="button"
                                    onClick={() => {
                                        playBeep('click');
                                        onReopenSantaLetter();
                                    }}
                                    className="border-2 border-[#ffb703]/70 bg-[#070d1f] px-3 py-2 font-(--font-arcade) text-[8px] text-[#ffe169] hover:border-white hover:text-white"
                                >
                                    ✉ CARTA DE SANTA
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ==================== 3. FIRMA FINAL ==================== */}
                <div className="border-t-2 border-[#162447] pt-6 text-center">
                    <p className="font-(--font-arcade) text-[10px] leading-relaxed text-[#ffe169] sm:text-xs">
                        HECHO CON MUCHO AMOR POR {FOOTER_CONFIG.authorName.toUpperCase()} ♥
                    </p>
                    <p className="mt-2 text-sm text-[#a8e6ff]/70">
                        Mich Birthday 2026 • Diseñado píxel por píxel para celebrar tu Nivel {BIRTHDAY_CONFIG.age}
                    </p>
                </div>
            </div>
        </footer>
    );
}