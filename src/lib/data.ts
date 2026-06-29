import type { Product, Category, Review } from "./types";

export const categories: Category[] = [
  { id: "pets", slug: "pets", name: "Pets", description: "Para os teus companheiros de quatro patas.", image: "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/648f618e90cba5593f8fc1e9.jpg?v=1782701720", productCount: 4 },
  { id: "fitness", slug: "fitness", name: "Fitness", description: "Treina melhor, recupera mais rápido.", image: "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/d3b5896b6c28919e44b7f89534ab3ea0.jpg?v=1782701749", productCount: 4 },
  { id: "saude", slug: "saude", name: "Saúde", description: "Pequenos hacks para te sentires melhor.", image: "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/3.jpg?v=1782701759", productCount: 4 },
  { id: "cozinha", slug: "cozinha", name: "Cozinha", description: "Cozinha sem chatices, com resultados.", image: "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/Happee_SHoppee_Vegetable-Slicer-Chopper-and-Carrot-Peeler-470912_1024x1024_2x_1__LE_auto_x2_d6708461-9ada-4e5a-aa16-e7428cd6853a.jpg?v=1782701792", productCount: 5 },
  { id: "beleza", slug: "beleza", name: "Beleza", description: "Rituais que realmente funcionam.", image: "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/AceologyIceGlobeFacialMassager-02_1024x1024_fc8ecdaa-583c-4e1c-9311-5d6141741132.jpg?v=1782701843", productCount: 3 },
];

