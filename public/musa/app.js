/* ==========================================================================
   MUSA — Luz de tarde · Edición 02
   app.js · Tienda de demostración en JavaScript puro (sin dependencias)
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Datos del catálogo ---------- */
  var CATS = {
    abrigos: 'Abrigos',
    vestidos: 'Vestidos',
    punto: 'Punto',
    sastreria: 'Sastrería',
    accesorios: 'Accesorios'
  };

  var SIZES_APPAREL = ['XS', 'S', 'M', 'L', 'XL'];
  var SIZES_ONE = ['Única'];

  var PRODUCTS = [
    {
      id: 'abrigo-vermut',
      name: 'Abrigo Vermut',
      cat: 'abrigos',
      price: 165,
      color: 'Camel',
      hex: '#B98A5E',
      badge: 'Nuevo',
      badgeTone: 'wine',
      sizes: SIZES_APPAREL,
      img: 'assets/img/product-abrigo.webp',
      rating: 4.9,
      reviews: 64,
      isNew: true,
      desc: 'Abrigo largo de paño de lana virgen con solapa cruzada, cinturón anudado y bolsillos de plastrón. Una pieza para los días en que el aire de Barcelona pide abrigo sin renunciar a la elegancia.',
      composition: '70 % lana virgen, 25 % poliéster reciclado y 5 % cachemira. Forro de cupro. Botones de corozo.',
      care: 'Limpiar en seco. Cepillar después de cada uso, airear 24 h y guardar en funda de tela.',
      fit: 'Caída recta y holgada. Fiel a tu talla habitual.'
    },
    {
      id: 'vestido-ceniza',
      name: 'Vestido Ceniza',
      cat: 'vestidos',
      price: 118,
      color: 'Topo',
      hex: '#8C7568',
      badge: 'Más deseado',
      badgeTone: 'wine',
      sizes: SIZES_APPAREL,
      img: 'assets/img/product-vestido.webp',
      rating: 4.8,
      reviews: 41,
      isNew: false,
      desc: 'Vestido midi de satén fluido con escote cruzado, manga larga con puño y falda al bies. El color topo cambia con la luz y favorece a cualquier hora.',
      composition: '100 % seda lavada certificada OEKO-TEX®. Forro interior de cupro.',
      care: 'Lavar a mano en frío o en programa delicado. No usar secadora. Planchar del revés.',
      fit: 'Corte al bies con cintura marcada: ajusta en el pecho y cae suelto en la cadera.'
    },
    {
      id: 'punto-calma',
      name: 'Punto Calma',
      cat: 'punto',
      price: 89,
      color: 'Avena',
      hex: '#D9C3A3',
      badge: 'Nuevo',
      badgeTone: 'wine',
      sizes: SIZES_APPAREL,
      img: 'assets/img/product-punto.webp',
      rating: 4.9,
      reviews: 57,
      isNew: true,
      desc: 'Jersey de cuello redondo y hombro caído tejido en punto grueso de lana y alpaca. Suave como una manta, ligero como una caricia.',
      composition: '55 % lana merina, 30 % alpaca y 15 % nailon reciclado.',
      care: 'Lavar a mano en agua fría con jabón neutro. Secar en horizontal. No frotar ni escurrir.',
      fit: 'Holgado, con manga amplia que cae por encima de la muñeca.'
    },
    {
      id: 'gabardina-bruma',
      name: 'Gabardina Bruma',
      cat: 'abrigos',
      price: 148,
      color: 'Hueso',
      hex: '#DDD0BE',
      badge: 'Edición limitada',
      badgeTone: 'paper',
      sizes: SIZES_APPAREL,
      img: 'assets/img/product-gabardina.webp',
      rating: 4.8,
      reviews: 36,
      isNew: true,
      desc: 'Gabardina desestructurada de algodón con tratamiento repelente al agua, solapa ancha, cinturón y manga ranglán. Ligera para el entretiempo y seria cuando toca.',
      composition: '98 % algodón orgánico y 2 % elastano. Tratamiento repelente al agua sin PFC.',
      care: 'Lavar a 30 °C en programa suave. No usar suavizante. Colgar húmeda.',
      fit: 'Cae por debajo de la rodilla. Si estás entre dos tallas, elige la mayor para llevarla abierta.'
    },
    {
      id: 'blazer-sombra',
      name: 'Blazer Sombra',
      cat: 'sastreria',
      price: 139,
      color: 'Arena',
      hex: '#C9B49B',
      badge: '',
      badgeTone: '',
      sizes: SIZES_APPAREL,
      img: 'assets/img/product-blazer.webp',
      rating: 4.9,
      reviews: 48,
      isNew: false,
      desc: 'Blazer oversize de sastrería ligera con hombro natural, solapa de muesca y bolsillos de vivo. Combínalo con el Pantalón Paseo para un conjunto sin esfuerzo.',
      composition: '62 % lana virgen, 34 % viscosa y 4 % elastano. Forro de viscosa.',
      care: 'Limpiar en seco. Planchar a baja temperatura con un paño intermedio.',
      fit: 'Oversize. Si buscas un acabado más ajustado, elige una talla menos.'
    },
    {
      id: 'bolso-reliquia',
      name: 'Bolso Reliquia',
      cat: 'accesorios',
      price: 128,
      color: 'Cacao',
      hex: '#5B3A2C',
      badge: 'Hecho a mano',
      badgeTone: 'paper',
      sizes: SIZES_ONE,
      img: 'assets/img/product-bolso.webp',
      rating: 4.9,
      reviews: 45,
      isNew: false,
      desc: 'Bolso de piel vegetal de curtición lenta, con solapa, cierre de imán y asa corta. Un formato pequeño para lo imprescindible, cosido a mano en nuestro taller de Alicante.',
      composition: '100 % piel vacuno de curtiembre vegetal. Forro de algodón orgánico. Herrajes de latón con baño de oro.',
      care: 'Limpiar con un paño húmedo e hidratar con bálsamo incoloro. Evitar la lluvia y el sol directo.',
      fit: 'Talla única. Medidas: 24 × 19 × 9 cm. Asa de 32 cm.'
    },
    {
      id: 'falda-marea',
      name: 'Falda Marea',
      cat: 'sastreria',
      price: 86,
      color: 'Arena',
      hex: '#D2B79A',
      badge: '',
      badgeTone: '',
      sizes: SIZES_APPAREL,
      img: 'assets/img/product-falda.webp',
      rating: 4.8,
      reviews: 33,
      isNew: false,
      desc: 'Falda midi con vuelo y cintura alta, confeccionada en mezcla de lino y viscosa. Se mueve con el aire y siempre vuelve a su sitio.',
      composition: '55 % lino europeo y 45 % viscosa de fibras certificadas.',
      care: 'Lavar a 30 °C. No usar secadora. Planchar tibio del revés.',
      fit: 'Cintura alta y vuelo progresivo. Largo midi: 78 cm en talla M.'
    },
    {
      id: 'vestido-solana',
      name: 'Vestido Solana',
      cat: 'vestidos',
      price: 132,
      color: 'Burdeos',
      hex: '#672331',
      badge: '',
      badgeTone: '',
      sizes: SIZES_APPAREL,
      img: 'assets/img/product-solana.webp',
      rating: 4.9,
      reviews: 17,
      isNew: false,
      desc: 'Vestido largo de terciopelo de seda con escote en pico, manga larga y fruncido en el hombro. El burdeos más cálido de la edición, para cenas que se alargan.',
      composition: '82 % seda y 18 % viscosa. Forro de cupro.',
      care: 'Limpiar en seco o lavar a mano en frío con jabón neutro. No escurrir.',
      fit: 'Ajustado en el cuerpo y fluido desde la cadera. Largo hasta el tobillo.'
    },
    {
      id: 'camisa-verso',
      name: 'Camisa Verso',
      cat: 'sastreria',
      price: 78,
      color: 'Marfil',
      hex: '#EDE4D4',
      badge: '',
      badgeTone: '',
      sizes: SIZES_APPAREL,
      img: 'assets/img/product-camisa.webp',
      rating: 4.7,
      reviews: 29,
      isNew: false,
      desc: 'Camisa de seda lavada con cuello clásico, puño doble y botonadura nacarada. Mate, suave y con la caída justa para llevarla por dentro o por fuera.',
      composition: '100 % seda lavada certificada OEKO-TEX®.',
      care: 'Lavar a mano en frío o en programa delicado. Planchar tibio del revés.',
      fit: 'Corte recto ligeramente holgado. Largo por debajo de la cadera.'
    },
    {
      id: 'pantalon-paseo',
      name: 'Pantalón Paseo',
      cat: 'sastreria',
      price: 79,
      color: 'Almendra',
      hex: '#D8C3AB',
      badge: '',
      badgeTone: '',
      sizes: SIZES_APPAREL,
      img: 'assets/img/product-pantalon.webp',
      rating: 4.8,
      reviews: 52,
      isNew: false,
      desc: 'Pantalón de sastrería fluida con pinzas suaves, cintura alta y pierna ancha. Tejido de lino y viscosa que no se pega y cae bonito.',
      composition: '55 % lino europeo, 43 % viscosa y 2 % elastano.',
      care: 'Lavar a 30 °C. Colgar húmedo para recuperar la caída.',
      fit: 'Tiro alto y pierna ancha. Largo hasta el zapato: 104 cm en talla M.'
    },
    {
      id: 'panuelo-siroco',
      name: 'Pañuelo Siroco',
      cat: 'accesorios',
      price: 42,
      color: 'Bordado',
      hex: '#A65A45',
      badge: 'Edición limitada',
      badgeTone: 'paper',
      sizes: SIZES_ONE,
      img: 'assets/img/product-panuelo.webp',
      rating: 4.8,
      reviews: 22,
      isNew: false,
      desc: 'Pañuelo de seda de 90 × 90 cm con borde bordado a mano y estampado exclusivo «Siroco». Un golpe de color para el cuello, el pelo o el asa del bolso.',
      composition: '100 % seda lavada. Bordado realizado a mano.',
      care: 'Lavar a mano en agua fría con jabón neutro. Planchar del revés a baja temperatura.',
      fit: 'Talla única. 90 × 90 cm.'
    },
    {
      id: 'aros-lumbre',
      name: 'Aros Lumbre',
      cat: 'accesorios',
      price: 36,
      color: 'Oro velado',
      hex: '#C5A15D',
      badge: 'Últimas unidades',
      badgeTone: 'wine',
      sizes: SIZES_ONE,
      img: 'assets/img/product-aros.webp',
      rating: 4.7,
      reviews: 38,
      isNew: false,
      desc: 'Aros de latón con baño de oro de 18 quilates y acabado mate, ligeros y de tamaño medio. Se hacen en series de 40 pares en un taller de joyería de Barcelona.',
      composition: 'Latón con baño de oro de 18 k (2 micras). Cierre de titanio hipoalergénico.',
      care: 'Evitar el agua, los perfumes y las cremas. Limpiar con un paño de microfibra.',
      fit: 'Talla única. Diámetro 4,5 cm. Peso: 4 g por aro.'
    }
  ];

  var PRODUCT_MAP = {};
  PRODUCTS.forEach(function (p) { PRODUCT_MAP[p.id] = p; });

  var LOOKS = {
    'look-01': { id: 'look-01', name: 'Mañana sin prisa', items: ['blazer-sombra', 'camisa-verso', 'pantalon-paseo'] },
    'look-02': { id: 'look-02', name: 'Tarde de terraza', items: ['gabardina-bruma', 'falda-marea', 'panuelo-siroco'] },
    'look-03': { id: 'look-03', name: 'Cena sin prisa', items: ['vestido-solana', 'bolso-reliquia', 'aros-lumbre'] }
  };

  var ARTICLES = {
    'vestir-despacio': {
      title: 'El arte de vestir despacio',
      meta: 'Diario de estilo · 4 min de lectura',
      image: 'assets/img/journal-01.webp',
      alt: 'Mujer con gabardina leyendo el periódico apoyada en una pared de piedra',
      body: [
        '<p>Hay prendas que se compran por impulso y prendas que se eligen con calma. Las segundas son las que acaban saliendo del armario un martes cualquiera, cuando no tienes tiempo de pensar y necesitas que algo te quede bien sin esfuerzo. Vestir despacio no significa vestir aburrido: significa elegir menos y mirar mejor.</p>',
        '<h3>Reconocer una buena gabardina</h3>',
        '<p>Antes de comprar, fíjate en tres cosas. La primera, el tejido: un algodón denso y bien tejido recupera la forma al arrugarlo en la mano. La segunda, las costuras: deben ser rectas, con puntadas pequeñas y sin hilos sueltos por dentro. La tercera, la caída del hombro: si la costura cae donde termina tu hueso, la prenda se moverá contigo.</p>',
        '<blockquote>“Lo barato sale caro; lo bien hecho sale a cuenta cada mañana.”</blockquote>',
        '<p>En MUSA probamos cada gabardina durante semanas antes de pasar a producción. Ajustamos el largo de la manga, el cruce del cinturón y el peso del botón hasta que la prenda deja de notarse. Porque vestir despacio empieza justo ahí: en no tener que pensar en lo que llevas puesto.</p>',
        '<h3>Tres gestos para que dure años</h3>',
        '<p>Cuélgala en una percha ancha después de cada uso, cepilla el polvo antes de guardarla y respeta las instrucciones de lavado. Si la cuidas, la gabardina envejece contigo: el algodón se vuelve más suave y el color gana matices que ninguna prenda nueva puede imitar.</p>'
      ]
    },
    'cuidar-tejidos': {
      title: 'Lana, seda y lino: cómo cuidar lo que llevas',
      meta: 'Guía de tejidos · 5 min de lectura',
      image: 'assets/img/journal-02.webp',
      alt: 'Mujer con jersey de punto camel sosteniendo un cesto de mimbre sobre fondo gris claro',
      body: [
        '<p>Las fibras naturales tienen memoria. Si las tratas bien, te devuelven años de uso; si las maltratas, se apagan antes de tiempo. Estas son las cuatro reglas que repetimos a todas nuestras clientas y que aplicamos en el taller.</p>',
        '<h3>Lana: agua fría y secado horizontal</h3>',
        '<p>La lana se encoge con el calor y se deforma si la cuelgas mojada. Lava a mano en agua fría con jabón neutro, presiona el agua sobrante con una toalla y seca en horizontal. Guárdala doblada, nunca en percha, con una bolsita de cedro para mantener alecillas.</p>',
        '<h3>Seda: menos es más</h3>',
        '<p>La seda lavada tolera lavados suaves a 30 °C, mejor dentro de una bolsa de red. Evita el sol directo al secarla y plancha tibio por el revés. Un truco: añade una cucharada de vinagre blanco al último aclarado para conservar el brillo mate.</p>',
        '<h3>Lino: abraza la arruga</h3>',
        '<p>El lino arrugado es parte de su encanto. Lávalo a 30 °C con colores similares y cuélgalo húmedo para que recupere la caída. Si quieres un acabado más pulido, plancha con vapor mientras aún esté ligeramente húmedo.</p>',
        '<blockquote>“Cuidar una prenda es la forma más sencilla de hacerla durar.”</blockquote>',
        '<p>Y si tienes dudas con una pieza concreta, escríbenos a hola@musa.example: respondemos en menos de 24 h laborables.</p>'
      ]
    },
    'born-luz-tarde': {
      title: 'Un paseo por el Born con luz de tarde',
      meta: 'Barcelona · 3 min de lectura',
      image: 'assets/img/journal-03.webp',
      alt: 'Primer plano de una mujer con un aro dorado y un jersey de punto marfil',
      body: [
        '<p>Hay una hora en Barcelona en la que todo se vuelve dorado. No es la puesta de sol exactamente, sino los cuarenta minutos anteriores: la luz rebota en las fachadas de piedra, las sombras se alargan y la ciudad parece ir un poco más despacio. Ahí nació «Luz de tarde».</p>',
        '<h3>Parada 1 · Carrer de la Palla</h3>',
        '<p>Empezamos en casa, en el número 8. La calle es estrecha y fresca por la mañana; a media tarde, el sol entra en diagonal y enciende los balcones. Salimos con una gabardina al hombro y un café para llevar.</p>',
        '<h3>Parada 2 · Santa Maria del Mar</h3>',
        '<p>A dos minutos, la plaza se abre y el aire corre entre las palmeras. Es el mejor sitio para sentarse un rato y ver pasar a la gente. Nuestro consejo: quítate la gabardina y déjala caer sobre los hombros; la luz hace el resto.</p>',
        '<h3>Parada 3 · Passeig del Born</h3>',
        '<p>Terminamos en el paseo, con sus terrazas y sus tiendas de siempre. Cuando el sol empieza a caer, el camel, el hueso y el burdeos se vuelven más cálidos. Por eso elegimos esta paleta para la edición 02: son los colores exactos de esa hora.</p>',
        '<blockquote>“La mejor luz de la ciudad no se busca: se espera.”</blockquote>',
        '<p>Si vienes a visitarnos, reserva una cita previa y te enseñamos el taller con calma. Y si te haces una foto con tu pieza favorita, etiquétanos con #MusaEnLaCalle.</p>'
      ]
    }
  };

  var LEGAL = {
    'envios': {
      title: 'Envíos y devoluciones',
      body: '<p><strong>Envío estándar:</strong> gratuito en pedidos desde 120 € (tras aplicar descuentos). Por debajo de ese importe, 4,95 €. Entrega en 24–72 h laborables en la península.</p><p><strong>Envío express:</strong> 7,95 €. Entrega en 24 h laborables si haces tu pedido antes de las 14:00 h.</p><p><strong>Recogida en el atelier:</strong> gratuita. Carrer de la Palla, 8 · El Born, Barcelona. Miércoles a sábado, de 10:00 a 19:00 h, con cita previa.</p><p><strong>Baleares:</strong> entrega en 48–96 h laborables. <strong>Internacional (UE):</strong> desde 12,90 €, según destino, con entrega en 3–6 días laborables.</p><h3>Cambios y devoluciones</h3><p>Dispones de <strong>30 días naturales</strong> desde la recepción para cambiar una talla o devolver tu compra. Escríbenos a hola@musa.example con tu número de pedido y te enviamos una etiqueta de devolución. La primera devolución o cambio en la península es gratuita.</p><p>Las prendas deben devolverse sin usar, con sus etiquetas y en su embalaje original. Los accesorios de higiene (aros) deben conservar el precinto.</p><p class="micro"><em>Nota: esta web es una demostración de cliente. No se procesan pagos ni se envían pedidos reales.</em></p>'
    },
    'condiciones': {
      title: 'Condiciones de compra',
      body: '<p>Estas condiciones regulan las compras realizadas en la tienda online de MUSA (demostración). Al confirmar un pedido declaras haber leído y aceptado estas condiciones y la política de privacidad.</p><h3>Precios y pago</h3><p>Todos los precios se muestran en euros con los impuestos incluidos. Los gastos de envío se calculan antes de confirmar el pedido. Aceptamos tarjeta de crédito y débito, Bizum, Apple Pay y transferencia bancaria.</p><h3>Proceso de compra</h3><p>El pedido se prepara en un máximo de 24 h laborables. Recibirás un correo de confirmación con el número de seguimiento en cuanto salga de nuestro taller.</p><h3>Disponibilidad</h3><p>Todas las piezas se producen en series cortas. Si un artículo se agota después de realizar tu pedido, te avisaremos en 24 h y te propondremos un cambio o el reembolso íntegro.</p><h3>Garantía</h3><p>Todas nuestras prendas cuentan con dos años de garantía legal frente a defectos de fabricación. Escríbenos a hola@musa.example y lo resolveremos.</p><p class="micro"><em>Demostración: ningún pedido realizado en esta web tiene validez contractual ni genera cargos.</em></p>'
    },
    'aviso-legal': {
      title: 'Aviso legal',
      body: '<p>En cumplimiento del artículo 10 de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico, se informa de que este sitio web es un <strong>proyecto de demostración</strong> creado para un cliente ficticio.</p><p><strong>Titular:</strong> MUSA Studio (marca de demostración).<br><strong>Domicilio:</strong> Carrer de la Palla, 8 · 08003 Barcelona.<br><strong>Correo:</strong> hola@musa.example</p><p>Los datos de contacto, la dirección física, el teléfono y el correo electrónico son ficticios y se utilizan únicamente con fines ilustrativos. MUSA no es una tienda real y no vende ni distribuye productos a través de esta web.</p><h3>Propiedad intelectual</h3><p>El diseño, los textos, la identidad visual y el código de esta web han sido creados específicamente para esta demostración. Las fotografías son imágenes de stock gratuito de Pexels, utilizadas conforme a su licencia; los créditos completos figuran en el archivo README del proyecto.</p><h3>Responsabilidad</h3><p>Este sitio se ofrece «tal cual», sin garantía de disponibilidad ininterrumpida. El titular no se responsabiliza del uso que terceros puedan hacer de la información aquí publicada.</p>'
    },
    'privacidad': {
      title: 'Política de privacidad',
      body: '<p>En MUSA (demostración) nos tomamos en serio tus datos. Esta política explica qué información recogemos y cómo la usamos.</p><h3>Qué datos tratamos</h3><ul><li><strong>Datos de compra:</strong> nombre, correo electrónico, teléfono y dirección, utilizados únicamente para gestionar y entregar tu pedido.</li><li><strong>Newsletter:</strong> tu correo electrónico, para enviarte La Carta MUSA si nos das tu consentimiento.</li><li><strong>Datos técnicos:</strong> esta web no utiliza cookies de seguimiento ni herramientas de analítica de terceros.</li></ul><h3>Dónde se guardan</h3><p>Esta es una demostración local: tu bolsa, favoritos y preferencias se guardan únicamente en el almacenamiento local de tu navegador (<em>localStorage</em>) y nunca se envían a ningún servidor.</p><h3>Tus derechos</h3><p>Puedes acceder, rectificar, suprimir u oponerte al tratamiento de tus datos escribiendo a hola@musa.example. También puedes eliminar tus datos locales borrando los datos del sitio desde tu navegador.</p><h3>Base jurídica</h3><p>La ejecución del contrato (pedidos) y tu consentimiento expreso (newsletter), conforme al RGPD (UE) 2016/679 y la LOPDGDD 3/2018.</p>'
    },
    'cookies': {
      title: 'Política de cookies',
      body: '<p>Esta web no utiliza cookies publicitarias, de perfilado ni de analítica. No verás ningún banner de cookies porque no hay nada que consentir.</p><h3>Almacenamiento local técnico</h3><p>Utilizamos el almacenamiento local del navegador (<em>localStorage</em>) para recordar tu bolsa de la compra, tus favoritos y tu código de bienvenida. Esta información permanece en tu dispositivo, no se comparte con terceros y puedes borrarla en cualquier momento desde los ajustes de tu navegador.</p><h3>Recursos externos</h3><p>Las fuentes tipográficas, los iconos y las fotografías se sirven desde este mismo dominio. No se cargan scripts ni píxeles de terceros.</p><p>Si en el futuro incorporáramos cookies analíticas o de marketing, actualizaríamos esta política y solicitaríamos tu consentimiento previo.</p>'
    }
  };

  /* Medidas orientativas del cuerpo en cm */
  var SIZE_TABLE = {
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    rows: [
      { label: 'Pecho', values: [82, 86, 92, 98, 104] },
      { label: 'Cintura', values: [64, 68, 74, 80, 86] },
      { label: 'Cadera', values: [90, 94, 100, 106, 112] },
      { label: 'Hombro', values: [37, 38, 39, 40.5, 42] },
      { label: 'Largo de manga', values: [58, 59, 60, 61, 62] },
      { label: 'Largo de talle', values: [40, 41, 42, 43, 44] }
    ],
    eu: ['34', '36', '38', '40', '42'],
    uk: ['6', '8', '10', '12', '14']
  };

  var STORE_KEYS = {
    cart: 'musa:cart:v1',
    wish: 'musa:wish:v1',
    promo: 'musa:promo:v1',
    news: 'musa:news:v1'
  };

  /* ---------- Utilidades ---------- */
  var FREE_SHIPPING = 120;
  var SHIPPING_STANDARD = 4.95;
  var SHIPPING_EXPRESS = 7.95;
  var PROMO_CODE = 'MUSA10';
  var PROMO_RATE = 0.10;

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  function icon(name, extraClass) {
    return '<svg class="icon' + (extraClass ? ' ' + extraClass : '') + '" aria-hidden="true" focusable="false"><use href="#i-' + name + '"></use></svg>';
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  var nf = new Intl.NumberFormat('es-ES', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  function money(n) { return nf.format(Math.round(n * 100) / 100) + ' €'; }
  function ratingText(n) { return n.toFixed(1).replace('.', ','); }

  function safeParse(raw, fallback) {
    if (!raw) return fallback;
    try {
      var parsed = JSON.parse(raw);
      return parsed == null ? fallback : parsed;
    } catch (err) { return fallback; }
  }

  function storageGet(key, fallback) {
    try { return safeParse(window.localStorage.getItem(key), fallback); } catch (err) { return fallback; }
  }

  function storageSet(key, value) {
    try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (err) { /* almacenamiento no disponible */ }
  }

  /* ---------- Estado ---------- */
  var state = {
    cart: [],
    wish: [],
    promo: '',
    newsEmail: '',
    filter: 'todo',
    sort: 'featured',
    shipping: 'estandar',
    sizeUnit: 'cm',
    sizeSelected: 'M',
    recommended: null,
    lastFocus: null
  };

  var pd = { id: null, size: '', qty: 1, view: 0 };

  function loadState() {
    var cart = storageGet(STORE_KEYS.cart, []);
    if (!Array.isArray(cart)) cart = [];
    state.cart = cart.filter(function (it) {
      var p = PRODUCT_MAP[it && it.id];
      return p && p.sizes.indexOf(it.size) !== -1 && Number(it.qty) >= 1;
    }).map(function (it) {
      return { id: it.id, size: it.size, qty: Math.min(9, Math.max(1, Math.floor(Number(it.qty)))) };
    });
    /* Fusionar duplicados por si el almacenamiento venía manipulado */
    var merged = [];
    state.cart.forEach(function (it) {
      var found = merged.filter(function (m) { return m.id === it.id && m.size === it.size; })[0];
      if (found) found.qty = Math.min(9, found.qty + it.qty); else merged.push(it);
    });
    state.cart = merged;

    var wish = storageGet(STORE_KEYS.wish, []);
    state.wish = Array.isArray(wish) ? wish.filter(function (id, i, arr) { return PRODUCT_MAP[id] && arr.indexOf(id) === i; }) : [];

    var promo = storageGet(STORE_KEYS.promo, '');
    state.promo = promo === PROMO_CODE ? PROMO_CODE : '';

    var news = storageGet(STORE_KEYS.news, '');
    state.newsEmail = typeof news === 'string' ? news : '';
  }

  function saveCart() { storageSet(STORE_KEYS.cart, state.cart); }
  function saveWish() { storageSet(STORE_KEYS.wish, state.wish); }
  function savePromo() { storageSet(STORE_KEYS.promo, state.promo); }

  function cartKey(id, size) { return id + '::' + size; }

  function calcTotals(shippingMethod) {
    var subtotal = 0;
    var count = 0;
    state.cart.forEach(function (it) {
      var p = PRODUCT_MAP[it.id];
      if (!p) return;
      subtotal += p.price * it.qty;
      count += it.qty;
    });
    var discount = state.promo && subtotal > 0 ? Math.round(subtotal * PROMO_RATE * 100) / 100 : 0;
    var discounted = subtotal - discount;
    var standard = discounted >= FREE_SHIPPING ? 0 : SHIPPING_STANDARD;
    var method = shippingMethod || 'estandar';
    var shipping = method === 'express' ? SHIPPING_EXPRESS : method === 'recogida' ? 0 : standard;
    return {
      subtotal: subtotal,
      discount: discount,
      discounted: discounted,
      standard: standard,
      freeStandard: standard === 0,
      shipping: shipping,
      total: discounted + shipping,
      count: count,
      method: method
    };
  }

  /* ---------- Toasts ---------- */
  function toast(message, iconName) {
    var region = $('#toastRegion');
    if (!region) return;
    while (region.children.length >= 3) region.removeChild(region.firstElementChild);
    var el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = icon(iconName || 'check') + '<span>' + escapeHtml(message) + '</span>';
    region.appendChild(el);
    window.setTimeout(function () {
      el.classList.add('is-leaving');
      window.setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 380);
    }, 3000);
  }

  function pulse(el) {
    if (!el) return;
    el.classList.remove('is-pulsing');
    void el.offsetWidth;
    el.classList.add('is-pulsing');
    window.setTimeout(function () { el.classList.remove('is-pulsing'); }, 650);
  }

  /* ---------- Catálogo ---------- */
  function getVisibleProducts() {
    var list = PRODUCTS.map(function (p, i) { return { p: p, i: i }; });
    if (state.filter !== 'todo') list = list.filter(function (x) { return x.p.cat === state.filter; });
    var sort = state.sort;
    list.sort(function (a, b) {
      if (sort === 'price-asc') return a.p.price - b.p.price || a.i - b.i;
      if (sort === 'price-desc') return b.p.price - a.p.price || a.i - b.i;
      if (sort === 'name') return a.p.name.localeCompare(b.p.name, 'es');
      if (sort === 'new') {
        var na = a.p.isNew ? 0 : 1, nb = b.p.isNew ? 0 : 1;
        return na - nb || a.i - b.i;
      }
      return a.i - b.i;
    });
    return list.map(function (x) { return x.p; });
  }

  function productCardHTML(p, index) {
    var wished = state.wish.indexOf(p.id) !== -1;
    var badge = p.badge
      ? '<span class="badge ' + (p.badgeTone === 'wine' ? 'badge--wine ' : '') + 'product-card__badge">' + escapeHtml(p.badge) + '</span>'
      : '';
    var quickLabel = p.sizes.length === 1 ? 'única' : 'M';
    return '<article class="product-card" data-id="' + p.id + '" style="--i:' + index + '">' +
      '<div class="product-card__media">' +
        '<button class="product-card__open" type="button" data-open-product="' + p.id + '" aria-label="Ver ficha de ' + escapeHtml(p.name) + ', ' + money(p.price) + '">' +
          '<img src="' + p.img + '" alt="' + escapeHtml(p.name + ' en color ' + p.color) + '" width="900" height="1125" loading="lazy" decoding="async">' +
          '<span class="product-card__view">Ver pieza ' + icon('plus') + '</span>' +
        '</button>' +
        badge +
        '<button class="fav-btn product-card__fav" type="button" data-fav="' + p.id + '" aria-label="' + (wished ? 'Quitar ' + escapeHtml(p.name) + ' de favoritos' : 'Añadir ' + escapeHtml(p.name) + ' a favoritos') + '" aria-pressed="' + wished + '">' + icon('heart') + '</button>' +
        '<button class="product-card__quick" type="button" data-quick-add="' + p.id + '" aria-label="Añadir ' + escapeHtml(p.name) + ' a la bolsa en talla ' + quickLabel + '">' + icon('bag') + '<span>Añadir</span></button>' +
      '</div>' +
      '<div class="product-card__info">' +
        '<div class="product-card__row">' +
          '<span class="product-card__cat">' + CATS[p.cat] + '</span>' +
          '<span class="product-card__rating" aria-label="Valoración ' + ratingText(p.rating) + ' sobre 5">' + icon('star') + ' ' + ratingText(p.rating) + ' <span>(' + p.reviews + ')</span></span>' +
        '</div>' +
        '<h3 class="product-card__name"><button type="button" data-open-product="' + p.id + '">' + escapeHtml(p.name) + '</button></h3>' +
        '<div class="product-card__foot">' +
          '<span class="product-card__price">' + money(p.price) + '</span>' +
          '<span class="product-card__color"><i style="background:' + p.hex + '" aria-hidden="true"></i>' + escapeHtml(p.color) + '</span>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function renderProducts() {
    var grid = $('#productGrid');
    if (!grid) return;
    var list = getVisibleProducts();
    if (list.length) {
      grid.innerHTML = list.map(productCardHTML).join('');
    } else {
      grid.innerHTML = '<div class="product-grid__empty"><strong>No hay piezas en esta categoría.</strong><p>Prueba con otra categoría o vuelve a ver la colección completa.</p></div>';
    }
    var count = $('#productCount');
    if (count) count.textContent = list.length + (list.length === 1 ? ' pieza' : ' piezas');

    $$('[data-filter-count]').forEach(function (el) {
      var key = el.getAttribute('data-filter-count');
      var n = key === 'todo' ? PRODUCTS.length : PRODUCTS.filter(function (p) { return p.cat === key; }).length;
      el.textContent = n;
    });
    $$('#productFilters .filter').forEach(function (btn) {
      var active = btn.getAttribute('data-filter') === state.filter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    var sortSelect = $('#sortSelect');
    if (sortSelect) sortSelect.value = state.sort;
  }

  function syncProductFavButtons() {
    $$('[data-fav]').forEach(function (btn) {
      var id = btn.getAttribute('data-fav');
      var p = PRODUCT_MAP[id];
      if (!p) return;
      var on = state.wish.indexOf(id) !== -1;
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.setAttribute('aria-label', on ? 'Quitar ' + p.name + ' de favoritos' : 'Añadir ' + p.name + ' a favoritos');
    });
    if (pd.id) syncPdWish();
  }

  /* ---------- Bolsa ---------- */
  function addToCart(id, size, qty, opts) {
    opts = opts || {};
    var p = PRODUCT_MAP[id];
    if (!p) return false;
    if (p.sizes.indexOf(size) === -1) return false;
    qty = Math.min(9, Math.max(1, Math.floor(Number(qty) || 1)));
    var existing = state.cart.filter(function (it) { return it.id === id && it.size === size; })[0];
    if (existing) {
      existing.qty = Math.min(9, existing.qty + qty);
    } else {
      state.cart.push({ id: id, size: size, qty: qty });
    }
    saveCart();
    renderCart();
    pulse($('#bagCount'));
    if (!opts.silent) {
      toast(p.name + ' · ' + (p.sizes.length === 1 ? 'talla única' : 'talla ' + size) + ' añadida a la bolsa', 'bag');
    }
    if (opts.open) openCart();
    return true;
  }

  function removeFromCart(key) {
    var idx = -1;
    state.cart.forEach(function (it, i) { if (cartKey(it.id, it.size) === key) idx = i; });
    if (idx === -1) return;
    var it = state.cart[idx];
    var p = PRODUCT_MAP[it.id];
    state.cart.splice(idx, 1);
    if (!state.cart.length) state.promo = '';
    saveCart();
    savePromo();
    renderCart();
    if (p) toast(p.name + ' eliminada de la bolsa', 'trash');
  }

  function changeCartQty(key, delta) {
    var it = state.cart.filter(function (x) { return cartKey(x.id, x.size) === key; })[0];
    if (!it) return;
    var next = Math.min(9, Math.max(1, it.qty + delta));
    if (next === it.qty) {
      if (delta > 0) toast('Máximo 9 unidades por referencia', 'bag');
      return;
    }
    it.qty = next;
    saveCart();
    renderCart();
  }

  function changeCartSize(key, newSize) {
    var idx = -1;
    state.cart.forEach(function (it, i) { if (cartKey(it.id, it.size) === key) idx = i; });
    if (idx === -1) return;
    var it = state.cart[idx];
    var p = PRODUCT_MAP[it.id];
    if (!p || p.sizes.indexOf(newSize) === -1 || newSize === it.size) return;
    var targetKey = cartKey(it.id, newSize);
    var twin = state.cart.filter(function (x, i) { return i !== idx && cartKey(x.id, x.size) === targetKey; })[0];
    if (twin) {
      twin.qty = Math.min(9, twin.qty + it.qty);
      state.cart.splice(idx, 1);
    } else {
      it.size = newSize;
    }
    saveCart();
    renderCart();
    toast(p.name + ' · talla cambiada a ' + (p.sizes.length === 1 ? 'única' : newSize), 'check');
  }

  function cartItemHTML(it, index) {
    var p = PRODUCT_MAP[it.id];
    var key = cartKey(it.id, it.size);
    var single = p.sizes.length === 1;
    var sizeControl;
    if (single) {
      sizeControl = '<span class="cart-item__meta">Talla <strong>Única</strong></span>';
    } else {
      var opts = p.sizes.map(function (s) {
        return '<option value="' + s + '"' + (s === it.size ? ' selected' : '') + '>' + s + '</option>';
      }).join('');
      sizeControl = '<div class="cart-item__size"><label for="cart-size-' + index + '">Talla</label>' +
        '<div class="select-wrap select-wrap--mini"><select id="cart-size-' + index + '" data-cart-size="' + key + '" aria-label="Talla de ' + escapeHtml(p.name) + '">' + opts + '</select>' + icon('chevron-down') + '</div></div>';
    }
    return '<article class="cart-item" data-key="' + key + '" style="animation-delay:' + (index * 45) + 'ms">' +
      '<button class="cart-item__media" type="button" data-open-product="' + p.id + '" aria-label="Ver ficha de ' + escapeHtml(p.name) + '">' +
        '<img src="' + p.img + '" alt="' + escapeHtml(p.name + ' en color ' + p.color) + '" width="92" height="115" loading="lazy">' +
      '</button>' +
      '<div class="cart-item__body">' +
        '<div class="cart-item__top">' +
          '<div><p class="cart-item__cat">' + CATS[p.cat] + '</p>' +
          '<h3 class="cart-item__name"><button type="button" data-open-product="' + p.id + '">' + escapeHtml(p.name) + '</button></h3>' +
          '<p class="cart-item__meta" style="margin-top:5px"><i style="background:' + p.hex + '" aria-hidden="true"></i>' + escapeHtml(p.color) + (single ? ' · Talla única' : '') + '</p></div>' +
          '<p class="cart-item__price">' + money(p.price * it.qty) + '</p>' +
        '</div>' +
        '<div class="cart-item__controls">' +
          sizeControl +
          '<div class="qty qty--sm" role="group" aria-label="Cantidad de ' + escapeHtml(p.name) + '">' +
            '<button type="button" data-cart-dec="' + key + '" aria-label="Reducir cantidad de ' + escapeHtml(p.name) + '"' + (it.qty <= 1 ? ' disabled' : '') + '>' + icon('minus') + '</button>' +
            '<output aria-live="polite">' + it.qty + '</output>' +
            '<button type="button" data-cart-inc="' + key + '" aria-label="Aumentar cantidad de ' + escapeHtml(p.name) + '">' + icon('plus') + '</button>' +
          '</div>' +
          '<button class="cart-item__remove" type="button" data-cart-remove="' + key + '" aria-label="Eliminar ' + escapeHtml(p.name) + ' de la bolsa">' + icon('trash') + '</button>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function renderCart() {
    var t = calcTotals('estandar');
    var bagCount = $('#bagCount');
    if (bagCount) {
      bagCount.textContent = t.count;
      bagCount.setAttribute('data-count', String(t.count));
      bagCount.setAttribute('aria-hidden', 'false');
    }
    var cartOpenBtn = $('#cartOpen');
    if (cartOpenBtn) cartOpenBtn.setAttribute('aria-label', 'Abrir bolsa, ' + t.count + (t.count === 1 ? ' artículo' : ' artículos'));

    var empty = $('#cartEmpty');
    var content = $('.cart-content');
    var foot = $('#cartFoot');
    var drawerCount = $('#cartDrawerCount');
    if (drawerCount) drawerCount.textContent = '(' + t.count + ')';

    var isEmpty = state.cart.length === 0;
    if (empty) empty.hidden = !isEmpty;
    if (content) content.hidden = isEmpty;
    if (foot) foot.hidden = isEmpty;
    var items = $('#cartItems');
    if (items) items.innerHTML = state.cart.map(cartItemHTML).join('');

    /* Progreso de envío gratuito */
    var progress = $('#shipProgress');
    var msg = $('#shipMessage');
    var bar = $('#shipBar');
    var barWrap = $('#shipProgressBar');
    if (progress && msg && bar) {
      var missing = Math.max(0, FREE_SHIPPING - t.discounted);
      var pct = Math.min(100, Math.round((t.discounted / FREE_SHIPPING) * 100));
      progress.classList.toggle('is-free', missing <= 0);
      msg.innerHTML = missing > 0
        ? 'Te faltan <strong>' + money(missing) + '</strong> para disfrutar del envío estándar gratuito.'
        : '<strong>¡Enhorabuena!</strong> Tu pedido ya tiene envío estándar gratuito.';
      bar.style.width = pct + '%';
      if (barWrap) barWrap.setAttribute('aria-valuenow', String(pct));
    }

    var subtotalEl = $('#cartSubtotal');
    if (subtotalEl) subtotalEl.textContent = money(t.subtotal);
    var discRow = $('#cartDiscountRow');
    if (discRow) discRow.hidden = t.discount <= 0;
    var discEl = $('#cartDiscount');
    if (discEl) discEl.textContent = '−' + money(t.discount);
    var discLabel = $('#cartDiscountLabel');
    if (discLabel) discLabel.textContent = state.promo ? '(' + state.promo + ')' : '';
    var shipEl = $('#cartShipping');
    if (shipEl) shipEl.textContent = t.freeStandard ? 'Gratis' : money(SHIPPING_STANDARD);
    var totalEl = $('#cartTotal');
    if (totalEl) totalEl.textContent = money(t.total);

    var promoForm = $('#promoForm');
    var promoApplied = $('#promoApplied');
    var promoCodeLabel = $('#promoCodeLabel');
    if (promoForm) promoForm.hidden = !!state.promo;
    if (promoApplied) promoApplied.hidden = !state.promo;
    if (promoCodeLabel) promoCodeLabel.textContent = state.promo || PROMO_CODE;

    if (typeof syncCheckoutIfOpen === 'function') syncCheckoutIfOpen();
    if (typeof syncCartFootHeight === 'function') syncCartFootHeight();
  }

  function applyPromo(rawCode) {
    var code = String(rawCode || '').trim().toUpperCase();
    var msgEl = $('#promoMsg');
    var input = $('#promoInput');
    if (!code) {
      if (msgEl) { msgEl.className = 'promo__msg'; msgEl.textContent = 'Escribe un código de regalo.'; }
      if (input) input.focus();
      return false;
    }
    if (code === PROMO_CODE) {
      state.promo = code;
      savePromo();
      if (input) input.value = '';
      renderCart();
      toast('Código ' + PROMO_CODE + ' aplicado · −10 %', 'gift');
      return true;
    }
    if (msgEl) {
      msgEl.className = 'promo__msg';
      msgEl.textContent = 'Ese código no es válido o ha caducado. Prueba con ' + PROMO_CODE + '.';
    }
    if (input) { input.focus(); input.select(); }
    return false;
  }

  function removePromo() {
    state.promo = '';
    savePromo();
    var msgEl = $('#promoMsg');
    if (msgEl) { msgEl.className = 'promo__msg is-ok'; msgEl.textContent = 'Código eliminado de tu bolsa.'; }
    renderCart();
  }

  /* ---------- Favoritos ---------- */
  function wishItemHTML(id, index) {
    var p = PRODUCT_MAP[id];
    return '<article class="wish-item" data-id="' + id + '" style="animation-delay:' + (index * 45) + 'ms">' +
      '<button class="wish-item__media" type="button" data-open-product="' + id + '" aria-label="Ver ficha de ' + escapeHtml(p.name) + '">' +
        '<img src="' + p.img + '" alt="' + escapeHtml(p.name + ' en color ' + p.color) + '" width="92" height="115" loading="lazy">' +
      '</button>' +
      '<div class="wish-item__body">' +
        '<p class="wish-item__cat">' + CATS[p.cat] + '</p>' +
        '<h3 class="wish-item__name"><button type="button" data-open-product="' + id + '">' + escapeHtml(p.name) + '</button></h3>' +
        '<p class="wish-item__price">' + money(p.price) + '</p>' +
        '<div class="wish-item__actions">' +
          '<button class="btn btn--outline" type="button" data-wish-add="' + id + '"><span>Añadir a la bolsa</span>' + icon('bag') + '</button>' +
          '<button class="wish-item__remove" type="button" data-wish-remove="' + id + '" aria-label="Quitar ' + escapeHtml(p.name) + ' de favoritos">' + icon('close') + '</button>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function renderWish() {
    var n = state.wish.length;
    var wishCount = $('#wishCount');
    if (wishCount) { wishCount.textContent = n; wishCount.setAttribute('data-count', String(n)); }
    var drawerCount = $('#wishDrawerCount');
    if (drawerCount) drawerCount.textContent = '(' + n + ')';
    var openBtn = $('#wishlistOpen');
    if (openBtn) openBtn.setAttribute('aria-label', 'Abrir favoritos, ' + n + (n === 1 ? ' artículo' : ' artículos'));
    var empty = $('#wishEmpty');
    if (empty) empty.hidden = n > 0;
    var wrap = $('#wishItems');
    if (wrap) wrap.innerHTML = state.wish.map(wishItemHTML).join('');
  }

  function toggleWish(id) {
    var p = PRODUCT_MAP[id];
    if (!p) return;
    var idx = state.wish.indexOf(id);
    if (idx === -1) {
      state.wish.push(id);
      toast(p.name + ' guardada en favoritos', 'heart');
    } else {
      state.wish.splice(idx, 1);
      toast(p.name + ' eliminada de favoritos', 'heart');
    }
    saveWish();
    renderWish();
    syncProductFavButtons();
    pulse($('#wishCount'));
  }

  /* ---------- Búsqueda ---------- */
  function searchProducts(query) {
    var q = String(query || '').trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    var norm = function (s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
    var nq = norm(q);
    var tokens = nq.split(/\s+/).filter(Boolean);
    return PRODUCTS.filter(function (p) {
      var hay = norm([p.name, p.cat, CATS[p.cat], p.color, p.badge, p.desc, p.composition, p.fit].join(' '));
      return tokens.every(function (tk) { return hay.indexOf(tk) !== -1; });
    });
  }

  function searchRowHTML(p) {
    return '<button class="search-row" type="button" data-open-product="' + p.id + '">' +
      '<img src="' + p.img + '" alt="" width="68" height="85" loading="lazy">' +
      '<span><span class="search-row__cat">' + CATS[p.cat] + ' · ' + escapeHtml(p.color) + '</span><span class="search-row__name">' + escapeHtml(p.name) + '</span></span>' +
      '<span class="search-row__price">' + money(p.price) + '</span>' +
      '<span class="search-row__arrow">' + icon('arrow-right') + '</span>' +
    '</button>';
  }

  function renderSearch(query) {
    var wrap = $('#searchResults');
    if (!wrap) return;
    var q = String(query || '').trim();
    var results = searchProducts(q);
    var isQuery = q.length > 0;
    if (!results.length) {
      wrap.innerHTML = '<p class="search-empty">No encontramos nada para <strong>«' + escapeHtml(q) + '»</strong>. Prueba con «abrigo», «seda», «burdeos» o echa un vistazo a la colección completa.</p>' +
        '<button class="btn btn--outline btn--sm" type="button" data-search-clear><span>Ver todas las piezas</span>' + icon('arrow-right') + '</button>';
      return;
    }
    var label = isQuery
      ? results.length + (results.length === 1 ? ' pieza encontrada' : ' piezas encontradas')
      : 'Selección MUSA · piezas destacadas';
    wrap.innerHTML = '<p class="search-results__label">' + label + '</p>' + results.map(searchRowHTML).join('');
  }

  /* ---------- Capas: bloqueo de scroll, foco e inert ---------- */
  function anyDialogOpen() { return $$('dialog[open]').length > 0; }

  function syncCartFootHeight() {
    var foot = $('#cartFoot');
    if (foot) {
      var h = foot.hidden ? 0 : foot.offsetHeight;
      document.documentElement.style.setProperty('--cart-foot-h', h + 'px');
    }
  }

  function syncLayers() {
    var drawersOpen = $$('.drawer.is-open').length > 0;
    var cartOpen = $('#cartDrawer').classList.contains('is-open');
    var searchOpen = !$('#searchOverlay').hidden;
    var menuOpen = !$('#mobileMenu').hidden;
    var backdrop = $('#drawerBackdrop');
    if (backdrop) backdrop.hidden = !drawersOpen;
    var root = document.documentElement;
    root.classList.toggle('no-scroll', drawersOpen || searchOpen || menuOpen || anyDialogOpen());
    root.classList.toggle('drawer-open', drawersOpen);
    root.classList.toggle('drawer-cart', cartOpen);
    if (cartOpen) syncCartFootHeight();
    var main = $('#main'), footer = $('.site-footer'), header = $('#siteHeader'), announce = $('.announce');
    var hideAll = drawersOpen || searchOpen;
    var hideContent = hideAll || menuOpen;
    if (main) main.inert = hideContent;
    if (footer) footer.inert = hideContent;
    if (header) header.inert = hideAll;
    if (announce) announce.inert = hideAll;
  }

  function focusables(container) {
    return $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', container)
      .filter(function (el) { return el.getClientRects().length > 0 && !el.hidden && el.getAttribute('aria-hidden') !== 'true'; });
  }

  function trapTab(container, e) {
    var f = focusables(container);
    if (!f.length) { e.preventDefault(); container.focus(); return; }
    var first = f[0], last = f[f.length - 1];
    var active = document.activeElement;
    if (e.shiftKey) {
      if (active === first || !container.contains(active) || active === container) { e.preventDefault(); last.focus(); }
    } else if (active === last || !container.contains(active)) {
      e.preventDefault(); first.focus();
    }
  }

  function topLayer() {
    if (anyDialogOpen()) return null; /* los dialog nativos gestionan su propio foco */
    if (!$('#searchOverlay').hidden) return { el: $('.search-overlay__inner'), type: 'search' };
    if (!$('#mobileMenu').hidden) return { el: $('#mobileMenu'), type: 'menu' };
    var open = $('.drawer.is-open');
    if (open) return { el: open, type: 'drawer' };
    return null;
  }

  /* ---------- Drawers ---------- */
  function setExpanded(sel, on) {
    var btn = $(sel);
    if (btn) btn.setAttribute('aria-expanded', on ? 'true' : 'false');
  }

  function openDrawer(name) {
    var isCart = name === 'cart';
    var target = isCart ? $('#cartDrawer') : $('#wishlistDrawer');
    var other = isCart ? $('#wishlistDrawer') : $('#cartDrawer');
    var wasOtherOpen = other.classList.contains('is-open');
    var wasTargetOpen = target.classList.contains('is-open');
    if (!wasOtherOpen && !wasTargetOpen) state.lastFocus = document.activeElement;

    if (wasOtherOpen) {
      other.classList.remove('is-open');
      other.setAttribute('aria-hidden', 'true');
    }
    if (!wasTargetOpen) {
      /* Cerrar buscador o menú si estuvieran abiertos */
      if (!wasOtherOpen) closeSearch(false, true);
      if (!$('#mobileMenu').hidden) closeMobileMenu(false);
      target.classList.add('is-open');
      target.setAttribute('aria-hidden', 'false');
      syncLayers();
      var focusTarget = isCart ? $('#cartClose') : $('#wishlistClose');
      if (focusTarget) focusTarget.focus({ preventScroll: true });
    }
    setExpanded('#cartOpen', isCart);
    setExpanded('#wishlistOpen', !isCart);
    if (!isCart) renderWish();
  }

  function closeDrawer(restoreFocus) {
    var open = $('.drawer.is-open');
    if (!open) return;
    open.classList.remove('is-open');
    open.setAttribute('aria-hidden', 'true');
    setExpanded('#cartOpen', false);
    setExpanded('#wishlistOpen', false);
    syncLayers();
    if (restoreFocus !== false && state.lastFocus && typeof state.lastFocus.focus === 'function') {
      try { state.lastFocus.focus({ preventScroll: true }); } catch (err) { /* ignore */ }
    }
    state.lastFocus = null;
  }

  function openCart() { renderCart(); openDrawer('cart'); }
  function openWishlist() { renderWish(); openDrawer('wishlist'); }

  /* ---------- Menú móvil ---------- */
  function openMobileMenu() {
    if (!anyDialogOpen()) state.lastFocus = document.activeElement;
    closeSearch(false, true);
    if ($('.drawer.is-open')) closeDrawer(false);
    var menu = $('#mobileMenu');
    menu.hidden = false;
    var toggle = $('#menuToggle');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Cerrar menú');
    syncLayers();
    var first = $('a', menu);
    if (first) first.focus({ preventScroll: true });
  }

  function closeMobileMenu(restoreFocus) {
    var menu = $('#mobileMenu');
    if (menu.hidden) return;
    menu.hidden = true;
    var toggle = $('#menuToggle');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menú');
    syncLayers();
    if (restoreFocus !== false) toggle.focus({ preventScroll: true });
  }

  /* ---------- Buscador ---------- */
  function openSearch(prefill) {
    if (!anyDialogOpen()) state.lastFocus = document.activeElement;
    if ($('.drawer.is-open')) closeDrawer(false);
    if (!$('#mobileMenu').hidden) closeMobileMenu(false);
    var overlay = $('#searchOverlay');
    var input = $('#searchInput');
    overlay.hidden = false;
    setExpanded('#searchOpen', true);
    input.value = prefill || '';
    renderSearch(input.value);
    syncLayers();
    window.setTimeout(function () { input.focus(); if (input.value) input.select(); }, 30);
  }

  function closeSearch(restoreFocus, silent) {
    var overlay = $('#searchOverlay');
    if (overlay.hidden) return;
    overlay.hidden = true;
    setExpanded('#searchOpen', false);
    syncLayers();
    if (restoreFocus !== false && !silent) {
      if (state.lastFocus && typeof state.lastFocus.focus === 'function') {
        try { state.lastFocus.focus({ preventScroll: true }); } catch (err) { /* ignore */ }
      }
      state.lastFocus = null;
    }
  }

  /* ---------- Ficha de producto ---------- */
  function syncPdWish() {
    var btn = $('#pdWish');
    if (!btn || !pd.id) return;
    var p = PRODUCT_MAP[pd.id];
    var on = state.wish.indexOf(pd.id) !== -1;
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.setAttribute('aria-label', on ? 'Quitar ' + p.name + ' de favoritos' : 'Guardar ' + p.name + ' en favoritos');
  }

  function renderPdSizes() {
    var wrap = $('#pdSizes');
    if (!wrap || !pd.id) return;
    var p = PRODUCT_MAP[pd.id];
    wrap.innerHTML = p.sizes.map(function (s) {
      var active = s === pd.size;
      return '<button class="size-btn' + (active ? ' is-active' : '') + '" type="button" data-pd-size="' + s + '" aria-pressed="' + active + '">' + s + '</button>';
    }).join('');
  }

  function updatePdPrice() {
    var p = PRODUCT_MAP[pd.id];
    if (!p) return;
    var qtyEl = $('#pdQty');
    if (qtyEl) qtyEl.textContent = pd.qty;
    var addPrice = $('#pdAddPrice');
    if (addPrice) addPrice.textContent = money(p.price * pd.qty);
  }

  function setPdSize(size) {
    var p = PRODUCT_MAP[pd.id];
    if (!p || p.sizes.indexOf(size) === -1) return;
    pd.size = size;
    renderPdSizes();
  }

  function setPdView(view) {
    pd.view = view;
    var stage = $('#pdStage');
    if (stage) stage.setAttribute('data-view', String(view));
    var tag = $('#pdViewTag');
    var labels = ['Vista completa', 'Detalle · escote y hombro', 'Detalle · caída y acabado'];
    if (tag) tag.textContent = labels[view] || labels[0];
    $$('.pd__thumb').forEach(function (btn) {
      var on = Number(btn.getAttribute('data-pd-view')) === view;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var img = $('#pdImage');
    var p = PRODUCT_MAP[pd.id];
    if (img && p) img.alt = p.name + ' en color ' + p.color + ' — ' + (labels[view] || labels[0]).toLowerCase();
  }

  function openProduct(id) {
    var p = PRODUCT_MAP[id];
    if (!p) return;
    if ($('.drawer.is-open')) closeDrawer(false);
    closeSearch(false, true);
    if (!$('#mobileMenu').hidden) closeMobileMenu(false);

    pd.id = id; pd.qty = 1; pd.view = 0;
    pd.size = p.sizes.length === 1 ? p.sizes[0] : '';

    var img = $('#pdImage');
    img.src = p.img;
    var thumb0 = $('#pdThumb0'), thumb1 = $('#pdThumb1'), thumb2 = $('#pdThumb2');
    if (thumb0) { thumb0.src = p.img; thumb0.alt = ''; }
    if (thumb1) { thumb1.src = p.img; thumb1.alt = ''; }
    if (thumb2) { thumb2.src = p.img; thumb2.alt = ''; }

    var badge = $('#pdBadge');
    if (badge) {
      if (p.badge) {
        badge.hidden = false;
        badge.textContent = p.badge;
        badge.className = 'badge pd__badge' + (p.badgeTone === 'wine' ? ' badge--wine' : '');
      } else {
        badge.hidden = true;
      }
    }
    $('#pdCategory').textContent = CATS[p.cat];
    $('#pdTitle').textContent = p.name;
    $('#pdPrice').textContent = money(p.price);
    $('#pdReviews').textContent = ratingText(p.rating) + ' · ' + p.reviews + ' opiniones';
    $('#pdDesc').textContent = p.desc;
    $('#pdSwatch').style.background = p.hex;
    $('#pdColor').textContent = p.color;
    $('#pdFit').textContent = p.fit;
    $('#pdComposition').textContent = p.composition;
    $('#pdCare').textContent = p.care;

    renderPdSizes();
    updatePdPrice();
    syncPdWish();
    var accs = $$('.mini-acc', $('#productDialog'));
    accs.forEach(function (d, i) { d.open = i === 0; });

    var dialog = $('#productDialog');
    if (!dialog.open) dialog.showModal();
    setPdView(0);
    syncLayers();
    dialog.scrollTop = 0;
    var closeBtn = $('.modal-close', dialog);
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  function closeProduct() {
    var dialog = $('#productDialog');
    if (dialog.open) dialog.close();
  }

  function addFromProduct() {
    var p = PRODUCT_MAP[pd.id];
    if (!p) return;
    if (!pd.size) {
      toast('Elige una talla para continuar', 'sparkle');
      var first = $('#pdSizes .size-btn');
      if (first) first.focus();
      var wrap = $('#pdSizes');
      if (wrap) {
        wrap.classList.remove('is-shake');
        void wrap.offsetWidth;
        wrap.classList.add('is-shake');
      }
      return;
    }
    var size = pd.size;
    var qty = pd.qty;
    closeProduct();
    addToCart(pd.id, size, qty, { silent: true });
    openCart();
    toast(p.name + ' · ' + (p.sizes.length === 1 ? 'talla única' : 'talla ' + size) + ' añadida a la bolsa', 'bag');
  }

  /* ---------- Guía de tallas ---------- */
  function formatMeasure(value, unit) {
    if (unit === 'in') {
      var inches = Math.round((value / 2.54) * 10) / 10;
      return nf.format(inches);
    }
    return nf.format(value);
  }

  function renderSizeTable() {
    var wrap = $('#sizeTableWrap');
    if (!wrap) return;
    var unit = state.sizeUnit;
    var unitLabel = unit === 'cm' ? 'cm' : 'in';
    var head = '<tr><th scope="col"><span class="sr-only">Medida</span></th>' + SIZE_TABLE.sizes.map(function (s) {
      return '<th scope="col"><button class="size-col-btn" type="button" data-size-pick="' + s + '" aria-pressed="' + (s === state.sizeSelected) + '" aria-label="Seleccionar talla ' + s + '">' + s + '</button></th>';
    }).join('') + '</tr>';

    var body = '';
    body += '<tr><th scope="row">Equivalencia EU</th>' + SIZE_TABLE.eu.map(function (v, i) { return '<td data-size-cell="' + SIZE_TABLE.sizes[i] + '">' + v + '</td>'; }).join('') + '</tr>';
    body += '<tr><th scope="row">Equivalencia UK</th>' + SIZE_TABLE.uk.map(function (v, i) { return '<td data-size-cell="' + SIZE_TABLE.sizes[i] + '">' + v + '</td>'; }).join('') + '</tr>';
    SIZE_TABLE.rows.forEach(function (row) {
      body += '<tr><th scope="row">' + row.label + ' <small>(' + unitLabel + ')</small></th>' + row.values.map(function (v, i) {
        return '<td data-size-cell="' + SIZE_TABLE.sizes[i] + '">' + formatMeasure(v, unit) + '</td>';
      }).join('') + '</tr>';
    });

    wrap.innerHTML = '<table class="size-table"><caption>Medidas orientativas del cuerpo en ' + (unit === 'cm' ? 'centímetros' : 'pulgadas') + ' · Talla seleccionada: <strong>' + state.sizeSelected + '</strong></caption>' +
      '<thead>' + head + '</thead><tbody>' + body + '</tbody></table>';
    applySizeSelection();
  }

  function applySizeSelection() {
    var wrap = $('#sizeTableWrap');
    if (!wrap) return;
    $$('[data-size-cell]', wrap).forEach(function (cell) {
      if (cell.tagName === 'TD') cell.classList.toggle('is-selected', cell.getAttribute('data-size-cell') === state.sizeSelected);
    });
    $$('.size-col-btn', wrap).forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-size-pick') === state.sizeSelected ? 'true' : 'false');
    });
    var cap = $('caption strong', wrap);
    if (cap) cap.textContent = state.sizeSelected;
  }

  function applyRecommended(size) {
    var wrap = $('#sizeTableWrap');
    if (!wrap) return;
    $$('td[data-size-cell]', wrap).forEach(function (cell) {
      cell.classList.toggle('is-recommended', !!size && cell.getAttribute('data-size-cell') === size);
    });
    $$('.size-col-btn', wrap).forEach(function (btn) {
      btn.classList.toggle('is-recommended', !!size && btn.getAttribute('data-size-pick') === size);
    });
  }

  function recommendSize(cm) {
    if (cm <= 84) return 'XS';
    if (cm <= 89) return 'S';
    if (cm <= 95) return 'M';
    if (cm <= 101) return 'L';
    return 'XL';
  }

  function openSizeGuide() {
    state.sizeUnit = state.sizeUnit || 'cm';
    state.recommended = null;
    renderSizeTable();
    $$('.unit-toggle button').forEach(function (b) {
      var on = b.getAttribute('data-unit') === state.sizeUnit;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var res = $('#sizeResult');
    if (res) { res.textContent = ''; res.classList.remove('is-error'); }
    var dlg = $('#sizeDialog');
    if (!dlg.open) dlg.showModal();
    syncLayers();
    dlg.scrollTop = 0;
    var closeBtn = $('.modal-close', dlg);
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  /* ---------- Artículos ---------- */
  function openArticle(key) {
    var a = ARTICLES[key];
    if (!a) return;
    var img = $('#articleImage');
    img.src = a.image; img.alt = a.alt;
    $('#articleMeta').textContent = a.meta;
    $('#articleTitle').textContent = a.title;
    $('#articleBody').innerHTML = a.body.join('');
    var dlg = $('#articleDialog');
    if (!dlg.open) dlg.showModal();
    syncLayers();
    dlg.scrollTop = 0;
    var closeBtn = $('.modal-close', dlg);
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  /* ---------- Información legal ---------- */
  function openLegal(key) {
    var doc = LEGAL[key];
    if (!doc) return;
    $('#legalTitle').textContent = doc.title;
    $('#legalBody').innerHTML = doc.body;
    var dlg = $('#legalDialog');
    if (!dlg.open) dlg.showModal();
    syncLayers();
    dlg.scrollTop = 0;
    var closeBtn = $('.modal-close', dlg);
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  /* ---------- Portapapeles ---------- */
  function copyText(text) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      document.body.removeChild(ta);
      return ok;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        toast('«' + text + '» copiado al portapapeles', 'copy');
      }, function () {
        if (fallback()) toast('«' + text + '» copiado al portapapeles', 'copy');
        else toast('No se pudo copiar. Selecciona el texto manualmente.', 'copy');
      });
    } else if (fallback()) {
      toast('«' + text + '» copiado al portapapeles', 'copy');
    } else {
      toast('No se pudo copiar. Selecciona el texto manualmente.', 'copy');
    }
  }

  /* ---------- Newsletter ---------- */
  function showNewsletterSuccess(email) {
    var form = $('#newsletterForm');
    var success = $('#newsletterSuccess');
    if (form) form.hidden = true;
    if (success) {
      success.hidden = false;
      var p = success.querySelector('p:not(.eyebrow)');
      if (p && email && !p.getAttribute('data-done')) {
        p.setAttribute('data-done', '1');
      }
    }
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value || '').trim());
  }

  function handleNewsletterSubmit(e) {
    e.preventDefault();
    var form = $('#newsletterForm');
    var emailInput = $('#newsletterEmail');
    var consent = $('#newsletterConsent');
    var error = $('#newsletterError');
    var email = emailInput.value.trim();
    if (!email) {
      error.textContent = 'Escribe tu correo electrónico para suscribirte.';
      emailInput.setAttribute('aria-invalid', 'true'); emailInput.focus();
      return;
    }
    if (!isValidEmail(email)) {
      error.textContent = 'Ese correo no parece válido. Revisa que tenga el formato nombre@correo.com.';
      emailInput.setAttribute('aria-invalid', 'true'); emailInput.focus();
      return;
    }
    if (!consent.checked) {
      error.textContent = 'Marca la casilla para aceptar la política de privacidad.';
      emailInput.removeAttribute('aria-invalid'); consent.focus();
      return;
    }
    error.textContent = '';
    emailInput.removeAttribute('aria-invalid');
    var btn = form.querySelector('button[type="submit"]');
    if (btn) btn.classList.add('is-loading');
    window.setTimeout(function () {
      if (btn) btn.classList.remove('is-loading');
      state.newsEmail = email;
      storageSet(STORE_KEYS.news, email);
      showNewsletterSuccess(email);
      toast('Bienvenida a la casa. Tu código es MUSA10', 'gift');
    }, 550);
  }

  /* ---------- Checkout (demostración) ---------- */
  var checkout = { step: 1, busy: false, orderId: '' };

  function checkoutItemHTML(it) {
    var p = PRODUCT_MAP[it.id];
    return '<div class="checkout-item">' +
      '<div class="checkout-item__media"><img src="' + p.img + '" alt="" width="52" height="65" loading="lazy"><span class="checkout-item__qty">' + it.qty + '</span></div>' +
      '<div class="checkout-item__info"><strong>' + escapeHtml(p.name) + '</strong><span>' + escapeHtml(p.color) + ' · ' + (p.sizes.length === 1 ? 'Talla única' : 'Talla ' + it.size) + '</span></div>' +
      '<span class="checkout-item__price">' + money(p.price * it.qty) + '</span>' +
    '</div>';
  }

  function renderCheckoutSummary() {
    if (checkout.step === 3) return;
    var t = calcTotals(state.shipping);
    var items = $('#checkoutItems');
    if (items) items.innerHTML = state.cart.map(checkoutItemHTML).join('');
    var countEl = $('#coItemsCount');
    if (countEl) countEl.textContent = '(' + t.count + (t.count === 1 ? ' pieza' : ' piezas') + ')';

    $('#coSubtotal').textContent = money(t.subtotal);
    var discRow = $('#coDiscountRow');
    discRow.hidden = t.discount <= 0;
    $('#coDiscount').textContent = '−' + money(t.discount);
    $('#coDiscountLabel').textContent = state.promo ? '(' + state.promo + ')' : '';
    $('#coShipping').textContent = t.shipping === 0 ? 'Gratis' : money(t.shipping);
    $('#coTotal').textContent = money(t.total);
    $('#coSubmitTotal').textContent = money(t.total);

    /* Precio del envío estándar en las opciones */
    var stdPrice = $('[data-ship-price="estandar"]');
    if (stdPrice) {
      stdPrice.classList.toggle('is-free', t.freeStandard);
      stdPrice.innerHTML = t.freeStandard ? '<del>' + money(SHIPPING_STANDARD) + '</del>Gratis' : money(SHIPPING_STANDARD);
    }
    var expressPrice = $('[data-ship-price="express"]');
    if (expressPrice) expressPrice.textContent = money(SHIPPING_EXPRESS);

    var note = $('#coShippingNote');
    if (note) {
      var missing = Math.max(0, FREE_SHIPPING - t.discounted);
      if (state.shipping === 'express') note.textContent = 'Entrega express en 24 h laborables si realizas el pedido antes de las 14:00 h.';
      else if (state.shipping === 'recogida') note.textContent = 'Te avisaremos por correo cuando tu pedido esté listo. Recogida con cita previa, mié–sáb de 10 a 19 h.';
      else if (t.freeStandard) note.textContent = 'Tu pedido supera los 120 €: el envío estándar es gratuito.';
      else note.textContent = 'Añade ' + money(missing) + ' más para conseguir el envío estándar gratuito (o elige recogida en el atelier).';
    }
  }

  function syncCheckoutIfOpen() {
    var dlg = $('#checkoutDialog');
    if (dlg && dlg.open && checkout.step !== 3) renderCheckoutSummary();
  }

  function setCheckoutStep(step) {
    checkout.step = step;
    $$('.checkout-step').forEach(function (sec) {
      sec.hidden = Number(sec.getAttribute('data-step')) !== step;
    });
    $$('[data-step-indicator]').forEach(function (li) {
      var n = Number(li.getAttribute('data-step-indicator'));
      li.classList.toggle('is-active', n === step);
      li.classList.toggle('is-done', n < step);
      if (n === step) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
    });
    var aside = $('.checkout__aside');
    if (aside) aside.hidden = step === 3;
  }

  function setSummaryExpanded(expanded) {
    var aside = $('.checkout__aside');
    var btn = $('#coSummaryToggle');
    if (aside) aside.classList.toggle('is-expanded', !!expanded);
    if (btn) btn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
  }

  function openCheckout() {
    if (!state.cart.length) {
      toast('Tu bolsa está vacía. Añade una pieza para continuar.', 'bag');
      return;
    }
    closeDrawer(false);
    setSummaryExpanded(false);
    var dlg = $('#checkoutDialog');
    if (checkout.step === 3) resetCheckout(true);
    setCheckoutStep(1);
    checkout.busy = false;
    var btn = $('#placeOrder');
    if (btn) { btn.disabled = false; btn.classList.remove('is-loading'); }
    renderCheckoutSummary();
    if (!dlg.open) dlg.showModal();
    syncLayers();
    dlg.scrollTop = 0;
    var first = $('#coEmail');
    if (first) window.setTimeout(function () { if (dlg.open && checkout.step === 1) first.focus({ preventScroll: true }); }, 60);
  }

  function closeCheckout() {
    var dlg = $('#checkoutDialog');
    if (dlg.open) dlg.close();
  }

  function resetCheckout(keepDelivery) {
    var form = $('#checkoutForm');
    if (!form) return;
    form.reset();
    $$('.field', form).forEach(function (f) { f.classList.remove('has-error', 'is-valid'); });
    $$('.field__error', form).forEach(function (e) { e.textContent = ''; });
    $$('[aria-invalid]', form).forEach(function (el) { el.removeAttribute('aria-invalid'); });
    var terms = $('#coTerms');
    if (terms) terms.checked = false;
    var termsLabel = terms ? terms.closest('.checkbox') : null;
    if (termsLabel) termsLabel.classList.remove('has-error');
    var errTerms = $('#err-coTerms');
    if (errTerms) errTerms.textContent = '';
    if (!keepDelivery) { /* nada más: el formulario completo se ha reiniciado */ }
    state.shipping = 'estandar';
    var std = $('#shipEstandar');
    if (std) std.checked = true;
    setCheckoutStep(1);
    setSummaryExpanded(false);
    var aside = $('.checkout__aside');
    if (aside) aside.hidden = false;
  }

  function setFieldError(id, message) {
    var input = document.getElementById(id);
    var err = document.getElementById('err-' + id);
    var field = input ? input.closest('.field') : null;
    if (err) err.textContent = message || '';
    if (field) {
      field.classList.toggle('has-error', !!message);
      field.classList.toggle('is-valid', !message && !!(input && input.value.trim()));
    }
    if (input) {
      if (message) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
    }
    return !message;
  }

  function clearFormErrors(form) {
    $$('.field', form).forEach(function (f) { if (f.classList.contains('has-error')) { f.classList.remove('has-error'); var inp = $('input, select', f); if (inp) inp.removeAttribute('aria-invalid'); } });
    $$('.field__error', form).forEach(function (e) { e.textContent = ''; });
  }

  function validateDelivery() {
    var ok = true;
    var firstInvalid = null;
    function check(id, message) {
      var valid = setFieldError(id, message);
      if (!valid) {
        ok = false;
        if (!firstInvalid) firstInvalid = document.getElementById(id);
      }
      return valid;
    }
    var email = $('#coEmail').value.trim();
    if (!email) check('coEmail', 'Escribe tu correo electrónico.');
    else if (!isValidEmail(email)) check('coEmail', 'Revisa el formato del correo (nombre@correo.com).');
    else setFieldError('coEmail', '');

    check('coFirstName', $('#coFirstName').value.trim().length >= 2 ? '' : 'Escribe tu nombre.');
    check('coLastName', $('#coLastName').value.trim().length >= 2 ? '' : 'Escribe tus apellidos.');

    var phone = $('#coPhone').value.trim();
    if (phone && !/^[+\d][\d\s().-]{6,}$/.test(phone)) check('coPhone', 'Revisa el teléfono (solo números, mínimo 7 dígitos).');
    else setFieldError('coPhone', '');

    check('coAddress', $('#coAddress').value.trim().length >= 5 ? '' : 'Escribe tu dirección completa (calle y número).');

    var country = $('#coCountry').value;
    var zip = $('#coZip').value.trim();
    if (!zip) check('coZip', 'Escribe tu código postal.');
    else if ((country === 'ES' || country === 'ES-BCN') && !/^\d{5}$/.test(zip)) check('coZip', 'El código postal en España tiene 5 dígitos.');
    else if (country !== 'ES' && country !== 'ES-BCN' && zip.length < 3) check('coZip', 'Revisa el código postal.');
    else setFieldError('coZip', '');

    check('coCity', $('#coCity').value.trim().length >= 2 ? '' : 'Escribe tu ciudad.');

    if (!ok) {
      toast('Revisa los campos marcados en amarillo', 'sparkle');
      if (firstInvalid) {
        firstInvalid.scrollIntoView({ block: 'center', behavior: 'smooth' });
        firstInvalid.focus({ preventScroll: true });
      }
    }
    return ok;
  }

  function luhnValid(number) {
    var sum = 0, alt = false;
    for (var i = number.length - 1; i >= 0; i--) {
      var n = parseInt(number.charAt(i), 10);
      if (alt) { n *= 2; if (n > 9) n -= 9; }
      sum += n;
      alt = !alt;
    }
    return sum % 10 === 0;
  }

  function validatePayment() {
    var ok = true;
    var firstInvalid = null;
    function check(id, message) {
      var valid = setFieldError(id, message);
      if (!valid) { ok = false; if (!firstInvalid) firstInvalid = document.getElementById(id); }
      return valid;
    }
    var digits = $('#coCard').value.replace(/\D/g, '');
    if (!digits) check('coCard', 'Escribe el número de tu tarjeta.');
    else if (digits.length !== 16 || !luhnValid(digits)) check('coCard', 'Revisa el número de tarjeta (16 dígitos). Puedes usar 4242 4242 4242 4242.');
    else setFieldError('coCard', '');

    check('coCardName', $('#coCardName').value.trim().length >= 3 ? '' : 'Escribe el nombre del titular tal como aparece en la tarjeta.');

    var exp = $('#coExp').value.trim();
    var expMatch = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(exp);
    if (!expMatch) {
      check('coExp', 'Usa el formato MM/AA.');
    } else {
      var month = Number(expMatch[1]);
      var year = 2000 + Number(expMatch[2]);
      var now = new Date();
      var expired = year < now.getFullYear() || (year === now.getFullYear() && month < now.getMonth() + 1);
      check('coExp', expired ? 'Esta tarjeta está caducada. Usa una fecha vigente.' : '');
    }

    var cvc = $('#coCvc').value.trim();
    check('coCvc', /^\d{3,4}$/.test(cvc) ? '' : 'El CVC tiene 3 o 4 dígitos.');

    var terms = $('#coTerms');
    var errTerms = $('#err-coTerms');
    var termsLabel = terms.closest('.checkbox');
    if (!terms.checked) {
      ok = false;
      errTerms.textContent = 'Debes aceptar las condiciones de compra para continuar.';
      termsLabel.classList.add('has-error');
      if (!firstInvalid) firstInvalid = terms;
    } else {
      errTerms.textContent = '';
      termsLabel.classList.remove('has-error');
    }

    if (!ok) {
      toast('Revisa los datos de pago', 'sparkle');
      if (firstInvalid) {
        firstInvalid.scrollIntoView({ block: 'center', behavior: 'smooth' });
        var focusEl = firstInvalid === terms ? terms : firstInvalid;
        try { focusEl.focus({ preventScroll: true }); } catch (err) { /* ignore */ }
      }
    }
    return ok;
  }

  function shippingEstimateLabel(method) {
    if (method === 'express') return '24 h laborables';
    if (method === 'recogida') return 'Recogida en el atelier · Mié–Sáb, 10–19 h';
    return '24–72 h laborables';
  }

  function placeOrder() {
    if (checkout.busy || !state.cart.length) return;
    var t = calcTotals(state.shipping);
    var btn = $('#placeOrder');
    checkout.busy = true;
    if (btn) { btn.classList.add('is-loading'); btn.disabled = true; }

    var firstName = $('#coFirstName').value.trim();
    var email = $('#coEmail').value.trim();
    var cardDigits = $('#coCard').value.replace(/\D/g, '');
    var orderId = 'MUSA-' + String(Math.floor(10000 + Math.random() * 90000));
    checkout.orderId = orderId;

    window.setTimeout(function () {
      checkout.busy = false;
      if (btn) { btn.classList.remove('is-loading'); btn.disabled = false; }
      var dlg = $('#checkoutDialog');
      if (!dlg.open) return;

      $('#successFirstName').textContent = firstName;
      $('#successOrderId').textContent = '#' + orderId;
      $('#successEmail').textContent = email;

      var rows = state.cart.map(function (it) {
        var p = PRODUCT_MAP[it.id];
        var sizeLabel = p.sizes.length === 1 ? 'Única' : it.size;
        return '<div class="success-summary__item"><span>' + escapeHtml(p.name) + ' <em>· ' + escapeHtml(p.color) + ' · Talla ' + sizeLabel + ' × ' + it.qty + '</em></span><strong>' + money(p.price * it.qty) + '</strong></div>';
      }).join('');
      var methodLabel = state.shipping === 'express' ? 'Envío express' : state.shipping === 'recogida' ? 'Recogida en el atelier' : 'Envío estándar';
      var summary = $('#successSummary');
      summary.innerHTML =
        '<div class="success-summary__row"><span>Número de pedido</span><strong>#' + orderId + '</strong></div>' +
        '<div class="success-summary__row"><span>Entrega estimada</span><strong>' + shippingEstimateLabel(state.shipping) + '</strong></div>' +
        '<div class="success-summary__items">' + rows + '</div>' +
        '<div class="success-summary__row"><span>Método</span><strong>' + methodLabel + ' · Tarjeta ' + (cardDigits ? '•••• ' + cardDigits.slice(-4) : '') + '</strong></div>' +
        '<div class="success-summary__row"><span>Envío</span><strong>' + (t.shipping === 0 ? 'Gratis' : money(t.shipping)) + '</strong></div>' +
        (t.discount > 0 ? '<div class="success-summary__row"><span>Descuento (' + state.promo + ')</span><strong>−' + money(t.discount) + '</strong></div>' : '') +
        '<div class="success-summary__row success-summary__row--total"><span>Total</span><strong>' + money(t.total) + '</strong></div>';

      /* Vaciar la bolsa y el código promo */
      state.cart = [];
      state.promo = '';
      saveCart();
      savePromo();
      renderCart();
      setCheckoutStep(3);
      dlg.scrollTop = 0;
      syncLayers();
      var next = $('#successContinue');
      if (next) next.focus({ preventScroll: true });
      toast('Pedido de demostración confirmado · #' + orderId, 'check');
    }, 1100);
  }

  function fillDeliveryDemo() {
    var values = {
      coEmail: 'clara.marin@ejemplo.com',
      coFirstName: 'Clara',
      coLastName: 'Marín Soler',
      coPhone: '+34 600 123 456',
      coAddress: 'Carrer de la Plata, 12',
      coExtra: '2º 1ª · Timbre «Marín»',
      coZip: '08003',
      coCity: 'Barcelona'
    };
    Object.keys(values).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.value = values[id];
      setFieldError(id, '');
    });
    var country = $('#coCountry');
    country.value = 'ES';
    setFieldError('coCountry', '');
    var std = $('#shipEstandar');
    if (std) std.checked = true;
    state.shipping = 'estandar';
    renderCheckoutSummary();
    toast('Datos de entrega de prueba completados', 'sparkle');
    var email = $('#coEmail');
    if (email) email.focus({ preventScroll: true });
  }

  function fillPaymentDemo() {
    var values = { coCard: '4242 4242 4242 4242', coCardName: 'CLARA MARÍN', coExp: '12/28', coCvc: '123' };
    Object.keys(values).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.value = values[id];
      setFieldError(id, '');
    });
    var terms = $('#coTerms');
    terms.checked = true;
    terms.closest('.checkbox').classList.remove('has-error');
    $('#err-coTerms').textContent = '';
    toast('Tarjeta de prueba completada', 'sparkle');
  }

  /* ---------- Comportamientos de página ---------- */
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var announceIdx = 0;
  var announceTimer = null;
  var parallaxEls = [];

  function prefersReduced() { return reduceMotion.matches; }

  function scrollToSection(sel) {
    var el = typeof sel === 'string' ? $(sel) : sel;
    if (!el) return;
    try { el.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'start' }); }
    catch (err) { el.scrollIntoView(); }
  }

  function closeLayersForDialog() {
    if ($('.drawer.is-open')) closeDrawer(false);
    closeSearch(false, true);
    if (!$('#mobileMenu').hidden) closeMobileMenu(false);
  }

  /* Anuncios rotativos */
  function showAnnounce(i) {
    var items = $$('[data-announce]');
    if (!items.length) return;
    announceIdx = ((i % items.length) + items.length) % items.length;
    items.forEach(function (el, idx) { el.classList.toggle('is-active', idx === announceIdx); });
  }
  function startAnnounce() {
    window.clearInterval(announceTimer);
    if (prefersReduced()) return;
    announceTimer = window.setInterval(function () { showAnnounce(announceIdx + 1); }, 4500);
  }

  /* Scroll: cabecera, progreso, parallax, scrollspy y botón volver arriba */
  var ticking = false;
  var spyIds = ['coleccion', 'lookbook', 'atelier', 'diario'];

  function updateParallax() {
    if (prefersReduced() || window.innerWidth < 760) return;
    var vh = window.innerHeight;
    parallaxEls.forEach(function (el) {
      var host = el.parentElement || el;
      var r = host.getBoundingClientRect();
      if (r.bottom < -120 || r.top > vh + 120) return;
      var speed = parseFloat(el.getAttribute('data-parallax')) || 0.05;
      var progress = (r.top + r.height / 2 - vh / 2) / vh;
      el.style.setProperty('--py', (-progress * speed * 620).toFixed(1) + 'px');
    });
  }

  function updateSpy(y) {
    var headerH = $('#siteHeader') ? $('#siteHeader').offsetHeight : 78;
    var probe = y + headerH + 140;
    var current = '';
    spyIds.forEach(function (id) {
      var sec = document.getElementById(id);
      if (!sec) return;
      var top = sec.getBoundingClientRect().top + y;
      if (top <= probe) current = id;
    });
    $$('.main-nav [data-nav]').forEach(function (a) {
      a.classList.toggle('is-active', a.getAttribute('data-nav') === current);
    });
  }

  function handleScrollFrame() {
    ticking = false;
    var y = window.scrollY || window.pageYOffset || 0;
    var header = $('#siteHeader');
    if (header) header.classList.toggle('is-scrolled', y > 8);
    var docH = document.documentElement.scrollHeight - window.innerHeight;
    var prog = docH > 0 ? Math.min(1, Math.max(0, y / docH)) : 0;
    var hp = $('#headerProgress');
    if (hp) hp.style.width = (prog * 100).toFixed(2) + '%';
    var toTop = $('#toTop');
    if (toTop) toTop.classList.toggle('is-visible', y > 720);
    updateParallax();
    updateSpy(y);
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(handleScrollFrame);
  }

  function initReveal() {
    var els = $$('.reveal');
    if (!('IntersectionObserver' in window) || prefersReduced()) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -5% 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Delegación de eventos ---------- */
  function defaultSizeFor(p) { return p.sizes.length === 1 ? p.sizes[0] : 'M'; }

  function handleDelegatedClick(e) {
    var t = e.target;
    if (!(t instanceof Element)) return;
    var el;

    if ((el = t.closest('[data-legal]'))) {
      e.preventDefault();
      var key = el.getAttribute('data-legal');
      if (key === 'privacidad' && $('#newsletterForm') && !$('#newsletterForm').hidden && el.closest('#newsletterForm')) {
        /* enlace legal dentro de la newsletter */
      }
      closeLayersForDialog();
      openLegal(key);
      return;
    }

    if ((el = t.closest('[data-close-dialog]'))) {
      var dlg = el.closest('dialog');
      if (dlg) dlg.close();
      return;
    }

    if ((el = t.closest('[data-open-product]'))) {
      openProduct(el.getAttribute('data-open-product'));
      return;
    }

    if ((el = t.closest('[data-fav]'))) {
      toggleWish(el.getAttribute('data-fav'));
      return;
    }

    if ((el = t.closest('[data-quick-add]'))) {
      var qid = el.getAttribute('data-quick-add');
      var qp = PRODUCT_MAP[qid];
      if (!qp) return;
      var qs = defaultSizeFor(qp);
      addToCart(qid, qs, 1, { silent: true });
      toast(qp.name + ' · ' + (qp.sizes.length === 1 ? 'talla única' : 'talla ' + qs) + ' añadida a la bolsa', 'bag');
      return;
    }

    if ((el = t.closest('[data-add-look]'))) {
      var look = LOOKS[el.getAttribute('data-add-look')];
      if (!look) return;
      look.items.forEach(function (id) {
        var p = PRODUCT_MAP[id];
        if (p) addToCart(id, defaultSizeFor(p), 1, { silent: true });
      });
      openCart();
      toast('Look «' + look.name + '» añadido · 3 piezas en talla M', 'bag');
      return;
    }

    if ((el = t.closest('[data-cart-dec]'))) { changeCartQty(el.getAttribute('data-cart-dec'), -1); return; }
    if ((el = t.closest('[data-cart-inc]'))) { changeCartQty(el.getAttribute('data-cart-inc'), 1); return; }
    if ((el = t.closest('[data-cart-remove]'))) { removeFromCart(el.getAttribute('data-cart-remove')); return; }

    if ((el = t.closest('[data-wish-add]'))) {
      var wid = el.getAttribute('data-wish-add');
      var wp = PRODUCT_MAP[wid];
      if (!wp) return;
      var ws = defaultSizeFor(wp);
      addToCart(wid, ws, 1, { silent: true });
      toast(wp.name + ' · ' + (wp.sizes.length === 1 ? 'talla única' : 'talla ' + ws) + ' añadida a la bolsa', 'bag');
      return;
    }
    if ((el = t.closest('[data-wish-remove]'))) { toggleWish(el.getAttribute('data-wish-remove')); return; }

    if ((el = t.closest('[data-open-sizeguide]'))) {
      closeLayersForDialog();
      openSizeGuide();
      return;
    }

    if ((el = t.closest('[data-open-article]'))) {
      closeLayersForDialog();
      openArticle(el.getAttribute('data-open-article'));
      return;
    }

    if ((el = t.closest('[data-copy]'))) {
      copyText(el.getAttribute('data-copy'));
      return;
    }

    if ((el = t.closest('[data-drawer-action="explore"]'))) {
      closeDrawer(false);
      scrollToSection('#coleccion');
      return;
    }

    if ((el = t.closest('[data-search-term]'))) {
      var input = $('#searchInput');
      input.value = el.getAttribute('data-search-term');
      renderSearch(input.value);
      input.focus();
      return;
    }

    if ((el = t.closest('[data-search-clear]'))) {
      state.filter = 'todo';
      renderProducts();
      closeSearch(false, true);
      scrollToSection('#coleccion');
      return;
    }

    if ((el = t.closest('[data-pd-view]'))) {
      setPdView(Number(el.getAttribute('data-pd-view')) || 0);
      return;
    }

    if ((el = t.closest('[data-pd-size]'))) {
      setPdSize(el.getAttribute('data-pd-size'));
      return;
    }

    if ((el = t.closest('[data-size-pick]'))) {
      state.sizeSelected = el.getAttribute('data-size-pick');
      applySizeSelection();
      return;
    }

    if ((el = t.closest('td[data-size-cell]'))) {
      state.sizeSelected = el.getAttribute('data-size-cell');
      applySizeSelection();
      return;
    }

    if ((el = t.closest('#productFilters .filter'))) {
      state.filter = el.getAttribute('data-filter') || 'todo';
      renderProducts();
      return;
    }

    if ((el = t.closest('#careAccordion .accordion__trigger'))) {
      var item = el.closest('.accordion__item');
      var wasOpen = item.classList.contains('is-open');
      $$('#careAccordion .accordion__item').forEach(function (it) {
        it.classList.remove('is-open');
        var trig = $('.accordion__trigger', it);
        if (trig) trig.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('is-open');
        el.setAttribute('aria-expanded', 'true');
      }
      return;
    }
  }

  /* ---------- Inicialización y listeners ---------- */
  function init() {
    loadState();
    renderProducts();
    renderCart();
    renderWish();
    renderSearch('');
    if (state.newsEmail) showNewsletterSuccess(state.newsEmail);
    parallaxEls = $$('[data-parallax]');
    initReveal();

    /* Cabecera y navegación */
    var menuToggle = $('#menuToggle');
    if (menuToggle) menuToggle.addEventListener('click', function () {
      if ($('#mobileMenu').hidden) openMobileMenu(); else closeMobileMenu(true);
    });
    $$('#mobileMenu a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function () { closeMobileMenu(false); });
    });
    var searchOpenBtn = $('#searchOpen');
    if (searchOpenBtn) searchOpenBtn.addEventListener('click', function () {
      if ($('#searchOverlay').hidden) openSearch(''); else closeSearch(true);
    });
    var cartOpenBtn = $('#cartOpen');
    if (cartOpenBtn) cartOpenBtn.addEventListener('click', openCart);
    var wishOpenBtn = $('#wishlistOpen');
    if (wishOpenBtn) wishOpenBtn.addEventListener('click', openWishlist);

    /* Buscador */
    var searchClose = $('#searchClose');
    if (searchClose) searchClose.addEventListener('click', function () { closeSearch(true); });
    var searchOverlay = $('#searchOverlay');
    if (searchOverlay) searchOverlay.addEventListener('click', function (e) {
      if (e.target === searchOverlay) closeSearch(true);
    });
    var searchInput = $('#searchInput');
    if (searchInput) {
      searchInput.addEventListener('input', function (e) { renderSearch(e.target.value); });
      searchInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          var first = $('#searchResults .search-row');
          if (first) first.click();
        }
      });
    }

    /* Drawers */
    var cartClose = $('#cartClose');
    if (cartClose) cartClose.addEventListener('click', function () { closeDrawer(true); });
    var wishClose = $('#wishlistClose');
    if (wishClose) wishClose.addEventListener('click', function () { closeDrawer(true); });
    var backdrop = $('#drawerBackdrop');
    if (backdrop) backdrop.addEventListener('click', function () { closeDrawer(true); });

    /* Delegación global */
    document.addEventListener('click', handleDelegatedClick);

    /* Cambios en la bolsa (talla) y filtros */
    var cartDrawer = $('#cartDrawer');
    if (cartDrawer) cartDrawer.addEventListener('change', function (e) {
      var target = e.target;
      if (target && target.matches && target.matches('[data-cart-size]')) {
        var key = target.getAttribute('data-cart-size');
        var newSize = target.value;
        var id = key.split('::')[0];
        changeCartSize(key, newSize);
        var replacement = $$('#cartItems [data-cart-size]').filter(function (s) { return s.getAttribute('data-cart-size') === cartKey(id, newSize); })[0];
        if (replacement) replacement.focus({ preventScroll: true });
      }
    });

    var sortSelect = $('#sortSelect');
    if (sortSelect) sortSelect.addEventListener('change', function (e) {
      state.sort = e.target.value;
      renderProducts();
    });

    /* Promo */
    var promoForm = $('#promoForm');
    if (promoForm) promoForm.addEventListener('submit', function (e) {
      e.preventDefault();
      applyPromo($('#promoInput').value);
    });
    var promoRemove = $('#promoRemove');
    if (promoRemove) promoRemove.addEventListener('click', function () {
      removePromo();
      var inp = $('#promoInput');
      if (inp) inp.focus();
    });

    /* Ficha de producto */
    var pdWish = $('#pdWish');
    if (pdWish) pdWish.addEventListener('click', function () { if (pd.id) toggleWish(pd.id); });
    var pdMinus = $('#pdMinus');
    if (pdMinus) pdMinus.addEventListener('click', function () { pd.qty = Math.max(1, pd.qty - 1); updatePdPrice(); });
    var pdPlus = $('#pdPlus');
    if (pdPlus) pdPlus.addEventListener('click', function () {
      if (pd.qty >= 9) { toast('Máximo 9 unidades por referencia', 'bag'); return; }
      pd.qty = Math.min(9, pd.qty + 1);
      updatePdPrice();
    });
    var pdAdd = $('#pdAdd');
    if (pdAdd) pdAdd.addEventListener('click', addFromProduct);
    var pdSizeGuide = $('#pdSizeGuide');
    if (pdSizeGuide) pdSizeGuide.addEventListener('click', openSizeGuide);

    /* Guía de tallas */
    var unitToggle = $('.unit-toggle');
    if (unitToggle) unitToggle.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('[data-unit]') : null;
      if (!btn) return;
      state.sizeUnit = btn.getAttribute('data-unit') === 'in' ? 'in' : 'cm';
      $$('.unit-toggle button').forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      renderSizeTable();
      applyRecommended(state.recommended);
    });
    var sizeFinder = $('#sizeFinder');
    if (sizeFinder) sizeFinder.addEventListener('submit', function (e) {
      e.preventDefault();
      var raw = $('#chestInput').value.trim().replace(',', '.');
      var cm = parseFloat(raw);
      var res = $('#sizeResult');
      if (!raw || isNaN(cm) || cm < 70 || cm > 130) {
        res.classList.add('is-error');
        res.textContent = 'Introduce una medida de pecho entre 70 y 130 cm. Si tienes dudas, mide tu prenda favorita y compárala con la tabla.';
        state.recommended = null;
        applyRecommended(null);
        $('#chestInput').focus();
        return;
      }
      var size = recommendSize(cm);
      state.recommended = size;
      res.classList.remove('is-error');
      res.innerHTML = 'Con ' + nf.format(Math.round(cm * 10) / 10) + ' cm de pecho, tu talla MUSA es la <strong>' + size + '</strong>. Si estás entre dos tallas, elige la mayor para un caído más fluido.';
      applyRecommended(size);
    });

    /* Artículos */
    var articleExplore = $('#articleExplore');
    if (articleExplore) articleExplore.addEventListener('click', function () {
      var d = $('#articleDialog'); if (d.open) d.close();
      window.setTimeout(function () { scrollToSection('#diario'); }, 60);
    });
    var articleShopLink = $('#articleShopLink');
    if (articleShopLink) articleShopLink.addEventListener('click', function () {
      var d = $('#articleDialog'); if (d.open) d.close();
      window.setTimeout(function () { scrollToSection('#coleccion'); }, 60);
    });

    /* Newsletter */
    var newsForm = $('#newsletterForm');
    if (newsForm) {
      newsForm.addEventListener('submit', handleNewsletterSubmit);
      var newsEmail = $('#newsletterEmail');
      if (newsEmail) newsEmail.addEventListener('input', function () {
        newsEmail.removeAttribute('aria-invalid');
        $('#newsletterError').textContent = '';
      });
      var consent = $('#newsletterConsent');
      if (consent) consent.addEventListener('change', function () { $('#newsletterError').textContent = ''; });
    }

    /* Diálogos nativos */
    $$('dialog.modal').forEach(function (dlg) {
      dlg.addEventListener('click', function (e) {
        if (e.target === dlg && dlg.id !== 'checkoutDialog') dlg.close();
      });
      dlg.addEventListener('close', function () {
        syncLayers();
        if (dlg.id === 'checkoutDialog') {
          checkout.busy = false;
          var btn = $('#placeOrder');
          if (btn) { btn.classList.remove('is-loading'); btn.disabled = false; }
          if (checkout.step === 3) resetCheckout(true);
        }
      });
    });

    /* Checkout */
    var checkoutOpen = $('#checkoutOpen');
    if (checkoutOpen) checkoutOpen.addEventListener('click', openCheckout);
    var backToCart = $('#backToCart');
    if (backToCart) backToCart.addEventListener('click', function () {
      closeCheckout();
      window.setTimeout(openCart, 40);
    });
    var backToDelivery = $('#backToDelivery');
    if (backToDelivery) backToDelivery.addEventListener('click', function () {
      setCheckoutStep(1);
      var d = $('#checkoutDialog');
      if (d) d.scrollTop = 0;
    });
    var fillDemo = $('#fillDemo');
    if (fillDemo) fillDemo.addEventListener('click', fillDeliveryDemo);
    var fillDemoPay = $('#fillDemoPay');
    if (fillDemoPay) fillDemoPay.addEventListener('click', fillPaymentDemo);
    var summaryToggle = $('#coSummaryToggle');
    if (summaryToggle) summaryToggle.addEventListener('click', function () {
      var aside = $('.checkout__aside');
      setSummaryExpanded(!(aside && aside.classList.contains('is-expanded')));
    });

    var checkoutForm = $('#checkoutForm');
    if (checkoutForm) {
      checkoutForm.addEventListener('submit', function (e) {
        e.preventDefault();
        if (checkout.step === 1) {
          if (validateDelivery()) {
            setCheckoutStep(2);
            var d = $('#checkoutDialog'); if (d) d.scrollTop = 0;
            var card = $('#coCard');
            if (card) window.setTimeout(function () { card.focus({ preventScroll: true }); }, 40);
          }
        } else if (checkout.step === 2) {
          if (validatePayment()) placeOrder();
        }
      });

      checkoutForm.addEventListener('input', function (e) {
        var t = e.target;
        if (!t || !t.id) return;
        /* Formateo de campos de tarjeta */
        if (t.id === 'coCard') {
          var d = t.value.replace(/\D/g, '').slice(0, 16);
          t.value = d.replace(/(\d{4})(?=\d)/g, '$1 ');
        } else if (t.id === 'coExp') {
          var digits = t.value.replace(/\D/g, '').slice(0, 4);
          t.value = digits.length > 2 ? digits.slice(0, 2) + '/' + digits.slice(2) : digits;
        } else if (t.id === 'coCvc') {
          t.value = t.value.replace(/\D/g, '').slice(0, 4);
        }
        var field = t.closest ? t.closest('.field') : null;
        if (field && field.classList.contains('has-error') && t.id !== 'coExtra') setFieldError(t.id, '');
      });

      checkoutForm.addEventListener('change', function (e) {
        var t = e.target;
        if (!t) return;
        if (t.name === 'shippingMethod') {
          state.shipping = t.value;
          renderCheckoutSummary();
        } else if (t.id === 'coCountry') {
          var field = t.closest('.field');
          if (field && field.classList.contains('has-error')) setFieldError('coCountry', '');
        } else if (t.id === 'coTerms') {
          if (t.checked) {
            t.closest('.checkbox').classList.remove('has-error');
            $('#err-coTerms').textContent = '';
          }
        }
      });
    }

    var successContinue = $('#successContinue');
    if (successContinue) successContinue.addEventListener('click', function () {
      closeCheckout();
      window.setTimeout(function () { scrollToSection('#coleccion'); }, 60);
    });
    var successHome = $('#successHome');
    if (successHome) successHome.addEventListener('click', function () {
      closeCheckout();
      window.setTimeout(function () {
        try { window.scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' }); } catch (err) { window.scrollTo(0, 0); }
      }, 60);
    });

    /* Anuncios */
    var ap = $('#announcePrev'), an = $('#announceNext');
    if (ap) ap.addEventListener('click', function () { showAnnounce(announceIdx - 1); startAnnounce(); });
    if (an) an.addEventListener('click', function () { showAnnounce(announceIdx + 1); startAnnounce(); });
    startAnnounce();

    /* Volver arriba */
    var toTop = $('#toTop');
    if (toTop) toTop.addEventListener('click', function () {
      try { window.scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' }); } catch (err) { window.scrollTo(0, 0); }
    });

    /* Teclado global: Escape, foco atrapado y atajo de búsqueda */
    document.addEventListener('keydown', function (e) {
      if ((e.metaKey || e.ctrlKey) && !e.altKey && (e.key === 'k' || e.key === 'K')) {
        if (anyDialogOpen()) return;
        e.preventDefault();
        if ($('#searchOverlay').hidden) openSearch(''); else closeSearch(true);
        return;
      }
      if (e.key === 'Escape') {
        if (anyDialogOpen()) return; /* los dialog nativos gestionan su propio cierre */
        var top = topLayer();
        if (!top) return;
        if (top.type === 'search') closeSearch(true);
        else if (top.type === 'menu') closeMobileMenu(true);
        else if (top.type === 'drawer') closeDrawer(true);
        return;
      }
      if (e.key === 'Tab') {
        var layer = topLayer();
        if (layer) trapTab(layer.el, e);
      }
    }, true);

    /* Scroll */
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', function () { handleScrollFrame(); syncCartFootHeight(); }, { passive: true });
    if (reduceMotion.addEventListener) {
      reduceMotion.addEventListener('change', function () { handleScrollFrame(); startAnnounce(); });
    }
    handleScrollFrame();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
