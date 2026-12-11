import { useState } from 'react';
import type { FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BIRTHDAY_CONFIG, GIFT_COUPONS, TREE_ORBS } from '../../data/michData';
import { useQuest } from '../../context/QuestContext';
import { PixelTree } from '../pixel/PixelTree';
import { PixelPlazaStage } from '../pixel/PixelPlazaStage';
import { PixelIceBorder } from '../pixel/PixelIceBorder';

const WISH_STORAGE_KEY = 'mich_level22_wish_v1';
const WISH_PASSWORD = 'MICHIAN2027';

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

/** Genera y descarga un boleto VIP retro en PNG usando Canvas nativo */
function downloadVipPassPng(wishText: string | null) {
    const canvas = document.createElement('canvas');
    canvas.width = 960;
    canvas.height = 560;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#0b132b';
    ctx.fillRect(0, 0, 960, 560);
    ctx.strokeStyle = '#ffb703';
    ctx.lineWidth = 10;
    ctx.strokeRect(18, 18, 924, 524);
    ctx.strokeStyle = '#d62828';
    ctx.lineWidth = 4;
    ctx.strokeRect(32, 32, 896, 496);

    ctx.fillStyle = '#8c1d24';
    ctx.fillRect(36, 36, 888, 92);
    ctx.fillStyle = '#ffe169';
    ctx.font = 'bold 28px monospace';
    ctx.fillText('★ PASE VIP DE CUMPLEAÑOS — NIVEL 22 ★', 64, 84);
    ctx.fillStyle = '#f4f7fb';
    ctx.font = '18px monospace';
    ctx.fillText(
        `TITULAR: ${BIRTHDAY_CONFIG.nickname.toUpperCase()}   |   11 DIC 2026 • ${BIRTHDAY_CONFIG.birthTimeLabel}`,
        64,
        114,
    );

    let y = 174;
    GIFT_COUPONS.forEach((gift, idx) => {
        ctx.fillStyle = '#162447';
        ctx.fillRect(56, y - 30, 848, 86);
        ctx.strokeStyle = '#ffb703';
        ctx.lineWidth = 3;
        ctx.strokeRect(56, y - 30, 848, 86);

        ctx.fillStyle = '#ffb703';
        ctx.font = 'bold 16px monospace';
        ctx.fillText(`0${idx + 1}. ${gift.code}`, 78, y - 4);

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 22px monospace';
        ctx.fillText(gift.title, 78, y + 24);

        ctx.fillStyle = '#a8e6ff';
        ctx.font = '15px monospace';
        ctx.fillText(gift.detail.slice(0, 76), 78, y + 46);
        y += 102;
    });

    ctx.fillStyle = '#ffe169';
    ctx.font = 'bold 16px monospace';
    const wishLine = wishText
        ? `★ DESEO DEL ÁRBOL: "${wishText.slice(0, 62)}"`
        : '★ VÁLIDO TODO EL AÑO DEL NIVEL 22 • SIN FECHA DE EXPIRACIÓN';
    ctx.fillText(wishLine, 56, 496);

    for (let i = 0; i < 34; i++) {
        ctx.fillStyle = i % 3 === 0 ? '#ffb703' : '#f4f7fb';
        const w = (i * 7) % 3 === 0 ? 4 : 2;
        ctx.fillRect(720 + i * 6, 466, w, 38);
    }

    const link = document.createElement('a');
    link.download = 'Pase-VIP-Mich-Nivel-22.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
}

