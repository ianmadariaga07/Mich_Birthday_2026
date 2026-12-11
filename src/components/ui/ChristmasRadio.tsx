import { useCallback, useEffect, useRef, useState } from 'react';
import { useQuest } from '../../context/QuestContext';

interface Track {
    id: string;
    source: 'youtube' | 'musicbox';
    artist: string;
    title: string;
}

const CHRISTMAS_TRACKS: Track[] = [
    { id: '_tpR9WLwY0A', source: 'youtube', artist: 'Taylor Swift', title: 'Christmas Tree Farm (Inst.)' },
    { id: '80KyBsCpsKw', source: 'youtube', artist: 'Sabrina Carpenter', title: "santa doesn't know you... (Inst.)" },
    { id: 'MztHSBYIp5s', source: 'youtube', artist: 'V (BTS)', title: 'Christmas Tree (Piano Inst.)' },
    { id: '4t4AQ15yj1M', source: 'youtube', artist: 'Lofi Girl', title: 'Christmas Lofi Radio 24/7' },
    { id: 'musicbox-8bit', source: 'musicbox', artist: 'Caja Musical', title: 'Villancicos 8-bit (Sin YouTube)' },
];

// Melodía navideña en campanitas (We Wish You a Merry Christmas + Jingle Bells)
const MUSICBOX_NOTES: [number, number][] = [
    // We Wish You a Merry Christmas
    [392.0, 1], [523.25, 1], [523.25, 0.5], [587.33, 0.5], [523.25, 0.5], [493.88, 0.5],
    [440.0, 1], [440.0, 1], [440.0, 1], [587.33, 1], [587.33, 0.5], [659.25, 0.5],
    [587.33, 0.5], [523.25, 0.5], [493.88, 1], [392.0, 1], [392.0, 1], [659.25, 1],
    [659.25, 0.5], [698.46, 0.5], [659.25, 0.5], [587.33, 0.5], [523.25, 1], [440.0, 1],
    [392.0, 0.5], [392.0, 0.5], [440.0, 1], [587.33, 1], [493.88, 1], [523.25, 2],
    // Pausa corta + Jingle Bells
    [0, 1],
    [659.25, 1], [659.25, 1], [659.25, 2], [659.25, 1], [659.25, 1], [659.25, 2],
    [659.25, 1], [783.99, 1], [523.25, 1.5], [587.33, 0.5], [659.25, 3],
    [0, 1],
    [698.46, 1], [698.46, 1], [698.46, 1.5], [698.46, 0.5], [698.46, 1], [659.25, 1],
    [659.25, 1], [659.25, 0.5], [659.25, 0.5], [587.33, 1], [587.33, 1], [659.25, 1],
    [587.33, 2], [783.99, 2], [0, 1],
];

interface YTPlayer {
    playVideo: () => void;
    pauseVideo: () => void;
    stopVideo: () => void;
    loadVideoById: (videoId: string) => void;
    setVolume: (volume: number) => void;
    unMute: () => void;
    destroy: () => void;
}

declare global {
    interface Window {
        YT?: {
            Player: new (
                el: HTMLElement | string,
                opts: {
                    height: string;
                    width: string;
                    videoId: string;
                    playerVars?: Record<string, number | string>;
                    events?: {
                        onReady?: (event: { target: YTPlayer }) => void;
                        onStateChange?: (event: { data: number }) => void;
                        onError?: () => void;
                    };
                },
            ) => YTPlayer;
        };
        onYouTubeIframeAPIReady?: () => void;
    }
}

interface ChristmasRadioProps {
    autoStartSignal: number;
}

