interface MinecraftChristmasChestProps {
    isUnlocked: boolean;
    isOpen: boolean;
    onOpen: () => void;
}

export function MinecraftChristmasChest({
                                            isUnlocked,
                                            isOpen,
                                            onOpen,
                                        }: MinecraftChristmasChestProps) {
    return (
        <button
            type="button"
            onClick={onOpen}
            disabled={!isUnlocked}
            className={`group relative mx-auto block focus:outline-none ${
                isUnlocked ? 'cursor-pointer' : 'cursor-not-allowed opacity-85'
            }`}
            aria-label={isOpen ? 'Volver a lanzar fuegos artificiales' : 'Abrir cofre navideño'}
        >
            <div
                style={{
                    animation: isUnlocked && !isOpen ? 'chest-ready 2.4s steps(2, end) infinite' : undefined,
                }}
            >
                <svg
                    viewBox="0 0 40 44"
                    className="pixel-art h-28 w-28 drop-shadow-[0_6px_0_rgba(15,4,6,0.75)] transition-transform group-hover:scale-105 sm:h-32 sm:w-32"
                    shapeRendering="crispEdges"
                >
                    {/* Sombra sobre el tapete */}
                    <rect x="5" y="39" width="30" height="3" fill="#240409" opacity="0.7" />

                    {!isOpen ? (
                        <>
                            {/* ==================== COFRE CERRADO (MINECRAFT JAVA NAVIDEÑO) ==================== */}
                            {/* Contorno exterior */}
                            <rect x="4" y="10" width="32" height="30" fill="#1b0407" />

                            {/* Tapa superior (bisel rojo más luminoso) */}
                            <rect x="6" y="12" width="28" height="10" fill="#c91f28" />
                            <rect x="6" y="12" width="28" height="2" fill="#e63946" />
                            <rect x="6" y="20" width="28" height="2" fill="#7d1118" />

                            {/* Separación oscura de la tapa */}
                            <rect x="6" y="22" width="28" height="2" fill="#1b0407" />

                            {/* Base inferior del cofre */}
                            <rect x="6" y="24" width="28" height="14" fill="#a81820" />
                            <rect x="6" y="36" width="28" height="2" fill="#6b0d12" />
                            {/* Sombreado lateral derecho estilo bloque 3D */}
                            <rect x="31" y="12" width="3" height="10" fill="#8f141b" />
                            <rect x="31" y="24" width="3" height="14" fill="#781016" />

                            {/* Listón verde esmeralda + ribete blanco (clásico textura navideña Java) */}
                            {/* Franja vertical central */}
                            <rect x="16" y="12" width="8" height="26" fill="#f4f7fb" />
                            <rect x="17" y="12" width="6" height="26" fill="#2d8a4e" />
                            <rect x="19" y="12" width="2" height="26" fill="#40b56a" />
                            {/* Franja horizontal rodeando la base */}
                            <rect x="6" y="28" width="28" height="6" fill="#f4f7fb" />
                            <rect x="6" y="29" width="28" height="4" fill="#2d8a4e" />
                            <rect x="6" y="30" width="28" height="1" fill="#40b56a" />

                            {/* Broche / cerradura dorada icónica de Minecraft */}
                            <rect x="17" y="19" width="6" height="8" fill="#1b0407" />
                            <rect x="18" y="20" width="4" height="6" fill="#ffb703" />
                            <rect x="18" y="20" width="4" height="2" fill="#fff3b0" />
                            <rect x="19" y="24" width="2" height="2" fill="#9e6208" />

                            {/* Destellos dorados si ya juntó 5/5 */}
                            {isUnlocked && (
                                <g style={{ animation: 'bulb-blink 0.9s steps(2, end) infinite' }}>
                                    <rect x="2" y="6" width="3" height="3" fill="#ffe169" />
                                    <rect x="35" y="7" width="3" height="3" fill="#ffe169" />
                                    <rect x="19" y="4" width="2" height="4" fill="#ffffff" />
                                    <rect x="18" y="5" width="4" height="2" fill="#ffffff" />
                                </g>
                            )}
                        </>
                    ) : (
                        <>
                            {/* ==================== COFRE ABIERTO CON RESPLANDOR MÁGICO ==================== */}
                            {/* Tapa levantada hacia atrás */}
                            <rect x="4" y="2" width="32" height="15" fill="#1b0407" />
                            <rect x="6" y="4" width="28" height="11" fill="#8f141b" />
                            <rect x="6" y="4" width="28" height="2" fill="#c91f28" />
                            {/* Interior de la tapa (madera rojiza + listón) */}
                            <rect x="8" y="6" width="24" height="9" fill="#590c12" />
                            <rect x="17" y="4" width="6" height="11" fill="#2d8a4e" />

                            {/* Resplandor dorado brotando del interior del cofre */}
                            <g style={{ animation: 'warm-glow 1.8s ease-in-out infinite' }}>
                                <rect x="8" y="15" width="24" height="8" fill="#ffe169" />
                                <rect x="10" y="12" width="20" height="5" fill="#fff3b0" opacity="0.85" />
                                <rect x="13" y="8" width="14" height="4" fill="#ffffff" opacity="0.6" />
                            </g>

                            {/* Base del cofre abierta */}
                            <rect x="4" y="20" width="32" height="20" fill="#1b0407" />
                            <rect x="6" y="22" width="28" height="16" fill="#a81820" />
                            <rect x="6" y="22" width="28" height="2" fill="#e63946" />
                            <rect x="6" y="36" width="28" height="2" fill="#6b0d12" />
                            <rect x="31" y="22" width="3" height="16" fill="#781016" />

                            {/* Listones verde y blanco */}
                            <rect x="16" y="22" width="8" height="16" fill="#f4f7fb" />
                            <rect x="17" y="22" width="6" height="16" fill="#2d8a4e" />
                            <rect x="6" y="28" width="28" height="6" fill="#f4f7fb" />
                            <rect x="6" y="29" width="28" height="4" fill="#2d8a4e" />

                            {/* Parte inferior del broche dorado */}
                            <rect x="17" y="22" width="6" height="5" fill="#1b0407" />
                            <rect x="18" y="22" width="4" height="4" fill="#ffb703" />

                            {/* Chispas flotando arriba del cofre */}
                            <g style={{ animation: 'ember-rise 2s steps(5, end) infinite' }}>
                                <rect x="11" y="14" width="2" height="2" fill="#ffe169" />
                                <rect x="27" y="13" width="2" height="2" fill="#ff8fa3" />
                                <rect x="19" y="10" width="2" height="2" fill="#ffffff" />
                            </g>
                        </>
                    )}
                </svg>
            </div>
        </button>
    );
}