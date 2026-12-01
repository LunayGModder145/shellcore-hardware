const { sequelize, Manufacturer, Product, Order, User } = require('./models');

const manufacturersData = [
  {
    name: 'NVIDIA',
    cif: 'A28459102',
    address: 'Calle de Rosario Pino 14, 28020 Madrid, España',
  },
  {
    name: 'Lenovo',
    cif: 'B83910452',
    address: 'Calle de la Princesa 5, 28008 Madrid, España',
  },
  {
    name: 'Rode Microphones',
    cif: 'W0429183A',
    address: '107 Carnarvon St, Silverwater NSW 2128, Australia',
  },
  {
    name: 'Focusrite Audio',
    cif: 'W8291047B',
    address: 'Bourne End Business Park, Bucks SL8 5AQ, Reino Unido',
  },
  {
    name: 'ASUS ROG',
    cif: 'B87123094',
    address: 'Calle de Orense 34, 28020 Madrid, España',
  },
];

const buildProducts = (m) => [
  // NVIDIA (5)
  {
    name: 'NVIDIA GeForce RTX 5090 Founders Edition 32GB',
    relevance: 99,
    price: 2349.00,
    category: 'GPU',
    description: 'Tarjeta gráfica de referencia para renderizado 3D, entrenamiento local de modelos y gaming 4K.',
    specs: { vram: '32 GB GDDR7', bus: '512-bit', tdp: '575W' },
    imageUrl: 'https://placehold.co/600x400?text=RTX+5090',
    manufacturerId: m.NVIDIA.id,
  },
  {
    name: 'NVIDIA RTX 6000 Ada Generation Workstation 48GB',
    relevance: 95,
    price: 6890.00,
    category: 'GPU',
    description: 'Aceleradora profesional para estaciones de trabajo, simulación y cargas de IA intensivas.',
    specs: { vram: '48 GB GDDR6 ECC', cudaCores: 18176, tdp: '300W' },
    imageUrl: 'https://placehold.co/600x400?text=RTX+6000+Ada',
    manufacturerId: m.NVIDIA.id,
  },
  {
    name: 'NVIDIA GeForce RTX 4080 Super 16GB',
    relevance: 91,
    price: 1099.00,
    category: 'GPU',
    description: 'Alto rendimiento en 1440p/4K y aceleración por hardware para edición y flujos creativos.',
    specs: { vram: '16 GB GDDR6X', bus: '256-bit', tdp: '320W' },
    imageUrl: 'https://placehold.co/600x400?text=RTX+4080+Super',
    manufacturerId: m.NVIDIA.id,
  },
  {
    name: 'NVIDIA GeForce RTX 4070 Ti Super 16GB',
    relevance: 84,
    price: 849.00,
    category: 'GPU',
    description: 'Equilibrio sólido entre memoria de vídeo, eficiencia térmica y rendimiento en creadores.',
    specs: { vram: '16 GB GDDR6X', bus: '256-bit', tdp: '285W' },
    imageUrl: 'https://placehold.co/600x400?text=RTX+4070+Ti+Super',
    manufacturerId: m.NVIDIA.id,
  },
  {
    name: 'NVIDIA GeForce RTX 4060 8GB Dual',
    relevance: 72,
    price: 319.00,
    category: 'GPU',
    description: 'Opción compacta y de bajo consumo para equipos de entrada y 1080p con DLSS.',
    specs: { vram: '8 GB GDDR6', bus: '128-bit', tdp: '115W' },
    imageUrl: 'https://placehold.co/600x400?text=RTX+4060',
    manufacturerId: m.NVIDIA.id,
  },

  // Lenovo (4)
  {
    name: 'Lenovo ThinkStation P3 Ultra Workstation',
    relevance: 93,
    price: 2790.00,
    category: 'Workstation',
    description: 'Estación de trabajo compacta de alto rendimiento para ingeniería, datos y desarrollo.',
    specs: { ram: '64 GB DDR5', storage: '2 TB NVMe SSD', formFactor: 'SFF Workstation' },
    imageUrl: 'https://placehold.co/600x400?text=ThinkStation+P3+Ultra',
    manufacturerId: m.Lenovo.id,
  },
  {
    name: 'Lenovo Legion Pro 7i RTX 4090 32GB RAM',
    relevance: 96,
    price: 3199.00,
    category: 'Laptop',
    description: 'Portátil de gran potencia con pantalla de alta tasa de refresco y refrigeración avanzada.',
    specs: { ram: '32 GB DDR5', storage: '2 TB SSD', display: '16" 240Hz QHD+' },
    imageUrl: 'https://placehold.co/600x400?text=Legion+Pro+7i',
    manufacturerId: m.Lenovo.id,
  },
  {
    name: 'Lenovo ThinkPad P16 Gen 2 Mobile Workstation',
    relevance: 88,
    price: 2540.00,
    category: 'Laptop',
    description: 'Portátil profesional pensado para compilación, virtualización y trabajo continuo.',
    specs: { ram: '64 GB DDR5', storage: '1 TB SSD', display: '16" IPS' },
    imageUrl: 'https://placehold.co/600x400?text=ThinkPad+P16',
    manufacturerId: m.Lenovo.id,
  },
  {
    name: 'Lenovo LOQ 15 RTX 4060 16GB RAM',
    relevance: 76,
    price: 999.00,
    category: 'Laptop',
    description: 'Portátil versátil para estudio, programación y sesiones de juego sin disparar el presupuesto.',
    specs: { ram: '16 GB DDR5', storage: '1 TB SSD', display: '15.6" 144Hz FHD' },
    imageUrl: 'https://placehold.co/600x400?text=Lenovo+LOQ+15',
    manufacturerId: m.Lenovo.id,
  },

  // Rode Microphones (5)
  {
    name: 'Rode NT1 Signature Series Condenser Mic',
    relevance: 97,
    price: 169.00,
    category: 'Audio',
    description: 'Micrófono de condensador de diafragma grande con ruido propio ultra bajo para voces.',
    specs: { polarPattern: 'Cardioid', capsule: '1" Large Diaphragm', connection: 'XLR' },
    imageUrl: 'https://placehold.co/600x400?text=Rode+NT1',
    manufacturerId: m['Rode Microphones'].id,
  },
  {
    name: 'Rode PodMic USB Broadcast Dynamic Mic',
    relevance: 85,
    price: 199.00,
    category: 'Audio',
    description: 'Micrófono dinámico con doble conectividad XLR y USB-C para voz, streaming y podcast.',
    specs: { polarPattern: 'Cardioid', connection: 'XLR / USB-C', dsp: 'Built-in APHEX' },
    imageUrl: 'https://placehold.co/600x400?text=Rode+PodMic+USB',
    manufacturerId: m['Rode Microphones'].id,
  },
  {
    name: 'Rode NT5 Matched Pair Small Diaphragm',
    relevance: 79,
    price: 389.00,
    category: 'Audio',
    description: 'Pareja emparejada de condensador de diafragma pequeño para acústica y captura estéreo.',
    specs: { polarPattern: 'Cardioid', capsule: '0.5" Condenser', connection: 'XLR' },
    imageUrl: 'https://placehold.co/600x400?text=Rode+NT5+Pair',
    manufacturerId: m['Rode Microphones'].id,
  },
  {
    name: 'Rode PSA1+ Studio Boom Arm',
    relevance: 82,
    price: 129.00,
    category: 'Audio',
    description: 'Brazo articulado silencioso con gestión de cableado integrado para estudio y escritorio.',
    specs: { maxLoad: '1.2 kg', reach: '940 mm', threading: '3/8" y 5/8"' },
    imageUrl: 'https://placehold.co/600x400?text=Rode+PSA1+',
    manufacturerId: m['Rode Microphones'].id,
  },
  {
    name: 'Rodecaster Duo Integrated Audio Production',
    relevance: 90,
    price: 529.00,
    category: 'Audio',
    description: 'Consola compacta de producción de audio con previos Revolution y pads programables.',
    specs: { preamps: '2x Revolution', resolution: '24-bit / 96kHz', usb: 'Dual USB-C' },
    imageUrl: 'https://placehold.co/600x400?text=Rodecaster+Duo',
    manufacturerId: m['Rode Microphones'].id,
  },

  // Focusrite Audio (4)
  {
    name: 'Focusrite Scarlett 2i2 4th Gen USB Interface',
    relevance: 98,
    price: 199.00,
    category: 'Audio',
    description: 'Interfaz de audio de dos entradas con previos detallados, Air Mode y Auto Gain.',
    specs: { inputs: '2x Mic/Line/Inst', resolution: '24-bit / 192kHz', phantomPower: '+48V' },
    imageUrl: 'https://placehold.co/600x400?text=Scarlett+2i2+4th',
    manufacturerId: m['Focusrite Audio'].id,
  },
  {
    name: 'Focusrite Scarlett Solo 4th Gen',
    relevance: 89,
    price: 139.00,
    category: 'Audio',
    description: 'Interfaz compacta de un canal para grabación vocal, guitarra y producción en casa.',
    specs: { inputs: '1x Mic + 1x Inst', resolution: '24-bit / 192kHz', phantomPower: '+48V' },
    imageUrl: 'https://placehold.co/600x400?text=Scarlett+Solo+4th',
    manufacturerId: m['Focusrite Audio'].id,
  },
  {
    name: 'Focusrite Scarlett 4i4 4th Gen',
    relevance: 86,
    price: 279.00,
    category: 'Audio',
    description: 'Interfaz de cuatro entradas y cuatro salidas con loopback y routing flexible.',
    specs: { inputs: '4x Analog Inputs', resolution: '24-bit / 192kHz', midi: 'Yes (DIN)' },
    imageUrl: 'https://placehold.co/600x400?text=Scarlett+4i4+4th',
    manufacturerId: m['Focusrite Audio'].id,
  },
  {
    name: 'Focusrite Clarett+ 2Pre USB-C Interface',
    relevance: 87,
    price: 499.00,
    category: 'Audio',
    description: 'Interfaz de gama superior con previos de baja distorsión y emulación analógica ISA.',
    specs: { inputs: '2x Mic/Line/Inst', resolution: '24-bit / 192kHz', adat: 'Optical Input' },
    imageUrl: 'https://placehold.co/600x400?text=Clarett+2Pre',
    manufacturerId: m['Focusrite Audio'].id,
  },

  // ASUS ROG (4)
  {
    name: 'ASUS ROG Strix GeForce RTX 4090 OC 24GB',
    relevance: 94,
    price: 2199.00,
    category: 'GPU',
    description: 'Ensamblaje de alta gama con disipación de gran tamaño y doble BIOS.',
    specs: { vram: '24 GB GDDR6X', cooling: 'Triple Axial-tech', tdp: '450W' },
    imageUrl: 'https://placehold.co/600x400?text=ROG+Strix+4090',
    manufacturerId: m['ASUS ROG'].id,
  },
  {
    name: 'ASUS ROG Swift OLED PG27AQDM 27" 240Hz',
    relevance: 92,
    price: 949.00,
    category: 'Monitor',
    description: 'Monitor OLED QHD a 240 Hz con respuesta instantánea y alto contraste.',
    specs: { panel: '27" OLED QHD', refreshRate: '240Hz', responseTime: '0.03ms' },
    imageUrl: 'https://placehold.co/600x400?text=ROG+Swift+OLED',
    manufacturerId: m['ASUS ROG'].id,
  },
  {
    name: 'ASUS ROG Strix X670E-E Gaming WiFi',
    relevance: 81,
    price: 479.00,
    category: 'Motherboard',
    description: 'Placa base ATX con soporte DDR5, PCIe 5.0 y amplia conectividad de almacenamiento.',
    specs: { socket: 'AM5', memory: 'DDR5', expansion: 'PCIe 5.0 x16' },
    imageUrl: 'https://placehold.co/600x400?text=ROG+X670E-E',
    manufacturerId: m['ASUS ROG'].id,
  },
  {
    name: 'ASUS ROG Azoth Wireless Mechanical Keyboard',
    relevance: 78,
    price: 249.00,
    category: 'Peripherals',
    description: 'Teclado mecánico custom 75% con pantalla OLED, junta de silicona y conectividad tri-mode.',
    specs: { layout: '75%', connectivity: '2.4GHz / BT / USB', hotSwap: true },
    imageUrl: 'https://placehold.co/600x400?text=ROG+Azoth',
    manufacturerId: m['ASUS ROG'].id,
  },
];