/** Disco de vinil rojo pixel art giratorio con aguja de tornamesa */
function RedVinylButton({ isPlaying, onClick }: { isPlaying: boolean; onClick: () => void }) {
    return (
        <button
            type="button"
            onClick={onClick}
            title={isPlaying ? 'Pausar vinil navideño' : 'Reproducir vinil navideño'}
            aria-label={isPlaying ? 'Pausar música navideña' : 'Reproducir música navideña'}
            className="group relative flex h-14 w-14 shrink-0 cursor-pointer items-center justify-center border-2 border-[#ffb703] bg-[#070d1f] shadow-[0_4px_0_#04060d] transition-transform hover:scale-105 active:scale-95 focus:outline-none"
        >
            {/* Vinil rojo pixel art que gira cuando está reproduciendo y se detiene al pausar */}
            <svg
                viewBox="0 0 24 24"
                className="pixel-art h-11 w-11"
                shapeRendering="crispEdges"
                style={{
                    animation: 'vinyl-spin 2.8s linear infinite',
                    animationPlayState: isPlaying ? 'running' : 'paused',
                }}
            >
                {/* Contorno oscuro redondo pixelado */}
                <path
                    d="M8 1 H16 V2 H19 V4 H21 V6 H22 V8 H23 V16 H22 V18 H21 V20 H19 V22 H16 V23 H8 V22 H5 V20 H3 V18 H2 V16 H1 V8 H2 V6 H3 V4 H5 V2 H8 Z"
                    fill="#050814"
                />
                {/* Cuerpo rojo cereza del vinil */}
                <path
                    d="M8 2 H16 V3 H18 V5 H20 V8 H21 V16 H20 V19 H18 V21 H16 V22 H8 V21 H6 V19 H4 V16 H3 V8 H4 V5 H6 V3 H8 Z"
                    fill="#c91f28"
                />
                {/* Surcos oscuros concéntricos */}
                <path
                    d="M8 4 H16 V5 H18 V7 H19 V17 H18 V19 H16 V20 H8 V19 H6 V17 H5 V7 H6 V5 H8 Z"
                    fill="none"
                    stroke="#7a1111"
                    strokeWidth="1"
                />
                <path
                    d="M9 6 H15 V7 H17 V17 H15 V18 H9 V17 H7 V7 H9 Z"
                    fill="none"
                    stroke="#9e1920"
                    strokeWidth="1"
                />
                {/* Brillos asimétricos (hacen muy visible el giro del vinil) */}
                <rect x="6" y="4" width="3" height="1" fill="#ff758f" />
                <rect x="5" y="5" width="2" height="2" fill="#ff8fa3" />
                <rect x="17" y="17" width="2" height="2" fill="#ff758f" />
                <rect x="15" y="19" width="3" height="1" fill="#ff8fa3" />

                {/* Etiqueta dorada central */}
                <rect x="9" y="9" width="6" height="6" fill="#ffb703" />
                <rect x="10" y="9" width="4" height="2" fill="#ffe169" />
                {/* Marca roja en la etiqueta para acentuar el giro */}
                <rect x="10" y="13" width="2" height="1" fill="#8c1616" />
                {/* Orificio central del vinil */}
                <rect x="11" y="11" width="2" height="2" fill="#070d1f" />
            </svg>

            {/* Aguja de tornamesa en la esquina superior derecha */}
            <svg
                viewBox="0 0 12 14"
                className="pixel-art pointer-events-none absolute top-0.5 right-0.5 h-6 w-5 transition-transform duration-300"
                shapeRendering="crispEdges"
                style={{
                    transformOrigin: '9px 2px',
                    transform: isPlaying ? 'rotate(16deg)' : 'rotate(-14deg)',
                }}
            >
                <rect x="7" y="1" width="4" height="4" fill="#d9f0ff" />
                <rect x="8" y="2" width="2" height="2" fill="#495057" />
                <rect x="8" y="5" width="2" height="6" fill="#a8e6ff" />
                <rect x="6" y="10" width="3" height="3" fill="#ffe169" />
            </svg>
        </button>
    );
}

