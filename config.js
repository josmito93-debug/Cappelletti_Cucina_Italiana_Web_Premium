window.CAPPELLETTI_CONFIG = {
  restaurant: {
    name: "Cappelletti",
    whatsapp: "584147023835",
    currency: "USD",
    locale: "en-US",
    address: "Av. Carabobo, San Cristóbal",
    hours: { open: 11 * 60 + 30, close: 23 * 60 }
  },
  categories: [
    { id: "todos", label: "Todos" },
    { id: "entradas", label: "Entradas" },
    { id: "risottos", label: "Risottos" },
    { id: "principales", label: "Principales" }
  ],
  products: [
    { id:"arancinni", category:"entradas", name:"Arancinni", description:"Croquetas de arroz arborio rellenas de un trío de queso, sobre una cama de salsa napolitana.", price:8, image:"assets/arancini-premium.webp", badge:"Artesanal" },
    { id:"alitas-bbq", category:"entradas", name:"Alitas BBQ de la casa", description:"500 g de alitas en salsa BBQ de la casa.", price:8, image:"assets/arancini-premium.webp", badge:"De la casa" },
    { id:"crema-tomate", category:"entradas", name:"Crema de tomate", description:"Crema caliente de tomate con el sello de la casa.", price:8, image:"assets/arancini-premium.webp", badge:"Reconfortante" },
    { id:"picada-caprese", category:"entradas", name:"Picada Caprese", description:"7 rebanadas de pan tostado, coronadas con cremoso de queso, aceitunas negras y pesto.", price:6, image:"assets/arancini-premium.webp", badge:"Para compartir" },
    { id:"polpette-sugo", category:"entradas", name:"Polpette al Sugo", description:"6 albóndigas de res y cerdo, gratinadas en salsa napolitana y mozzarella.", price:9, image:"assets/arancini-premium.webp", badge:"Gratinado" },
    { id:"camarones-ajillo", category:"entradas", name:"Camarones al Ajillo", description:"Camarones salteados al ajillo.", price:9, image:"assets/arancini-premium.webp", badge:"Mar" },
    { id:"carpaccio-lomito", category:"entradas", name:"Carpaccio de Lomito", description:"200 g de lomito sellado a fuego alto, rebanado finamente, con champiñones frescos, parmesano, mayo pesto y alcaparras.", price:11, image:"assets/arancini-premium.webp", badge:"Especial" },
    { id:"cesar-pollo", category:"entradas", name:"Ensalada César con Pollo", description:"Mix de lechuga con aderezo César, crutones, tocineta y tiras de pollo.", price:8, image:"assets/arancini-premium.webp", badge:"Fresca" },
    { id:"cesar-espanola", category:"entradas", name:"Ensalada César Española", description:"Mix de lechuga con aderezo César, crutones, tocineta y camarones salteados.", price:9, image:"assets/arancini-premium.webp", badge:"Camarones" },

    { id:"risotto-scoglio", category:"risottos", name:"Risotto Scoglio", description:"Arroz arborio cocinado con fondo de camarones, acompañado de camarones, almejas, calamar y vieiras.", price:14, image:"assets/risotto-scoglio-premium.webp", badge:"Frutos del mar" },
    { id:"risotto-funghi", category:"risottos", name:"Risotto Funghi", description:"Cremoso de arroz arborio con champiñones, coronado con lomito al término y espárragos.", price:14, image:"assets/risotto-scoglio-premium.webp", badge:"Cremoso" },
    { id:"risotto-pomodoro", category:"risottos", name:"Risotto Pomodoro", description:"Cremoso de arroz arborio con salsa napolitana, coronado con milanesa de pollo gratinada.", price:14, image:"assets/milanesa-parmesana-premium.webp", badge:"Napolitano" },
    { id:"risotto-cerdo-camarones", category:"risottos", name:"Risotto de Cerdo y Camarones", description:"Cremoso de arroz arborio, coronado con guanciale, vieiras y camarones.", price:14, image:"assets/risotto-scoglio-premium.webp", badge:"Mar y tierra" },

    { id:"cacio-pepe-mero", category:"principales", name:"Cacio e Pepe con Mero", description:"Fettuccine en salsa de queso pecorino y pimienta, acompañado con mero a la mediterránea.", price:15, image:"assets/pasta-scoglio-premium.webp", badge:"Mediterráneo" },
    { id:"milanesa-parmesana", category:"principales", name:"Milanesa de Pollo a la Parmesana", description:"Milanesa de pollo a la parmesana acompañada con ensalada César.", price:15, image:"assets/milanesa-parmesana-premium.webp", badge:"Completo" },
    { id:"fettuccine-alfredo", category:"principales", name:"Fettuccine Alfredo", description:"Pasta larga en salsa blanca elaborada con emulsión de mantequilla y queso pecorino.", price:9, image:"assets/pasta-scoglio-premium.webp", badge:"Clásico" },
    { id:"fettuccine-strogonoff", category:"principales", name:"Fettuccine Strogonoff", description:"Pasta larga en salsa blanca, con lomito en tiras, champiñones y pepinillos.", price:9, image:"assets/pasta-scoglio-premium.webp", badge:"Lomito" },
    { id:"cartoccio-lomito", category:"principales", name:"Cartoccio de Lomito", description:"200 g de lomito al término, bañado en reducción de vino y acompañado de paccheri cuatro quesos.", price:15, image:"assets/milanesa-parmesana-premium.webp", badge:"Lomito" },
    { id:"fettuccine-scoglio", category:"principales", name:"Fettuccine Scoglio", description:"Pasta larga en salsa roja con camarones, mejillones y langostino.", price:15, image:"assets/pasta-scoglio-premium.webp", badge:"Frutos del mar" },
    { id:"fettuccine-thai", category:"principales", name:"Fettuccine Thai", description:"Pasta larga en salsa de ostras con lomito, pollo, cebolla morada y pimentón.", price:15, image:"assets/pasta-scoglio-premium.webp", badge:"Fusión" },
    { id:"paccheri-mar-tierra", category:"principales", name:"Paccheri Mar y Tierra", description:"Pasta corta en salsa blanca con lomito, pollo y camarones.", price:15, image:"assets/pasta-scoglio-premium.webp", badge:"Mar y tierra" },
    { id:"fettuccine-contadino", category:"principales", name:"Fettuccine del Contadino", description:"Pasta larga en salsa blanca con pollo, maíz y tocineta.", price:9, image:"assets/pasta-scoglio-premium.webp", badge:"Campestre" },
    { id:"paccheri-pistacho", category:"principales", name:"Paccheri al Pesto de Pistacho", description:"Pasta corta en pesto de pistacho, coronada con camarones salteados.", price:13, image:"assets/pasta-scoglio-premium.webp", badge:"Pistacho" },
    { id:"paccheri-marco-polo", category:"principales", name:"Paccheri Marco Polo", description:"Pasta corta con tiras de lomito y pollo en salsa blanca o roja. Indica tu preferencia en las notas.", price:11, image:"assets/pasta-scoglio-premium.webp", badge:"Elige tu salsa" },
    { id:"fettuccine-tritica", category:"principales", name:"Fettuccine Tritica", description:"Pasta larga en trío de salsas: napoli, cuatro quesos y pesto, coronada con milanesa de pollo.", price:16, image:"assets/pasta-scoglio-premium.webp", badge:"Tres salsas" },
    { id:"gnocchi-sorrentina", category:"principales", name:"Gnocchi alla Sorrentina", description:"Pasta elaborada a base de papa, en salsa napolitana, gratinada con mozzarella.", price:9, image:"assets/pasta-scoglio-premium.webp", badge:"Gratinado" },
    { id:"fettuccine-polpette", category:"principales", name:"Fettuccine Polpette", description:"Pasta larga coronada con albóndigas de res y cerdo.", price:10, image:"assets/pasta-scoglio-premium.webp", badge:"Albóndigas" },
    { id:"fettuccine-carbonara", category:"principales", name:"Fettuccine Carbonara", description:"Pasta larga en emulsión de queso pecorino con yema de huevo y guanciale.", price:9, image:"assets/pasta-scoglio-premium.webp", badge:"Romana" },
    { id:"pappardelle-funghi", category:"principales", name:"Pappardelle Funghi", description:"Pasta larga en salsa blanca con abundantes champiñones, acompañada de lomito en reducción de vino.", price:15, image:"assets/pasta-scoglio-premium.webp", badge:"Funghi" }
  ]
};