const usersData = [
  {
    fullName: 'Javier Morales',
    email: 'javier.morales@example.com',
    shippingAddress: 'Calle de Alcalá 142, 28009 Madrid',
  },
  {
    fullName: 'Lucía Herrera',
    email: 'lucia.herrera@example.com',
    shippingAddress: 'Paseo de la Castellana 88, 28046 Madrid',
  },
  {
    fullName: 'Diego Navarro',
    email: 'diego.navarro@example.com',
    shippingAddress: 'Calle de Serrano 54, 28001 Madrid',
  },
];

const buildOrders = (u) => [
  {
    orderNumber: 'SHC-2026-0001',
    items: [
      {
        productId: 10,
        name: 'Rode NT1 Signature Series Condenser Mic',
        quantity: 1,
        unitPrice: 169.0,
      },
      {
        productId: 16,
        name: 'Focusrite Scarlett Solo 4th Gen',
        quantity: 1,
        unitPrice: 139.0,
      },
    ],
    totalAmount: '308.00',
    estimatedDeliveryMinutes: 28,
    status: 'CONFIRMED_SIMULATED',
    userId: u['javier.morales@example.com'].id,
  },
  {
    orderNumber: 'SHC-2026-0002',
    items: [
      {
        productId: 9,
        name: 'Lenovo LOQ 15 RTX 4060 16GB RAM',
        quantity: 1,
        unitPrice: 999.0,
      },
    ],
    totalAmount: '999.00',
    estimatedDeliveryMinutes: 35,
    status: 'CONFIRMED_SIMULATED',
    userId: u['lucia.herrera@example.com'].id,
  },
  {
    orderNumber: 'SHC-2026-0003',
    items: [
      {
        productId: 22,
        name: 'ASUS ROG Azoth Wireless Mechanical Keyboard',
        quantity: 1,
        unitPrice: 249.0,
      },
    ],
    totalAmount: '249.00',
    estimatedDeliveryMinutes: 19,
    status: 'CONFIRMED_SIMULATED',
    userId: u['diego.navarro@example.com'].id,
  },
];

async function seed() {
  try {
    await sequelize.authenticate();
    console.log('Conexión con PostgreSQL establecida.');

    // Recrea tablas limpias para el seed
    await sequelize.sync({ force: true });
    console.log('Tablas sincronizadas.');

    const createdManufacturers = await Manufacturer.bulkCreate(manufacturersData, {
      returning: true,
    });

    const manufacturerMap = createdManufacturers.reduce((acc, item) => {
      acc[item.name] = item;
      return acc;
    }, {});

    const productsData = buildProducts(manufacturerMap);
    await Product.bulkCreate(productsData);
    
    
    const createdUsers = await User.bulkCreate(usersData, {
    returning: true,
    });

    const userMap = createdUsers.reduce((acc, user) => {
    acc[user.email] = user;
    return acc;
    }, {});

    await Order.bulkCreate(buildOrders(userMap));
    console.log('Usuarios y pedidos de ejemplo insertados.');


    console.log(
      `Seed completado: ${createdManufacturers.length} fabricantes y ${productsData.length} productos insertados.`
    );
    process.exit(0);
  } catch (error) {
    console.error('Error ejecutando el seed:', error);
    process.exit(1);
  }
}

seed();