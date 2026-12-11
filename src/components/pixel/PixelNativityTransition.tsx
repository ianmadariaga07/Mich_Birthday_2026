export function PixelNativityTransition() {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none relative z-10 w-full overflow-hidden select-none"
        >
            {/* Zona superior sobre el tapete rojo: Nacimiento + Juguetes completos (cero recorte) */}
            <div className="w-full pt-4">
                <svg
                    viewBox="0 0 640 124"
                    className="pixel-art mx-auto block h-auto w-full max-w-6xl"
                    shapeRendering="crispEdges"
                >
                    {/* Base de musgo y aserrín del Nacimiento (centro) */}
                    <path
                        d="M174 124 V112 H198 V106 H238 V102 H402 V106 H442 V112 H466 V124 Z"
                        fill="#1b4332"
                    />
                    <path
                        d="M184 124 V116 H216 V110 H252 V106 H388 V110 H424 V116 H456 V124 Z"
                        fill="#2d6a4f"
                    />
                    {/* Caminito dorado de aserrín */}
                    <path d="M294 124 V114 H304 V108 H336 V114 H346 V124 Z" fill="#d4a373" />
                    <rect x="304" y="112" width="32" height="6" fill="#e9c46a" />

                    {/* Estrella de Belén + haz de luz completo */}
                    <g style={{ animation: 'warm-glow 2.4s ease-in-out infinite' }}>
                        <path d="M314 28 H326 L356 114 H284 Z" fill="#ffe169" opacity="0.14" />
                        <path d="M317 28 H323 L340 114 H300 Z" fill="#fff3b0" opacity="0.18" />
                    </g>
                    <g style={{ animation: 'bulb-blink 1.8s steps(2, end) infinite' }}>
                        <rect x="319" y="4" width="2" height="24" fill="#ffb703" />
                        <rect x="307" y="15" width="26" height="2" fill="#ffb703" />
                        <rect x="315" y="11" width="10" height="10" fill="#ffe169" />
                        <rect x="318" y="14" width="4" height="4" fill="#ffffff" />
                    </g>

                    {/* Pesebre rústico de madera y techo de paja completo */}
                    <g>
                        <rect x="266" y="56" width="108" height="56" fill="#1a0c08" />
                        <rect x="264" y="54" width="8" height="60" fill="#5c2c1b" />
                        <rect x="266" y="54" width="3" height="60" fill="#7c4223" />
                        <rect x="368" y="54" width="8" height="60" fill="#5c2c1b" />
                        <rect x="370" y="54" width="3" height="60" fill="#7c4223" />
                        {/* Techo a dos aguas de paja */}
                        <path d="M250 60 V52 H266 V44 H286 V36 H354 V44 H374 V52 H390 V60 Z" fill="#24130d" />
                        <path d="M254 58 V53 H270 V46 H288 V38 H352 V46 H370 V53 H386 V58 Z" fill="#b07d3b" />
                        <path d="M270 46 H370 V52 H270 Z" fill="#d4a373" />
                        <rect x="288" y="38" width="64" height="6" fill="#e9c46a" />
                        {[260, 276, 294, 314, 336, 356, 376].map((sx) => (
                            <rect key={sx} x={sx} y="58" width="3" height="4" fill="#e9c46a" />
                        ))}

                        {/* José */}
                        <rect x="282" y="72" width="12" height="10" fill="#5c2c1b" />
                        <rect x="284" y="74" width="8" height="8" fill="#ffd6ba" />
                        <rect x="285" y="77" width="2" height="2" fill="#1a0c08" />
                        <rect x="289" y="77" width="2" height="2" fill="#1a0c08" />
                        <rect x="280" y="82" width="16" height="28" fill="#6b3420" />
                        <rect x="283" y="82" width="10" height="28" fill="#8f4b2f" />
                        <rect x="276" y="72" width="2" height="38" fill="#c68b59" />
                        <rect x="276" y="70" width="5" height="2" fill="#c68b59" />

                        {/* María */}
                        <rect x="344" y="74" width="14" height="10" fill="#1d4e89" />
                        <rect x="347" y="76" width="8" height="8" fill="#ffd6ba" />
                        <rect x="348" y="79" width="2" height="2" fill="#1a0c08" />
                        <rect x="352" y="79" width="2" height="2" fill="#1a0c08" />
                        <rect x="342" y="84" width="18" height="26" fill="#2176ae" />
                        <rect x="346" y="84" width="10" height="26" fill="#f4f7fb" />
                        <rect x="343" y="84" width="4" height="24" fill="#4cc9f0" opacity="0.6" />

                        {/* Niño Jesús en su cunita */}
                        <rect x="315" y="88" width="10" height="3" fill="#ffe169" />
                        <rect x="308" y="100" width="24" height="9" fill="#5c2c1b" />
                        <rect x="310" y="98" width="20" height="4" fill="#e9c46a" />
                        <rect x="314" y="93" width="12" height="7" fill="#f4f7fb" />
                        <rect x="316" y="92" width="6" height="5" fill="#ffd6ba" />
                        <rect x="310" y="106" width="4" height="4" fill="#4a2518" />
                        <rect x="326" y="106" width="4" height="4" fill="#4a2518" />
                    </g>

                    {/* Burrito (izquierda) y borreguitos (derecha) */}
                    <g>
                        <rect x="220" y="94" width="22" height="14" fill="#1a0c08" />
                        <rect x="222" y="96" width="18" height="10" fill="#6c757d" />
                        <rect x="236" y="88" width="10" height="10" fill="#6c757d" />
                        <rect x="237" y="83" width="3" height="6" fill="#495057" />
                        <rect x="242" y="83" width="3" height="6" fill="#495057" />
                        <rect x="242" y="91" width="2" height="2" fill="#070d1f" />
                        <rect x="223" y="106" width="3" height="8" fill="#495057" />
                        <rect x="235" y="106" width="3" height="8" fill="#495057" />
                    </g>
                    <g>
                        <rect x="394" y="98" width="18" height="12" fill="#1a0c08" />
                        <rect x="396" y="99" width="14" height="10" fill="#f4f7fb" />
                        <rect x="392" y="100" width="6" height="6" fill="#2b1710" />
                        <rect x="393" y="101" width="2" height="2" fill="#ffffff" />
                        <rect x="398" y="109" width="2" height="5" fill="#2b1710" />
                        <rect x="406" y="109" width="2" height="5" fill="#2b1710" />
                    </g>
                    <g>
                        <rect x="422" y="104" width="14" height="10" fill="#1a0c08" />
                        <rect x="424" y="105" width="10" height="8" fill="#f4f7fb" />
                        <rect x="420" y="106" width="5" height="5" fill="#2b1710" />
                        <rect x="425" y="113" width="2" height="4" fill="#2b1710" />
                        <rect x="431" y="113" width="2" height="4" fill="#2b1710" />
                    </g>

                    {/* Juguetes de Santa (izquierda): Tren + Osito + Regalo */}
                    <g>
                        <rect x="44" y="82" width="4" height="4" fill="#f4f7fb" opacity="0.7" />
                        <rect x="48" y="76" width="5" height="4" fill="#d9f0ff" opacity="0.5" />
                        <rect x="36" y="94" width="28" height="24" fill="#120705" />
                        <rect x="38" y="100" width="24" height="16" fill="#d62828" />
                        <rect x="42" y="88" width="8" height="12" fill="#1b263b" />
                        <rect x="40" y="88" width="12" height="3" fill="#ffb703" />
                        <rect x="52" y="92" width="12" height="10" fill="#2d6a4f" />
                        <rect x="55" y="95" width="6" height="5" fill="#ffe169" />
                        <rect x="40" y="114" width="8" height="8" fill="#120705" />
                        <rect x="42" y="116" width="4" height="4" fill="#ffb703" />
                        <rect x="54" y="114" width="8" height="8" fill="#120705" />
                        <rect x="56" y="116" width="4" height="4" fill="#ffb703" />
                        <rect x="64" y="110" width="6" height="3" fill="#ffb703" />
                        <rect x="70" y="102" width="24" height="16" fill="#120705" />
                        <rect x="72" y="104" width="20" height="12" fill="#219ebc" />
                        <rect x="76" y="94" width="12" height="10" fill="#ffb703" />
                        <rect x="81" y="94" width="2" height="10" fill="#d62828" />
                        <rect x="74" y="114" width="6" height="8" fill="#120705" />
                        <rect x="76" y="116" width="2" height="4" fill="#ffb703" />
                        <rect x="84" y="114" width="6" height="8" fill="#120705" />
                        <rect x="86" y="116" width="2" height="4" fill="#ffb703" />
                    </g>
                    <g>
                        <rect x="108" y="92" width="6" height="6" fill="#5c2c1b" />
                        <rect x="122" y="92" width="6" height="6" fill="#5c2c1b" />
                        <rect x="110" y="94" width="16" height="14" fill="#8f4b2f" />
                        <rect x="114" y="100" width="8" height="6" fill="#d4a373" />
                        <rect x="113" y="98" width="2" height="2" fill="#120705" />
                        <rect x="121" y="98" width="2" height="2" fill="#120705" />
                        <rect x="117" y="101" width="2" height="2" fill="#120705" />
                        <rect x="114" y="108" width="8" height="3" fill="#d62828" />
                        <rect x="108" y="110" width="20" height="14" fill="#8f4b2f" />
                        <rect x="113" y="113" width="10" height="9" fill="#d4a373" />
                    </g>
                    <g>
                        <rect x="138" y="98" width="26" height="26" fill="#120705" />
                        <rect x="140" y="100" width="22" height="22" fill="#2d6a4f" />
                        <rect x="149" y="100" width="4" height="22" fill="#ffb703" />
                        <rect x="140" y="109" width="22" height="4" fill="#ffb703" />
                        <rect x="144" y="94" width="6" height="4" fill="#ffb703" />
                        <rect x="152" y="94" width="6" height="4" fill="#ffb703" />
                    </g>

                    {/* Juguetes de Santa (derecha): Caballito + Robot + Regalos + Tambor */}
                    <g>
                        <path d="M478 120 H520 V124 H478 Z" fill="#8f4b2f" />
                        <rect x="474" y="117" width="5" height="4" fill="#8f4b2f" />
                        <rect x="519" y="117" width="5" height="4" fill="#8f4b2f" />
                        <rect x="486" y="108" width="4" height="12" fill="#c68b59" />
                        <rect x="508" y="108" width="4" height="12" fill="#c68b59" />
                        <rect x="484" y="98" width="30" height="12" fill="#c68b59" />
                        <rect x="494" y="96" width="10" height="5" fill="#d62828" />
                        <rect x="480" y="86" width="10" height="14" fill="#c68b59" />
                        <rect x="474" y="86" width="12" height="8" fill="#c68b59" />
                        <rect x="478" y="88" width="2" height="2" fill="#120705" />
                        <rect x="487" y="84" width="4" height="12" fill="#5c2c1b" />
                    </g>
                    <g>
                        <rect x="542" y="84" width="2" height="6" fill="#ffb703" />
                        <rect x="541" y="82" width="4" height="3" fill="#ff4d6d" />
                        <rect x="534" y="90" width="18" height="12" fill="#120705" />
                        <rect x="536" y="92" width="14" height="8" fill="#4cc9f0" />
                        <rect x="538" y="94" width="3" height="3" fill="#ffe169" />
                        <rect x="545" y="94" width="3" height="3" fill="#ffe169" />
                        <rect x="532" y="102" width="22" height="14" fill="#120705" />
                        <rect x="534" y="104" width="18" height="10" fill="#219ebc" />
                        <rect x="538" y="107" width="4" height="4" fill="#ff4d6d" />
                        <rect x="544" y="107" width="4" height="4" fill="#ffe169" />
                        <rect x="536" y="116" width="5" height="8" fill="#495057" />
                        <rect x="545" y="116" width="5" height="8" fill="#495057" />
                    </g>
                    <g>
                        <rect x="568" y="98" width="28" height="26" fill="#120705" />
                        <rect x="570" y="100" width="24" height="22" fill="#d62828" />
                        <rect x="580" y="100" width="4" height="22" fill="#ffe169" />
                        <rect x="570" y="109" width="24" height="4" fill="#ffe169" />
                        <rect x="574" y="82" width="16" height="16" fill="#120705" />
                        <rect x="576" y="84" width="12" height="12" fill="#7209b7" />
                        <rect x="581" y="84" width="2" height="12" fill="#f4f7fb" />
                        <rect x="576" y="89" width="12" height="2" fill="#f4f7fb" />
                        <rect x="578" y="79" width="8" height="3" fill="#f4f7fb" />
                        <rect x="602" y="106" width="20" height="18" fill="#120705" />
                        <rect x="604" y="108" width="16" height="14" fill="#ffb703" />
                        <rect x="604" y="112" width="16" height="6" fill="#d62828" />
                        <rect x="606" y="114" width="3" height="2" fill="#f4f7fb" />
                        <rect x="615" y="114" width="3" height="2" fill="#f4f7fb" />
                    </g>
                </svg>
            </div>

            {/* Cenefa bordada continua de lado a lado + flecos dorados cayendo al Footer */}
            <div className="h-1.5 w-full bg-[#ffb703]" />
            <div className="h-2 w-full bg-[#2d6a4f]" />
            <div className="h-1.5 w-full bg-[#ffb703]" />
            <div className="flex h-6 w-full justify-center overflow-hidden bg-[#090d1c]">
                {Array.from({ length: 18 }).map((_, tile) => (
                    <svg
                        key={tile}
                        viewBox="0 0 120 20"
                        className="pixel-art h-5 w-[120px] shrink-0"
                        shapeRendering="crispEdges"
                    >
                        {Array.from({ length: 12 }).map((__, i) => (
                            <rect
                                key={i}
                                x={i * 10 + 2}
                                y="0"
                                width="4"
                                height={i % 2 === 0 ? 14 : 9}
                                fill="#e09f1f"
                                opacity="0.9"
                            />
                        ))}
                    </svg>
                ))}
            </div>
        </div>
    );
}