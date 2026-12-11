import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { HIDDEN_ITEMS } from '../data/michData';
import type { HiddenItem } from '../data/michData';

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
    playBeep: (type?: 'click' | 'coin' | 'unlock') => void;
}

const QuestContext = createContext<QuestContextValue | null>(null);

export function QuestProvider({ children }: { children: ReactNode }) {
    const [foundIds, setFoundIds] = useState<HiddenItem['id'][]>([]);
    const [soundEnabled, setSoundEnabled] = useState(true);
    const [blizzardMode, setBlizzardMode] = useState(false);
    const [activeToast, setActiveToast] = useState<ToastData | null>(null);

    const audioCtxRef = useRef<AudioContext | null>(null);
    const toastTimerRef = useRef<number | null>(null);

    const playBeep = useCallback(
        (type: 'click' | 'coin' | 'unlock' = 'click') => {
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
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'square';
                osc.connect(gain);
                gain.connect(ctx.destination);

                if (type === 'click') {
                    osc.frequency.setValueAtTime(520, now);
                    gain.gain.setValueAtTime(0.04, now);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
                    osc.start(now);
                    osc.stop(now + 0.06);
                } else if (type === 'coin') {
                    osc.frequency.setValueAtTime(987.77, now);
                    osc.frequency.setValueAtTime(1318.51, now + 0.07);
                    gain.gain.setValueAtTime(0.05, now);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
                    osc.start(now);
                    osc.stop(now + 0.24);
                } else {
                    const notes = [523.25, 659.25, 783.99, 1046.5];
                    notes.forEach((freq, i) => {
                        osc.frequency.setValueAtTime(freq, now + i * 0.08);
                    });
                    gain.gain.setValueAtTime(0.05, now);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
                    osc.start(now);
                    osc.stop(now + 0.4);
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
                playBeep(completed ? 'unlock' : 'coin');
                triggerAchievement(
                    completed ? '¡BÚSQUEDA COMPLETA (5/5)!' : `OBJETO ${next.length}/${HIDDEN_ITEMS.length}: ${item.name}`,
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
        playBeep('click');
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