export interface MemoryMoment {
    id: string;
    order: string;
    era: string;
    badge: string;
    title: string;
    caption: string;
    statLabel: string;
    statValue: string;
    photo: string;
    accent: 'snow' | 'amber' | 'berry' | 'pine';
}

export interface HiddenItem {
    id: 'rebel-bulb' | 'spidey-pin' | 'book-key' | 'chameleon-badge' | 'michael-charm';
    name: string;
    scene: 'header' | 'hero' | 'cabin' | 'tree' | 'letter';
    hint: string;
    foundMessage: string;
}

export const BIRTHDAY_CONFIG = {
    nickname: 'Mich',
    age: 22,
    //11 de diciembre de 2026 a las 7:34 PM (hora CDMX -06:00)
    targetISO: '2026-12-11T19:34:00-06:00',
    birthTimeLabel: '7:34 PM',
};

export const WRAPPED_MEMORIES: MemoryMoment[] = [
    {
        id: 'christmas-sweaters',
        order: '01 / 08',
        era: '30 DIC 2025',
        badge: 'SAVE POINT ANTERIOR',
        title: 'Nuestros suéteres navideños',
        caption:
            'Cerrando el año pasado entre árboles iluminados, frío de diciembre y suéteres festivos haciendo match.',
        statLabel: 'MODO',
        statValue: 'COZY 100%',
        photo: '/photos/01-sueteres-navidad.webp',
        accent: 'berry',
    },
    {
        id: 'art-expo',
        order: '02 / 08',
        era: '06 FEB 2026',
        badge: 'GALERÍA DESBLOQUEADA',
        title: 'Tarde en la expo de arte',
        caption:
            'Escaleras en espiral, luces dramáticas y uno de los collages más duros que armamos en todo el año.',
        statLabel: 'ESTILO',
        statValue: 'DURÍSIMO',
        photo: '/photos/02-expo-arte.webp',
        accent: 'snow',
    },
    {
        id: 'school-books',
        order: '03 / 08',
        era: '18 FEB 2026',
        badge: 'LOOT LITERARIO',
        title: 'Alicia, Marx y Sun Tzu',
        caption:
            'La compra de libros más improbable de la escuela: tú con Alicia en el País de las Maravillas y yo saliendo con El Capital y El Arte de la Guerra.',
        statLabel: 'BUILD',
        statValue: 'INT +99',
        photo: '/photos/03-libros-escuela.webp',
        accent: 'amber',
    },
    {
        id: 'food-dates',
        order: '04 / 08',
        era: 'MAR — MAY 2026',
        badge: 'HP RESTAURADO',
        title: 'Hamburguesas, ramen y elotes',
        caption:
            'De citas completas con ramen, pizza y hamburguesa hasta los infaltables elotes preparados. Cero hambre en este equipo.',
        statLabel: 'CURACIÓN',
        statValue: '+220 HP',
        photo: '/photos/04-comidas.webp',
        accent: 'amber',
    },
    {
        id: 'acuario-michin',
        order: '05 / 08',
        era: 'MAYO 2026',
        badge: 'BIOMA ACUÁTICO',
        title: 'Expedición al Acuario Michin',
        caption:
            'Tiburones, medusas rojas, peces neón y el camaleón que nos miró directo al alma.',
        statLabel: 'INVITADO',
        statValue: 'CAMALEÓN',
        photo: '/photos/05-acuario-michin.webp',
        accent: 'snow',
    },
    {
        id: 'michael-graduated',
        order: '06 / 08',
        era: 'JULIO 2026',
        badge: 'MVP DEL AÑO',
        title: 'La graduación de Michael',
        caption:
            'Nuestro gatito negro con birrete y moño oficial. El miembro más elegante y consentido de la familia.',
        statLabel: 'TÍTULO',
        statValue: 'LIC. MICHI',
        photo: '/photos/06-michael-graduado.webp',
        accent: 'pine',
    },
    {
        id: 'five-hundred-days',
        order: '07 / 08',
        era: '25 SEP 2026',
        badge: 'HITO LEGENDARIO',
        title: '500 días y contando',
        caption:
            'Flores amarillas, abrazo largo y medio millar de días convirtiendo lo cotidiano en algo increíble.',
        statLabel: 'RACHA',
        statValue: '500+ DÍAS',
        photo: '/photos/07-500-dias.webp',
        accent: 'amber',
    },
    {
        id: 'gwen-miles',
        order: '08 / 08',
        era: 'OCTUBRE 2026',
        badge: 'EVENTO CANÓNICO',
        title: 'Gwen y Miles en Tierra-22',
        caption:
            'El dúo arácnido oficial del semestre. Cerrando la vuelta al sol listos para estrenar tu Nivel 22.',
        statLabel: 'PRÓXIMO',
        statValue: 'LEVEL 22',
        photo: '/photos/08-gwen-miles.webp',
        accent: 'berry',
    },
];

