import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { HIDDEN_ITEMS } from '../data/michData';
import type { HiddenItem } from '../data/michData';

export type SfxType =
    | 'click'
    | 'coin'
    | 'unlock'
    | 'jingle'
    | 'santa'
    | 'chime'
    | 'gift'
    | 'meow'
    | 'magic';

interface ToastData {
    id: number;
    title: string;
    subtitle: string;
}

interface QuestContextValue {
    foundIds: HiddenItem['id'][];
    totalItems: number;
    isQuestComplete: boolean;
    soundEnabled: boolean;
    blizzardMode: boolean;
    activeToast: ToastData | null;
    collectItem: (id: HiddenItem['id']) => void;
    triggerAchievement: (title: string, subtitle: string) => void;
    toggleSound: () => void;
    toggleBlizzard: () => void;
    playBeep: (type?: SfxType) => void;
}

const QuestContext = createContext<QuestContextValue | null>(null);

/** Crea ruido blanco corto para simular cascabeles metálicos o papel de regalo */
function playNoiseBurst(
    ctx: AudioContext,
    startTime: number,
    duration: number,
    filterFreq: number,
    q: number,
    peakGain: number,
) {
    const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
        data[i] = Math.random() * 2 - 1;
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(filterFreq, startTime);
    filter.Q.setValueAtTime(q, startTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(peakGain, startTime);
    gain.gain.exponentialRampToValueAtTime(0.0008, startTime + duration);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    source.start(startTime);
    source.stop(startTime + duration);
}

/** Toca una nota individual con envolvente suave */
function playTone(
    ctx: AudioContext,
    freq: number,
    startTime: number,
    duration: number,
    wave: OscillatorType,
    peakGain: number,
    endFreq?: number,
) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, startTime);
    if (endFreq !== undefined) {
        osc.frequency.exponentialRampToValueAtTime(endFreq, startTime + duration);
    }

    gain.gain.setValueAtTime(0.0008, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0008, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
}

/** Ráfaga de cascabeles navideños (doble sacudida metálica) */
function playSleighBells(ctx: AudioContext, now: number, intensity = 1) {
    const shakes = [0, 0.13];
    const bellFreqs = [2793, 3520, 4186, 5274];

    shakes.forEach((offset) => {
        playNoiseBurst(ctx, now + offset, 0.11, 5800, 3.2, 0.045 * intensity);
        bellFreqs.forEach((f, idx) => {
            playTone(
                ctx,
                f + idx * 17,
                now + offset + idx * 0.008,
                0.16,
                'sine',
                0.018 * intensity,
            );
        });
    });
}