export const products: Product[] = [
  /* ── PETS ── */
  {
    id: "1", handle: "fonte-de-agua-para-gatos-silenciosa-filtrada",
    title: "Fonte de Água para Gatos | Silenciosa & Filtrada",
    hook: "O teu gato recusa beber água parada?",
    description: "Fonte circulante com filtro de carvão ativado. Fluxo silencioso, capacidade 2,5L, fácil de desmontar e lavar. Compatível com gatos e cães pequenos.",
    category: "Pets", categorySlug: "pets", price: "24,99",
    image: "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/648f618e90cba5593f8fc1e9.jpg?v=1782701720",
    images: [
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/648f618e90cba5593f8fc1e9.jpg?v=1782701720",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/648f619290cba5f55e8fc222.jpg?v=1782701721",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/648f619290cba5776b8fc220.jpg?v=1782701720",
    ],
    tags: ["agua", "fonte", "gato", "viral"], inStock: true,
  },
  {
    id: "2", handle: "rolo-removedor-de-pelos-de-animal-reutilizavel",
    title: "Rolo Removedor de Pelos | Reutilizável",
    hook: "Pelos de animal em tudo?",
    description: "Sem fitas adesivas, sem desperdício. Auto-limpante: abre e os pelos caem no compartimento. Funciona em roupa, sofá, cama e carro.",
    category: "Pets", categorySlug: "pets", price: "12,99",
    image: "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/612Z0-SPMjL._AC_SL1000_300x300_d3715d7b-2946-4dc3-bda2-f128c37b1a56.jpg?v=1782701724",
    images: [
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/612Z0-SPMjL._AC_SL1000_300x300_d3715d7b-2946-4dc3-bda2-f128c37b1a56.jpg?v=1782701724",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/61-LqAd8rSL._AC_SL1000_300x300_7c0960e0-593e-44ea-80de-075be35dd32f.jpg?v=1782701724",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/61ibX1le92L._AC_SL1000_300x300_1adb516e-61bf-49c4-baa2-a4835b15ee7d.jpg?v=1782701724",
    ],
    tags: ["pelos", "pets", "viral"], inStock: true,
  },
  {
    id: "3", handle: "lick-mat-de-silicone-para-cao-e-gato-anti-ansiedade",
    title: "Lick Mat de Silicone | Anti-Ansiedade",
    hook: "O teu animal fica ansioso e stressado?",
    description: "Espalha manteiga de amendoim ou iogurte e deixa lamber. Reduz ansiedade naturalmente. Silicone alimentar sem BPA, vai à máquina. Adere com ventosas.",
    category: "Pets", categorySlug: "pets", price: "14,99",
    image: "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/all-colors-2.jpg?v=1782701727",
    images: [
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/all-colors-2.jpg?v=1782701727",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/all-colors-1.jpg?v=1782701727",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/blue-zoomed.jpg?v=1782701727",
    ],
    tags: ["ansiedade", "pets", "viral"], inStock: true,
  },
  {
    id: "4", handle: "copo-limpa-patas-para-cao-passeio-sem-lama",
    title: "Copo Limpa-Patas para Cão | Passeio Sem Lama",
    hook: "Patas enlameadas a sujar tudo em casa?",
    description: "Coloca a pata, roda suavemente, seca — limpo em 10 segundos. Silicone macio, não magoa. Disponível em S (raças pequenas) e L (raças grandes).",
    category: "Pets", categorySlug: "pets", price: "14,99",
    image: "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/medium-paw-cleaner-front-with-box.png?v=1782701730",
    images: [
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/medium-paw-cleaner-front-with-box.png?v=1782701730",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/Bugalugs-Pink-Medium-Paw-Cleaner-Before-After.jpg?v=1782701729",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/Bugalugs-Paw-Cleaner-cup-How-to-use.jpg?v=1782701729",
    ],
    tags: ["cao", "patas", "pets"], inStock: true,
  },
  /* ── FITNESS ── */
  {
    id: "5", handle: "kit-de-bandas-elasticas-de-resistencia-5-niveis",
    title: "Kit Bandas Elásticas de Resistência | 5 Níveis",
    hook: "Treino em casa sem equipamento caro?",
    description: "5 bandas de 10 a 50kg de resistência. Inclui alças, gancho para porta e bolsa. Substitui pesos e máquinas de ginásio.",
    category: "Fitness", categorySlug: "fitness", price: "19,99",
    image: "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/wheelsabsroll5.jpg?v=1782701731",
    images: [
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/wheelsabsroll5.jpg?v=1782701731",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/wheelsabsroll4.jpg?v=1782701731",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/wheelsabsroll3.jpg?v=1782701731",
    ],
    tags: ["fitness", "bandas", "viral"], inStock: true,
  },
  {
    id: "6", handle: "mini-pistola-de-massagem-eletrica-recuperacao-muscular",
    title: "Mini Pistola de Massagem | Recuperação Muscular",
    hook: "Dores musculares pós-treino?",
    description: "6 cabeças intercambiáveis, 3 velocidades, silenciosa (-45dB), bateria USB-C com 3h de autonomia. Cabe na mochila de ginásio.",
    category: "Fitness", categorySlug: "fitness", price: "39,99",
    image: "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/d3b5896b6c28919e44b7f89534ab3ea0.jpg?v=1782701749",
    images: [
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/d3b5896b6c28919e44b7f89534ab3ea0.jpg?v=1782701749",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/6fd2be5696f49d1c8a63954cfb6b2c05.jpg?v=1782701749",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/bolth_main1.jpg?v=1782701748",
    ],
    tags: ["fitness", "massagem", "viral"], inStock: true,
  },
  {
    id: "7", handle: "corda-de-saltar-digital-sem-fio-contador-automatico",
    title: "Corda de Saltar Digital Sem Fio | Contador Automático",
    hook: "Cardio sem espaço em casa?",
    description: "Sem cabo, sem limitações de espaço. Display digital conta saltos, calorias e tempo. Bateria USB recarregável. Cordas intercambiáveis incluídas.",
    category: "Fitness", categorySlug: "fitness", price: "22,99",
    image: "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/00.jpg?v=1782701752",
    images: [
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/00.jpg?v=1782701752",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/46491_small_f86b94ac-566a-4acd-8a21-e65def29b162.jpg?v=1782701752",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/46411_small_722ae257-b050-4b24-9ba7-c457b9c9fe82.jpg?v=1782701752",
    ],
    tags: ["fitness", "cardio", "viral"], inStock: true,
  },
  {
    id: "8", handle: "roda-abdominal-com-joelheiras-core-em-casa",
    title: "Roda Abdominal com Joelheiras | Core em Casa",
    hook: "Abdominais que realmente funcionam?",
    description: "Dupla roda para estabilidade extra, punhos com espuma antiderrapante, joelheiras grossas incluídas. Suporta até 150kg. Dobrável para guardar.",
    category: "Fitness", categorySlug: "fitness", price: "18,99",
    image: "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/IMG_0041_1024x1024_6e0b0795-efb3-4471-adb4-c186aac58d55.jpg?v=1782701755",
    images: [
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/IMG_0041_1024x1024_6e0b0795-efb3-4471-adb4-c186aac58d55.jpg?v=1782701755",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/IMG_0039_1024x1024_cd3b288c-1603-4f1e-a0c9-132c75152f8e.jpg?v=1782701755",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/IMG_0042_1024x1024_2d555c0e-19c2-418c-b25e-dc06b213429b.jpg?v=1782701755",
    ],
    tags: ["fitness", "abdominais", "viral"], inStock: true,
  },
  /* ── SAÚDE ── */
  {
    id: "9", handle: "corretor-de-postura-inteligente-com-vibracao",
    title: "Corretor de Postura Inteligente com Vibração",
    hook: "Costas tortas de horas sentado?",
    description: "Deteta quando cifras e vibra suavemente para te lembrar de endireitar. App para acompanhar progresso. Bateria 15 dias. Invisível debaixo da roupa.",
    category: "Saúde", categorySlug: "saude", price: "34,99",
    image: "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/3.jpg?v=1782701759",
    images: [
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/3.jpg?v=1782701759",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/pixlr-bg-result3.png?v=1782701760",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/TheNaturalPosture-SmartPostureCorrectorV2-info1.jpg?v=1782701759",
    ],
    tags: ["saúde", "postura", "viral"], inStock: true,
  },
  {
    id: "10", handle: "tapete-de-acupressao-almofada-alivio-de-stress-e-dores",
    title: "Tapete de Acupressão + Almofada | Stress & Dores",
    hook: "Stress e dores nas costas sem solução?",
    description: "6.210 pontos de acupressão ativam músculos e reduzem cortisol. Almofada cervical incluída. Algodão orgânico. Resultados visíveis em 1 semana.",
    category: "Saúde", categorySlug: "saude", price: "39,99",
    image: "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/product-image-671407019_1024x1024_446d70a9-92f2-4ff5-8ec8-dbc4713c4028.jpg?v=1782701762",
    images: [
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/product-image-671407019_1024x1024_446d70a9-92f2-4ff5-8ec8-dbc4713c4028.jpg?v=1782701762",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/product-image-965904928_1024x1024_6d72aae4-cbda-4f69-9308-0c275c4253ef.jpg?v=1782701762",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/product-image-671407022_1024x1024_a038cb77-bd0a-4718-b78a-aca991d7ce24.jpg?v=1782701762",
    ],
    tags: ["saúde", "stress", "viral"], inStock: true,
  },
  {
    id: "11", handle: "tiras-para-dormir-de-boca-fechada-mouth-tape-60-unidades",
    title: "Mouth Tape para Dormir | 60 Unidades",
    hook: "Acordas cansado e com boca seca?",
    description: "Sela os lábios durante o sono e força a respiração nasal. Sono mais profundo, menos ronco. Adesivo hipoalergénico, formato H confortável. 60 unidades.",
    category: "Saúde", categorySlug: "saude", price: "11,99",
    image: "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/ZzzTape_Mouth_Tape_for_Sleep_sleeping_snoring_zzz_tape_Original_Gray_66dccd8d-307a-4307-b6eb-5e2d21bb0ca5.png?v=1782701780",
    images: [
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/ZzzTape_Mouth_Tape_for_Sleep_sleeping_snoring_zzz_tape_Original_Gray_66dccd8d-307a-4307-b6eb-5e2d21bb0ca5.png?v=1782701780",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/2026-Product-Photo-Benefits-Gray-Large.jpg?v=1782701779",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/best_mouth_tape_for_sleep_usa_made_v2_zzztape.png?v=1782701780",
    ],
    tags: ["saúde", "sono", "viral"], inStock: true,
  },
  {
    id: "12", handle: "massajador-eletrico-de-pescoco-e-ombros-calor-vibracao",
    title: "Massajador de Pescoço e Ombros | Calor + Vibração",
    hook: "Tensão no pescoço todos os dias?",
    description: "Calor até 42°C + vibração em simultâneo. Design wrap-around que liberta as mãos. 3 modos, USB-C, 2h de autonomia. Usa no sofá, escritório ou carro.",
    category: "Saúde", categorySlug: "saude", price: "37,99",
    image: "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/structuredshop-massage-heated-electric-neck-massager-11311458156619_1024x1024_2x_f4057bbb-fc80-4865-86b0-07d26e0d5e91.jpg?v=1782701784",
    images: [
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/structuredshop-massage-heated-electric-neck-massager-11311458156619_1024x1024_2x_f4057bbb-fc80-4865-86b0-07d26e0d5e91.jpg?v=1782701784",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/structuredshop-massage-heated-electric-neck-massager-11300308287563_1024x1024_2x_6a61af5a-2b33-4d2f-bc4a-4371b8291644.jpg?v=1782701784",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/structuredshop-massage-heated-electric-neck-massager-11300308189259_1024x1024_2x_ff10938d-0971-4de3-9671-d7b7bd74a99d.jpg?v=1782701784",
    ],
    tags: ["saúde", "massagem", "viral"], inStock: true,
  },
  /* ── COZINHA ── */
  {
    id: "13", handle: "picadora-de-legumes-3-em-1-sem-lagrimas-sem-demora",
    title: "Picadora de Legumes 3 em 1 | Sem Lágrimas",
    hook: "Cortar cebola faz chorar?",
    description: "3 lâminas intercambiáveis: cubos, fatias, tiras. Recipiente 1,5L com tampa incluído. Aço inoxidável, vai à máquina. Mais de 126.000 avaliações global.",
    category: "Cozinha", categorySlug: "cozinha", price: "21,99",
    image: "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/Happee_SHoppee_Vegetable-Slicer-Chopper-and-Carrot-Peeler-470912_1024x1024_2x_1__LE_auto_x2_d6708461-9ada-4e5a-aa16-e7428cd6853a.jpg?v=1782701792",
    images: [
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/Happee_SHoppee_Vegetable-Slicer-Chopper-and-Carrot-Peeler-470912_1024x1024_2x_1__LE_auto_x2_d6708461-9ada-4e5a-aa16-e7428cd6853a.jpg?v=1782701792",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/1-613782_1024x1024_2x_LE_auto_x2_49527e15-c753-4b25-b798-c66029182ff3.jpg?v=1782701792",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/Happee_Shoppee_onion_dicer_Ireland-432085_1024x1024_2x_LE_auto_x2_250aa2b3-56cc-4cfa-941c-bbb0b71eaf01.jpg?v=1782701792",
    ],
    tags: ["cozinha", "viral"], inStock: true,
  },
  {
    id: "14", handle: "selador-de-alimentos-a-vacuo-manual-chega-de-desperdicio",
    title: "Selador a Vácuo Manual | Chega de Desperdício",
    hook: "Comida que estraga em dias?",
    description: "Retira o ar dos sacos em segundos, conserva até 5× mais tempo. 5 sacos reutilizáveis incluídos. Funciona em sacos, recipientes e garrafas de vinho.",
    category: "Cozinha", categorySlug: "cozinha", price: "24,99",
    image: "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/product-image-843009018_1024x1024_7fdbc6f0-2e0a-41a7-aafa-ec4caa29f1d3.jpg?v=1782701797",
    images: [
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/product-image-843009018_1024x1024_7fdbc6f0-2e0a-41a7-aafa-ec4caa29f1d3.jpg?v=1782701797",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/product-image-818632037_1024x1024_9d4bbae2-66f8-42b7-9d9d-86b0a15f40a4.jpg?v=1782701797",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/product-image-818632033_1024x1024_98d5212a-60cc-41bb-a697-e7ab78760e8b.jpg?v=1782701797",
    ],
    tags: ["cozinha", "viral"], inStock: true,
  },
  {
    id: "15", handle: "limpa-micro-ondas-a-vapor-7-minutos-e-fica-novo",
    title: "Limpa Micro-ondas a Vapor | 7 Minutos",
    hook: "Interior do micro-ondas impossível de limpar?",
    description: "Água + vinagre + 7 minutos = micro-ondas limpo sem esforço. Sem químicos, reutilizável para sempre. Viral no TikTok por bons motivos.",
    category: "Cozinha", categorySlug: "cozinha", price: "12,99",
    image: "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/Mama_Para_w_naszej_DUZO.jpg?v=1782701803",
    images: [
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/Mama_Para_w_naszej_DUZO.jpg?v=1782701803",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/rozlozona3-1024x668.jpg?v=1782701803",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/kran3-1024x668.jpg?v=1782701803",
    ],
    tags: ["cozinha", "limpeza", "viral"], inStock: true,
  },
  {
    id: "16", handle: "escorredor-de-massa-clip-on-escorre-sem-entornar",
    title: "Escorredor Clip-On | Escorre Sem Entornar",
    hook: "Escorrer massa queima as mãos?",
    description: "Clip-on que prende a qualquer panela (16–28cm). Silicone resistente até 220°C. Funciona para massa, arroz e legumes. Lava na máquina, dobra para guardar.",
    category: "Cozinha", categorySlug: "cozinha", price: "10,99",
    image: "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/FLUFFMEDIA-0078.jpg?v=1782701831",
    images: [
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/FLUFFMEDIA-0078.jpg?v=1782701831",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/FLUFFMEDIA--2_bf2d1aff-6342-46bb-bd9c-2d1e02bc965c.jpg?v=1782701831",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/FLUFFMEDIA--3_0bb8efae-d4db-4ac6-9ddc-c210c34fe4ee.jpg?v=1782701831",
    ],
    tags: ["cozinha", "viral"], inStock: true,
  },
  /* ── BELEZA ── */
  {
    id: "17", handle: "set-gua-sha-rolo-de-quartzo-facial-drenagem-anti-inchaco",
    title: "Set Gua Sha + Rolo de Quartzo Facial",
    hook: "Rosto inchado de manhã?",
    description: "Quartzo rosa natural. O rolo drena e desincha; o gua sha trabalha tensão e esculpe o contorno. Inclui bolsa de veludo. Guarda no frigorífico para efeito máximo.",
    category: "Beleza", categorySlug: "beleza", price: "17,99",
    image: "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/N-ROLLSET-RQ_1_cae4ca10-6eb2-4d44-9ba8-a92d4712cee7.jpg?v=1782701833",
    images: [
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/N-ROLLSET-RQ_1_cae4ca10-6eb2-4d44-9ba8-a92d4712cee7.jpg?v=1782701833",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/N-ROLLSET-RQ_2_f429e7b7-d9e0-4793-922a-5990ea7b881a.jpg?v=1782701833",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/N-ROLLSET-RQ_3_a6adceff-1643-47b8-a593-78a36c5a6cbc.jpg?v=1782701833",
    ],
    tags: ["beleza", "facial", "viral"], inStock: true,
  },
  {
    id: "18", handle: "aspirador-eletrico-de-poros-limpeza-profunda-em-casa",
    title: "Aspirador Elétrico de Poros | Limpeza Profunda",
    hook: "Poros entupidos que não saem com limpeza normal?",
    description: "4 cabeças, 3 níveis de sucção, ecrã LED em tempo real. A limpeza que custava €60 no estética. USB-C recarregável. Antes e depois dramático.",
    category: "Beleza", categorySlug: "beleza", price: "29,99",
    image: "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/pvv2_1024x1024_81b96fcd-e08a-4886-8f75-ef70e389d999.jpg?v=1782701839",
    images: [
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/pvv2_1024x1024_81b96fcd-e08a-4886-8f75-ef70e389d999.jpg?v=1782701839",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/pv2_1024x1024_f1982557-a7d3-4e9f-90a9-775e0c30bd09.jpg?v=1782701838",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/fiveheads_1024x1024_0a8a06cf-38fb-4309-bacf-7e83ef9566f7.jpg?v=1782701839",
    ],
    tags: ["beleza", "poros", "viral"], inStock: true,
  },
  {
    id: "19", handle: "globos-de-gelo-para-rosto-anti-inchaco-matinal",
    title: "Globos de Gelo para Rosto | Anti-Inchaço",
    hook: "Cara inchada e vermelha ao acordar?",
    description: "Gel criogénico mantém o frio 15+ minutos. 2 minutos reduzem inchaço, fecham poros e acordam a pele. Guarda no congelador entre utilizações.",
    category: "Beleza", categorySlug: "beleza", price: "16,99",
    image: "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/AceologyIceGlobeFacialMassager-02_1024x1024_fc8ecdaa-583c-4e1c-9311-5d6141741132.jpg?v=1782701843",
    images: [
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/AceologyIceGlobeFacialMassager-02_1024x1024_fc8ecdaa-583c-4e1c-9311-5d6141741132.jpg?v=1782701843",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/TheOriginalBlueIceGlobeFacialMassager2_1024x1024_3a72b90f-8f6d-4560-8903-7bc02fa6ed63.jpg?v=1782701843",
      "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/IceGlobeFacialMassager-BOX_1024x1024_b0095afc-b063-4337-ae00-3781682964e5.jpg?v=1782701842",
    ],
    tags: ["beleza", "gelo", "viral"], inStock: true,
  },
];

