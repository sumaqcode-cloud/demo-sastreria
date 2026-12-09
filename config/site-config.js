/**
 * Configuración del sitio — Sastrería El Arte
 * Edita este archivo para cambiar textos, precios, horarios y contacto
 * sin tocar el HTML ni el CSS.
 */
window.siteConfig = {
    businessName: 'Sastrería El Arte',
    legalName: 'Sastrería El Arte E.I.R.L.',
    tagline: 'Sastrería a medida en Arequipa desde 1990',
    foundedYear: 1990,

    phone: '51945625991',
    phoneDisplay: '+51 945 625 991',
    whatsapp: '51945625991',

    email: 'atencion@elarte.pe',
    address: 'Calle Mercaderes 345, Cercado',
    city: 'Arequipa, Perú',
    addressReference: 'A dos cuadras de la Plaza de Armas',

    mapQuery: 'Calle Mercaderes 345, Arequipa, Perú',
    mapEmbedUrl: 'https://maps.google.com/maps?q=Calle%20Mercaderes%20345%2C%20Arequipa%2C%20Per%C3%BA&t=&z=17&ie=UTF8&iwloc=&output=embed',

    schedule: [
        ['Lunes a viernes', '9:00 a.m. – 1:00 p.m. · 3:00 – 7:30 p.m.'],
        ['Sábados', '9:00 a.m. – 2:00 p.m.'],
        ['Domingos y feriados', 'Cerrado']
    ],

    scheduleSummary: 'Lun – Vie: 9:00 a 19:30',

    social: {
        instagram: 'https://instagram.com/sastreriaelarte',
        facebook: 'https://facebook.com/sastreriaelarte',
        tiktok: ''
    },

    aboutText: 'Desde 1990 vestimos a las familias de Arequipa con prendas confeccionadas a mano en nuestro taller del Cercado. Tres generaciones de sastres, un mismo principio: cada cuerpo tiene su propio corte y ninguna prenda sale del taller sin pasar por las manos de su dueño.',

    footerText: 'Sastrería a medida, corte artesanal y atención personalizada en el corazón de Arequipa.',

    stats: [
        { value: 'auto-years', label: 'años de oficio' },
        { value: '4 800+', label: 'prendas confeccionadas' },
        { value: '3', label: 'generaciones de sastres' },
        { value: '4.9/5', label: 'valoración de clientes' }
    ],

    categories: [
        { id: 'trajes', name: 'Trajes y Fracs', image: 'assets/images/categories/trajes.jpg', description: 'Corte italiano y británico' },
        { id: 'vestidos', name: 'Vestidos y Ceremonia', image: 'assets/images/categories/vestidos.jpg', description: 'Bautizos, novias e infantiles' },
        { id: 'camisas', name: 'Camisas a Medida', image: 'assets/images/categories/camisas.jpg', description: 'Algodón egipcio y lino' },
        { id: 'accesorios', name: 'Accesorios', image: 'assets/images/categories/accesorios.jpg', description: 'Corbatas, moños y gemelos' }
    ],

    products: [
        {
            name: 'Traje Social Clásico',
            category: 'trajes',
            description: 'Lana fría italiana, chaleco y corbata a juego. Corte a medida con dos pruebas incluidas.',
            price: 1290,
            from: true,
            image: 'assets/images/products/traje-social.jpg',
            featured: true,
            badge: 'Más pedido'
        },
        {
            name: 'Traje de Novio a Medida',
            category: 'trajes',
            description: 'Lana Super 120s, forro personalizado y monograma bordado en el interior.',
            price: 1890,
            from: true,
            image: 'assets/images/products/traje-novio.jpg',
            featured: false
        },
        {
            name: 'Vestido de Bautizo',
            category: 'vestidos',
            description: 'Seda natural con encaje bordado a mano. Incluye capa y lazo a juego.',
            price: 620,
            from: true,
            image: 'assets/images/products/vestido-bautismo.jpg',
            featured: true,
            badge: 'Hecho a mano'
        },
        {
            name: 'Vestido de Ceremonia',
            category: 'vestidos',
            description: 'Corte princesa con pedrería cosida una a una. Disponible en tres paletas.',
            price: 980,
            from: true,
            image: 'assets/images/products/vestido-comunion.jpg',
            featured: false
        },
        {
            name: 'Camisa a Medida',
            category: 'camisas',
            description: 'Algodón egipcio 100%. Eliges cuello, puño, botones y monograma.',
            price: 180,
            from: true,
            image: 'assets/images/products/camisa-premium.jpg',
            featured: true
        },
        {
            name: 'Camisa de Vestir Blanca',
            category: 'camisas',
            description: 'Popelina de algodón con cuello italiano y puño doble para gemelos.',
            price: 240,
            from: true,
            image: 'assets/images/products/camisa-vestir.jpg',
            featured: false
        },
        {
            name: 'Corbatín de Gala',
            category: 'accesorios',
            description: 'Seda negra con nudo armado a mano. Se entrega listo para usar.',
            price: 120,
            from: false,
            image: 'assets/images/products/corbatin.jpg',
            featured: false
        },
        {
            name: 'Gemelos de Plata',
            category: 'accesorios',
            description: 'Plata 950 con incrustación de ónix. Grabado de iniciales sin costo.',
            price: 240,
            from: false,
            image: 'assets/images/products/gemelos.jpg',
            featured: false
        }
    ],

    promotions: [
        {
            tag: 'Temporada de bodas',
            title: 'Pack Novio completo',
            description: 'Traje a medida + camisa de algodón egipcio + corbata de seda. Incluye dos pruebas y ajustes finales.',
            discount: '15% de descuento',
            validUntil: 'Válido para pedidos confirmados hasta el 31 de diciembre',
            image: 'assets/images/gallery/promo-boda.jpg',
            whatsapp: 'Hola, quisiera información sobre el Pack Novio completo.'
        },
        {
            tag: 'Ceremonias',
            title: 'Bautizos de temporada',
            description: 'Vestido de bautizo en seda y encaje + capa y lazo a juego, confeccionados en conjunto.',
            discount: '10% de descuento',
            validUntil: 'Válido para ceremonias hasta el 31 de marzo',
            image: 'assets/images/gallery/promo-bautizo.jpg',
            whatsapp: 'Hola, quisiera información sobre el pack de bautizo.'
        }
    ],

    process: [
        {
            title: 'Cita y medición',
            text: 'Cuarenta y cinco minutos en el taller. Tomamos más de veinte medidas y conversamos sobre la ocasión, el uso y tu comodidad.'
        },
        {
            title: 'Elección del tejido',
            text: 'Revisamos muestrarios de casas italianas y peruanas. Te asesoramos según clima, presupuesto y frecuencia de uso.'
        },
        {
            title: 'Confección artesanal',
            text: 'Corte, hilvanado y armado a mano. Entre tres y cuatro semanas según la complejidad de la prenda.'
        },
        {
            title: 'Prueba y entrega',
            text: 'Primera prueba a los quince días y ajustes finales incluidos. No entregamos nada que no quede perfecto.'
        }
    ],

    testimonials: [
        {
            text: 'Me casé en enero y el traje quedó exactamente como lo imaginaba. La segunda prueba fue clave: ajustaron el hombro y el largo sin discutir nada.',
            author: 'Rodrigo M.',
            detail: 'Traje de novio · Yanahuara'
        },
        {
            text: 'El vestido de bautizo de mi hija pasó de generación en generación en la familia. Lo bordaron a mano y se nota. Atención de otro nivel.',
            author: 'Lucía P.',
            detail: 'Vestido de bautizo · Cercado'
        },
        {
            text: 'Voy por mi tercer traje con ellos. Para alguien de contextura difícil como yo, tener un corte propio cambia por completo cómo te ves.',
            author: 'Jorge A.',
            detail: 'Traje corporativo · Cayma'
        }
    ],

    faqs: [
        {
            q: '¿Cuánto demora un traje a medida?',
            a: 'Entre tres y cuatro semanas desde la medición, incluyendo dos pruebas. Para fechas ajustadas ofrecemos un servicio express de dos semanas con un recargo del 20%.'
        },
        {
            q: '¿Necesito cita para ir al taller?',
            a: 'Recomendamos agendar para asegurar que el maestro sastre te atienda sin esperas. También atendemos sin cita según disponibilidad, de lunes a viernes por la tarde.'
        },
        {
            q: '¿Qué incluye la primera visita?',
            a: 'Medición completa, revisión de telas y un presupuesto detallado sin compromiso. No cobramos la consulta ni la cotización.'
        },
        {
            q: '¿Hacen ajustes después de la entrega?',
            a: 'Sí. Todo traje incluye una prueba y los ajustes finales. Si tu peso cambia en los seis meses siguientes, hacemos un ajuste de cortesía.'
        },
        {
            q: '¿Envían prendas a otras ciudades?',
            a: 'Sí, enviamos a todo el Perú por courier con seguro incluido. Para envíos fuera del país coordinamos por WhatsApp antes de confirmar el pedido.'
        }
    ],

    messages: {
        general: 'Hola, deseo información sobre los servicios de Sastrería El Arte.',
        order: 'Hola, deseo agendar una cita de medición en Sastrería El Arte.',
        product: 'Hola, deseo consultar por el servicio de: ',
        promo: 'Hola, deseo información sobre la promoción: '
    }
};