export function ChristmasRadio({ autoStartSignal }: ChristmasRadioProps) {
    const { playBeep } = useQuest();
    const [trackIndex, setTrackIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isReady, setIsReady] = useState(false);
    const [expanded, setExpanded] = useState(false);
    const [volume, setVolume] = useState(55);
    const [statusNote, setStatusNote] = useState<string | null>(null);

    const playerRef = useRef<YTPlayer | null>(null);
    const hostRef = useRef<HTMLDivElement | null>(null);
    const pendingPlayRef = useRef(false);
    const volumeRef = useRef(55);
    const trackIndexRef = useRef(0);
    const failedIdsRef = useRef<Set<string>>(new Set());

    // Referencias para el sintetizador Caja Musical 8-bit
    const synthCtxRef = useRef<AudioContext | null>(null);
    const synthTimerRef = useRef<number | null>(null);
    const synthStepRef = useRef(0);

    const currentTrack = CHRISTMAS_TRACKS[trackIndex];

    useEffect(() => {
        volumeRef.current = volume;
    }, [volume]);

    useEffect(() => {
        trackIndexRef.current = trackIndex;
    }, [trackIndex]);

    const stopMusicBox = useCallback(() => {
        if (synthTimerRef.current !== null) {
            window.clearTimeout(synthTimerRef.current);
            synthTimerRef.current = null;
        }
    }, []);

    const startMusicBox = useCallback(() => {
        stopMusicBox();
        try {
            if (!synthCtxRef.current) {
                synthCtxRef.current = new AudioContext();
            }
            const ctx = synthCtxRef.current;
            if (ctx.state === 'suspended') {
                void ctx.resume();
            }

            const scheduleNext = () => {
                const [freq, beats] = MUSICBOX_NOTES[synthStepRef.current % MUSICBOX_NOTES.length];
                synthStepRef.current += 1;

                const beatMs = 310;
                const durationSec = (beats * beatMs) / 1000;
                const vol = (volumeRef.current / 100) * 0.11;

                if (freq > 0 && vol > 0.001) {
                    const now = ctx.currentTime;
                    const osc = ctx.createOscillator();
                    const harmonic = ctx.createOscillator();
                    const gain = ctx.createGain();
                    const harmGain = ctx.createGain();

                    osc.type = 'triangle';
                    osc.frequency.setValueAtTime(freq, now);
                    harmonic.type = 'sine';
                    harmonic.frequency.setValueAtTime(freq * 2, now);

                    gain.gain.setValueAtTime(0.0008, now);
                    gain.gain.linearRampToValueAtTime(vol, now + 0.015);
                    gain.gain.exponentialRampToValueAtTime(0.0008, now + durationSec * 1.15);

                    harmGain.gain.setValueAtTime(0.0005, now);
                    harmGain.gain.linearRampToValueAtTime(vol * 0.35, now + 0.01);
                    harmGain.gain.exponentialRampToValueAtTime(0.0005, now + durationSec * 0.7);

                    osc.connect(gain);
                    harmonic.connect(harmGain);
                    gain.connect(ctx.destination);
                    harmGain.connect(ctx.destination);

                    osc.start(now);
                    harmonic.start(now);
                    osc.stop(now + durationSec * 1.2);
                    harmonic.stop(now + durationSec * 0.8);
                }

                synthTimerRef.current = window.setTimeout(scheduleNext, beats * beatMs);
            };

            scheduleNext();
            setIsPlaying(true);
        } catch {
            setIsPlaying(false);
        }
    }, [stopMusicBox]);

    const playTrackByIndex = useCallback(
        (idx: number) => {
            const target = CHRISTMAS_TRACKS[idx];
            setTrackIndex(idx);
            trackIndexRef.current = idx;
            setStatusNote(null);

            if (target.source === 'musicbox') {
                playerRef.current?.pauseVideo();
                startMusicBox();
                return;
            }

            stopMusicBox();
            if (playerRef.current && isReady) {
                playerRef.current.unMute();
                playerRef.current.setVolume(volumeRef.current);
                playerRef.current.loadVideoById(target.id);
                playerRef.current.playVideo();
            } else {
                pendingPlayRef.current = true;
            }
        },
        [isReady, startMusicBox, stopMusicBox],
    );

    // Inicializa el reproductor de YouTube con tamaño mínimo válido (220x200)
    useEffect(() => {
        let mounted = true;

        const initPlayer = () => {
            if (!mounted || !hostRef.current || !window.YT?.Player || playerRef.current) return;
            playerRef.current = new window.YT.Player(hostRef.current, {
                height: '200',
                width: '220',
                videoId: CHRISTMAS_TRACKS[0].id,
                playerVars: {
                    autoplay: 0,
                    controls: 0,
                    playsinline: 1,
                    modestbranding: 1,
                    rel: 0,
                    origin: window.location.origin,
                },
                events: {
                    onReady: (e) => {
                        if (!mounted) return;
                        e.target.unMute();
                        e.target.setVolume(volumeRef.current);
                        setIsReady(true);
                        if (pendingPlayRef.current && CHRISTMAS_TRACKS[trackIndexRef.current].source === 'youtube') {
                            e.target.loadVideoById(CHRISTMAS_TRACKS[trackIndexRef.current].id);
                            e.target.playVideo();
                            pendingPlayRef.current = false;
                        }
                    },
                    onStateChange: (e) => {
                        if (!mounted) return;
                        if (CHRISTMAS_TRACKS[trackIndexRef.current].source !== 'youtube') return;

                        if (e.data === 1) {
                            setIsPlaying(true);
                            setStatusNote(null);
                        } else if (e.data === 2) {
                            setIsPlaying(false);
                        } else if (e.data === 3) {
                            setStatusNote('Cargando audio...');
                        } else if (e.data === 0) {
                            // Siguiente pista al terminar
                            const next = (trackIndexRef.current + 1) % CHRISTMAS_TRACKS.length;
                            playTrackByIndex(next);
                        }
                    },
                    onError: () => {
                        if (!mounted) return;
                        const failed = CHRISTMAS_TRACKS[trackIndexRef.current];
                        failedIdsRef.current.add(failed.id);

                        // Busca la siguiente pista que no haya fallado (si todas fallan en YT, cae en Caja Musical 8-bit)
                        const nextValidIdx = CHRISTMAS_TRACKS.findIndex(
                            (t, i) => i !== trackIndexRef.current && !failedIdsRef.current.has(t.id),
                        );
                        const fallbackIdx = nextValidIdx !== -1 ? nextValidIdx : CHRISTMAS_TRACKS.length - 1;
                        setStatusNote(`Cambiando a ${CHRISTMAS_TRACKS[fallbackIdx].artist}...`);
                        playTrackByIndex(fallbackIdx);
                    },
                },
            });
        };

        if (window.YT?.Player) {
            initPlayer();
        } else {
            const prevCallback = window.onYouTubeIframeAPIReady;
            window.onYouTubeIframeAPIReady = () => {
                prevCallback?.();
                initPlayer();
            };
            if (!document.getElementById('yt-iframe-api')) {
                const tag = document.createElement('script');
                tag.id = 'yt-iframe-api';
                tag.src = 'https://www.youtube.com/iframe_api';
                document.body.appendChild(tag);
            }
        }

        return () => {
            mounted = false;
            stopMusicBox();
            playerRef.current?.destroy();
            playerRef.current = null;
        };
    }, [playTrackByIndex, stopMusicBox]);

    // Arranca al cerrar la carta de bienvenida de Papá Noel
    useEffect(() => {
        if (autoStartSignal <= 0) return;
        playTrackByIndex(trackIndexRef.current);
    }, [autoStartSignal, playTrackByIndex]);

    const togglePlay = () => {
        playBeep('click');
        if (currentTrack.source === 'musicbox') {
            if (isPlaying) {
                stopMusicBox();
                setIsPlaying(false);
            } else {
                startMusicBox();
            }
            return;
        }

        if (!playerRef.current || !isReady) {
            pendingPlayRef.current = true;
            setStatusNote('Iniciando radio...');
            return;
        }

        if (isPlaying) {
            playerRef.current.pauseVideo();
            setIsPlaying(false);
        } else {
            playerRef.current.unMute();
            playerRef.current.setVolume(volumeRef.current);
            playerRef.current.playVideo();
            setStatusNote('Cargando audio...');
        }
    };

    const handleVolumeChange = (nextVol: number) => {
        setVolume(nextVol);
        volumeRef.current = nextVol;
        if (nextVol > 0) {
            playerRef.current?.unMute();
        }
        playerRef.current?.setVolume(nextVol);
    };

    return (
        <div className="fixed bottom-3 left-3 z-40 sm:bottom-5 sm:left-5">
            {/* Contenedor YouTube de 220x200 dentro del viewport (cumple requisito de audio de YouTube) */}
            <div
                aria-hidden="true"
                className="pointer-events-none fixed bottom-0 left-0 -z-10 h-[200px] w-[220px] overflow-hidden opacity-[0.01]"
            >
                <div ref={hostRef} />
            </div>

            {/* Panel desplegable de pistas + botonera de sonidos navideños */}
            {expanded && (
                <div className="pixel-box mb-2.5 w-76 p-3.5 text-left sm:w-80">
                    <div className="flex items-center justify-between border-b-2 border-[#273763] pb-2">
            <span className="font-(--font-arcade) text-[9px] text-[#ffb703]">
              ♫ RADIO NAVIDEÑA (INST.)
            </span>
                        <button
                            type="button"
                            onClick={() => setExpanded(false)}
                            className="cursor-pointer text-xs text-[#a8e6ff] hover:text-white"
                        >
                            ✕
                        </button>
                    </div>

                    <ul className="mt-2.5 space-y-1.5">
                        {CHRISTMAS_TRACKS.map((track, idx) => {
                            const active = idx === trackIndex;
                            return (
                                <li key={track.id}>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            playBeep('click');
                                            playTrackByIndex(idx);
                                        }}
                                        className={`w-full cursor-pointer border-2 px-2.5 py-2 text-left transition-colors ${
                                            active
                                                ? 'border-[#ffb703] bg-[#162447] text-[#ffe169]'
                                                : 'border-[#273763] bg-[#070d1f] text-[#d9f0ff] hover:border-[#a8e6ff]'
                                        }`}
                                    >
                                        <p className="font-(--font-arcade) text-[8px]">
                                            {active && isPlaying ? '▶ ' : '♪ '}
                                            {track.artist}
                                        </p>
                                        <p className="mt-0.5 truncate text-xs opacity-85">{track.title}</p>
                                    </button>
                                </li>
                            );
                        })}
                    </ul>

                    {/* Control de volumen */}
                    <div className="mt-3 flex items-center gap-2 border-t-2 border-[#273763] pt-2.5">
                        <span className="font-(--font-arcade) text-[8px] text-[#a8e6ff]">VOL</span>
                        <input
                            type="range"
                            min={0}
                            max={100}
                            value={volume}
                            onChange={(e) => handleVolumeChange(Number(e.target.value))}
                            className="h-1.5 flex-1 cursor-pointer accent-[#ffb703]"
                        />
                        <span className="w-9 text-right text-xs text-[#ffe169]">{volume}%</span>
                    </div>

                    {/* Mini botonera de efectos navideños extra */}
                    <div className="mt-3 border-t-2 border-[#273763] pt-2.5">
                        <p className="mb-1.5 font-(--font-arcade) text-[7px] text-[#a8e6ff]/80">
                            SONIDOS NAVIDEÑOS:
                        </p>
                        <div className="grid grid-cols-4 gap-1.5 text-[10px]">
                            <button
                                type="button"
                                onClick={() => playBeep('jingle')}
                                className="cursor-pointer border border-[#ffb703]/60 bg-[#070d1f] py-1 text-[#ffe169] hover:border-white"
                            >
                                Cascabel
                            </button>
                            <button
                                type="button"
                                onClick={() => playBeep('santa')}
                                className="cursor-pointer border border-[#ff4d6d]/60 bg-[#070d1f] py-1 text-[#ff8fa3] hover:border-white"
                            >
                                Santa
                            </button>
                            <button
                                type="button"
                                onClick={() => playBeep('chime')}
                                className="cursor-pointer border border-[#4cc9f0]/60 bg-[#070d1f] py-1 text-[#a8e6ff] hover:border-white"
                            >
                                Campana
                            </button>
                            <button
                                type="button"
                                onClick={() => playBeep('meow')}
                                className="cursor-pointer border border-[#52b788]/60 bg-[#070d1f] py-1 text-[#74c69d] hover:border-white"
                            >
                                Michael
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Barra compacta inferior izquierda con el vinil rojo giratorio */}
            <div className="flex items-center gap-2">
                <RedVinylButton isPlaying={isPlaying} onClick={togglePlay} />

                <button
                    type="button"
                    onClick={() => {
                        playBeep('click');
                        setExpanded((prev) => !prev);
                    }}
                    className="cursor-pointer border-2 border-[#ffb703]/80 bg-[#0b132b]/95 px-3 py-2 text-left shadow-[0_4px_0_#050814] hover:border-white"
                >
                    <p className="font-(--font-arcade) text-[8px] text-[#ffe169]">
                        ♫ {currentTrack.artist}
                    </p>
                    <p className="max-w-[148px] truncate text-[11px] text-[#a8e6ff] sm:max-w-[175px]">
                        {statusNote ?? (isPlaying ? currentTrack.title : 'Pausado · Toca para pistas')}
                    </p>
                </button>
            </div>
        </div>
    );
}