export function TreePlaza() {
    const { playBeep, triggerAchievement } = useQuest();
    const [selectedOrbId, setSelectedOrbId] = useState<string>(TREE_ORBS[0].id);
    const [openedGifts, setOpenedGifts] = useState<string[]>([]);
    const [starClicks, setStarClicks] = useState(0);
    const [showFireworks, setShowFireworks] = useState(false);
    const [missingPhotos, setMissingPhotos] = useState<Record<string, boolean>>({});

    // Lightbox para ver grande la Polaroid
    const [zoomedPhoto, setZoomedPhoto] = useState<{ src: string; caption: string } | null>(null);

    // Deseo colgado en el árbol (protegido con clave secreta MICHIAN2027)
    const [userWish, setUserWish] = useState<string | null>(() => {
        try {
            return window.localStorage.getItem(WISH_STORAGE_KEY);
        } catch {
            return null;
        }
    });
    const [wishModalOpen, setWishModalOpen] = useState(false);
    const [wishDraft, setWishDraft] = useState(userWish ?? '');
    const [wishUnlocked, setWishUnlocked] = useState(false);
    const [passwordInput, setPasswordInput] = useState('');
    const [passwordError, setPasswordError] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    // Pase VIP al abrir los 3 regalos
    const [vipModalOpen, setVipModalOpen] = useState(false);

    const isWishSelected = selectedOrbId === 'orb-wish' && Boolean(userWish);
    const selectedOrb = TREE_ORBS.find((o) => o.id === selectedOrbId) ?? TREE_ORBS[0];
    const allGiftsOpened = openedGifts.length === GIFT_COUPONS.length;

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

    const closeWishModal = () => {
        setWishModalOpen(false);
        setWishUnlocked(false);
        setPasswordInput('');
        setPasswordError(false);
        setShowPassword(false);
    };

    const handleUnlockWish = (e: FormEvent) => {
        e.preventDefault();
        if (passwordInput.trim().toUpperCase() === WISH_PASSWORD) {
            setWishUnlocked(true);
            setPasswordError(false);
            setPasswordInput('');
            setWishDraft(userWish ?? '');
            playBeep('unlock');
            triggerAchievement('★ CLAVE ACEPTADA ★', 'Bienvenida, Mich. Ya puedes escribir tu deseo.');
        } else {
            setPasswordError(true);
            playBeep('click');
        }
    };

    const handleSaveWish = (e: FormEvent) => {
        e.preventDefault();
        if (!wishUnlocked) return;
        const trimmed = wishDraft.trim();
        if (!trimmed) return;
        setUserWish(trimmed);
        try {
            window.localStorage.setItem(WISH_STORAGE_KEY, trimmed);
        } catch {
            // Silencioso si storage no está disponible
        }
        closeWishModal();
        setSelectedOrbId('orb-wish');
        playBeep('unlock');
        setShowFireworks(true);
        window.setTimeout(() => setShowFireworks(false), 1400);
        triggerAchievement('★ DESEO COLGADO EN EL ÁRBOL ★', 'Tu 7ª esfera dorada ya brilla en el árbol.');
    };

    const handleClearWish = () => {
        if (!wishUnlocked) return;
        setUserWish(null);
        setWishDraft('');
        try {
            window.localStorage.removeItem(WISH_STORAGE_KEY);
        } catch {
            // Silencioso
        }
        if (selectedOrbId === 'orb-wish') {
            setSelectedOrbId(TREE_ORBS[0].id);
        }
        closeWishModal();
        playBeep('click');
    };

    const toggleGift = (id: string, title: string) => {
        if (!openedGifts.includes(id)) {
            const next = [...openedGifts, id];
            setOpenedGifts(next);
            const completedAll = next.length === GIFT_COUPONS.length;
            playBeep(completedAll ? 'unlock' : 'coin');
            triggerAchievement(
                completedAll ? '★ TODOS LOS REGALOS ABIERTOS ★' : 'REGALO ABIERTO',
                completedAll ? '¡Desbloqueaste tu Pase VIP del Nivel 22!' : title,
            );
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
                            Toca las esferas para revelar Polaroids, cuelga tu deseo en el árbol, abre tus regalos y cuidado con quién se asoma a la derecha.
                        </p>
                    </div>

                    {/* Árbol protagonista centrado + botón protegido para colgar deseo */}
                    <div className="relative mx-auto my-2 flex flex-col items-center">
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
                            userWish={userWish}
                        />

                        <button
                            type="button"
                            onClick={() => {
                                playBeep('click');
                                setWishModalOpen(true);
                            }}
                            className="pixel-btn mt-4 bg-[#e09f1f] px-4 py-2.5 text-[9px] text-[#070d1f] sm:text-[10px]"
                        >
                            {userWish ? '🔒 EDITAR MI DESEO COLGADO' : '🔒 COLGAR MI DESEO DEL NIVEL 22'}
                        </button>
                    </div>

                    {/* Panel de esfera seleccionada + Polaroid animada */}
                    <div className="mx-auto mt-6 max-w-4xl space-y-6">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={isWishSelected ? 'orb-wish' : selectedOrb.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.2 }}
                                className="pixel-box p-5 sm:p-6"
                            >
                                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#273763] pb-3">
                                    <div className="flex items-center gap-3">
                    <span
                        className="inline-block h-4 w-4 shrink-0 border-2 border-white"
                        style={{ backgroundColor: isWishSelected ? '#ffe169' : selectedOrb.color }}
                    />
                                        <span className="font-(--font-arcade) text-[10px] text-[#ffb703]">
                      {isWishSelected ? '★ 7ª ESFERA • TU DESEO' : 'ESFERA + POLAROID'}
                    </span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        {TREE_ORBS.map((o) => (
                                            <button
                                                key={o.id}
                                                type="button"
                                                onClick={() => handleSelectOrb(o.id)}
                                                aria-label={`Ver esfera: ${o.title}`}
                                                style={{ backgroundColor: o.color }}
                                                className={`h-3.5 w-3.5 cursor-pointer border-2 transition-transform hover:scale-110 ${
                                                    !isWishSelected && o.id === selectedOrb.id
                                                        ? 'scale-110 border-white'
                                                        : 'border-[#070d1f] opacity-65'
                                                }`}
                                            />
                                        ))}
                                        {userWish && (
                                            <button
                                                type="button"
                                                onClick={() => handleSelectOrb('orb-wish')}
                                                aria-label="Ver esfera de deseo"
                                                className={`h-4 w-4 cursor-pointer border-2 bg-[#ffe169] text-[8px] leading-none font-bold text-[#d62828] transition-transform hover:scale-110 ${
                                                    isWishSelected ? 'scale-110 border-white' : 'border-[#070d1f]'
                                                }`}
                                            >
                                                ★
                                            </button>
                                        )}
                                    </div>
                                </div>

                                {isWishSelected ? (
                                    <div className="py-2 text-center sm:text-left">
                                        <h3 className="font-(--font-arcade) text-sm text-[#ffe169] sm:text-base">
                                            Tu deseo para el Nivel 22
                                        </h3>
                                        <p className="mt-3 border-l-4 border-[#ffb703] bg-[#070d1f]/60 p-4 text-xl text-white">
                                            “{userWish}”
                                        </p>
                                        <p className="mt-2 text-xs text-[#a8e6ff]">
                                            Guardado en tu esfera dorada privada — solo tú puedes editarlo con tu clave secreta.
                                        </p>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.85, rotate: selectedOrb.tilt * 2 }}
                                            animate={{ opacity: 1, scale: 1, rotate: selectedOrb.tilt }}
                                            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                                            className="mx-auto w-44 shrink-0 sm:col-span-4 sm:w-full sm:max-w-[180px]"
                                        >
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    if (!missingPhotos[selectedOrb.id]) {
                                                        playBeep('click');
                                                        setZoomedPhoto({
                                                            src: selectedOrb.photo,
                                                            caption: selectedOrb.polaroidCaption,
                                                        });
                                                    }
                                                }}
                                                className="group relative block w-full cursor-pointer border-2 border-[#070d1f] bg-[#f7f4eb] p-2 pb-7 text-left shadow-[6px_6px_0_rgba(7,13,31,0.85)] transition-transform hover:scale-105"
                                            >
                        <span
                            aria-hidden="true"
                            className="absolute -top-2.5 left-1/2 block h-4 w-12 -translate-x-1/2 border border-[#d4a373]/70 bg-[#ffe8a3]/85"
                        />
                                                <div className="aspect-square w-full overflow-hidden border border-[#070d1f]/20 bg-[#162447]">
                                                    {!missingPhotos[selectedOrb.id] ? (
                                                        <img
                                                            src={selectedOrb.photo}
                                                            alt={selectedOrb.title}
                                                            loading="lazy"
                                                            decoding="async"
                                                            onError={() =>
                                                                setMissingPhotos((prev) => ({ ...prev, [selectedOrb.id]: true }))
                                                            }
                                                            className="h-full w-full object-cover"
                                                        />
                                                    ) : (
                                                        <div className="flex h-full w-full flex-col items-center justify-center p-2 text-center text-[11px] text-[#a8e6ff]">
                              <span className="font-(--font-arcade) text-[8px] text-[#ffb703]">
                                POLAROID
                              </span>
                                                            <span className="mt-1 break-all text-[10px]">
                                public{selectedOrb.photo}
                              </span>
                                                        </div>
                                                    )}
                                                </div>
                                                <p className="mt-2 text-center text-xs font-semibold text-[#24130d]">
                                                    {selectedOrb.polaroidCaption}
                                                </p>
                                            </button>
                                        </motion.div>

                                        <div className="sm:col-span-8">
                                            <h3 className="font-(--font-arcade) text-sm leading-relaxed text-white sm:text-base">
                                                {selectedOrb.title}
                                            </h3>
                                            <p className="mt-3 text-lg leading-relaxed text-[#d9f0ff]">
                                                {selectedOrb.note}
                                            </p>
                                            {!missingPhotos[selectedOrb.id] && (
                                                <p className="mt-3 text-xs text-[#a8e6ff]/80">
                                                    ✦ Toca la Polaroid para ver la foto en grande.
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        </AnimatePresence>

                        {/* 3 Regalos de cumpleaños + Pase VIP */}
                        <div className="border-4 border-[#070d1f] bg-[#0b132b]/92 p-4 shadow-[0_6px_0_rgba(7,13,31,0.75)] sm:p-5">
                            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                                <p className="font-(--font-arcade) text-[10px] text-[#ffe169]">
                                    TUS REGALOS BAJO EL ÁRBOL ({openedGifts.length}/{GIFT_COUPONS.length} ABIERTOS)
                                </p>

                                {allGiftsOpened && (
                                    <motion.button
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        type="button"
                                        onClick={() => {
                                            playBeep('unlock');
                                            setVipModalOpen(true);
                                        }}
                                        className="pixel-btn bg-[#2d6a4f] px-3.5 py-2 text-[9px] text-[#ffe169]"
                                    >
                                        ★ VER PASE VIP NIVEL 22
                                    </motion.button>
                                )}
                            </div>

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

            {/* ==================== MODAL 1: LIGHTBOX DE POLAROID ==================== */}
            <AnimatePresence>
                {zoomedPhoto && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setZoomedPhoto(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-[2px]"
                    >
                        <motion.div
                            initial={{ scale: 0.88, rotate: -3 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0.9 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative max-w-md border-4 border-[#070d1f] bg-[#f7f4eb] p-3 pb-6 shadow-[0_12px_0_#070d1f]"
                        >
                            <img
                                src={zoomedPhoto.src}
                                alt={zoomedPhoto.caption}
                                className="max-h-[70vh] w-full object-contain"
                            />
                            <div className="mt-3 flex items-center justify-between gap-4">
                                <p className="text-base font-bold text-[#24130d]">{zoomedPhoto.caption}</p>
                                <button
                                    type="button"
                                    onClick={() => setZoomedPhoto(null)}
                                    className="border-2 border-[#070d1f] bg-[#d62828] px-3 py-1 font-(--font-arcade) text-[9px] text-white"
                                >
                                    CERRAR
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ==================== MODAL 2: DESEO PROTEGIDO CON CLAVE SECRETA ==================== */}
            <AnimatePresence>
                {wishModalOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeWishModal}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-[2px]"
                    >
                        {!wishUnlocked ? (
                            <motion.form
                                key="wish-lock"
                                initial={{ scale: 0.92, y: 12 }}
                                animate={{ scale: 1, y: 0 }}
                                exit={{ scale: 0.92 }}
                                onClick={(e) => e.stopPropagation()}
                                onSubmit={handleUnlockWish}
                                className="pixel-box w-full max-w-md p-6 text-left"
                            >
                                <div className="flex items-center gap-3">
                                    {/* Candado pixel art */}
                                    <svg
                                        viewBox="0 0 16 18"
                                        className="pixel-art h-9 w-8 shrink-0"
                                        shapeRendering="crispEdges"
                                    >
                                        <rect x="4" y="1" width="8" height="2" fill="#a8e6ff" />
                                        <rect x="3" y="3" width="2" height="5" fill="#a8e6ff" />
                                        <rect x="11" y="3" width="2" height="5" fill="#a8e6ff" />
                                        <rect x="1" y="7" width="14" height="10" fill="#070d1f" />
                                        <rect x="2" y="8" width="12" height="8" fill="#ffb703" />
                                        <rect x="2" y="8" width="12" height="2" fill="#ffe169" />
                                        <rect x="7" y="10" width="2" height="4" fill="#070d1f" />
                                    </svg>
                                    <div>
                                        <p className="font-(--font-arcade) text-[9px] text-[#ffb703]">
                                            ACCESO EXCLUSIVO DE MICH
                                        </p>
                                        <h3 className="mt-1 font-(--font-arcade) text-xs text-white sm:text-sm">
                                            CLAVE DE LA 7ª ESFERA
                                        </h3>
                                    </div>
                                </div>

                                <p className="mt-3 text-sm text-[#a8e6ff]">
                                    Solo tú puedes colgar o modificar el deseo del árbol. Ingresa la clave secreta que te di:
                                </p>

                                <div className="relative mt-4">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        autoFocus
                                        value={passwordInput}
                                        onChange={(e) => {
                                            setPasswordInput(e.target.value);
                                            if (passwordError) setPasswordError(false);
                                        }}
                                        placeholder="Escribe la clave secreta..."
                                        className={`w-full border-2 bg-[#070d1f] p-3 pr-20 font-(--font-arcade) text-xs tracking-wider text-white uppercase placeholder:font-sans placeholder:tracking-normal placeholder:normal-case placeholder:text-[#a8e6ff]/45 focus:outline-none ${
                                            passwordError
                                                ? 'border-[#ff4d6d]'
                                                : 'border-[#a8e6ff] focus:border-[#ffe169]'
                                        }`}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((prev) => !prev)}
                                        className="absolute top-1/2 right-2 -translate-y-1/2 border border-[#a8e6ff]/50 bg-[#162447] px-2 py-1 text-[10px] text-[#a8e6ff] hover:text-white"
                                    >
                                        {showPassword ? 'Ocultar' : 'Ver'}
                                    </button>
                                </div>

                                {passwordError && (
                                    <p className="mt-2 text-xs text-[#ff6b6b]">
                                        ✕ Clave incorrecta. Pídele la contraseña secreta a tu novio para desbloquearla.
                                    </p>
                                )}

                                <div className="mt-5 flex items-center justify-end gap-3">
                                    <button
                                        type="button"
                                        onClick={closeWishModal}
                                        className="border-2 border-[#a8e6ff]/60 px-3 py-2 text-xs text-[#a8e6ff] hover:text-white"
                                    >
                                        Cancelar
                                    </button>
                                    <button
                                        type="submit"
                                        className="pixel-btn bg-[#2d6a4f] px-4 py-2 text-[9px] text-[#ffe169]"
                                    >
                                        DESBLOQUEAR 🔓
                                    </button>
                                </div>
                            </motion.form>
                        ) : (
                            <motion.form
                                key="wish-editor"
                                initial={{ scale: 0.92, y: 12 }}
                                animate={{ scale: 1, y: 0 }}
                                exit={{ scale: 0.92 }}
                                onClick={(e) => e.stopPropagation()}
                                onSubmit={handleSaveWish}
                                className="pixel-box w-full max-w-md p-6 text-left"
                            >
                                <p className="font-(--font-arcade) text-[10px] text-[#74c69d]">
                                    🔓 DESBLOQUEADO • 7ª ESFERA DORADA
                                </p>
                                <h3 className="mt-2 font-(--font-arcade) text-sm text-white">
                                    PIDE UN DESEO DE CUMPLEAÑOS
                                </h3>
                                <p className="mt-2 text-sm text-[#a8e6ff]">
                                    Escríbelo aquí y quedará colgado en su propia esfera dorada dentro del Gran Árbol.
                                </p>

                                <textarea
                                    rows={3}
                                    autoFocus
                                    maxLength={160}
                                    value={wishDraft}
                                    onChange={(e) => setWishDraft(e.target.value)}
                                    placeholder="Mi deseo para mis 22 años es..."
                                    className="mt-4 w-full border-2 border-[#a8e6ff] bg-[#070d1f] p-3 text-base text-white placeholder:text-[#a8e6ff]/45 focus:border-[#ffe169] focus:outline-none"
                                />

                                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                                    {userWish ? (
                                        <button
                                            type="button"
                                            onClick={handleClearWish}
                                            className="text-xs text-[#ff6b6b] underline hover:text-white"
                                        >
                                            Quitar deseo
                                        </button>
                                    ) : (
                                        <span />
                                    )}

                                    <div className="flex items-center gap-3">
                                        <button
                                            type="button"
                                            onClick={closeWishModal}
                                            className="border-2 border-[#a8e6ff]/60 px-3 py-2 text-xs text-[#a8e6ff] hover:text-white"
                                        >
                                            Cancelar
                                        </button>
                                        <button
                                            type="submit"
                                            className="pixel-btn bg-[#d62828] px-4 py-2 text-[9px] text-white"
                                        >
                                            COLGAR EN EL ÁRBOL ★
                                        </button>
                                    </div>
                                </div>
                            </motion.form>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ==================== MODAL 3: PASE VIP NIVEL 22 DESCARGABLE ==================== */}
            <AnimatePresence>
                {vipModalOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setVipModalOpen(false)}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-[2px]"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 14 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9 }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-lg border-4 border-[#ffb703] bg-[#0b132b] p-5 text-left shadow-[0_10px_0_#070d1f] sm:p-6"
                        >
                            <div className="border-b-2 border-dashed border-[#ffb703]/70 pb-4">
                                <p className="font-(--font-arcade) text-[10px] text-[#ffe169]">
                                    ★ BOLETO OFICIAL • 3/3 REGALOS CANJEABLES ★
                                </p>
                                <h3 className="mt-2 font-(--font-arcade) text-base text-white">
                                    PASE VIP — {BIRTHDAY_CONFIG.nickname.toUpperCase()} NIVEL {BIRTHDAY_CONFIG.age}
                                </h3>
                                <p className="mt-1 text-xs text-[#a8e6ff]">
                                    Válido desde el 11 DIC 2026 ({BIRTHDAY_CONFIG.birthTimeLabel}) • Sin expiración
                                </p>
                            </div>

                            <ul className="mt-4 space-y-3">
                                {GIFT_COUPONS.map((g, i) => (
                                    <li key={g.id} className="border-2 border-[#273763] bg-[#162447] p-3">
                    <span className="font-(--font-arcade) text-[8px] text-[#ffb703]">
                      0{i + 1}. {g.code}
                    </span>
                                        <p className="mt-1 font-(--font-arcade) text-[10px] text-white">{g.title}</p>
                                        <p className="mt-1 text-sm text-[#d9f0ff]">{g.detail}</p>
                                    </li>
                                ))}
                            </ul>

                            {userWish && (
                                <p className="mt-3 border-2 border-[#ffb703]/40 bg-[#070d1f] p-2.5 text-xs text-[#ffe169]">
                                    ★ Deseo incluido: “{userWish}”
                                </p>
                            )}

                            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                                <button
                                    type="button"
                                    onClick={() => {
                                        playBeep('unlock');
                                        downloadVipPassPng(userWish);
                                        triggerAchievement('PASE VIP GUARDADO', 'Se descargó tu boleto en formato PNG.');
                                    }}
                                    className="pixel-btn bg-[#2d6a4f] px-4 py-2.5 text-[9px] text-[#ffe169]"
                                >
                                    ⬇ DESCARGAR PASE (.PNG)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setVipModalOpen(false)}
                                    className="border-2 border-[#a8e6ff]/60 px-3 py-2 text-xs text-[#a8e6ff] hover:text-white"
                                >
                                    Cerrar
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}