export const reviews: Review[] = [
  { id: "1", author: "Marta R.", productTitle: "Fonte para Gatos", rating: 5, body: "A fonte foi a única coisa que fez o meu gato beber água como deve ser — e é mesmo silenciosa, nem dou por ela.", verified: true },
  { id: "2", author: "Tiago F.", productTitle: "Mini Pistola de Massagem", rating: 5, body: "Uso a pistola depois do treino e a recuperação é outra coisa. Compacta, forte e vale cada euro.", verified: true },
  { id: "3", author: "Sofia M.", productTitle: "Picadora de Legumes", rating: 5, body: "A picadora salvou-me o jantar mais que uma vez. Pico tudo em segundos, sem facas e sem chorar.", verified: true },
];

export function getProductsByCategory(slug: string) { return products.filter(p => p.categorySlug === slug); }
export function getProductByHandle(handle: string) { return products.find(p => p.handle === handle); }
export function getCategoryBySlug(slug: string) { return categories.find(c => c.slug === slug); }
export function getRelatedProducts(product: Product, limit = 4) { return products.filter(p => p.categorySlug === product.categorySlug && p.id !== product.id).slice(0, limit); }
export function getFeaturedProducts(limit = 8) { return products.filter(p => p.tags.includes("viral")).slice(0, limit); }