export const HIDDEN_ITEMS: HiddenItem[] = [
    {
        id: 'rebel-bulb',
        name: 'Foco Rebelde',
        scene: 'header',
        hint: 'Un foco de la guirnalda superior parpadea fuera de ritmo. Dale 3 clics.',
        foundMessage: 'Logro: ¡Electricista navideña! Arreglaste la serie.',
    },
    {
        id: 'spidey-pin',
        name: 'Pin Spider-Verse',
        scene: 'hero',
        hint: 'Algo rojo y azul cuelga del farol iluminado en la esquina izquierda de la aldea.',
        foundMessage: 'Logro: ¡Pin de Gwen & Miles encontrado!',
    },
    {
        id: 'book-key',
        name: 'Llave de Alicia',
        scene: 'cabin',
        hint: 'Escondida dentro de la cabaña junto a los recuerdos del año.',
        foundMessage: 'Logro: ¡Encontraste la llave de Alicia!',
    },
    {
        id: 'chameleon-badge',
        name: 'Camaleón Oculto',
        scene: 'tree',
        hint: 'Un camaleón diminuto se camufló entre las ramas del árbol.',
        foundMessage: 'Logro: ¡Encontraste al camaleón del Acuario Michin!',
    },
    {
        id: 'michael-charm',
        name: 'Birrete de Michael',
        scene: 'letter',
        hint: 'Un detalle diminuto guardado cerca de la carta final.',
        foundMessage: 'Logro: ¡Michael aprobó tu búsqueda! Cofre desbloqueado.',
    },
];

export interface GiftCoupon {
    id: string;
    boxColor: string;
    ribbonColor: string;
    label: string;
    title: string;
    detail: string;
    code: string;
}

export interface TreeOrb {
    id: string;
    x: number;
    y: number;
    color: string;
    highlight: string;
    title: string;
    note: string;
    photo: string;
    polaroidCaption: string;
    tilt: number;
}

