// Precios en COP; cafés calculados con merma de tueste estimada del 15%.
export type Product = {
  id: string; category: 'cafe' | 'metodo' | 'filtro';
  name: string; price: number; price340?: number; img?: string; note?: string;
  variety?: string; altitude?: number;
  available?: boolean;
  gallery?: string[];
  imageAlt?: string;
  galleryAlts?: string[];
  galleryContain?: number[];
  logoColor?: string;
  // solo cafés:
  tag?: string; process?: string; producer?: string; farm?: string; origin?: string;
  why?: string; expectation?: string;
  theme?: 'sol' | 'arco' | 'olas' | 'aji';
  collection?: 'navidad';
};

export const products: Product[] = [
  { id: 'ombligon', category: 'cafe', theme: 'sol', logoColor: '#17402F', name: 'Ombligón Amarillo', available: false, price: 57000, price340: 61000,
    variety: 'Ombligón Amarillo', altitude: 1600,
    img: '/img/ombligon-served.webp', gallery: ['/img/ombligon-served.webp', '/img/ombligon.webp'], tag: 'El de las sobremesas que se alargan', process: 'Natural',
    why: 'El Ombligón Amarillo nos pareció único: es sumamente expresivo, muy dulce y fácil de beber, con un retrogusto que pocas veces hemos experimentado. Jhonatan y Johanny están al frente de la finca Nuevo Sol, buscando procesos innovadores; este café es un gran ejemplo de esa búsqueda.',
    expectation: 'Esperamos una taza muy dulce y expresiva, pero nada empalagosa. Es un café fácil de disfrutar y con un retrogusto que invita a quedarse un rato más. Esta es nuestra impresión; descubre tú tus propios matices.',
    producer: 'Jhonatan Nieto & Johanny González',
    farm: 'Nuevo Sol', origin: 'Pitalito, Huila · 1.600 msnm' },
  { id: 'sl28', category: 'cafe', theme: 'arco', logoColor: '#D81B7A', name: 'SL-28', available: false, price: 63000, price340: 68000,
    variety: 'SL-28', altitude: 1700,
    img: '/img/sl28-served.webp', gallery: ['/img/sl28-served.webp', '/img/sl28.webp'], tag: 'El de las pausas para descubrir',
    process: 'Lavado avanzado con fermentación en mosto de variedad Gesha',
    why: 'Escogimos el SL-28 con el propósito de ofrecer un café muy expresivo y floral. Es poco común encontrar un proceso de fermentación con mosto de otra variedad, en este caso Gesha, que le aporta un toque floral único. Nos pareció una forma distinta de acercarnos a la genética SL-28.',
    expectation: 'Esperamos una taza limpia y muy expresiva, con un carácter floral que nace de su proceso. Es una invitación a descubrir una faceta poco habitual de esta variedad.', producer: 'Marlon Bolaños',
    farm: 'The Three Coffee Farmers', origin: 'San Agustín, Huila · 1.700 msnm' },
  { id: 'bourbon', category: 'cafe', theme: 'olas', logoColor: '#8E1B2E', name: 'Bourbon Rojo', available: false, price: 78000, price340: 84000,
    variety: 'Bourbon Rojo', altitude: 1700,
    img: '/img/bourbon-served.webp', gallery: ['/img/bourbon-served.webp', '/img/bourbon-rojo.webp'], tag: 'El de las tazas que se vuelven viaje', process: 'Natural · Thermal Shock',
    why: 'El Bourbon Rojo fue un gran descubrimiento durante una cata con Marlon. Desde el primer instante, su aroma y luego su fragancia nos cautivaron. Al probarlo, encontramos un café muy expresivo, pero nada invasivo, con matices llamativos que ya resultan atractivos desde el olfato.',
    expectation: 'Su proceso hace que esos aromas sean muy atractivos y, en taza, la experiencia se convierte para nosotros en un viaje sin regreso. Nos parece un café expresivo y envolvente; te invitamos a descubrir qué despierta en ti.', producer: 'Marlon Bolaños',
    farm: 'The Three Coffee Farmers', origin: 'San Agustín, Huila · 1.700 msnm' },
  { id: 'bourbon-aji', category: 'cafe', theme: 'aji', logoColor: '#D9A441', name: 'Bourbon Ají', price: 57000, price340: 61000,
    variety: 'Bourbon Ají', altitude: 1600,
    img: '/img/bourbon-aji-gemini.jpeg', imageAlt: 'Bolsa de Bourbon Ají junto a una taza de café y frutos rojos',
    gallery: ['/img/bourbon-aji-gemini.jpeg', '/img/bourbon-aji-bag.jpg', '/labels/bourbon-aji.svg'],
    galleryAlts: ['Bolsa de Bourbon Ají junto a una taza de café y frutos rojos', 'Bolsa de Bourbon Ají fotografiada sobre una mesa de café', 'Etiqueta ilustrada del café Bourbon Ají'],
    galleryContain: [2],
    tag: 'Una variedad que no pasa desapercibida', process: 'Natural',
    why: 'Nos ganó la curiosidad desde el nombre: Bourbon Ají, cultivado por Jhonatan Nieto y Johanny González en la finca Nuevo Sol. Es un café de proceso natural que nos entusiasma compartir contigo por su carácter y profundidad en taza.',
    expectation: 'Imaginamos una taza con carácter, donde la dulzura de los frutos rojos se cruza con notas profundas de chocolate. Tómalo como una invitación, no como un mapa: cada preparación tiene algo distinto que contar.',
    producer: 'Jhonatan Nieto & Johanny González', farm: 'Nuevo Sol', origin: 'Pitalito, Huila · 1.600 msnm' },

  { id: 'navidad-geisha', category: 'cafe', collection: 'navidad', name: 'Geisha', available: false, price: 64000, price340: 77000,
    variety: 'Geisha', img: '/navidad/opposite_navidad_blanco_geisha.svg', imageAlt: 'Etiqueta navideña ØPPOSITE para Geisha Blanco',
    tag: 'Navidad · Christmas drop · 01 / 03', process: 'Lavado avanzado · fermentación con mosto',
    producer: 'Oswaldo Toro', farm: 'Los Cedros', origin: 'Bruselas, Pitalito, Huila',
    why: 'Elegimos este Geisha porque sus notas nos invitan a bajar el ritmo: el jazmín y la vainilla tienen algo de sobremesa tranquila, mientras el cítrico aporta una chispa luminosa. Una taza delicada que nos recordó las noches serenas de diciembre.',
    expectation: 'Esperamos encontrar una taza floral y suave, con el dulzor cálido del azúcar morena y un final cítrico que la mantiene ligera.' },
  { id: 'navidad-java', category: 'cafe', collection: 'navidad', name: 'Java', price: 56000, price340: 69000,
    variety: 'Java', img: '/navidad/opposite_navidad_verde_java.svg', imageAlt: 'Etiqueta navideña ØPPOSITE para Java Verde',
    tag: 'Navidad · Christmas drop · 02 / 03', process: 'Lavado avanzado · fermentación con mosto',
    producer: 'Jhonatan Nieto y Jhoanny González', farm: 'Nuevo Sol', origin: 'Palmar de Criollo, Pitalito, Huila',
    why: 'Nos llamó la atención el contraste de este Java: limoncillo y cáscara de lima al frente, hierba fresca en el fondo y una acidez vibrante que despierta la taza. Lo escogimos por esa sensación verde y despejada, como salir a tomar aire entre preparativos navideños.',
    expectation: 'Esperamos una taza herbal y cítrica, fresca desde el primer sorbo, con el limoncillo como hilo conductor.' },
  { id: 'navidad-bourbon-rojo', category: 'cafe', collection: 'navidad', name: 'Bourbon Rojo', price: 56000, price340: 69000,
    variety: 'Bourbon Rojo', img: '/navidad/opposite_navidad_rojo_bourbon.svg', imageAlt: 'Etiqueta navideña ØPPOSITE para Bourbon Rojo',
    tag: 'Navidad · Christmas drop · 03 / 03', process: 'Lavado avanzado · fermentación con mosto',
    producer: 'Jhonatan Nieto y Jhoanny González', farm: 'Nuevo Sol', origin: 'Palmar de Criollo, Pitalito, Huila',
    why: 'Elegimos este Bourbon Rojo por su lado más festivo: cereza, mora y frambuesa se unen en un perfil frutal que nos recuerda a un vino de Navidad. Es la taza que imaginamos para alargar la conversación después de la cena.',
    expectation: 'Esperamos una taza jugosa y frutal, donde la cereza y la frambuesa se expresen con una sensación envolvente.' },

  { id: 'kalita', category: 'metodo', name: 'Kalita Wave 155', price: 155000, img: '/img/kalita-wave.jpg', note: 'Dripper de fondo plano tamaño 155, pensado para una extracción pareja.' },

  { id: 'cafec-abaca', category: 'filtro', name: 'Cafec Abaca V60', price: 60000, img: '/img/cafec-abaca.png', note: 'Filtro de papel de abacá para V60.' },
  { id: 'kalita-155', category: 'filtro', name: 'Kalita Wave 155', price: 55000, img: '/img/kalita-wave-155.webp', note: 'Filtros de papel para Kalita Wave tamaño 155.' },
];