export function QuestProvider({ children }: { children: ReactNode }) {
    const [foundIds, setFoundIds] = useState<HiddenItem['id'][]>([]);
    const [soundEnabled, setSoundEnabled] = useState(true);
    const [blizzardMode, setBlizzardMode] = useState(false);
    const [activeToast, setActiveToast] = useState<ToastData | null>(null);

    const audioCtxRef = useRef<AudioContext | null>(null);
    const toastTimerRef = useRef<number | null>(null);

    const playBeep = useCallback(
        (type: SfxType = 'click') => {
            if (!soundEnabled) return;
            try {
                if (!audioCtxRef.current) {
                    audioCtxRef.current = new AudioContext();
                }
                const ctx = audioCtxRef.current;
                if (ctx.state === 'suspended') {
                    void ctx.resume();
                }

                const now = ctx.currentTime;

                switch (type) {
                    case 'click': {
                        playTone(ctx, 560, now, 0.055, 'square', 0.032, 640);
                        break;
                    }
                    case 'coin': {
                        playTone(ctx, 987.77, now, 0.09, 'triangle', 0.06);
                        playTone(ctx, 1318.51, now + 0.07, 0.22, 'triangle', 0.06);
                        playNoiseBurst(ctx, now + 0.06, 0.09, 6200, 4, 0.025);
                        break;
                    }
                    case 'unlock': {
                        // Fanfarria navideña de campanas + cascabel
                        const fanfare = [523.25, 659.25, 783.99, 1046.5];
                        fanfare.forEach((f, i) => {
                            playTone(ctx, f, now + i * 0.08, 0.28, 'triangle', 0.065);
                            playTone(ctx, f * 2, now + i * 0.08, 0.2, 'sine', 0.022);
                        });
                        playSleighBells(ctx, now + 0.24, 0.9);
                        break;
                    }
                    case 'jingle': {
                        // Cascabeles navideños nítidos
                        playSleighBells(ctx, now, 1.15);
                        break;
                    }
                    case 'santa': {
                        // Tres risas cálidas "Ho! Ho! Ho!" + campanita de trineo
                        const hos = [
                            { t: 0, f1: 215, f2: 148 },
                            { t: 0.19, f1: 196, f2: 135 },
                            { t: 0.38, f1: 178, f2: 120 },
                        ];
                        hos.forEach(({ t, f1, f2 }) => {
                            playTone(ctx, f1, now + t, 0.15, 'sawtooth', 0.055, f2);
                            playTone(ctx, f1 * 2, now + t, 0.13, 'triangle', 0.03, f2 * 2);
                        });
                        playSleighBells(ctx, now + 0.56, 1.0);
                        break;
                    }
                    case 'chime': {
                        // Acorde cristalino de estrella / aurora boreal
                        const notes = [1046.5, 1318.51, 1567.98, 2093.0];
                        notes.forEach((f, i) => {
                            playTone(ctx, f, now + i * 0.055, 0.48, 'sine', 0.045);
                            playTone(ctx, f * 1.5, now + i * 0.055, 0.28, 'triangle', 0.015);
                        });
                        break;
                    }
                    case 'gift': {
                        // Papel de regalo rasgándose + arpegio festivo
                        playNoiseBurst(ctx, now, 0.12, 2400, 1.2, 0.06);
                        const arp = [587.33, 783.99, 987.77, 1174.66];
                        arp.forEach((f, i) => {
                            playTone(ctx, f, now + 0.09 + i * 0.065, 0.22, 'triangle', 0.055);
                        });
                        break;
                    }
                    case 'meow': {
                        // Maullido tierno de Michael el gatito negro
                        playTone(ctx, 520, now, 0.11, 'triangle', 0.06, 820);
                        playTone(ctx, 820, now + 0.11, 0.2, 'triangle', 0.055, 480);
                        break;
                    }
                    case 'magic': {
                        // Cofre navideño / estallido de fuegos artificiales
                        playNoiseBurst(ctx, now, 0.14, 1200, 0.8, 0.07);
                        const sparkles = [783.99, 987.77, 1174.66, 1567.98, 1975.53, 2349.32];
                        sparkles.forEach((f, i) => {
                            playTone(ctx, f, now + 0.05 + i * 0.055, 0.36, 'sine', 0.04);
                        });
                        playSleighBells(ctx, now + 0.28, 1.1);
                        break;
                    }
                }
            } catch {
                // Silencioso si el navegador bloquea audio antes del primer gesto
            }
        },
        [soundEnabled],
    );

    const triggerAchievement = useCallback((title: string, subtitle: string) => {
        setActiveToast({ id: Date.now(), title, subtitle });
        if (toastTimerRef.current) {
            window.clearTimeout(toastTimerRef.current);
        }
        toastTimerRef.current = window.setTimeout(() => {
            setActiveToast(null);
        }, 3800);
    }, []);

    const collectItem = useCallback(
        (id: HiddenItem['id']) => {
            const item = HIDDEN_ITEMS.find((entry) => entry.id === id);
            if (!item) return;

            setFoundIds((prev) => {
                if (prev.includes(id)) return prev;
                const next = [...prev, id];
                const completed = next.length === HIDDEN_ITEMS.length;
                playBeep(completed ? 'magic' : 'unlock');
                triggerAchievement(
                    completed
                        ? '¡BÚSQUEDA COMPLETA (5/5)!'
                        : `OBJETO ${next.length}/${HIDDEN_ITEMS.length}: ${item.name}`,
                    item.foundMessage,
                );
                return next;
            });
        },
        [playBeep, triggerAchievement],
    );

    const toggleSound = useCallback(() => {
        setSoundEnabled((prev) => !prev);
    }, []);

    const toggleBlizzard = useCallback(() => {
        setBlizzardMode((prev) => {
            const next = !prev;
            triggerAchievement(
                next ? 'MODO TORMENTA ACTIVADO' : 'NIEVE TRANQUILA',
                next ? 'Ráfagas nivel Polo Norte activadas.' : 'Regresamos a la noche serena.',
            );
            return next;
        });
        playBeep('jingle');
    }, [playBeep, triggerAchievement]);

    const value = useMemo<QuestContextValue>(
        () => ({
            foundIds,
            totalItems: HIDDEN_ITEMS.length,
            isQuestComplete: foundIds.length === HIDDEN_ITEMS.length,
            soundEnabled,
            blizzardMode,
            activeToast,
            collectItem,
            triggerAchievement,
            toggleSound,
            toggleBlizzard,
            playBeep,
        }),
        [
            foundIds,
            soundEnabled,
            blizzardMode,
            activeToast,
            collectItem,
            triggerAchievement,
            toggleSound,
            toggleBlizzard,
            playBeep,
        ],
    );

    return <QuestContext.Provider value={value}>{children}</QuestContext.Provider>;
}

export function useQuest() {
    const ctx = useContext(QuestContext);
    if (!ctx) throw new Error('useQuest debe usarse dentro de QuestProvider');
    return ctx;
}