export const TREE_ORBS: TreeOrb[] = [
    {
        id: 'orb-1',
        x: 48,
        y: 34,
        color: '#d62828',
        highlight: '#ff8fa3',
        title: 'Tu sonrisa en fotos',
        note: 'Sin importar si es en el metro, en un museo o comiendo elotes, siempre sales bien chula.',
        photo: '/photos/02-expo-arte.webp',
        polaroidCaption: 'Expo de arte • 2026',
        tilt: -3,
    },
    {
        id: 'orb-2',
        x: 38,
        y: 49,
        color: '#ffb703',
        highlight: '#fff3b0',
        title: 'Nuestros outfits en match',
        note: 'Desde los suéteres navideños hasta Gwen y Miles: siempre twins.',
        photo: '/photos/01-sueteres-navidad.webp',
        polaroidCaption: 'Suéteres navideños ♥',
        tilt: 2.5,
    },
    {
        id: 'orb-3',
        x: 57,
        y: 52,
        color: '#4cc9f0',
        highlight: '#d9f0ff',
        title: 'Día de Acuario Michin',
        note: 'Tiburones, medusas rojas y un camaleón mirando fijo. Hay que repetirlo.',
        photo: '/photos/05-acuario-michin.webp',
        polaroidCaption: 'Acuario Michin • May',
        tilt: -2,
    },
    {
        id: 'orb-4',
        x: 32,
        y: 67,
        color: '#ef476f',
        highlight: '#ffd6e0',
        title: 'Team Michael',
        note: 'El licenciado gatito negro más elegante del 2026.',
        photo: '/photos/06-michael-graduado.webp',
        polaroidCaption: 'Lic. Michael 🎓',
        tilt: 3,
    },
    {
        id: 'orb-5',
        x: 49,
        y: 70,
        color: '#ffd166',
        highlight: '#ffffff',
        title: '500+ días contigo',
        note: 'Cada mes contigo suma historias, risas y collages nuevos que vale la pena guardar.',
        photo: '/photos/07-500-dias.webp',
        polaroidCaption: '500 days • 25 Sep',
        tilt: -2.5,
    },
    {
        id: 'orb-6',
        x: 63,
        y: 69,
        color: '#3a86ff',
        highlight: '#a8e6ff',
        title: 'Nivel 22 desbloqueado',
        note: 'Que este nuevo año de vida venga lleno de logros, libros buenos y momentos tranquilos.',
        photo: '/photos/08-gwen-miles.webp',
        polaroidCaption: 'Gwen & Miles • Lvl 22',
        tilt: 2,
    },
];

export const GIFT_COUPONS: GiftCoupon[] = [
    {
        id: 'gift-food',
        boxColor: '#d62828',
        ribbonColor: '#ffb703',
        label: 'REGALO #1',
        title: 'Vale por cena o antojo',
        detail: 'Hamburguesas, ramen, pizza o elotes: tú eliges el lugar y la hora, yo invito.',
        code: 'CUPÓN-FOOD-22',
    },
    {
        id: 'gift-date',
        boxColor: '#219ebc',
        ribbonColor: '#f4f7fb',
        label: 'REGALO #2',
        title: 'Salida al Cine',
        detail: 'Una cita en el cine para nuestro primer collage del Nivel 22.',
        code: 'CUPÓN-CINE-22',
    },
    {
        id: 'gift-wish',
        boxColor: '#2d6a4f',
        ribbonColor: '#ef476f',
        label: 'REGALO #3',
        title: 'Comodín Nivel 22',
        detail: 'Un deseo libre canjeable cualquier día del año (sin fecha de expiración).',
        code: 'CUPÓN-VIP-22',
    },
];

export const BIRTHDAY_LETTER = {
    heading: 'Para Mich, en su Nivel 22',
    paragraphs: [
        'Feliz cumpleaños, Mich. Quise armar este pequeño mundo navideño porque un mensaje normal se quedaba corto para todo lo que vivimos desde tu cumpleaños pasado.',
        'Gracias por cada salida, por cada cita, por estar ahi siempre apoyandome, por nuestros ratos en la escuela, por los elotes, por ser mi Gwen favorita, por cuidar a Michael y por hacer que estos más de 500 días se sientan como mi etapa favorita.',
        'Hoy estrenas tus 22 años a las 7:34 PM y solo deseo que este nuevo nivel te traiga paz, orgullo por todo lo que logras y muchísimas aventuras más juntitos.',
    ],
    signature: 'Con todo mi cariño, siempre en tu equipo ♥',
    secretChestTitle: 'PREMIO SECRETO DESBLOQUEADO (5/5)',
    secretChestText:
        'Encontraste los 5 objetos escondidos por todo el pueblo (hasta el camaleón y el birrete de Michael). Enséñame esta pantalla para reclamar tu regalo sorpresa extra en persona.',
};

