import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { HIDDEN_ITEMS } from '../../data/michData';
import { useQuest } from '../../context/QuestContext';

export function QuestHud() {
    const { foundIds, totalItems, isQuestComplete, playBeep } = useQuest();
    const [open, setOpen] = useState(false);

    return (
        <div className="fixed right-3 bottom-3 z-50 sm:right-5 sm:bottom-5">
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: 12, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.96 }}
                        transition={{ duration: 0.18 }}
                        className="pixel-box mb-3 w-72 p-4 text-left sm:w-80"
                    >
                        <div className="flex items-center justify-between border-b-2 border-[#273763] pb-2">
              <span className="font-(--font-arcade) text-[10px] text-[#ffb703]">
                MISIÓN SECRETA
              </span>
                            <span className="text-xs text-[#a8e6ff]">
                {foundIds.length}/{totalItems}
              </span>
                        </div>

                        <ul className="mt-3 space-y-2.5 text-sm">
                            {HIDDEN_ITEMS.map((item) => {
                                const found = foundIds.includes(item.id);
                                return (
                                    <li key={item.id} className="flex items-start gap-2">
                    <span
                        className={`mt-1 inline-block h-3 w-3 shrink-0 border-2 ${
                            found
                                ? 'border-[#ffb703] bg-[#52b788]'
                                : 'border-[#a8e6ff]/50 bg-[#070d1f]'
                        }`}
                    />
                                        <div>
                                            <p className={found ? 'text-[#52b788] line-through' : 'text-white'}>
                                                {item.name}
                                            </p>
                                            {!found && <p className="text-xs text-[#a8e6ff]/80">{item.hint}</p>}
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>

            <button
                type="button"
                onClick={() => {
                    playBeep('click');
                    setOpen((prev) => !prev);
                }}
                className={`pixel-btn ml-auto flex items-center gap-2 px-3 py-2.5 text-[10px] ${
                    isQuestComplete ? 'bg-[#2d6a4f] text-[#ffe169]' : 'bg-[#162447] text-[#f4f7fb]'
                }`}
            >
                <span>{isQuestComplete ? '★ COFRE LISTO' : 'OBJETOS'}</span>
                <span className="text-[#ffb703]">
          {foundIds.length}/{totalItems}
        </span>
            </button>
        </div>
    );
}