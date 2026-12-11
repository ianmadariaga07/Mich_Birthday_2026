import { AnimatePresence, motion } from 'motion/react';
import { useQuest } from '../../context/QuestContext';

export function AchievementToast() {
    const { activeToast } = useQuest();

    return (
        <div className="pointer-events-none fixed bottom-20 left-3 z-50 max-w-xs sm:bottom-24 sm:left-5 sm:max-w-sm">
            <AnimatePresence mode="wait">
                {activeToast && (
                    <motion.div
                        key={activeToast.id}
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -30 }}
                        transition={{ duration: 0.22 }}
                        className="pixel-box flex items-center gap-3 border-[#ffb703] bg-[#0b132b] px-4 py-3"
                    >
                        {/* Trofeo pixel art */}
                        <svg
                            viewBox="0 0 12 12"
                            className="pixel-art h-8 w-8 shrink-0"
                            shapeRendering="crispEdges"
                        >
                            <rect x="3" y="1" width="6" height="5" fill="#ffb703" />
                            <rect x="1" y="2" width="2" height="3" fill="#e09f1f" />
                            <rect x="9" y="2" width="2" height="3" fill="#e09f1f" />
                            <rect x="5" y="6" width="2" height="3" fill="#e09f1f" />
                            <rect x="3" y="9" width="6" height="2" fill="#ffe169" />
                            <rect x="4" y="2" width="1" height="2" fill="#ffffff" />
                        </svg>

                        <div>
                            <p className="font-(--font-arcade) text-[9px] leading-snug text-[#ffb703]">
                                {activeToast.title}
                            </p>
                            <p className="mt-1 text-sm leading-tight text-[#f4f7fb]">
                                {activeToast.subtitle}
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}