export interface SocialLink {
    platform: 'facebook' | 'instagram' | 'github' | 'linkedin' | 'youtube' | 'tiktok';
    label: string;
    handle: string;
    url: string;
}

export const WELCOME_SANTA_LETTER = {
    stampTop: 'OFICINA EXPRESS DEL POLO NORTE',
    stampCode: 'EXPEDICIÓN #22 • 11 DIC 2026',
    title: '¡FELIZ NIVEL 22, MICHI!',
    paragraphs: [
        'Este año estuvo lleno de experiencias nuevas, aprendizajes y un crecimiento increíble —de esos que a veces no notas, pero que llenan de orgullo a tu familia, a tus cercanos y a todos los que te queremos.',
        'Aunque todavía quedan muchas cosas por decirte en persona, preparamos este pequeño paseo navideño para celebrar lo especial e importante que eres y revivir juntos algunos de los mejores momentos del año.',
        'Se vienen nuevos retos y grandes metas en tu Nivel 22, pero siempre tendrás el apoyo de los tuyos en el camino. Explora la aldea, abre tus regalos y busca los 5 objetos secretos... ¡que hoy todo este pueblo celebra por ti!',
    ],
    signature: '— Papá Noel & Ian Tranquilino ★',
    ctaLabel: 'EMPEZAR PASEO NAVIDEÑO ▶',
};

export const FOOTER_CONFIG = {
    authorName: 'Ian Tranquilino',
    closingQuoteTitle: '¿LISTA PARA UN GRAN 2027?',
    closingQuoteBody:
        '¿Lista para vivir otro año lleno de experiencias inolvidables? Se viene un gran 2027 en compañía de tus seres queridos.',
    recommendedVideo: {
        id: '4t4AQ15yj1M',
        url: 'https://www.youtube.com/watch?v=4t4AQ15yj1M',
        thumbnail: 'https://i.ytimg.com/vi/4t4AQ15yj1M/hqdefault.jpg',
        title: 'christmas lofi radio 🎄 cozy ambience to relax to',
        channel: 'Lofi Girl',
        note: 'Mi recomendación musical para estas fiestas: dale play aquí mismo mientras recorres el mapa o ábrelo directo en YouTube.',
    },
    ianSocials: [
        {
            platform: 'facebook',
            label: 'Facebook',
            handle: 'Facebook',
            url: 'https://www.facebook.com/Ian.Alex.TM15', // Pega tu perfil de Facebook
        },
        {
            platform: 'instagram',
            label: 'Instagram',
            handle: 'Instagram',
            url: 'https://www.instagram.com/ianmadariaga', // Pega tu perfil de Instagram
        },
        {
            platform: 'github',
            label: 'GitHub',
            handle: 'GitHub',
            url: 'https://github.com/ianmadariaga07', // Pega tu perfil de GitHub
        },
        {
            platform: 'linkedin',
            label: 'LinkedIn',
            handle: 'LinkedIn',
            url: 'https://www.linkedin.com/in/ian-alexander-tranquilino-madariaga-7ab75b3a2/', // Pega tu perfil de LinkedIn
        },
        {
            platform: 'youtube',
            label: 'YouTube',
            handle: 'YouTube',
            url: 'https://youtube.com/@kyrietm?si=LomS22quz1Z743UA', // Pega tu canal de YouTube
        },
    ] satisfies SocialLink[],
    michSocials: [
        {
            platform: 'tiktok',
            label: 'TikTok',
            handle: 'TikTok',
            url: 'https://www.tiktok.com/@ariwithddd?_r=1', // Pega su perfil de TikTok
        },
        {
            platform: 'instagram',
            label: 'Instagram',
            handle: '@ariadna._.michelle',
            url: 'https://instagram.com/ariadna._.michelle',
        },
        {
            platform: 'facebook',
            label: 'Facebook',
            handle: 'Facebook',
            url: 'https://www.facebook.com/michiypooh', // Pega su perfil de Facebook
        },
    ] satisfies SocialLink[],
};