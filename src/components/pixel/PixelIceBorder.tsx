export function PixelIceBorder() {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none relative z-10 flex w-full justify-center overflow-hidden bg-[#4a0a12] select-none"
        >
            {Array.from({ length: 14 }).map((_, idx) => (
                <svg
                    key={idx}
                    viewBox="0 0 160 72"
                    className="pixel-art h-[72px] w-[160px] shrink-0 sm:h-[86px] sm:w-[192px]"
                    shapeRendering="crispEdges"
                >
                    {/* Fondo superior igual a la nieve baja de la Plaza (#a8e6ff) */}
                    <rect x="0" y="0" width="160" height="12" fill="#a8e6ff" />
                    {/* Fondo inferior igual a la Escena 4 (#070d1f) */}
                    <rect x="0" y="12" width="160" height="60" fill="#4a0a12" />

                    {/* Cornisa de nieve y hielo compacto */}
                    <path
                        d="M0 0 H160 V14 H146 V18 H128 V14 H102 V19 H76 V15 H48 V18 H22 V14 H0 Z"
                        fill="#d9f0ff"
                    />
                    <rect x="0" y="0" width="160" height="6" fill="#f4f7fb" />

                    {/* Borde glaciar azul profundo (contorno de picos y estalactitas) */}
                    <path
                        d="M0 12 H160 V18 H154 V28 H150 V38 H146 V26 H142 V18 H134 V24 H130 V32 H126 V22 H120 V18 H110 V30 H106 V46 H102 V56 H98 V44 H94 V28 H88 V18 H78 V24 H74 V34 H70 V24 H64 V18 H54 V28 H50 V42 H46 V50 H42 V38 H38 V26 H32 V18 H22 V26 H18 V36 H14 V24 H8 V18 H0 Z"
                        fill="#1f5d8f"
                    />

                    {/* Cuerpo principal de las estalactitas en cian hielo */}
                    <path
                        d="M0 12 H160 V16 H152 V26 H148 V35 H146 V24 H142 V16 H132 V22 H129 V29 H127 V20 H120 V16 H108 V28 H104 V44 H101 V52 H99 V42 H95 V26 H88 V16 H76 V22 H73 V31 H71 V22 H64 V16 H52 V26 H48 V39 H45 V46 H43 V36 H39 V24 H32 V16 H20 V24 H17 V33 H15 V22 H8 V16 H0 Z"
                        fill="#5ec2f0"
                    />

                    {/* Capa intermedia brillante */}
                    <path
                        d="M14 14 H18 V26 H16 V20 H14 Z
               M42 14 H48 V36 H45 V42 H44 V32 H42 Z
               M70 14 H74 V26 H72 V20 H70 Z
               M98 14 H104 V42 H101 V48 H100 V36 H98 Z
               M126 14 H130 V24 H128 V18 H126 Z
               M146 14 H150 V30 H148 V22 H146 Z"
                        fill="#a8e6ff"
                    />

                    {/* Destellos blancos filosos en los picos de hielo */}
                    <rect x="15" y="16" width="2" height="8" fill="#ffffff" />
                    <rect x="44" y="16" width="2" height="16" fill="#ffffff" />
                    <rect x="45" y="34" width="1" height="6" fill="#f4f7fb" />
                    <rect x="72" y="16" width="2" height="8" fill="#ffffff" />
                    <rect x="100" y="16" width="2" height="20" fill="#ffffff" />
                    <rect x="101" y="38" width="1" height="8" fill="#f4f7fb" />
                    <rect x="128" y="16" width="1" height="8" fill="#ffffff" />
                    <rect x="148" y="16" width="2" height="12" fill="#ffffff" />

                    {/* Picos de cristal pequeños cayendo periódicamente */}
                    <rect
                        x="44"
                        y="48"
                        width="2"
                        height="3"
                        fill="#a8e6ff"
                        style={{
                            animation: 'icicle-drop 3.4s steps(6, end) infinite',
                            animationDelay: `${(idx % 3) * 0.9}s`,
                        }}
                    />
                    <rect
                        x="100"
                        y="54"
                        width="2"
                        height="3"
                        fill="#f4f7fb"
                        style={{
                            animation: 'icicle-drop 4.1s steps(6, end) infinite',
                            animationDelay: `${((idx + 1) % 3) * 1.1}s`,
                        }}
                    />
                </svg>
            ))}
        </div>
    );
}