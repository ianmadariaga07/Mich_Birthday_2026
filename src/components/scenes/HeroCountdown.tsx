import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { BIRTHDAY_CONFIG } from '../../data/michData';
import { useQuest } from '../../context/QuestContext';
import { PixelOrnament } from '../pixel/PixelOrnament';
import { PixelVillage } from '../pixel/PixelVillage';

interface TimeLeft {
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    isReached: boolean;
}

function getTimeLeft(targetIso: string): TimeLeft {
    const diff = new Date(targetIso).getTime() - Date.now();
    if (diff <= 0) {
        return { days: '00', hours: '00', minutes: '00', seconds: '00', isReached: true };
    }
    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return {
        days: String(days).padStart(2, '0'),
        hours: String(hours).padStart(2, '0'),
        minutes: String(minutes).padStart(2, '0'),
        seconds: String(seconds).padStart(2, '0'),
        isReached: false,
    };
}

export function HeroCountdown() {
    const { playBeep, triggerAchievement } = useQuest();
    const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft(BIRTHDAY_CONFIG.targetISO));
    const [forceCelebration, setForceCelebration] = useState(false);

    useEffect(() => {
        const timer = window.setInterval(() => {
            setTimeLeft(getTimeLeft(BIRTHDAY_CONFIG.targetISO));
        }, 1000);
        return () => window.clearInterval(timer);
    }, []);

    const unlocked = timeLeft.isReached || forceCelebration;

    const handleOrnamentTap = (unit: string) => {
        playBeep('jingle');
        if (unlocked) {
            triggerAchievement('¡FELIZ NIVEL 22, MICH!', `La esfera de ${unit} celebra tu día.`);
        }
    };

    return (
        <section
            id="hero"
            className="relative flex min-h-[calc(100vh-4rem)] w-full flex-col items-center justify-start gap-6 overflow-hidden px-4 pt-2 pb-44 sm:px-6 sm:pb-52 md:pb-60"
        >
            <PixelVillage />

            {/* 4 Esferas colgantes del countdown */}
            <div className="relative z-10 grid w-full max-w-2xl grid-cols-2 justify-items-center gap-x-2 gap-y-1 sm:grid-cols-4 sm:gap-4">
                <PixelOrnament
                    value={unlocked ? '00' : timeLeft.days}
                    label="DÍAS"
                    color="red"
                    stringHeight={22}
                    swayDelay={0}
                    onTap={() => handleOrnamentTap('DÍAS')}
                />
                <PixelOrnament
                    value={unlocked ? '00' : timeLeft.hours}
                    label="HORAS"
                    color="gold"
                    stringHeight={38}
                    swayDelay={0.5}
                    onTap={() => handleOrnamentTap('HORAS')}
                />
                <PixelOrnament
                    value={unlocked ? '00' : timeLeft.minutes}
                    label="MIN"
                    color="cyan"
                    stringHeight={28}
                    swayDelay={1}
                    onTap={() => handleOrnamentTap('MINUTOS')}
                />
                <PixelOrnament
                    value={unlocked ? '00' : timeLeft.seconds}
                    label="SEG"
                    color="green"
                    stringHeight={44}
                    swayDelay={1.4}
                    onTap={() => handleOrnamentTap('SEGUNDOS')}
                />
            </div>

            {/* Tarjeta principal estilo RPG */}
            <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="pixel-box relative z-10 mt-6 w-full max-w-xl px-5 py-6 text-center sm:px-8 sm:py-7"
            >
                <p className="font-(--font-arcade) text-[10px] tracking-widest text-[#ffb703] sm:text-xs">
                    {unlocked ? '★ NUEVO NIVEL DESBLOQUEADO ★' : `11 DIC 2026 • ${BIRTHDAY_CONFIG.birthTimeLabel}`}
                </p>

                <h1 className="mt-3 font-(--font-arcade) text-xl leading-relaxed text-white sm:text-3xl">
                    {unlocked ? 'LEVEL 22: MICH' : `RUMBO AL NIVEL ${BIRTHDAY_CONFIG.age}`}
                </h1>

                <p className="mt-3 text-base text-[#d9f0ff] sm:text-lg">
                    {unlocked
                        ? '¡Feliz cumpleaños, Mich! Preparamos un recorrido por nuestro año, regalos ocultos y una carta al final del pueblo.'
                        : 'Un mapa navideño con nuestro Wrapped del año, un árbol interactivo y 5 objetos secretos escondidos por descubrir.'}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                        href="#wrapped"
                        onClick={() => playBeep('coin')}
                        className="pixel-btn inline-block bg-[#d62828] px-4 py-3 text-[10px] text-white sm:text-xs"
                    >
                        EMPEZAR RECORRIDO ▼
                    </a>

                    <button
                        type="button"
                        onClick={() => {
                            playBeep('unlock');
                            setForceCelebration((prev) => !prev);
                        }}
                        className="border-2 border-[#a8e6ff]/60 bg-[#0b132b] px-3 py-2 text-xs text-[#a8e6ff] hover:border-white hover:text-white"
                    >
                        {forceCelebration ? 'Ver reloj real' : 'Probar 00:00'}
                    </button>
                </div>
            </motion.div>
        </section>
    );
}