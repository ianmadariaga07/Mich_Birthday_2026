import { BIRTHDAY_CONFIG } from '../../data/michData';
import { useQuest } from '../../context/QuestContext';

export function FooterScene() {
    const { foundIds, totalItems, isQuestComplete, playBeep } = useQuest();

    return (
        <footer
            id="footer"
            className="relative overflow-hidden bg-[#090d1c] px-4 pt-10 pb-16 text-center sm:px-6"
        >
            <div className="mx-auto max-w-4xl">
                <div className="pixel-box mx-auto max-w-2xl px-6 py-7">
                    <p className="font-(--font-arcade) text-[10px] tracking-widest text-[#ffb703]">
                        ★ FIN DEL MAPA • NIVEL {BIRTHDAY_CONFIG.age} ★
                    </p>

                    <h3 className="mt-3 font-(--font-arcade) text-sm leading-relaxed text-white sm:text-base">
                        FELIZ CUMPLEAÑOS, {BIRTHDAY_CONFIG.nickname.toUpperCase()}
                    </h3>

                    <p className="mt-3 text-base text-[#a8e6ff]">
                        Gracias por compartir conmigo cada capítulo de este año. Que el Nivel 22 sea todavía más bonito que el anterior.
                    </p>

                    {/* Resumen de partida */}
                    <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xs">
            <span className="border-2 border-[#273763] bg-[#070d1f] px-3 py-1.5 font-(--font-arcade) text-[9px] text-[#ffe169]">
              OBJETOS: {foundIds.length}/{totalItems} {isQuestComplete ? '★' : ''}
            </span>
                        <span className="border-2 border-[#273763] bg-[#070d1f] px-3 py-1.5 font-(--font-arcade) text-[9px] text-[#74c69d]">
              11 DIC 2026 • {BIRTHDAY_CONFIG.birthTimeLabel}
            </span>
                    </div>

                    <div className="mt-6">
                        <a
                            href="#hero"
                            onClick={() => playBeep('coin')}
                            className="pixel-btn inline-block bg-[#d62828] px-4 py-2.5 text-[10px] text-white"
                        >
                            ▲ VOLVER AL MIRADOR
                        </a>
                    </div>
                </div>

                <p className="mt-8 text-sm text-[#a8e6ff]/65">
                    Hecho a mano píxel por píxel para Mich • Mich_Birthday_2026
                </p>
            </div>
        </footer>
    );
}