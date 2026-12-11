interface PixelCabinBorderProps {
    variant: 'roof' | 'floor';
}

export function PixelCabinBorder({ variant }: PixelCabinBorderProps) {
    const isRoof = variant === 'roof';

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none relative z-10 flex w-full justify-center overflow-hidden select-none"
            style={{
                backgroundColor: isRoof ? '#24130d' : '#0b132b',
            }}
        >
            {Array.from({ length: 14 }).map((_, idx) => (
                <svg
                    key={idx}
                    viewBox="0 0 160 52"
                    className="pixel-art h-[52px] w-[160px] shrink-0 sm:h-[64px] sm:w-[196px]"
                    shapeRendering="crispEdges"
                >
                    {isRoof ? (
                        <>
                            {/* Fondo superior igual a la nieve de la Escena 1 (#a8e6ff) */}
                            <rect x="0" y="0" width="160" height="20" fill="#a8e6ff" />
                            {/* Fondo inferior igual a la pared de la Cabaña (#24130d) */}
                            <rect x="0" y="20" width="160" height="32" fill="#24130d" />

                            {/* Nieve acumulada encima del tejado de troncos */}
                            <path
                                d="M0 10 H18 V7 H46 V10 H72 V6 H104 V10 H134 V7 H160 V20 H0 Z"
                                fill="#d9f0ff"
                            />
                            <path
                                d="M6 10 H18 V8 H44 V11 H74 V7 H102 V11 H136 V8 H156 V15 H6 Z"
                                fill="#f4f7fb"
                            />

                            {/* Hilera superior de troncos horizontales (techo de cabaña) */}
                            <rect x="0" y="14" width="160" height="14" fill="#120705" />
                            <rect x="0" y="16" width="160" height="10" fill="#6b3420" />
                            <rect x="0" y="16" width="160" height="3" fill="#8f4b2f" />
                            <rect x="0" y="23" width="160" height="3" fill="#421d11" />
                            {/* Vetas de madera */}
                            <rect x="12" y="19" width="22" height="2" fill="#522617" />
                            <rect x="64" y="20" width="28" height="2" fill="#522617" />
                            <rect x="118" y="18" width="20" height="2" fill="#522617" />

                            {/* Segunda hilera de troncos (viga principal del techo) */}
                            <rect x="0" y="28" width="160" height="14" fill="#120705" />
                            <rect x="0" y="30" width="160" height="10" fill="#5c2c1b" />
                            <rect x="0" y="30" width="160" height="3" fill="#7c4223" />
                            <rect x="0" y="37" width="160" height="3" fill="#32150c" />
                            <rect x="28" y="33" width="26" height="2" fill="#421d11" />
                            <rect x="96" y="34" width="24" height="2" fill="#421d11" />

                            {/* Puntas redondas de troncos transversales (anillos de madera estilo cabaña) */}
                            {[20, 100].map((lx) => (
                                <g key={lx}>
                                    {/* Tronco sobresaliendo arriba */}
                                    <rect x={lx - 8} y="15" width="16" height="12" fill="#120705" />
                                    <rect x={lx - 6} y="17" width="12" height="8" fill="#c68b59" />
                                    <rect x={lx - 4} y="19" width="8" height="4" fill="#8f4b2f" />
                                    <rect x={lx - 2} y="20" width="4" height="2" fill="#5c2c1b" />
                                    {/* Copito de nieve encima del tronco */}
                                    <rect x={lx - 6} y="13" width="12" height="3" fill="#f4f7fb" />
                                </g>
                            ))}

                            {[60, 140].map((lx) => (
                                <g key={`low-${lx}`}>
                                    {/* Tronco sobresaliendo en la segunda viga */}
                                    <rect x={lx - 8} y="29" width="16" height="12" fill="#120705" />
                                    <rect x={lx - 6} y="31" width="12" height="8" fill="#b87b4b" />
                                    <rect x={lx - 4} y="33" width="8" height="4" fill="#7c4223" />
                                    <rect x={lx - 2} y="34" width="4" height="2" fill="#4a2518" />
                                </g>
                            ))}

                            {/* Carámbanos de hielo colgando del alero + sombra suave hacia la cabaña */}
                            <rect x="0" y="42" width="160" height="4" fill="#140906" opacity="0.6" />
                            <rect x="8" y="41" width="3" height="6" fill="#a8e6ff" />
                            <rect x="9" y="47" width="2" height="3" fill="#d9f0ff" />
                            <rect x="42" y="41" width="3" height="5" fill="#d9f0ff" />
                            <rect x="84" y="41" width="3" height="7" fill="#a8e6ff" />
                            <rect x="85" y="48" width="2" height="3" fill="#f4f7fb" />
                            <rect x="124" y="41" width="3" height="5" fill="#d9f0ff" />
                        </>
                    ) : (
                        <>
                            {/* Fondo superior igual a la Cabaña (#24130d) */}
                            <rect x="0" y="0" width="160" height="24" fill="#24130d" />
                            {/* Fondo inferior igual al cielo de la Plaza del Árbol (#0b132b) */}
                            <rect x="0" y="24" width="160" height="28" fill="#0b132b" />

                            {/* Zócalo superior de madera interior */}
                            <rect x="0" y="4" width="160" height="14" fill="#120705" />
                            <rect x="0" y="6" width="160" height="10" fill="#5c2c1b" />
                            <rect x="0" y="6" width="160" height="3" fill="#7c4223" />
                            <rect x="0" y="13" width="160" height="3" fill="#32150c" />
                            <rect x="16" y="9" width="26" height="2" fill="#421d11" />
                            <rect x="88" y="10" width="28" height="2" fill="#421d11" />

                            {/* Viga de cimentación inferior de troncos gruesos */}
                            <rect x="0" y="18" width="160" height="15" fill="#120705" />
                            <rect x="0" y="20" width="160" height="11" fill="#4a2518" />
                            <rect x="0" y="20" width="160" height="3" fill="#6b3420" />
                            <rect x="0" y="28" width="160" height="3" fill="#241009" />
                            <rect x="44" y="24" width="24" height="2" fill="#32150c" />
                            <rect x="116" y="23" width="24" height="2" fill="#32150c" />

                            {/* Puntas redondas de troncos en la base */}
                            {[36, 116].map((lx) => (
                                <g key={`base-${lx}`}>
                                    <rect x={lx - 8} y="19" width="16" height="13" fill="#120705" />
                                    <rect x={lx - 6} y="21" width="12" height="9" fill="#b87b4b" />
                                    <rect x={lx - 4} y="23" width="8" height="5" fill="#7c4223" />
                                    <rect x={lx - 2} y="24" width="4" height="3" fill="#4a2518" />
                                </g>
                            ))}

                            {/* Borde de escarcha y carámbanos colgando hacia el cielo nocturno de la Escena 3 */}
                            <path
                                d="M0 33 H26 V36 H54 V33 H92 V37 H126 V33 H160 V38 H144 V36 H112 V39 H84 V36 H44 V38 H16 V36 H0 Z"
                                fill="#a8e6ff"
                                opacity="0.7"
                            />
                            <rect x="14" y="36" width="3" height="8" fill="#d9f0ff" />
                            <rect x="15" y="44" width="2" height="4" fill="#a8e6ff" />
                            <rect x="68" y="36" width="3" height="6" fill="#a8e6ff" />
                            <rect x="102" y="37" width="3" height="9" fill="#f4f7fb" />
                            <rect x="103" y="46" width="2" height="4" fill="#a8e6ff" />
                            <rect x="142" y="36" width="3" height="6" fill="#d9f0ff" />
                        </>
                    )}
                </svg>
            ))}
        </div>
    );
}