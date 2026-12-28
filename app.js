/* ====================================================
   IMPORT UAI — Storefront + Full Persistent ADM (CMS)
   Somente Retirada em Ciudad del Este, PY
   ==================================================== */

const STORAGE_KEY = 'importuai_store_v1';

const DEFAULT_SETTINGS = {
  storeName: 'Import Uai',
  whatsapp: '5581997906832',
  whatsappDisplay: '+55 81 99790-6832',
  communityUrl: 'https://whatsapp.com/channel/0029VbEY4NE6BIEZEcBORF1j',
  locationShort: 'Ciudad del Este, PY',
  address: 'Ciudad del Este, Paraguai (Somente retirada)',
  hours: 'Seg – Sáb: 05:00 às 15:00 (PY)',
  announcement: 'Retirada em <strong>Ciudad del Este, PY</strong> • Seg – Sáb: <strong>05:00 às 15:00</strong>',
  tagline: 'Uma nova referência em perfumaria, skincare e cuidados capilares no Paraguay.',
  usdRate: 5.70,
  pixKey: '00020126360014br.gov.bcb.pix0114+55819979068325204000053039865802BR5910IMPORT UAI6014CIUDAD DEL ESTE62070503***6304ABCD',
  usdtWallet: 'TYImportUaiTRC20WalletExampleX9kL2pQ8rV',
  adminPass: 'uai2026'
};

const DEFAULT_BANNERS = [
  {
    id: 'slide-1',
    theme: 'light',
    img: 'assets/hero_perfumes.jpg',
    eyebrow: 'Ciudad del Este • Originais Lacrados',
    titleBefore: 'Perfumes de ',
    titleAccent: 'alta perfumaria',
    titleAfter: ' no Paraguai.',
    subtitle: 'Fragrâncias importadas originais com preço em dólar e PIX. Reserve online e retire pessoalmente em Ciudad del Este, PY.',
    ctaLabel: 'Explorar Perfumes',
    ctaFilter: 'perfumes',
    secLabel: 'Descobrir meu perfume',
    secAction: 'guide',
    perks: ['100% Originais<br>e Lacrados', 'Retirada em<br>Ciudad del Este', 'PIX ou<br>Dólar USDT', 'Sem envio<br>ao Brasil']
  },
  {
    id: 'slide-como',
    type: 'infographic',
    theme: 'light',
    img: 'assets/hero_perfumes.jpg',
    eyebrow: 'Como comprar',
    titleBefore: 'COMO ',
    titleAccent: 'COMPRAR',
    titleAfter: '',
    subtitle: 'Simples, rápido e seguro.',
    ctaLabel: 'Ver guia completo',
    ctaFilter: 'all'
  },
  {
    id: 'slide-2',
    theme: 'light',
    img: 'assets/hero_skincare.jpg',
    eyebrow: 'Dermocosméticos & Skincare',
    titleBefore: 'Pele iluminada com ',
    titleAccent: 'ativos de clínica',
    titleAfter: '.',
    subtitle: 'Séruns de Vitamina C, ácido hialurônico e hidratantes importados prontos para retirada na nossa loja em CDE.',
    ctaLabel: 'Ver Skincare',
    ctaFilter: 'skincare',
    secLabel: 'Ver Kits',
    secFilter: 'kits',
    perks: ['Hidratação<br>Profunda', 'Testado<br>Dermatologicamente', 'Retirada Rápida<br>em CDE']
  },
  {
    id: 'slide-3',
    theme: 'dark',
    img: 'assets/hero_arabes.jpg',
    eyebrow: 'Destaque da Semana • Dubai',
    titleBefore: 'O universo da ',
    titleAccent: 'perfumaria árabe',
    titleAfter: '.',
    subtitle: 'Fixação de longa duração, projeção marcante e frascos colecionáveis com notas de oud, âmbar e especiarias nobres.',
    ctaLabel: 'Ver Perfumes Árabes',
    ctaFilter: 'arabes',
    secLabel: 'Ofertas até 30% OFF',
    secFilter: 'promocoes',
    perks: ['Fixação de<br>12h a 24h', 'Importação<br>Direta PY', 'Até 30% OFF<br>no PIX']
  }
];

const DEFAULT_PRODUCTS = [
  {
    id: 'khamrah-emerald',
    name: 'Khamrah Royal Emerald EDP 100ml',
    brand: 'Lattafa',
    img: 'assets/prod_arab_emerald.jpg',
    oldPrice: 389.0,
    pixPrice: 279.0,
    categories: ['promocoes', 'arabes', 'nicho', 'destaques', 'feminino', 'masculino'],
    badgeType: '',
    family: 'oriental',
    occasion: ['noite', 'encontro'],
    rating: 4.9,
    reviews: 312,
    description: 'Fragrância árabe intensa e sofisticada com saída de bergamota especiada, coração cremoso de pralinê e fundo ambarado com baunilha e madeiras nobres.',
    notes: ['Canela', 'Bergamota', 'Pralinê', 'Âmbar Verde', 'Baunilha'],
    sizes: [{ label: '50ml', mult: 0.68 }, { label: '100ml', mult: 1 }, { label: '200ml', mult: 1.65 }]
  },
  {
    id: 'oud-majesty',
    name: 'Oud Majesty Gold Extrait 100ml',
    brand: 'Al Haramain',
    img: 'assets/prod_arab_oud.jpg',
    oldPrice: 449.0,
    pixPrice: 329.0,
    categories: ['promocoes', 'arabes', 'nicho', 'destaques'],
    badgeType: '',
    family: 'oriental',
    occasion: ['noite', 'encontro'],
    rating: 4.9,
    reviews: 204,
    description: 'Extrait de parfum com alta concentração de óleos essenciais. Equilíbrio sublime entre açafrão dourado, oud aveludado e mel ambarado.',
    notes: ['Açafrão', 'Oud Nobre', 'Mel Silvestre', 'Patchouli', 'Almíscar'],
    sizes: [{ label: '60ml', mult: 0.72 }, { label: '100ml', mult: 1 }]
  },
  {
    id: 'ambre-solaire',
    name: 'Ambre Lumière Eau de Parfum 100ml',
    brand: 'Yves Saint Laurent',
    img: 'assets/prod_amber.jpg',
    oldPrice: 699.0,
    pixPrice: 549.0,
    categories: ['promocoes', 'perfumes', 'nicho', 'destaques'],
    badgeType: '',
    family: 'oriental',
    occasion: ['noite', 'encontro'],
    rating: 5.0,
    reviews: 178,
    description: 'Assinatura luminosa e envolvente. Combina flor de laranjeira quente, âmbar dourado e fava tonka para uma presença inesquecível.',
    notes: ['Flor de Laranjeira', 'Âmbar Dourado', 'Fava Tonka', 'Cedro'],
    sizes: [{ label: '50ml', mult: 0.7 }, { label: '100ml', mult: 1 }]
  },
  {
    id: 'rose-crystal',
    name: 'Rose Cristal Absolu EDP 100ml',
    brand: 'Lancôme',
    img: 'assets/prod_rose.jpg',
    oldPrice: 629.0,
    pixPrice: 489.0,
    categories: ['promocoes', 'perfumes', 'destaques', 'feminino'],
    badgeType: '',
    family: 'floral',
    occasion: ['dia', 'encontro'],
    rating: 4.8,
    reviews: 267,
    description: 'Floral delicado e radiante que abre com pera suculenta e lichia, evolui para rosas damascenas frescas e descansa sobre almíscar branco.',
    notes: ['Pera', 'Lichia', 'Rosa Damascena', 'Peônia', 'Almíscar'],
    sizes: [{ label: '50ml', mult: 0.72 }, { label: '100ml', mult: 1 }]
  },
  {
    id: 'noir-intense',
    name: 'Noir Intense Pour Homme EDP 100ml',
    brand: 'Dior',
    img: 'assets/prod_noir.jpg',
    oldPrice: 749.0,
    pixPrice: 589.0,
    categories: ['promocoes', 'perfumes', 'masculino', 'destaques'],
    badgeType: '',
    family: 'amadeirado',
    occasion: ['noite', 'encontro'],
    rating: 4.9,
    reviews: 419,
    description: 'Masculino magnético com abertura fresca de pimenta preta e bergamota da Calábria sobre base amadeirada de vetiver e ambroxan.',
    notes: ['Bergamota', 'Pimenta Preta', 'Lavanda', 'Vetiver', 'Ambroxan'],
    sizes: [{ label: '60ml', mult: 0.74 }, { label: '100ml', mult: 1 }, { label: '200ml', mult: 1.55 }]
  },
  {
    id: 'bleu-sapphire',
    name: 'Sapphire Bleu Eau de Parfum 100ml',
    brand: 'Chanel',
    img: 'assets/prod_sapphire.jpg',
    oldPrice: 829.0,
    pixPrice: 679.0,
    categories: ['promocoes', 'perfumes', 'masculino', 'destaques'],
    badgeType: '',
    family: 'fresco',
    occasion: ['dia', 'encontro'],
    rating: 4.9,
    reviews: 342,
    description: 'Fresco, elegante e versátil para qualquer estação. Notas cítricas de toranja se fundem ao incenso suave e sândalo australiano.',
    notes: ['Toranja', 'Limão Siciliano', 'Gengibre', 'Incenso', 'Sândalo'],
    sizes: [{ label: '50ml', mult: 0.74 }, { label: '100ml', mult: 1 }]
  },
  {
    id: 'kit-duo-luxo',
    name: 'Kit Duo Rose Cristal + Khamrah Emerald',
    brand: 'Import Uai Kits',
    img: 'assets/prod_kit_duo.jpg',
    oldPrice: 980.0,
    pixPrice: 689.0,
    badgeType: 'kit',
    categories: ['promocoes', 'kits', 'marca-propria', 'perfumes', 'arabes', 'destaques'],
    family: 'floral',
    occasion: ['encontro', 'noite'],
    rating: 5.0,
    reviews: 95,
    description: 'O combo mais pedido da loja em CDE: dois frascos de 100ml com embalagem presenteável exclusiva.',
    notes: ['Presenteável', '2x 100ml', 'Caixa Exclusiva', 'Retirada CDE'],
    sizes: [{ label: 'Kit 2x100ml', mult: 1 }]
  },
  {
    id: 'skincare-ritual-kit',
    name: 'Kit Rotina Glow: 2 Séruns + Hidratante',
    brand: 'La Roche-Posay',
    img: 'assets/prod_skincare_serums.jpg',
    oldPrice: 489.0,
    pixPrice: 359.0,
    badgeType: 'kit',
    categories: ['promocoes', 'kits', 'skincare', 'novidades'],
    family: 'fresco',
    occasion: ['dia'],
    rating: 4.9,
    reviews: 141,
    description: 'Trio completo de hidratação e viço: sérum ácido hialurônico, sérum niacinamida iluminadora e creme reparador.',
    notes: ['Ácido Hialurônico', 'Niacinamida 10%', 'Vitamina B5', 'Sem Perfume'],
    sizes: [{ label: 'Kit 3 peças', mult: 1 }]
  },
  {
    id: 'botanical-verde',
    name: 'Vert Botanique Eau de Parfum 100ml',
    brand: 'Tom Ford',
    img: 'assets/prod_botanical.jpg',
    oldPrice: 0,
    pixPrice: 619.0,
    badgeType: 'new',
    categories: ['novidades', 'perfumes', 'nicho'],
    family: 'fresco',
    occasion: ['dia'],
    rating: 4.8,
    reviews: 63,
    description: 'Aromático verde contemporâneo com folhas de figo, chá branco e vetiver haitiano. Limpo, sofisticado e compartilhável.',
    notes: ['Folha de Figo', 'Chá Branco', 'Bergamota Verde', 'Vetiver'],
    sizes: [{ label: '50ml', mult: 0.68 }, { label: '100ml', mult: 1 }]
  },
  {
    id: 'velvet-berry',
    name: 'Velvet Berry Rouge EDP 100ml',
    brand: 'Carolina Herrera',
    img: 'assets/prod_velvet_amber.jpg',
    oldPrice: 659.0,
    pixPrice: 519.0,
    badgeType: 'new',
    categories: ['novidades', 'perfumes', 'feminino'],
    family: 'floral',
    occasion: ['noite', 'encontro'],
    rating: 4.9,
    reviews: 88,
    description: 'Doce sedutor de frutas vermelhas licorosas com jasmim sambac e fundo cremoso de baunilha de Madagascar.',
    notes: ['Framboesa', 'Cereja Negra', 'Jasmim', 'Baunilha'],
    sizes: [{ label: '50ml', mult: 0.72 }, { label: '100ml', mult: 1 }]
  },
  {
    id: 'ruby-elixir',
    name: 'Ruby Elixir Faceted EDP 90ml',
    brand: 'Armaf',
    img: 'assets/prod_ruby.jpg',
    oldPrice: 369.0,
    pixPrice: 289.0,
    badgeType: '',
    categories: ['promocoes', 'arabes', 'perfumes', 'feminino'],
    family: 'floral',
    occasion: ['noite', 'encontro'],
    rating: 4.8,
    reviews: 112,
    description: 'Inspiração de nicho com projeção marcante de groselha, pétalas de rosa vermelha e calda de baunilha âmbar.',
    notes: ['Groselha', 'Rosa Vermelha', 'Jasmim', 'Âmbar Doce'],
    sizes: [{ label: '90ml', mult: 1 }]
  },
  {
    id: 'aqua-blossom',
    name: 'Aqua Blossom Brume EDP 100ml',
    brand: 'Chanel',
    img: 'assets/prod_aqua_rose.jpg',
    oldPrice: 0,
    pixPrice: 549.0,
    badgeType: 'new',
    categories: ['novidades', 'perfumes', 'nicho'],
    family: 'fresco',
    occasion: ['dia'],
    rating: 4.8,
    reviews: 74,
    description: 'Sensação de pele fresca pós-banho com neroli, pétalas aquáticas e almíscar branco cristalino.',
    notes: ['Neroli', 'Limão', 'Flor de Lótus', 'Almíscar Branco'],
    sizes: [{ label: '50ml', mult: 0.72 }, { label: '100ml', mult: 1 }]
  },
  {
    id: 'cedar-noir',
    name: 'Cedar Forest Extrait 100ml',
    brand: 'Tom Ford',
    img: 'assets/prod_cedar_noir.jpg',
    oldPrice: 789.0,
    pixPrice: 639.0,
    badgeType: '',
    categories: ['perfumes', 'masculino', 'nicho', 'destaques'],
    family: 'amadeirado',
    occasion: ['dia', 'noite'],
    rating: 4.9,
    reviews: 130,
    description: 'Amadeirado refinado com cipreste fresco, cedro do Atlas, cardamomo e couro macio. Elegância silenciosa.',
    notes: ['Cipreste', 'Cardamomo', 'Cedro do Atlas', 'Couro Suave'],
    sizes: [{ label: '50ml', mult: 0.7 }, { label: '100ml', mult: 1 }]
  },
  {
    id: 'hydra-cream-cerave',
    name: 'Creme Hidratante Reparador Facial 50g',
    brand: 'CeraVe',
    img: 'assets/prod_skincare_cream.jpg',
    oldPrice: 189.0,
    pixPrice: 139.0,
    badgeType: '',
    categories: ['promocoes', 'skincare', 'destaques'],
    family: 'fresco',
    occasion: ['dia'],
    rating: 4.9,
    reviews: 288,
    description: 'Textura veludo não oleosa com 3 ceramidas essenciais e ácido hialurônico para restaurar a barreira cutânea.',
    notes: ['3 Ceramidas', 'Ácido Hialurônico', 'Oil-Free', 'Pele Sensível'],
    sizes: [{ label: '50g', mult: 1 }, { label: '100g', mult: 1.55 }]
  },
  {
    id: 'serum-vitc-pure',
    name: 'Sérum Concentrado Vitamina C & B5 30ml',
    brand: 'La Roche-Posay',
    img: 'assets/prod_serum_single.jpg',
    oldPrice: 249.0,
    pixPrice: 189.0,
    badgeType: '',
    categories: ['skincare', 'promocoes'],
    family: 'fresco',
    occasion: ['dia'],
    rating: 4.8,
    reviews: 196,
    description: 'Uniformiza o tom, reduz linhas finas e devolve luminosidade imediata com toque seco sedoso.',
    notes: ['Vitamina C 10%', 'Pantenol B5', 'Antioxidante', 'Toque Seco'],
    sizes: [{ label: '30ml', mult: 1 }, { label: '50ml', mult: 1.45 }]
  },
  {
    id: 'arab-discovery-set',
    name: 'Coleção Royal Dubai — Box 6 Miniaturas',
    brand: 'Lattafa',
    img: 'assets/prod_arab_set.jpg',
    oldPrice: 520.0,
    pixPrice: 369.0,
    badgeType: 'kit',
    categories: ['kits', 'miniaturas', 'arabes', 'promocoes', 'novidades'],
    family: 'oriental',
    occasion: ['noite', 'encontro'],
    rating: 5.0,
    reviews: 158,
    description: 'Conheça os 6 maiores sucessos da perfumaria árabe em frascos colecionáveis luxuosos.',
    notes: ['6 Frascos', 'Colecionável', 'Alta Fixação', 'Presente VIP'],
    sizes: [{ label: 'Box 6x15ml', mult: 1 }]
  },
  {
    id: 'trio-signature',
    name: 'Kit Assinatura Trio Importado 3x50ml',
    brand: 'Import Uai Kits',
    img: 'assets/prod_perfume_trio.jpg',
    oldPrice: 1120.0,
    pixPrice: 849.0,
    badgeType: 'kit',
    categories: ['kits', 'miniaturas', 'perfumes', 'nicho', 'masculino'],
    family: 'amadeirado',
    occasion: ['dia', 'noite', 'encontro'],
    rating: 5.0,
    reviews: 72,
    description: 'Três fragrâncias versáteis para manhã, trabalho e noite: âmbar quente, cristal fresco e amadeirado.',
    notes: ['3x 50ml', 'Dia & Noite', 'Embalagem Luxo', 'Retirada CDE'],
    sizes: [{ label: 'Trio 3x50ml', mult: 1 }]
  },
  {
    id: 'oil-gloss-kerastase',
    name: 'Elixir Lumière Óleo Capilar & Brilho 100ml',
    brand: 'Kérastase',
    img: 'assets/prod_serum_single.jpg',
    oldPrice: 319.0,
    pixPrice: 249.0,
    badgeType: '',
    categories: ['cabelos', 'maquiagem', 'skincare'],
    family: 'floral',
    occasion: ['dia'],
    rating: 4.9,
    reviews: 184,
    description: 'Óleo finalizador ultraleve com camélia dourada que protege do calor até 230°C, reduz frizz e perfuma os fios.',
    notes: ['Óleo de Camélia', 'Termoproteção 230°C', 'Anti-Frizz', 'Brilho Espelhado'],
    sizes: [{ label: '50ml', mult: 0.65 }, { label: '100ml', mult: 1 }]
  }
];

const GALLERY_PRESETS = [
  'assets/prod_arab_emerald.jpg',
  'assets/prod_arab_oud.jpg',
  'assets/prod_amber.jpg',
  'assets/prod_rose.jpg',
  'assets/prod_noir.jpg',
  'assets/prod_sapphire.jpg',
  'assets/prod_botanical.jpg',
  'assets/prod_velvet_amber.jpg',
  'assets/prod_ruby.jpg',
  'assets/prod_aqua_rose.jpg',
  'assets/prod_cedar_noir.jpg',
  'assets/prod_kit_duo.jpg',
  'assets/prod_skincare_serums.jpg',
  'assets/prod_skincare_cream.jpg',
  'assets/prod_serum_single.jpg',
  'assets/prod_arab_set.jpg',
  'assets/prod_perfume_trio.jpg'
];

// Persistent Store State
function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
        banners: Array.isArray(parsed.banners) && parsed.banners.length ? parsed.banners : structuredClone(DEFAULT_BANNERS),
        products: Array.isArray(parsed.products) && parsed.products.length ? parsed.products : structuredClone(DEFAULT_PRODUCTS)
      };
    }
  } catch (e) {
    console.warn('Could not load localStorage store:', e);
  }
  return {
    settings: structuredClone(DEFAULT_SETTINGS),
    banners: structuredClone(DEFAULT_BANNERS),
    products: structuredClone(DEFAULT_PRODUCTS)
  };
}

function saveStore() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(STORE));
  } catch (e) {
    showToast('Aviso: armazenamento local cheio (use imagens menores).');
  }
}

let STORE = loadStore();
if (!STORE.banners.some(b => b.id === 'slide-como')) {
  const cSlide = DEFAULT_BANNERS.find(b => b.id === 'slide-como');
  if (cSlide) STORE.banners.splice(1, 0, structuredClone(cSlide));
}
if (!STORE.settings.hours || STORE.settings.hours.includes('7:30')) {
  STORE.settings.hours = 'Seg – Sáb: 05:00 às 15:00 (PY)';
}
(STORE.banners || []).forEach(b => {
  if (Array.isArray(b.perks)) b.perks = b.perks.map(pk => pk.replace(/PIX,\s*USDT<br>e Dólar PY/i, 'PIX ou<br>Dólar USDT'));
});
(STORE.products || []).forEach(p => {
  if (typeof p.stock !== 'number' || isNaN(p.stock)) p.stock = 10;
});
if (STORE.settings.announcement && (STORE.settings.announcement.includes('UAI10') || STORE.settings.announcement.includes('Não realizamos envio'))) {
  STORE.settings.announcement = 'Retirada em <strong>Ciudad del Este, PY</strong> • Seg – Sáb: <strong>05:00 às 15:00</strong>';
}

const USERS_KEY = 'importuai_users_v1';
const SESSION_KEY = 'importuai_session_v1';
const ORDERS_KEY = 'importuai_orders_v1';
const CAM_LIVE_URL = 'https://megaeletronicosponte.netlify.app/?autoplay=1&muted=1';

function loadJSON(key, fallback) {
  try { const r = localStorage.getItem(key); return r ? JSON.parse(r) : fallback; } catch { return fallback; }
}
function saveJSON(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
}

let USERS = loadJSON(USERS_KEY, []);
let CURRENT_USER_EMAIL = loadJSON(SESSION_KEY, null);
let ORDERS = loadJSON(ORDERS_KEY, []);
let authMode = 'login';
let camClockTimer = null;

function getCurrentUser() {
  return typeof getCurrentUserV55 === 'function' ? getCurrentUserV55() : null;
}
function generateOrderCode() {
  const yr = new Date().getFullYear();
  let code;
  do {
    code = `#IU-${yr}-${String(Math.floor(1000 + Math.random() * 9000))}`;
  } while (ORDERS.some(o => o.code === code));
  return code;
}
function statusClass(st) {
  if (st === 'Em separação') return 'separacao';
  if (st === 'Pronto p/ retirada') return 'pronto';
  if (st === 'Retirado') return 'retirado';
  if (st === 'Cancelado') return 'cancelado';
  return 'aguardando';
}
function updateAccountBtn() {
  const lbl = document.getElementById('accountBtnLabel');
  if (!lbl) return;
  const u = getCurrentUser();
  lbl.textContent = u ? `Olá, ${u.name.split(' ')[0]}` : 'Conta';
}
let accountInnerTab = 'orders';
function reorderPastOrder(orderCode) {
  const order = ORDERS.find(o => o.code === orderCode);
  if (!order) return;
  order.items.forEach(item => {
    const exists = STORE.products.find(p => p.id === item.id);
    if (exists) addToCart(item.id, item.size, item.qty, false);
  });
  closeModal('accountModal');
  updateCartUI(true);
  openCart();
  showToast(`Itens do pedido ${orderCode} adicionados ao carrinho!`);
}

function renderAccountModal() {
  const box = document.getElementById('accountModalBody');
  const u = getCurrentUser();
  if (u) {
    const uDoc = normDoc(u.doc);
    const uEm = (u.email || '').toLowerCase();
    const myOrders = ORDERS.filter(o => (uDoc && o.doc && normDoc(o.doc) === uDoc) || (uEm && o.email && o.email.toLowerCase() === uEm) || (u.doc && o.userId && normDoc(o.userId) === uDoc) || (uEm && o.userId && String(o.userId).toLowerCase() === uEm));
    const totalSpent = myOrders.reduce((acc, o) => acc + Number(o.total || 0), 0);
    const cashback = totalSpent * 0.03;
    box.innerHTML = `
      <span class="eyebrow eyebrow--pill">Minha Conta</span>
      <h2 class="simple-modal-title">${u.name}</h2>
      <div class="account-profile-box">
        <div style="font-size:12.5px;color:var(--text-secondary);">
          <div><strong>Documento:</strong> ${accEsc(u.doc || 'Não informado')}</div>
          <div><strong>WhatsApp:</strong> ${accEsc(u.phone || 'Não informado')}</div>
          ${u.email ? `<div><strong>E-mail:</strong> ${accEsc(u.email)}</div>` : ''}
        </div>
        <button type="button" class="adm-action-btn adm-action-btn--danger" id="btnLogoutCustomer">Sair</button>
      </div>
      <div class="auth-tabs">
        <button type="button" class="auth-tab ${accountInnerTab === 'orders' ? 'active' : ''}" data-acc-sub="orders">Meus pedidos (${myOrders.length})</button>
        <button type="button" class="auth-tab ${accountInnerTab === 'rewards' ? 'active' : ''}" data-acc-sub="rewards">Minhas recompensas</button>
      </div>
      ${accountInnerTab === 'orders' ? `
        <div style="max-height:290px;overflow-y:auto;">
          ${myOrders.length ? myOrders.map(o => `
            <div class="order-history-card">
              <div class="order-history-top">
                <span class="order-code-pill">${o.code}</span>
                <span class="order-status-badge order-status-badge--${statusClass(o.status)}">${o.status}</span>
              </div>
              <div style="font-size:11.5px;color:var(--text-muted);margin-bottom:4px;">${o.date} • ${o.payment}</div>
              <div style="font-size:12px;color:var(--text-secondary);margin-bottom:8px;">${o.items.map(i => `${i.qty}x ${i.name} (${i.size})`).join(', ')}</div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                <strong style="font-size:13.5px;">${fmtBRL(o.total)} <span style="font-weight:500;color:var(--text-muted);font-size:11.5px;">(${fmtUSD(o.total)})</span></strong>
                <div style="display:flex;align-items:center;gap:8px;">
                  <button type="button" class="reorder-btn" data-reorder="${o.code}">↻ Pedir novamente</button>
                  <a href="${waUrl(`Olá, ${STORE.settings.storeName}! Quero consultar meu pedido *${o.code}* (${fmtBRL(o.total)}).`)}" target="_blank" rel="noopener" style="font-size:11.5px;font-weight:800;color:var(--gold-deep);">WhatsApp →</a>
                </div>
              </div>
            </div>
          `).join('') : '<div style="font-size:13px;color:var(--text-muted);padding:18px;background:var(--bg-page);border-radius:12px;text-align:center;">Você ainda não fez nenhum pedido. Suas compras ficarão salvas aqui para repetir quando quiser!</div>'}
        </div>
      ` : `
        <div class="rewards-box">
          <div style="font-size:11px;font-weight:800;letter-spacing:0.1em;text-transform:uppercase;color:var(--gold-bright);margin-bottom:4px;">Saldo de Cashback (3%)</div>
          <div style="font-size:32px;font-weight:800;color:#fff;">${fmtBRL(cashback)}</div>
          <div style="font-size:12px;color:rgba(255,255,255,0.68);margin-top:4px;">Aprox. ${fmtUSD(cashback)} acumulado em ${myOrders.length} pedido${myOrders.length === 1 ? '' : 's'}</div>
        </div>
        <p style="font-size:12.5px;color:var(--text-secondary);text-align:center;">Seu saldo de cashback pode ser consultado diretamente na retirada em Ciudad del Este, PY.</p>
      `}
    `;
    box.querySelectorAll('[data-acc-sub]').forEach(t => t.addEventListener('click', () => { accountInnerTab = t.dataset.accSub; renderAccountModal(); }));
    box.querySelectorAll('[data-reorder]').forEach(b => b.addEventListener('click', () => reorderPastOrder(b.dataset.reorder)));
    document.getElementById('btnLogoutCustomer').addEventListener('click', () => {
      CURRENT_USER_EMAIL = null; saveJSON(SESSION_KEY, null); updateAccountBtn(); renderAccountModal();
      showToast('Você saiu da sua conta.');
    });
    return;
  }

  box.innerHTML = `
    <span class="eyebrow eyebrow--pill">${pendingCheckoutAfterAuth ? '🔒 Cadastro Rápido p/ Comprar' : 'Área do Cliente'}</span>
    <h2 class="simple-modal-title">${authMode === 'login' ? 'Entre na sua conta' : 'Criar conta rápida'}</h2>
    <p class="simple-modal-sub">${pendingCheckoutAfterAuth ? 'Para finalizar sua compra e deixar seu pedido salvo, entre com seu Documento e Senha (ou crie sua conta em 15 segundos).' : (authMode === 'login' ? 'Entre com seu Documento (CPF / CI / RUC) e senha para ver seus pedidos e comprar.' : 'Cadastre Nome, Documento e Senha — na hora da compra seus dados já vêm preenchidos!')}</p>
    <div class="auth-tabs">
      <button type="button" class="auth-tab ${authMode === 'login' ? 'active' : ''}" data-auth-tab="login">Já tenho conta</button>
      <button type="button" class="auth-tab ${authMode === 'signup' ? 'active' : ''}" data-auth-tab="signup">Criar Conta</button>
    </div>
    ${authMode === 'login' ? `
      <form id="customerLoginForm">
        <label class="field-label" for="lDoc">Documento (CPF / CI / RUC) ou E-mail *</label>
        <input type="text" id="lDoc" class="field-input" placeholder="Digite seu CPF, CI, RUC ou e-mail" required />
        <label class="field-label" for="lPass">Senha *</label>
        <input type="password" id="lPass" class="field-input" placeholder="Sua senha" required />
        <button type="submit" class="btn-gold-solid" style="width:100%;">${pendingCheckoutAfterAuth ? 'Entrar e Finalizar Pedido →' : 'Entrar na Conta'}</button>
        <div style="text-align:center;margin-top:12px;">
          <a href="${waUrl('Olá! Esqueci minha senha de cliente no site da Import Uai. Meu nome e documento são: ')}" target="_blank" rel="noopener" style="font-size:12px;font-weight:700;color:var(--gold-deep);">Esqueceu a senha? Consulte com nosso atendimento no WhatsApp →</a>
        </div>
      </form>
    ` : `
      <form id="customerSignupForm">
        <label class="field-label" for="sName">Nome completo *</label>
        <input type="text" id="sName" class="field-input" placeholder="Ex: Maria Silva" required />
        <label class="field-label" for="sDoc">Documento (CPF / CI / RUC) *</label>
        <input type="text" id="sDoc" class="field-input" placeholder="Ex: 000.000.000-00 ou CI/RUC" required />
        <label class="field-label" for="sPhone">WhatsApp *</label>
        <input type="tel" id="sPhone" class="field-input" placeholder="+55 81 99999-9999" required />
        <label class="field-label" for="sEmail">E-mail (opcional)</label>
        <input type="email" id="sEmail" class="field-input" placeholder="voce@email.com" />
        <label class="field-label" for="sPass">Criar senha *</label>
        <input type="text" id="sPass" class="field-input" placeholder="Crie uma senha fácil (mín. 4 caracteres)" minlength="4" required />
        <button type="submit" class="btn-gold-solid" style="width:100%;">${pendingCheckoutAfterAuth ? 'Salvar Conta e Ir pro Pagamento →' : 'Criar Minha Conta →'}</button>
      </form>
    `}
  `;
  box.querySelectorAll('[data-auth-tab]').forEach(t => t.addEventListener('click', () => { authMode = t.dataset.authTab; renderAccountModal(); }));
  const finishAuthSuccess = (userObj, msg) => {
    CURRENT_USER_EMAIL = userObj.doc || userObj.email;
    saveJSON(SESSION_KEY, CURRENT_USER_EMAIL);
    updateAccountBtn();
    showToast(msg);
    if (pendingCheckoutAfterAuth && cart.length) {
      pendingCheckoutAfterAuth = false;
      closeModal('accountModal');
      openCheckoutModal();
    } else {
      pendingCheckoutAfterAuth = false;
      renderAccountModal();
    }
  };
  const lf = document.getElementById('customerLoginForm');
  if (lf) lf.addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = document.getElementById('lDoc').value.trim();
    const nd = normDoc(raw);
    const em = raw.toLowerCase();
    const pw = document.getElementById('lPass').value.trim();
    const found = USERS.find(x =>
      ((nd.length >= 4 && x.doc && normDoc(x.doc) === nd) || (x.email && x.email.toLowerCase() === em)) &&
      String(x.pass).trim() === pw
    );
    if (!found) { showToast('Documento ou senha incorretos. Se não tem conta, clique em Criar Conta!'); return; }
    finishAuthSuccess(found, `Bem-vindo(a), ${found.name.split(' ')[0]}!`);
  });
  const sf = document.getElementById('customerSignupForm');
  if (sf) sf.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('sName').value.trim();
    const doc = document.getElementById('sDoc').value.trim();
    const nd = normDoc(doc);
    const phone = document.getElementById('sPhone').value.trim();
    const em = (document.getElementById('sEmail').value || '').trim().toLowerCase();
    const pass = document.getElementById('sPass').value.trim();
    if (nd.length < 4) { showToast('Informe um documento válido (CPF, CI ou RUC).'); return; }
    if (USERS.some(x => (x.doc && normDoc(x.doc) === nd) || (em && x.email && x.email.toLowerCase() === em))) {
      showToast('Este documento já tem cadastro! Entre com sua senha.');
      authMode = 'login';
      renderAccountModal();
      return;
    }
    const newUser = { name, doc, phone, email: em, pass, createdAt: nowStamp() };
    USERS.unshift(newUser);
    saveJSON(USERS_KEY, USERS);
    finishAuthSuccess(newUser, 'Conta criada com sucesso!');
  });
}

function openCheckoutModal() {
  if (!cart.length) return;
  closeCart();
  const u = getCurrentUser();
  if (!u) {
    pendingCheckoutAfterAuth = true;
    authMode = USERS.length ? 'login' : 'signup';
    renderAccountModal();
    openModal('accountModal');
    showToast('Entre ou crie sua conta rápida para finalizar o pedido.');
    return;
  }
  const parts = (u && u.name ? u.name.trim().split(' ') : ['']);
  const firstName = parts[0] || '';
  const lastName = parts.slice(1).join(' ') || '';

  let step = 1;
  let payMethod = 'PIX';
  let buyerData = {
    firstName, lastName,
    email: u ? (u.email || '') : '',
    phone: u ? (u.phone || '') : '',
    doc: u ? (u.doc || '') : ''
  };
  let receiptDataUrl = null;
  let receiptFileName = '';
  let receiptLoading = false;
  const box = document.getElementById('checkoutModalBody');
  const escAttr = (s) => String(s || '').replace(/"/g, '&quot;');

  function syncBuyerInputs() {
    const f = document.getElementById('ckFirst');
    if (!f) return;
    buyerData = {
      firstName: f.value.trim(),
      lastName: (document.getElementById('ckLast')?.value || '').trim(),
      email: (document.getElementById('ckEmail')?.value || '').trim(),
      phone: (document.getElementById('ckPhone')?.value || '').trim(),
      doc: (document.getElementById('ckDoc')?.value || '').trim()
    };
  }

  function renderSummaryCard() {
    const { subtotal, tierDiscount, couponDiscount, total } = getCartTotals();
    const totalDisc = tierDiscount + couponDiscount;
    const totalUnits = cart.reduce((a, i) => a + i.qty, 0);
    const inCartIds = new Set(cart.map(i => i.id));
    const upsellPool = [
      ...STORE.products.filter(p => !inCartIds.has(p.id) && getProductStock(p) > 0 && (p.oldPrice > p.pixPrice || (p.categories || []).includes('promocoes'))),
      ...STORE.products.filter(p => !inCartIds.has(p.id) && getProductStock(p) > 0 && !(p.oldPrice > p.pixPrice || (p.categories || []).includes('promocoes')))
    ].slice(0, 3);

    const itemsHtml = cart.map(item => {
      const unitTier = getTierInfo(item.qty);
      const effUnit = item.price * (1 - unitTier.pct);
      const nudgeHtml = '';
      return `
        <div class="ck-item-wrap">
          <div class="ck-item-row">
            <img src="${item.img}" alt="${item.name}" class="ck-item-thumb" />
            <div>
              <div class="ck-item-name">${item.name}</div>
              <div class="ck-item-sub">${item.qty} un × ${fmtBRL(effUnit)}${unitTier.pct > 0 ? ` <span style="color:var(--gold-deep);font-weight:700;">(${unitTier.label})</span>` : ''}</div>
            </div>
            <div class="ck-item-right">
              <div class="ck-item-price">${fmtUSD(effUnit * item.qty)}<div style="font-size:10.5px;color:#6B7280;font-weight:600;">${fmtBRL(effUnit * item.qty)}</div></div>
              <button type="button" class="ck-item-rem" data-ck-rem="${item.key}" aria-label="Remover item">Remover</button>
            </div>
          </div>
          ${nudgeHtml}
        </div>`;
    }).join('');

    const upsellHtml = upsellPool.length ? `
      <div class="ck-upsell-head">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z"/></svg>
        Aproveite e leve junto
      </div>
      <div>
        ${upsellPool.map(p => {
          const disc = getDiscountPct(p.oldPrice, p.pixPrice);
          const tag = disc > 0 ? `-${disc}%` : ((p.categories || []).includes('promocoes') ? 'Promoção' : '');
          return `
            <div class="ck-upsell-row">
              <img src="${p.img}" alt="${p.name}" class="ck-upsell-thumb" />
              <div>
                <div class="ck-upsell-name">${p.name}</div>
                <div class="ck-upsell-price-line">
                  ${p.oldPrice > p.pixPrice ? `<span class="ck-upsell-old">${fmtUSD(p.oldPrice)}</span>` : ''}
                  <span class="ck-upsell-now">${fmtUSD(p.pixPrice)}</span>
                  ${tag ? `<span class="ck-upsell-tag">${tag}</span>` : ''}
                </div>
              </div>
              <button type="button" class="ck-upsell-add" data-ck-add="${p.id}">+ Adicionar</button>
            </div>`;
        }).join('')}
      </div>
    ` : '';

    return `
      <div class="ck-card">
        <div class="ck-sum-head">
          <span>Resumo do Pedido</span>
          <span style="font-size:12px;color:#6B7280;font-weight:600;">${totalUnits} un.</span>
        </div>
        <div class="ck-item-list">${itemsHtml}</div>
        ${totalUnits >= 12 ? `<div class="wholesale-note">📦 Levando <strong>12 peças ou mais</strong>? Temos preço de <strong>atacado</strong> a consultar. <a href="${waUrl('Olá! Quero comprar no *atacado* (a partir de 12 peças). Pode me passar os preços?')}" target="_blank" rel="noopener">Consultar no WhatsApp →</a></div>` : ''}
        ${upsellHtml}
        <div class="ck-coupon-box">
          <input type="text" id="ckCouponInput" class="field-input ck-coupon-inp" placeholder="Cupom de desconto (ex: VIP10)" value="${appliedCoupon ? accEsc(appliedCoupon) : ''}" />
          ${appliedCoupon
            ? '<button type="button" class="ck-coupon-btn ck-coupon-rem" id="ckCouponRem">Remover</button>'
            : '<button type="button" class="ck-coupon-btn" id="ckCouponApply">Aplicar</button>'}
        </div>
        <div class="ck-totals">
          <div class="ck-total-line"><span>Subtotal</span><span>${fmtBRL(subtotal)}</span></div>
          ${totalDisc > 0 ? `<div class="ck-total-line" style="color:#166534;font-weight:700;"><span>Desconto${appliedCoupon ? ` (${accEsc(appliedCoupon)})` : ''}</span><span>-${fmtBRL(totalDisc)}</span></div>` : ''}
          <div class="ck-total-line"><span>Retirada em CDE, PY</span><span style="font-weight:700;color:#0B0B0D;">Grátis</span></div>
          <div class="ck-total-final">
            <span>Total</span>
            <div style="text-align:right;">
              <strong>${fmtUSD(total)}</strong>
              <div style="font-size:11.5px;color:#6B7280;font-weight:600;">${fmtBRL(total)}</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function finishOrder(receiptLabel, receiptDataVal) {
    const { subtotal, tierDiscount, couponDiscount, total } = getCartTotals();
    const code = generateOrderCode();
    const fullName = `${buyerData.firstName} ${buyerData.lastName}`.trim();
    const order = {
      code,
      createdAt: new Date().toISOString(),
      date: new Date().toLocaleString('pt-BR', { day:'2-digit', month:'2-digit', year:'numeric', hour:'2-digit', minute:'2-digit' }),
      customer: fullName,
      phone: buyerData.phone,
      email: buyerData.email.toLowerCase(),
      doc: buyerData.doc,
      userId: u ? (u.doc || u.email) : null,
      payment: payMethod,
      receiptName: receiptLabel,
      receiptData: receiptDataVal && receiptDataVal.length < 2200000 ? receiptDataVal : null,
      discount: tierDiscount + couponDiscount,
      couponCode: appliedCoupon || '',
      subtotal,
      total,
      status: 'Aguardando',
      stage: 'financeiro',
      stockDeducted: true,
      checkedItems: [],
      log: [{ at: nowStamp(), by: 'Site', msg: `Pedido criado (${payMethod}) — estoque reservado` }],
      usdRate: Number(STORE.settings.usdRate || 5.70),
      items: structuredClone(cart).map(i => ({ ...i, cost: itemCost(i) }))
    };
    // Deduct ordered quantities from live product stock
    cart.forEach(item => {
      const prod = STORE.products.find(x => x.id === item.id);
      if (prod) prod.stock = Math.max(0, getProductStock(prod) - item.qty);
      if (typeof trackProductEvent === 'function') trackProductEvent(item.id, 'bought', item.qty);
    });
    saveStore();
    if (receiptDataVal) {
      saveReceiptToIDB(order.code, receiptDataVal);
    }
    if (u) {
      if (buyerData.doc) u.doc = buyerData.doc;
      if (buyerData.phone) u.phone = buyerData.phone;
      if (buyerData.email) u.email = buyerData.email.toLowerCase();
      if (fullName) u.name = fullName;
      saveJSON(USERS_KEY, USERS);
    }
    ORDERS.unshift(order);
    try {
      saveJSON(ORDERS_KEY, ORDERS);
    } catch (_) {
      order.receiptData = null;
      try { saveJSON(ORDERS_KEY, ORDERS); } catch (__) {}
    }
    refreshAllViews();
    cart = []; appliedCoupon = null;
    updateCartUI();

    const waText = [
      `Olá, *${STORE.settings.storeName}*! Fiz o pedido *${order.code}* pelo site:`,
      `• Cliente: ${order.customer} | Doc: ${order.doc}`,
      `• WhatsApp: ${order.phone} | Pagamento: ${order.payment}`,
      ...order.items.map(i => `• ${i.qty}x ${i.name} (${i.size}) — ${fmtBRL(i.price * i.qty)}`),
      `*Total: ${fmtBRL(order.total)} (${fmtUSD(order.total)})*`,
      ...(order.receiptName ? [`Comprovante anexado: ${order.receiptName}`] : []),
      `Retirada: Ciudad del Este, PY (${STORE.settings.hours})`
    ].join('\n');

    box.innerHTML = `
      <div class="ck-receipt-wrap">
        <div class="receipt-box">
          <div class="receipt-official-head"><span>IMPORT UAI</span><span>COMPROVANTE DE COMPRA</span></div>
          <div style="background:#fff;border:1px solid var(--border);border-top:none;border-radius:0 0 14px 14px;padding:20px;margin-bottom:14px;">
            <div class="receipt-code-card" style="margin:0 0 12px;">
              <span class="receipt-code">${order.code}</span>
              <button type="button" class="receipt-copy" id="copyOrderCodeBtn">Copiar</button>
            </div>
            <div class="receipt-qr-box">
              <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent('https://importuai.github.io/?adm=1&pedido=' + order.code)}" alt="QR Code do pedido ${order.code}" width="130" height="130" />
              <div><strong>QR Code para retirada rápida</strong><span>Mostre este QR Code no balcão em Ciudad del Este para nossa equipe localizar seu pedido em 2 segundos.</span></div>
            </div>
            <p style="font-size:12.5px;color:var(--text-secondary);margin-bottom:12px;"><strong>Tire um print desta tela</strong> para retirar seu pedido em Ciudad del Este, PY.</p>
            <div class="receipt-summary" style="margin-bottom:10px;">
              <div><strong>Cliente:</strong> ${order.customer} (${order.doc})</div>
              <div><strong>Pagamento:</strong> ${order.payment}</div>
              <div><strong>Itens:</strong> ${order.items.map(i => `${i.qty}× ${i.name} (${i.size})`).join(', ')}</div>
              <div><strong>Total (USD):</strong> ${fmtUSD(order.total)} | <strong>Total (BRL):</strong> ${fmtBRL(order.total)}</div>
              <div><strong>Retirada:</strong> Ciudad del Este, PY • ${STORE.settings.hours}</div>
              <div><strong>Status:</strong> <span class="order-status-badge order-status-badge--pronto">Comprovante enviado</span></div>
            </div>
            <div class="how-callout" style="text-align:left;margin-top:8px;">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
              <div><strong>Não precisa pedir nota no WhatsApp.</strong> O print com o número do pedido já basta para retirar.</div>
            </div>
          </div>
          <a href="${waUrl(waText)}" target="_blank" rel="noopener" class="btn-gold-solid" style="width:100%;margin-bottom:8px;">Enviar aviso no WhatsApp (opcional) →</a>
          <button type="button" class="btn-black-solid" style="width:100%;" id="viewMyOrdersBtn">Ver em Meus Pedidos</button>
        </div>
      </div>
    `;
    document.getElementById('copyOrderCodeBtn').addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(order.code); } catch {}
      showToast(`Número ${order.code} copiado!`);
    });
    document.getElementById('viewMyOrdersBtn').addEventListener('click', () => {
      closeModal('checkoutModal'); renderAccountModal(); openModal('accountModal');
    });
    showToast(`Pedido ${order.code} registrado com sucesso!`);
  }

  function bindSummaryActions() {
    box.querySelectorAll('[data-ck-tier-key]').forEach(btn => btn.addEventListener('click', () => {
      syncBuyerInputs();
      const it = cart.find(i => i.key === btn.dataset.ckTierKey);
      const q = Number(btn.dataset.ckTierQty);
      if (it) {
        const avail = getProductStockById(it.id);
        if (q > avail) { showToast(`Estoque disponível: apenas ${avail} un.`); return; }
        it.qty = q;
        updateCartUI(true);
        if (currentRoute === 'carrinho') renderFullCartPage();
        showToast(`Atualizado para ${q} un.`);
        render();
      }
    }));
    box.querySelectorAll('[data-ck-add]').forEach(btn => btn.addEventListener('click', () => {
      syncBuyerInputs();
      addToCart(btn.dataset.ckAdd, null, 1, false);
      if (currentRoute === 'carrinho') renderFullCartPage();
      showToast('Item adicionado ao pedido!');
      render();
    }));
    box.querySelector('#ckCouponApply')?.addEventListener('click', () => {
      syncBuyerInputs();
      const code = (box.querySelector('#ckCouponInput')?.value || '').trim().toUpperCase();
      if (!code) return showToast('Digite um cupom.');
      const cObj = getCouponObj(code);
      if (!cObj) return showToast('Cupom inválido ou desativado.');
      if (Array.isArray(cObj.productIds) && cObj.productIds.length && !cart.some(i => cObj.productIds.includes(i.id))) {
        return showToast('Este cupom é válido apenas para produtos selecionados.');
      }
      appliedCoupon = code;
      updateCartUI();
      showToast(`Cupom ${code} aplicado!`);
      render();
    });
    box.querySelector('#ckCouponRem')?.addEventListener('click', () => {
      syncBuyerInputs();
      appliedCoupon = null;
      updateCartUI();
      showToast('Cupom removido.');
      render();
    });
    box.querySelectorAll('[data-ck-rem]').forEach(btn => btn.addEventListener('click', () => {
      syncBuyerInputs();
      cart = cart.filter(i => i.key !== btn.dataset.ckRem);
      updateCartUI();
      if (currentRoute === 'carrinho') renderFullCartPage();
      if (!cart.length) { closeModal('checkoutModal'); showToast('Carrinho vazio.'); return; }
      render();
    }));
  }

  function render() {
    const { total } = getCartTotals();
    let leftHtml = '';

    if (step === 1) {
      leftHtml = `
        <div class="ck-card">
          <span class="ck-step-pill">Passo 1 de 2 • Seus dados</span>
          <h2 class="ck-title">Finalizar Pedido</h2>
          <p class="ck-sub">Simples e rápido. Preencha seus dados e escolha como prefere pagar.</p>
          <form id="ckStep1Form">
            <div class="ck-form-grid">
              <div><label class="field-label">Nome *</label><input class="field-input" id="ckFirst" autocomplete="given-name" autocapitalize="words" value="${escAttr(buyerData.firstName)}" placeholder="Maria" required /></div>
              <div><label class="field-label">Sobrenome *</label><input class="field-input" id="ckLast" autocomplete="family-name" autocapitalize="words" value="${escAttr(buyerData.lastName)}" placeholder="Silva" required /></div>
              <div><label class="field-label">E-mail *</label><input class="field-input" type="email" inputmode="email" autocomplete="email" id="ckEmail" value="${escAttr(buyerData.email)}" placeholder="maria@email.com" required /></div>
              <div><label class="field-label">WhatsApp *</label><input class="field-input" type="tel" inputmode="tel" autocomplete="tel" id="ckPhone" value="${escAttr(buyerData.phone)}" placeholder="+595 0981 000000" required /></div>
            </div>
            <label class="field-label">Documento (RUC / CI / CPF) *</label>
            <input class="field-input" id="ckDoc" inputmode="text" autocomplete="off" value="${escAttr(buyerData.doc)}" placeholder="Ex: 1234567 ou 000.000.000-00" required />
            <label class="field-label">Forma de pagamento</label>
            <div class="ck-pay-row">
              <button type="button" class="ck-pay-btn ${payMethod === 'PIX' ? 'active' : ''}" data-pay="PIX">PIX (Reais)</button>
              <button type="button" class="ck-pay-btn ${payMethod === 'USDT (TRC-20)' ? 'active' : ''}" data-pay="USDT (TRC-20)">Dólar USDT (TRC-20)</button>
            </div>
            <button type="submit" class="btn-gold-solid" style="width:100%;">Continuar para Pagamento →</button>
          </form>
        </div>
      `;

    } else {
      const isPix = payMethod === 'PIX';
      const copyCode = isPix ? (STORE.settings.pixKey || DEFAULT_SETTINGS.pixKey) : (STORE.settings.usdtWallet || DEFAULT_SETTINGS.usdtWallet);
      const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(copyCode)}`;
      leftHtml = `
        <div class="ck-card">
          <span class="ck-step-pill">Passo 2 de 2 • Pagamento</span>
          <h2 class="ck-title">Pague e envie o comprovante</h2>
          <p class="ck-sub">Escaneie o QR Code ou copie o código para concluir.</p>
          <div class="pix-copy-box">
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:800;">
              <span>1. ${isPix ? 'PIX (Copia e Cola)' : 'USDT (Rede TRC-20)'}</span>
              <span style="color:var(--gold-bright);">${isPix ? fmtBRL(total) : fmtUSD(total)}</span>
            </div>
            <div class="qr-preview-row">
              <div class="qr-img-frame"><img src="${qrUrl}" alt="QR Code ${payMethod}" /></div>
              <div style="flex:1;min-width:140px;">
                <div class="pix-copy-key" style="margin-top:0;">${copyCode}</div>
                <button type="button" class="btn-gold-solid" style="width:100%;height:36px;font-size:12px;" id="copyPayKeyBtn">Copiar ${isPix ? 'Código PIX' : 'Endereço USDT'}</button>
              </div>
            </div>
          </div>
          <div class="field-label">2. Anexar Comprovante <span class="required-pill">OBRIGATÓRIO</span></div>
          <label class="upload-dropzone" for="ckReceiptInput">
            <div style="font-size:13px;font-weight:700;color:#0B0B0D;" id="ckReceiptText">${receiptFileName ? `✓ ${receiptFileName}` : '📎 Toque para anexar foto ou PDF'}</div>
            <div style="font-size:11px;color:var(--text-muted);margin-top:3px;" id="ckReceiptSub">JPEG, PNG ou PDF legível</div>
            <div id="ckReceiptThumbWrap">${receiptDataUrl && receiptDataUrl.startsWith('data:image/') ? `<img src="${receiptDataUrl}" class="ck-rec-thumb" alt="Prévia do comprovante" />` : ''}</div>
            <input type="file" id="ckReceiptInput" accept="image/*,.pdf" hidden />
          </label>
          <div class="how-callout" style="margin:0 0 14px;">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            <div><strong>Sem comprovante, o pedido não é criado.</strong> Conferência em até 1 hora (${STORE.settings.hours}).</div>
          </div>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn-black-solid" id="ckBack1">← Voltar</button>
            <button type="button" class="btn-gold-solid" id="ckConfirmFinal">Confirmar Pedido →</button>
          </div>
        </div>
      `;
    }

    box.innerHTML = `<div class="ck-shell">${leftHtml}${renderSummaryCard()}</div>`;
    bindSummaryActions();

    if (step === 1) {
      box.querySelectorAll('[data-pay]').forEach(b => b.addEventListener('click', () => {
        syncBuyerInputs();
        payMethod = b.dataset.pay;
        box.querySelectorAll('[data-pay]').forEach(x => x.classList.toggle('active', x.dataset.pay === payMethod));
      }));
      const phEl = document.getElementById('ckPhone');
      if (phEl) phEl.addEventListener('input', () => {
        const clean = phEl.value.replace(/[^\d+\s()-]/g, '');
        if (clean !== phEl.value) phEl.value = clean;
      });
      const docEl = document.getElementById('ckDoc');
      if (docEl) docEl.addEventListener('blur', () => {
        const digits = docEl.value.replace(/\D/g, '');
        if (digits.length === 11 && !/[a-zA-Z]/.test(docEl.value)) {
          docEl.value = digits.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
        }
      });
      document.getElementById('ckStep1Form').addEventListener('submit', (e) => {
        e.preventDefault();
        syncBuyerInputs();
        step = 2;
        render();
      });

    } else {
      const isPix = payMethod === 'PIX';
      const copyCode = isPix ? (STORE.settings.pixKey || DEFAULT_SETTINGS.pixKey) : (STORE.settings.usdtWallet || DEFAULT_SETTINGS.usdtWallet);
      document.getElementById('copyPayKeyBtn').addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(copyCode); } catch {}
        showToast(`${isPix ? 'Código PIX' : 'Endereço USDT'} copiado!`);
      });
      document.getElementById('ckBack1').addEventListener('click', () => { step = 1; render(); });
      document.getElementById('ckReceiptInput').addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        receiptFileName = file.name;
        receiptLoading = true;
        receiptDataUrl = null;
        document.getElementById('ckReceiptText').textContent = `⏳ Processando ${receiptFileName}...`;
        readReceiptCompressed(file, (url) => {
          receiptDataUrl = url;
          receiptLoading = false;
          const txtEl = document.getElementById('ckReceiptText');
          const subEl = document.getElementById('ckReceiptSub');
          const thEl = document.getElementById('ckReceiptThumbWrap');
          if (txtEl) txtEl.textContent = `✓ ${receiptFileName}`;
          if (subEl) subEl.textContent = url ? 'Comprovante carregado — toque para trocar' : 'Erro ao ler arquivo — tente outra foto';
          if (thEl && url && url.startsWith('data:image/')) {
            thEl.innerHTML = `<img src="${url}" class="ck-rec-thumb" alt="Prévia do comprovante" />`;
          } else if (thEl) {
            thEl.innerHTML = '';
          }
        });
      });
      document.getElementById('ckConfirmFinal').addEventListener('click', () => {
        if (!receiptFileName) { showToast('Anexe o comprovante para criar seu pedido!'); return; }
        if (receiptLoading) { showToast('Aguarde 1 segundo enquanto o comprovante termina de carregar...'); return; }
        finishOrder(receiptFileName, receiptDataUrl);
      });
    }
  }

  render();
  openModal('checkoutModal');
}

const BRIDGE_CAMS = {
  cam1: {
    id: 'cam1',
    type: 'hls',
    title: 'Ponte da Amizade – Visão Panorâmica',
    meta: 'Full HD 1080p · Catve.com',
    url: 'https://5b33b873179a2.streamlock.net:1443/camerapontefoz/camerapontefoz.stream/playlist.m3u8'
  },
  cam2: {
    id: 'cam2',
    type: 'iframe',
    title: 'Lado Paraguai – Sentido Brasil (Fila p/ Foz)',
    meta: 'Ao Vivo · PY · Aduana PY',
    url: 'https://megaeletronicosponte.netlify.app/?autoplay=1&muted=1'
  },
  cam3: {
    id: 'cam3',
    type: 'hls',
    title: 'BR-277 – Aduana da Receita Federal',
    meta: 'Full HD 1080p · Catve.com',
    url: 'https://5b33b873179a2.streamlock.net:1443/camerafozaduana/camerafozaduana.stream/playlist.m3u8'
  }
};
let activeCamId = 'cam1';
let hlsInstance = null;

function stopActiveCamera() {
  if (hlsInstance) { try { hlsInstance.destroy(); } catch {} hlsInstance = null; }
  const vid = document.getElementById('camVideo');
  const ifr = document.getElementById('camIframe');
  if (vid) { vid.pause(); vid.removeAttribute('src'); vid.load(); vid.style.display = 'none'; }
  if (ifr) { ifr.src = 'about:blank'; ifr.style.display = 'none'; }
}

function switchCamera(camId, cacheBust = false) {
  const cam = BRIDGE_CAMS[camId] || BRIDGE_CAMS.cam1;
  activeCamId = cam.id;
  stopActiveCamera();

  document.getElementById('camActiveTitle').textContent = cam.title;
  document.getElementById('camActiveMeta').textContent = cam.meta;
  const loading = document.getElementById('camLoading');
  const loadingTxt = document.getElementById('camLoadingText');
  const muteBtn = document.getElementById('camMuteBtn');
  loading.style.display = 'flex';
  loadingTxt.textContent = 'Conectando transmissão ao vivo...';

  // Update switcher buttons & cards active states
  document.querySelectorAll('.cam-switch-btn').forEach(b => b.classList.toggle('active', b.dataset.camId === cam.id));
  document.querySelectorAll('.cam-card').forEach(c => {
    const isAct = c.dataset.camId === cam.id;
    c.classList.toggle('active', isAct);
    const bt = c.querySelector('.cam-card-btn');
    if (bt) {
      bt.classList.toggle('cam-card-btn--active', isAct);
      bt.textContent = isAct ? 'Assistindo' : 'Assistir';
    }
  });

  if (cam.type === 'iframe') {
    muteBtn.style.display = 'none';
    const ifr = document.getElementById('camIframe');
    ifr.style.display = 'block';
    ifr.onload = () => { loading.style.display = 'none'; };
    ifr.src = cacheBust ? `${cam.url}&t=${Date.now()}` : cam.url;
    setTimeout(() => { if (activeCamId === cam.id) loading.style.display = 'none'; }, 3500);
  } else {
    muteBtn.style.display = 'inline-flex';
    const vid = document.getElementById('camVideo');
    vid.style.display = 'block';
    vid.muted = true;
    muteBtn.textContent = '🔇 Ativar som';
    const srcUrl = cacheBust ? `${cam.url}?t=${Date.now()}` : cam.url;

    const onReady = () => { loading.style.display = 'none'; vid.play().catch(() => {}); };
    if (window.Hls && Hls.isSupported()) {
      hlsInstance = new Hls({ lowLatencyMode: true, backBufferLength: 30 });
      hlsInstance.loadSource(srcUrl);
      hlsInstance.attachMedia(vid);
      hlsInstance.on(Hls.Events.MANIFEST_PARSED, onReady);
      hlsInstance.on(Hls.Events.ERROR, (_, data) => {
        if (data.fatal) {
          loadingTxt.textContent = 'Instabilidade na câmera. Clique em Recarregar ou troque de câmera.';
        }
      });
    } else if (vid.canPlayType('application/vnd.apple.mpegurl')) {
      vid.src = srcUrl;
      vid.addEventListener('loadedmetadata', onReady, { once: true });
    } else {
      loadingTxt.textContent = 'Seu navegador não suporta vídeo ao vivo HLS. Tente a CAM 02.';
    }
  }
}

function openCamerasModal() {
  const ch = document.getElementById('camHoursText');
  if (ch) ch.textContent = STORE.settings.hours;
  const tick = () => {
    const el = document.getElementById('camClock');
    if (el) el.textContent = new Date().toLocaleTimeString('pt-BR', { hour12: false });
  };
  tick(); clearInterval(camClockTimer); camClockTimer = setInterval(tick, 1000);
  openModal('camerasModal');
  switchCamera(activeCamId || 'cam1');
}

// Storefront & ADM Runtime State
let activeTab = 'promocoes';
let activeFilter = null;
const CART_KEY = 'importuai_cart_v1';
let cart = (() => { const c = loadJSON(CART_KEY, []); return Array.isArray(c) ? c : []; })();
let appliedCoupon = null;
let heroIndex = 0;
let heroTimer = null;
let quizState = { occasion: 'dia', family: 'floral' };
let admUnlocked = false;
let admTab = 'dashboard';
let admCurrentUser = null;
let ordStageFilter = 'all';
let ordSearchQuery = '';
let ordPeriodFilter = '30d';

/* IndexedDB Receipt Storage (keeps 30+ days of receipt photos without 5MB localStorage limit) */
const REC_DB_NAME = 'importuai_receipts_db';
const REC_STORE = 'receipts';
function openRecDB() {
  return new Promise((resolve) => {
    try {
      if (typeof indexedDB === 'undefined') return resolve(null);
      const req = indexedDB.open(REC_DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(REC_STORE)) db.createObjectStore(REC_STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch (_) { resolve(null); }
  });
}
async function saveReceiptToIDB(code, dataUrl) {
  if (!code || !dataUrl) return;
  const db = await openRecDB();
  if (!db) return;
  try {
    const tx = db.transaction(REC_STORE, 'readwrite');
    tx.objectStore(REC_STORE).put(dataUrl, code);
  } catch (_) {}
}
async function getReceiptFromIDB(code) {
  if (!code) return null;
  const db = await openRecDB();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(REC_STORE, 'readonly');
      const r = tx.objectStore(REC_STORE).get(code);
      r.onsuccess = () => resolve(r.result || null);
      r.onerror = () => resolve(null);
    } catch (_) { resolve(null); }
  });
}
async function deleteReceiptFromIDB(code) {
  const db = await openRecDB();
  if (!db) return;
  try {
    const tx = db.transaction(REC_STORE, 'readwrite');
    tx.objectStore(REC_STORE).delete(code);
  } catch (_) {}
}

function getOrderTimestamp(o) {
  if (o.createdAt) {
    const t = Date.parse(o.createdAt);
    if (!isNaN(t)) return t;
  }
  const m = String(o.date || '').match(/(\d{2})\/(\d{2})\/(\d{4})(?:[,\s]+(\d{2}):(\d{2}))?/);
  if (m) {
    return new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]), Number(m[4] || 12), Number(m[5] || 0)).getTime();
  }
  return Date.now();
}

function isOrderInPeriod(o, period) {
  if (period === 'all') return true;
  const ts = getOrderTimestamp(o);
  const now = new Date();
  if (period === 'today') {
    const d = new Date(ts);
    return d.getDate() === now.getDate() && d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }
  if (period === 'month') {
    const d = new Date(ts);
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }
  const days = period === '7d' ? 7 : 30;
  return (Date.now() - ts) <= days * 86400000;
}

function getPeriodLabel(p) {
  return { today: 'Hoje', '7d': 'Últimos 7 dias', '30d': 'Últimos 30 dias', month: 'Mês atual', all: 'Todo o histórico' }[p] || 'Últimos 30 dias';
}

function exportOrdersCSV(list, periodLbl) {
  const esc = (v) => `"${String(v == null ? '' : v).replace(/"/g, '""').replace(/\r?\n/g, ' ')}"`;
  const header = ['Código','Data','Cliente','Documento','WhatsApp','E-mail','Pagamento','Itens','Subtotal (R$)','Desconto (R$)','Total (R$)','Total (US$)','Etapa','Comprovante','Pago por','Pago em','Separado por','Separado em','Entregue por','Entregue em','Retirado por','Doc. Retirada','Obs. Entrega'];
  const stageLbl = { financeiro:'Aguardando Financeiro', estoque:'Pago - Separar', pronto:'Pronto p/ Retirada', entregue:'Entregue', pendencia:'Pendência' };
  const rows = list.map(o => [
    o.code, o.date, o.customer, o.doc || '', o.phone || '', o.email || '', o.payment || '',
    (o.items || []).map(i => `${i.qty}x ${i.name} (${i.size})`).join(' | '),
    Number(o.subtotal || o.total || 0).toFixed(2).replace('.', ','),
    Number(o.discount || 0).toFixed(2).replace('.', ','),
    Number(o.total || 0).toFixed(2).replace('.', ','),
    (Number(o.total || 0) / Number(STORE.settings.usdRate || 5.70)).toFixed(2).replace('.', ','),
    stageLbl[o.stage] || o.status || '',
    o.receiptName || '',
    o.paymentConfirmedBy || '', o.paymentConfirmedAt || '',
    o.packedBy || '', o.packedAt || '',
    o.deliveredBy || '', o.deliveredAt || '',
    o.pickedUpByName || '', o.pickedUpDoc || '', o.deliveryNotes || ''
  ].map(esc).join(';'));
  const csv = '\uFEFF' + [header.map(esc).join(';'), ...rows].join('\r\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  const stamp = new Date().toISOString().slice(0, 10);
  a.download = `importuai-contabilidade-${stamp}.csv`;
  a.click();
  showToast(`Planilha (${periodLbl}) baixada para Excel!`);
}

function exportOrdersPrintReport(list, periodLbl) {
  const win = window.open('', '_blank', 'width=900,height=680');
  if (!win) return showToast('Permita pop-ups para gerar o relatório PDF.');
  const paid = list.filter(o => ['estoque','pronto','entregue'].includes(o.stage));
  const pend = list.filter(o => o.stage === 'financeiro');
  const sumPaid = paid.reduce((a, o) => a + Number(o.total || 0), 0);
  const sumPend = pend.reduce((a, o) => a + Number(o.total || 0), 0);
  const sumPix = paid.filter(o => String(o.payment).includes('PIX')).reduce((a, o) => a + Number(o.total || 0), 0);
  const sumUsdt = paid.filter(o => String(o.payment).includes('USDT')).reduce((a, o) => a + Number(o.total || 0), 0);
  const stageLbl = { financeiro:'Aguardando', estoque:'Pago/Separar', pronto:'Pronto', entregue:'Entregue', pendencia:'Pendência' };
  const rows = list.map(o => `
    <tr>
      <td><strong>${o.code}</strong><br><span style="color:#666;font-size:10px;">${o.date}</span></td>
      <td>${o.customer}<br><span style="color:#666;font-size:10px;">${o.doc || '-'}</span></td>
      <td>${(o.items || []).map(i => `${i.qty}× ${i.name}`).join('<br>')}</td>
      <td>${o.payment}</td>
      <td><strong>${fmtBRL(o.total)}</strong><br><span style="color:#666;font-size:10px;">${fmtUSD(o.total)}</span></td>
      <td>${stageLbl[o.stage] || o.status}</td>
      <td style="font-size:10px;">Fin: ${o.paymentConfirmedBy || '-'}<br>Est: ${o.packedBy || '-'}<br>Ent: ${o.deliveredBy || '-'} ${o.pickedUpByName ? `→ ${o.pickedUpByName}` : ''}</td>
    </tr>`).join('');
  win.document.write(`<!DOCTYPE html><html><head><title>Relatório Contábil Import Uai — ${periodLbl}</title>
    <style>body{font-family:Arial,sans-serif;padding:24px;color:#111}h1{margin:0 0 4px;font-size:20px}p{margin:0 0 16px;color:#555;font-size:12px}.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:18px}.card{border:1px solid #ddd;border-radius:8px;padding:10px}.card small{display:block;font-size:10px;color:#666;text-transform:uppercase}.card strong{font-size:16px}table{width:100%;border-collapse:collapse;font-size:11px}th,td{border:1px solid #ddd;padding:6px;text-align:left;vertical-align:top}th{background:#f3f4f6}</style></head>
    <body>
      <h1>IMPORT UAI — Relatório de Contabilidade</h1>
      <p>Período: <strong>${periodLbl}</strong> • Gerado em ${new Date().toLocaleString('pt-BR')} • Cotação: US$ 1 = ${fmtBRL(Number(STORE.settings.usdRate || 5.70))}</p>
      <div class="grid">
        <div class="card"><small>Pedidos</small><strong>${list.length}</strong></div>
        <div class="card"><small>Pago / Confirmado</small><strong>${fmtBRL(sumPaid)}</strong><div style="font-size:11px;color:#555;">${fmtUSD(sumPaid)}</div></div>
        <div class="card"><small>PIX Confirmado</small><strong>${fmtBRL(sumPix)}</strong></div>
        <div class="card"><small>USDT Confirmado</small><strong>${fmtUSD(sumUsdt)}</strong></div>
      </div>
      <p style="margin-bottom:10px;">Aguardando confirmação financeira: <strong>${fmtBRL(sumPend)} (${fmtUSD(sumPend)})</strong></p>
      <table><thead><tr><th>Pedido</th><th>Cliente / Doc</th><th>Itens</th><th>Pagamento</th><th>Total</th><th>Etapa</th><th>Responsáveis</th></tr></thead><tbody>${rows || '<tr><td colspan="7" style="text-align:center;">Sem pedidos no período.</td></tr>'}</tbody></table>
      <script>window.onload=function(){window.print();}</script>
    </body></html>`);
  win.document.close();
}

function getTeamList() {
  if (!Array.isArray(STORE.settings.team) || !STORE.settings.team.length) {
    STORE.settings.team = [
      { id: 'admin', name: 'Admin', role: 'ADM Criador', profile: 'admin', pass: STORE.settings.adminPass || 'uai2026' },
      { id: 'fin', name: 'Financeiro', role: 'Financeiro', pass: 'fin2026' },
      { id: 'est', name: 'Estoque', role: 'Estoque', pass: 'est2026' },
      { id: 'bal', name: 'Balcão', role: 'Entrega', pass: 'bal2026' }
    ];
  }
  const adm = STORE.settings.team.find(m => m.id === 'admin');
  if (adm && (adm.role === 'Geral' || !adm.profile)) { adm.role = 'ADM Criador'; adm.profile = 'admin'; }
  if (!STORE.settings.team.some(m => m.id === 'adm_geral' || m.profile === 'adm_geral')) {
    STORE.settings.team.splice(1, 0, { id: 'adm_geral', name: 'ADM Geral', role: 'ADM Geral', profile: 'adm_geral', pass: 'adm2026' });
  }
  return STORE.settings.team;
}

function nowStamp() {
  return new Date().toLocaleString('pt-BR', { day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit' });
}

function opName() {
  return (admCurrentUser && admCurrentUser.name) ? admCurrentUser.name : 'Admin';
}

function addOrderLog(order, msg) {
  if (!Array.isArray(order.log)) order.log = [];
  order.log.unshift({ at: nowStamp(), by: opName(), msg });
}

function populateAdmLoginSelect() {
  const sel = document.getElementById('admMemberSelect');
  if (!sel) return;
  const team = getTeamList();
  sel.innerHTML = team.map(m => `<option value="${m.id}">${m.name} (${m.role || 'Equipe'})</option>`).join('');
}

function updateAdmOperatorBadge() {
  const el = document.getElementById('admOperatorBadge');
  if (!el) return;
  const nm = opName();
  const rl = (admCurrentUser && admCurrentUser.role) ? ` • ${admCurrentUser.role}` : '';
  el.innerHTML = `Operando como: <strong>${nm}${rl}</strong>`;
}

function normalizeOrder(o) {
  if (!o.stage) {
    const s = (o.status || '').toLowerCase();
    if (s.includes('retirado') || s.includes('entregue')) o.stage = 'entregue';
    else if (s.includes('pronto')) o.stage = 'pronto';
    else if (s.includes('separa')) o.stage = 'estoque';
    else if (s.includes('cancel') || s.includes('pend')) o.stage = 'pendencia';
    else o.stage = 'financeiro';
  }
  if (!Array.isArray(o.log)) {
    o.log = [{ at: o.date || nowStamp(), by: 'Site', msg: 'Pedido criado no site' }];
  }
  if (!Array.isArray(o.checkedItems)) o.checkedItems = [];
  return o;
}

async function openReceiptPreview(order) {
  const body = document.getElementById('receiptPreviewBody');
  if (!body) return;
  if (!order.receiptData && order.code) {
    const fromIdb = await getReceiptFromIDB(order.code);
    if (fromIdb) order.receiptData = fromIdb;
  }
  let content = '';
  let actions = '';
  if (order.receiptData && order.receiptData.startsWith('data:image/')) {
    content = `<img src="${order.receiptData}" alt="Comprovante ${order.code}" style="width:100%;max-height:62vh;object-fit:contain;border-radius:12px;border:1px solid var(--border);background:#F9FAFB;" />`;
    actions = `<div class="rec-preview-actions">
      <a href="${order.receiptData}" download="comprovante-${order.code.replace('#','')}.jpg" class="btn-black-solid" style="flex:1;">↓ Baixar Imagem</a>
      <button type="button" class="btn-gold-solid" id="openRecZoomBtn">🔍 Ampliar em Nova Aba</button>
    </div>`;
  } else if (order.receiptData && order.receiptData.startsWith('data:application/pdf')) {
    content = `<iframe src="${order.receiptData}" style="width:100%;height:58vh;border:1px solid var(--border);border-radius:12px;"></iframe>`;
    actions = `<div class="rec-preview-actions">
      <a href="${order.receiptData}" download="${order.receiptName || 'comprovante.pdf'}" class="btn-gold-solid" style="width:100%;">↓ Baixar PDF</a>
    </div>`;
  } else {
    content = `<div style="padding:22px 18px;border-radius:12px;background:#FEF2F2;border:1px solid #FECACA;text-align:center;font-size:13px;color:#991B1B;line-height:1.5;">
      <strong>Prévia indisponível para este pedido antigo</strong><br>
      Arquivo anexado: <strong>${order.receiptName || 'Sem comprovante'}</strong><br>
      <span style="font-size:11.5px;color:#7F1D1D;">Antes da v29, fotos grandes do celular não ficavam salvas no navegador. Novos pedidos já comprimem e salvam a imagem automaticamente!</span>
    </div>`;
  }
  body.innerHTML = `
    <span class="eyebrow eyebrow--pill">${order.code} • ${order.payment}</span>
    <h2 class="simple-modal-title">Comprovante de Pagamento</h2>
    <p class="simple-modal-sub"><strong>${order.customer}</strong> • ${fmtBRL(order.total)} (${fmtUSD(order.total)})</p>
    ${content}
    ${actions}
  `;
  const zBtn = document.getElementById('openRecZoomBtn');
  if (zBtn) zBtn.addEventListener('click', () => {
    const w = window.open('', '_blank');
    if (w) { w.document.write(`<html><body style="margin:0;background:#111;display:flex;align-items:center;justify-content:center;min-height:100vh;"><img src="${order.receiptData}" style="max-width:100%;max-height:100vh;object-fit:contain;" /></body></html>`); w.document.close(); }
  });
  openModal('receiptPreviewModal');
}

function printOrderBagLabel(order) {
  const win = window.open('', '_blank', 'width=420,height=560');
  if (!win) return showToast('Permita pop-ups para imprimir a etiqueta.');
  const itemsHtml = order.items.map(i => `<div style="padding:4px 0;border-bottom:1px dashed #ccc;"><strong>${i.qty}×</strong> ${i.name} (${i.size})</div>`).join('');
  win.document.write(`<!DOCTYPE html><html><head><title>Etiqueta ${order.code}</title></head>
    <body style="font-family:Arial,sans-serif;padding:18px;max-width:340px;margin:0 auto;color:#000;">
      <div style="border:2px solid #000;border-radius:10px;padding:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #000;padding-bottom:8px;margin-bottom:10px;">
          <strong style="font-size:16px;">IMPORT UAI</strong>
          <span style="background:#000;color:#fff;padding:2px 8px;border-radius:99px;font-size:11px;font-weight:bold;">${order.stage === 'financeiro' ? 'AGUARD. PAGO' : 'PAGO ✓'}</span>
        </div>
        <div style="font-family:monospace;font-size:22px;font-weight:900;text-align:center;margin:6px 0 10px;">${order.code}</div>
        <div style="font-size:13px;margin-bottom:8px;"><strong>Cliente:</strong> ${order.customer}<br><strong>Doc:</strong> ${order.doc || '-'}<br><strong>Zap:</strong> ${order.phone || '-'}</div>
        <div style="font-size:12.5px;margin:10px 0;">${itemsHtml}</div>
        <div style="font-size:12px;margin-top:8px;"><strong>Total:</strong> ${fmtBRL(order.total)} (${fmtUSD(order.total)})</div>
        ${order.packedBy ? `<div style="font-size:11px;color:#333;margin-top:6px;">Separado por: ${order.packedBy} (${order.packedAt || ''})</div>` : ''}
      </div>
      <script>window.onload=function(){window.print();}</script>
    </body></html>`);
  win.document.close();
}
let editingProductId = null;

// Formatters & Toast

function getProductStock(p) {
  if (!p) return 0;
  if (typeof p.stock === 'number' && !isNaN(p.stock)) return Math.max(0, Math.floor(p.stock));
  return 10;
}
function getProductStockById(id) {
  return getProductStock(STORE.products.find(x => x.id === id));
}

const fmtBRL = (val) => Number(val || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const fmtUSD = (brl) => `US$ ${(Number(brl || 0) / Number(STORE.settings.usdRate || 5.70)).toFixed(2).replace('.', ',')}`;
const getDiscountPct = (p) => (p.oldPrice && p.oldPrice > p.pixPrice) ? Math.round(((p.oldPrice - p.pixPrice) / p.oldPrice) * 100) : 0;
const waUrl = (text) => `https://wa.me/${STORE.settings.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;

const showToast = (msg) => {
  const stack = document.getElementById('toastContainer');
  if (!stack) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<span class="toast-dot"></span><span>${msg}</span>`;
  stack.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(10px)';
    el.style.transition = 'all 0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, 2700);
};

// Apply dynamic store settings to DOM
function applySettingsToDOM() {
  const s = STORE.settings;
  const set = (id, fn) => { const el = document.getElementById(id); if (el) fn(el); };
  set('announcementText', el => el.innerHTML = s.announcement);
  set('utilityLocationText', el => el.textContent = s.locationShort);
  set('statementLoc', el => el.textContent = 'Ciudad del Este, Paraguai');
  set('footerTagline', el => el.textContent = s.tagline);
  set('footerPhoneLink', el => { el.textContent = s.whatsappDisplay; el.href = `https://wa.me/${s.whatsapp.replace(/\D/g, '')}`; });
  set('footerAddressText', el => el.textContent = s.address);
  set('footerHoursText', el => el.textContent = s.hours);
  set('footerWaBtn', el => el.href = waUrl(`Olá! Vim pelo site da ${s.storeName} e gostaria de atendimento.`));
  set('footerCopy', el => el.textContent = `© 2026 ${s.storeName}. Todos os direitos reservados.`);
  set('quickWaLink', el => el.href = waUrl(`Olá! Preciso de atendimento na ${s.storeName} (Ciudad del Este).`));
}

// Render dynamic hero carousel
function renderHero() {
  const track = document.getElementById('heroTrack');
  const dots = document.getElementById('heroDots');
  const perkIcons = [
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/></svg>'
  ];

  const qrSvg = `<svg viewBox="0 0 21 21" width="50" height="50" xmlns="http://www.w3.org/2000/svg"><rect width="21" height="21" fill="#fff"/><path fill="#0B0B0D" d="M1 1h7v7H1zM2 2v5h5V2zM3 3h3v3H3zM13 1h7v7h-7zM14 2v5h5V2zM15 3h3v3h-3zM1 13h7v7H1zM2 14v5h5v-5zM3 15h3v3H3zM10 2h1v2h-1zM10 6h2v1h-2zM2 10h2v1H2zM6 10h3v1H6zM11 10h2v2h-2zM15 10h2v1h-2zM18 11h2v2h-2zM10 13h1v3h-1zM13 13h2v1h-2zM16 14h2v2h-2zM12 16h2v2h-2zM15 18h3v2h-3zM19 15h1v3h-1z"/></svg>`;
  track.innerHTML = STORE.banners.map((b, idx) => {
    if (b.type === 'infographic') {
      return `
      <div class="hero-slide hero-slide--infographic ${idx === heroIndex ? 'active' : ''}" data-slide="${idx}" data-route="como-comprar" role="button" tabindex="0" aria-label="Como comprar - Simples, rápido e seguro">
        <div class="hero-info-grid">
          <div class="hero-info-left">
            <div class="hero-info-big">COMO <br>COMPRAR</div>
            <div class="hero-info-sub">Simples, rápido e seguro.</div>
            <div class="hero-info-perks">
              <div class="hero-info-perk">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>
                <span>Compra segura</span>
              </div>
              <div class="hero-info-perk">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                <span>Retirada em Ciudad del Este</span>
              </div>
              <div class="hero-info-perk">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
                <span>PIX &amp; Dólar USDT</span>
              </div>
            </div>
          </div>
          <div class="hero-phones-row">
            <div class="hero-phone-col">
              <div class="hero-phone-head">
                <span class="hero-phone-num">1</span>
                <div><div class="hero-phone-title">Escolha seus produtos</div><div class="hero-phone-desc">Adicione ao carrinho.</div></div>
              </div>
              <div class="mini-phone">
                <div class="mp-topbar"><img src="assets/logo_importuai_white.png" alt="" /><span>🛒</span></div>
                <div class="mp-pills"><span class="mp-pill mp-pill--gold">Promoções</span><span class="mp-pill">Kits</span><span class="mp-pill">Árabes</span></div>
                <div class="mp-body">
                  <div style="font-weight:800;font-size:8px;color:#0B0B0D;">Produtos</div>
                  <div class="mp-prod-grid">
                    <div class="mp-prod-card"><img src="assets/prod_arab_emerald.jpg" alt="" /><div class="mp-prod-name">KHAMRAH ROYAL</div><div class="mp-prod-price">US$ 49,38</div></div>
                    <div class="mp-prod-card"><img src="assets/prod_rose.jpg" alt="" /><div class="mp-prod-name">ROSE CRISTAL</div><div class="mp-prod-price">US$ 86,55</div></div>
                  </div>
                  <div class="mp-btn">Ver catálogo →</div>
                </div>
              </div>
            </div>

            <div class="hero-phone-col">
              <div class="hero-phone-head">
                <span class="hero-phone-num">2</span>
                <div><div class="hero-phone-title">Preencha seus dados</div><div class="hero-phone-desc">Nome, contato e doc.</div></div>
              </div>
              <div class="mini-phone">
                <div class="mp-topbar"><img src="assets/logo_importuai_white.png" alt="" /><span>1</span></div>
                <div class="mp-pills"><span class="mp-pill mp-pill--gold">Checkout</span><span class="mp-pill">Dados</span></div>
                <div class="mp-body">
                  <div style="font-weight:800;font-size:8px;color:#0B0B0D;">1 Dados do Comprador</div>
                  <div class="mp-field-lbl">Nome *</div><div class="mp-field">Maria</div>
                  <div class="mp-field-lbl">Sobrenome *</div><div class="mp-field">Silva</div>
                  <div class="mp-field-lbl">WhatsApp *</div><div class="mp-field">+595 0981 000000</div>
                  <div class="mp-field-lbl">RUC / CI / CPF *</div><div class="mp-field">1234567</div>
                </div>
              </div>
            </div>

            <div class="hero-phone-col">
              <div class="hero-phone-head">
                <span class="hero-phone-num">3</span>
                <div><div class="hero-phone-title">Faça o pagamento</div><div class="hero-phone-desc">PIX ou Dólar USDT.</div></div>
              </div>
              <div class="mini-phone">
                <div class="mp-topbar"><img src="assets/logo_importuai_white.png" alt="" /><span>1</span></div>
                <div class="mp-pills"><span class="mp-pill mp-pill--gold">Pagamento</span></div>
                <div class="mp-body">
                  <div style="font-weight:800;font-size:8px;color:#0B0B0D;">2 Forma de Pagamento</div>
                  <div class="mp-pay-grid">
                    <div class="mp-pay-opt active">PIX</div>
                    <div class="mp-pay-opt">USDT</div>
                  </div>
                  <div style="background:#F9FAFB;border:1px solid #E5E7EB;border-radius:6px;padding:6px;margin-top:4px;">
                    <div style="font-size:6.5px;color:#6B7280;font-weight:700;">Total a pagar:</div>
                    <div style="font-size:10px;font-weight:900;color:#0B0B0D;">R$ 279,00</div>
                    <div style="font-size:6.5px;color:#6B7280;">(US$ 49,38)</div>
                  </div>
                  <div class="mp-btn">✓ Finalizar pedido</div>
                </div>
              </div>
            </div>

            <div class="hero-phone-col">
              <div class="hero-phone-head">
                <span class="hero-phone-num">4</span>
                <div><div class="hero-phone-title">Anexe e ENVIE o comprovante</div><div class="hero-phone-desc">Confirma seu pedido.</div></div>
              </div>
              <div class="mini-phone">
                <div class="mp-topbar"><img src="assets/logo_importuai_white.png" alt="" /><span class="mp-badge-ok">#IU-1234</span></div>
                <div class="mp-pills"><span class="mp-pill mp-pill--gold">PIX / USDT</span></div>
                <div class="mp-body">
                  <div class="mp-qr">${qrSvg}</div>
                  <div style="font-weight:800;font-size:7px;color:#0B0B0D;text-align:center;">Copiar Código PIX</div>
                  <div class="mp-drop">📎 Clique para anexar<br>foto ou PDF</div>
                  <div class="mp-btn">Enviar e Confirmar</div>
                </div>
              </div>
            </div>
          </div>
          <div class="hero-mob-steps">
            <div class="hms-card">
              <div class="hms-top"><span class="hms-num">1</span><div class="hms-title">Produtos</div></div>
              <div class="hms-desc">Adicione perfumes e cosméticos ao carrinho.</div>
              <span class="hms-tag">Catálogo completo</span>
            </div>
            <div class="hms-card">
              <div class="hms-top"><span class="hms-num">2</span><div class="hms-title">Seus dados</div></div>
              <div class="hms-desc">Nome, WhatsApp e documento (RUC/CI/CPF).</div>
              <span class="hms-tag">Rápido e fácil</span>
            </div>
            <div class="hms-card">
              <div class="hms-top"><span class="hms-num">3</span><div class="hms-title">Pagamento</div></div>
              <div class="hms-desc">Escolha PIX (Reais) ou Dólar USDT.</div>
              <span class="hms-tag">PIX • Dólar USDT</span>
            </div>
            <div class="hms-card">
              <div class="hms-top"><span class="hms-num">4</span><div class="hms-title">Comprovante</div></div>
              <div class="hms-desc">Envie o comprovante e retire com seu nº único.</div>
              <span class="hms-tag">#IU-XXXX</span>
            </div>
          </div>
        </div>
      </div>`;
    }
    return `
    <div class="hero-slide hero-slide--${b.theme || 'light'} ${idx === heroIndex ? 'active' : ''}" data-slide="${idx}">
      <img class="hero-slide-bg" src="${b.img}" alt="${b.eyebrow}" />
      <div class="hero-slide-scrim"></div>
      <div class="hero-content">
        <div class="hero-copy">
          <span class="hero-eyebrow">${b.eyebrow}</span>
          ${idx === 0 ? '<h1' : '<h2'} class="hero-title">${b.titleBefore}<span class="accent">${b.titleAccent}</span>${b.titleAfter || ''}${idx === 0 ? '</h1>' : '</h2>'}
          <p class="hero-subtitle">${b.subtitle}</p>
          <div class="hero-ctas">
            <button type="button" class="btn-hero-primary" data-scroll-filter="${b.ctaFilter || 'all'}">${b.ctaLabel || 'Explorar'} →</button>
            ${b.secLabel ? (b.secAction === 'guide'
              ? `<button type="button" class="btn-hero-secondary" data-open-guide="1">${b.secLabel}</button>`
              : `<button type="button" class="btn-hero-secondary" data-scroll-filter="${b.secFilter || 'promocoes'}">${b.secLabel}</button>`) : ''}
          </div>
        </div>
        ${(b.perks && b.perks.length) ? `
          <div class="hero-perks-card">
            ${b.perks.map((pk, pi) => `
              <div class="hero-perk">
                <span class="hero-perk-icon">${perkIcons[pi % perkIcons.length]}</span>
                <span class="hero-perk-label">${pk}</span>
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>
    </div>`;
  }).join('');

  dots.innerHTML = STORE.banners.map((_, idx) => `
    <button type="button" class="hero-dot ${idx === heroIndex ? 'active' : ''}" data-dot="${idx}" aria-label="Banner ${idx + 1}"><span class="hero-dot-fill"></span></button>
  `).join('');

  dots.querySelectorAll('.hero-dot').forEach(dot => {
    dot.addEventListener('click', () => { goToSlide(Number(dot.dataset.dot)); startHeroAuto(); });
  });
}

function goToSlide(idx) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  if (!slides.length) return;
  heroIndex = (idx + slides.length) % slides.length;
  slides.forEach((s, i) => s.classList.toggle('active', i === heroIndex));
  dots.forEach((d, i) => {
    d.classList.remove('active');
    void d.offsetWidth;
    if (i === heroIndex) d.classList.add('active');
  });
}

function startHeroAuto() {
  clearInterval(heroTimer);
  heroTimer = setInterval(() => goToSlide(heroIndex + 1), 5500);
}

// Product Card (B&W + Gold ONLY on Discount badge & PIX tag)
function renderCard(p) {
  const discount = getDiscountPct(p);
  const stock = getProductStock(p);
  let badgeHtml = '';
  if (stock <= 0) {
    badgeHtml = `<span class="product-badge product-badge--out">Esgotado</span>`;
  } else if (stock <= 3) {
    badgeHtml = `<span class="product-badge product-badge--low">Últimas ${stock} un.</span>`;
  } else if (p.badgeType === 'kit' && discount > 0) {
    badgeHtml = `<span class="product-badge product-badge--kit">Kit • -${discount}%</span>`;
  } else if (p.badgeType === 'new') {
    badgeHtml = `<span class="product-badge product-badge--new">Lançamento</span>`;
  } else if (discount > 0) {
    badgeHtml = `<span class="product-badge">Até ${discount}% OFF</span>`;
  }

  const fromLine = p.oldPrice > p.pixPrice
    ? `<div class="price-from"><span>A partir de</span><span class="price-old">${fmtUSD(p.oldPrice)}</span></div>`
    : `<div class="price-from"><span>Preço na loja</span></div>`;

  return `
    <article class="product-card ${stock <= 0 ? 'product-card--out' : ''}" data-product-id="${p.id}">
      ${badgeHtml}
      <button type="button" class="product-img-btn" data-open-product="${p.id}" aria-label="Ver ${p.name}">
        <button type="button" class="fav-heart-btn ${typeof isFav === 'function' && isFav(p.id) ? 'is-fav' : ''}" data-fav-id="${p.id}" aria-label="Favoritar">${typeof isFav === 'function' && isFav(p.id) ? '♥' : '♡'}</button>
        <img src="${p.img}" alt="${p.name}" decoding="async" />
      </button>
      <span class="product-brand-pill">${p.brand}</span>
      <h3 class="product-title">${p.name}</h3>
      <div class="product-divider"></div>
      <div class="product-pricing">
        ${fromLine}
        <div class="price-pix-row">
          <span class="price-pix">${fmtUSD(p.pixPrice)}</span>
        </div>
        <div class="price-usd">${fmtBRL(p.pixPrice)}</div>
      </div>
      <div class="product-actions">
        ${stock <= 0
          ? `<button type="button" class="btn-card-add btn-card-wl" data-waitlist-id="${p.id}">🔔 Avise-me</button>`
          : `<button type="button" class="btn-card-add" data-add-cart="${p.id}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg> Adicionar</button>`}
        <button type="button" class="btn-card-view" data-open-product="${p.id}">Ver<span class="hide-xs"> →</span></button>
      </div>
    </article>
  `;
}

function renderCatalog() {
  const grid = document.getElementById('catalogGrid');
  const filterBar = document.getElementById('activeFilterBar');
  const filterText = document.getElementById('activeFilterText');
  const viewAllBtn = document.getElementById('catalogViewAllBtn');

  const key = activeFilter || activeTab;
  let items = key === 'all' ? STORE.products : STORE.products.filter(p => (p.categories || []).includes(key));
  if (items.length === 0) items = STORE.products.slice(0, 8);

  const labelMap = {
    all: 'Todos os produtos', promocoes: 'Promoções', kits: 'Kits & Combos', 'miniaturas': 'Miniaturas', 'feminino': 'Feminino', 'masculino': 'Masculino',
    novidades: 'Novidades', perfumes: 'Perfumes Importados', masculinos: 'Masculinos',
    arabes: 'Perfumaria Árabe', nicho: 'Nicho & Unissex', skincare: 'Skincare & Séruns',
    maquiagem: 'Maquiagem', cabelos: 'Cabelos & Tratamentos'
  };

  if (activeFilter && activeFilter !== activeTab) {
    filterBar.classList.add('open');
    filterText.textContent = `Filtrando por: ${labelMap[activeFilter] || activeFilter} (${items.length} produtos)`;
  } else {
    filterBar.classList.remove('open');
  }

  grid.innerHTML = items.slice(0, 12).map(renderCard).join('');
  viewAllBtn.style.display = items.length > 0 ? 'inline-flex' : 'none';
  viewAllBtn.textContent = key === 'promocoes' ? 'Ver todas as promoções →' : `Ver catálogo completo (${STORE.products.length}) →`;
}

function renderStaticSections() {
  const p = STORE.products;
  document.getElementById('bestSellersGrid').innerHTML = p.filter(x => x.categories.includes('destaques')).slice(0, 8).map(renderCard).join('');
  document.getElementById('newArrivalsGrid').innerHTML = p.filter(x => x.categories.includes('novidades')).slice(0, 4).map(renderCard).join('');
  document.getElementById('arabLineGrid').innerHTML = p.filter(x => x.categories.includes('arabes')).slice(0, 4).map(renderCard).join('');

  const catDefs = [
    { key: 'perfumes', title: 'Perfumes Importados', icon: '<rect x="7" y="8" width="10" height="13" rx="2"/><path d="M9 8V5h6v3"/><path d="M10 3h4"/>' },
    { key: 'arabes', title: 'Perfumaria Árabe', icon: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>' },
    { key: 'skincare', title: 'Skincare & Séruns', icon: '<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>' },
    { key: 'maquiagem', title: 'Maquiagem', icon: '<path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z"/>' },
    { key: 'cabelos', title: 'Cabelos & Corpo', icon: '<path d="M12 3c2.5 3.5 6 5.5 6 10a6 6 0 1 1-12 0c0-4.5 3.5-6.5 6-10z"/>' },
    { key: 'kits', title: 'Kits & Combos', icon: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>' }
  ];
  document.getElementById('categoryGrid').innerHTML = catDefs.map(c => {
    const count = p.filter(x => x.categories.includes(c.key)).length;
    return `
      <button type="button" class="category-card" data-scroll-filter="${c.key}">
        <span class="category-icon-tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${c.icon}</svg></span>
        <span class="category-card-title">${c.title}</span>
        <span class="category-card-count">${count} produto${count === 1 ? '' : 's'}</span>
      </button>
    `;
  }).join('');
}

function refreshAllViews() {
  applySettingsToDOM();
  renderHero();
  renderCatalog();
  renderStaticSections();
  renderQuizResults();
  updateCartUI();
}

function applyFilterAndScroll(key) {
  activeFilter = key;
  document.querySelectorAll('.catalog-tab').forEach(btn => {
    const match = btn.dataset.tab === key;
    btn.classList.toggle('active', match);
    btn.setAttribute('aria-selected', match ? 'true' : 'false');
  });
  if (['promocoes', 'kits', 'novidades', 'marca-propria', 'perfumes', 'skincare', 'arabes'].includes(key)) {
    activeTab = key;
    activeFilter = null;
  }
  renderCatalog();
  document.getElementById('catDropdown').classList.remove('open');
  document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ============================================
   CART (PARAGUAY PICKUP ONLY)
   ============================================ */
function addToCart(productId, sizeLabel = null, qty = 1, notify = true) {
  const p = STORE.products.find(x => x.id === productId);
  if (!p) return;
  const sizes = (p.sizes && p.sizes.length) ? p.sizes : [{ label: 'Único', mult: 1 }];
  const chosenSize = sizeLabel || sizes[Math.max(0, sizes.findIndex(s => s.mult === 1))].label;
  const sizeObj = sizes.find(s => s.label === chosenSize) || sizes[0];
  const unitPrice = p.pixPrice * sizeObj.mult;
  const key = `${p.id}::${chosenSize}`;

  const avail = getProductStock(p);
  if (avail <= 0) {
    if (notify) showToast(`${p.name} está esgotado no momento.`);
    return false;
  }
  const existing = cart.find(i => i.key === key);
  const currentInCart = existing ? existing.qty : 0;
  if (currentInCart + qty > avail) {
    const left = Math.max(0, avail - currentInCart);
    if (left === 0) { showToast(`Limite de estoque atingido (${avail} un.).`); return false; }
    qty = left;
    showToast(`Adicionamos as últimas ${left} un. disponíveis!`);
    notify = false;
  }
  if (existing) existing.qty += qty;
  else cart.push({ key, id: p.id, name: p.name, brand: p.brand, img: p.img, size: chosenSize, price: unitPrice, qty });
  if (typeof trackProductEvent === 'function') trackProductEvent(p.id, 'cart', qty);
  updateCartUI(true);
  if (notify) showToast(`${p.brand} — adicionado ao carrinho!`);
}

function getTierInfo(qty) {
  // Venda somente no varejo (sem desconto automático). Atacado 12+ peças = preço a consultar.
  return { label: 'Varejo', pct: 0 };
}
function getCartTotals() {
  let subtotal = 0;
  let tierDiscount = 0;
  cart.forEach(i => {
    const raw = i.price * i.qty;
    const t = getTierInfo(i.qty);
    subtotal += raw;
    tierDiscount += raw * t.pct;
  });
  const afterTier = Math.max(0, subtotal - tierDiscount);
  let couponDiscount = 0;
  const cObj = getCouponObj(appliedCoupon);
  if (cObj) {
    const rate = Math.max(0, Math.min(90, Number(cObj.pct || 0))) / 100;
    const ids = Array.isArray(cObj.productIds) && cObj.productIds.length ? cObj.productIds : null;
    if (!ids) couponDiscount = afterTier * rate;
    else {
      cart.forEach(i => { if (ids.includes(i.id)) couponDiscount += (i.price * i.qty) * rate; });
    }
  }
  const total = Math.max(0, afterTier - couponDiscount);
  return { subtotal, tierDiscount, couponDiscount, total };
}
function getCouponsList() {
  if (!Array.isArray(STORE.settings.coupons)) {
    STORE.settings.coupons = [{ code: 'VIP10', pct: 10, active: true }];
  }
  return STORE.settings.coupons;
}
function getCouponObj(code) {
  if (!code) return null;
  return getCouponsList().find(x => x.active !== false && String(x.code || '').toUpperCase() === String(code).trim().toUpperCase()) || null;
}
function getCouponRate(code) {
  const c = getCouponObj(code);
  return c ? Math.max(0, Math.min(90, Number(c.pct || 0))) / 100 : 0;
}


function updateCartUI(bump = false) {
  try { saveJSON(CART_KEY, cart); } catch (_) {}
  const totalQty = cart.reduce((acc, i) => acc + i.qty, 0);
  const badge = document.getElementById('cartBadge');
  badge.textContent = totalQty;
  badge.classList.toggle('empty', totalQty === 0);
  if (bump) { badge.classList.remove('bump'); void badge.offsetWidth; badge.classList.add('bump'); }
  const mobBadge = document.getElementById('mobCartBadge');
  if (mobBadge) { mobBadge.textContent = totalQty; mobBadge.classList.toggle('empty', totalQty === 0); }

  const itemsEl = document.getElementById('cartItems');
  const footEl = document.getElementById('cartFooter');
  if (cart.length === 0) {
    footEl.style.display = 'none';
    itemsEl.innerHTML = `<div class="cart-empty">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
      <strong style="color:var(--black);margin-bottom:4px;">Seu carrinho está vazio</strong>
      <span style="font-size:13px;">Reserve seus perfumes e retire em Ciudad del Este.</span>
    </div>`;
    return;
  }

  footEl.style.display = 'block';
  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.img}" alt="${item.name}" />
      <div>
        <div class="cart-item-title">${item.name}</div>
        <div class="cart-item-meta">${item.brand} • ${item.size} </div>
        <div class="cart-item-price">${fmtUSD(item.price * item.qty)} <span style="font-size:11px;color:#6B7280;font-weight:600;">${fmtBRL(item.price * item.qty)}</span></div>
        <div class="cart-item-qty">
          <button type="button" data-cart-dec="${item.key}">−</button>
          <span>${item.qty}</span>
          <button type="button" data-cart-inc="${item.key}">+</button>
        </div>
      </div>
      <button type="button" class="cart-remove" data-cart-rem="${item.key}" aria-label="Remover">✕</button>
    </div>
  `).join('');

  const { subtotal, tierDiscount, couponDiscount, total } = getCartTotals();
  const totalDisc = tierDiscount + couponDiscount;

  document.getElementById('cartSubtotal').textContent = fmtBRL(subtotal);
  document.getElementById('couponDiscountRow').style.display = totalDisc > 0 ? 'flex' : 'none';
  document.getElementById('cartDiscount').textContent = `- ${fmtBRL(totalDisc)}${tierDiscount > 0 ? '' : ''}${couponDiscount > 0 ? ` (${appliedCoupon})` : ''}`;
  document.getElementById('cartTotal').textContent = fmtUSD(total);
  document.getElementById('cartTotalUsd').textContent = fmtBRL(total);
}

/* ============================================
   PRODUCT MODAL & QUIZ
   ============================================ */
function openProductModal(id) {
  const p = STORE.products.find(x => x.id === id);
  if (!p) return;
  const sizes = (p.sizes && p.sizes.length) ? p.sizes : [{ label: 'Único', mult: 1 }];
  let selectedSizeIdx = Math.max(0, sizes.findIndex(s => s.mult === 1));
  let qty = 1;

  const body = document.getElementById('productModalBody');
  const render = () => {
    const sz = sizes[selectedSizeIdx];
    const pix = p.pixPrice * sz.mult;
    const old = p.oldPrice > p.pixPrice ? p.oldPrice * sz.mult : 0;
    const notesLabel = (p.categories.includes('skincare') || p.categories.includes('cabelos')) ? 'Ativos & Benefícios' : 'Notas Olfativas';

    body.innerHTML = `
      <div class="pdm-img-wrap"><img src="${p.img}" alt="${p.name}" /></div>
      <div>
        <span class="pdm-brand">${p.brand}</span>
        <h2 class="pdm-title" id="pdmTitle">${p.name}</h2>
        <div class="pdm-rating"><span class="pdm-stars">★★★★★</span><span>${(p.rating || 4.9).toFixed(1)} (${p.reviews || 42} avaliações)</span></div>
        <p class="pdm-desc">${p.description || ''}</p>
        ${(p.notes && p.notes.length) ? `<div class="pdm-notes"><div class="pdm-notes-label">${notesLabel}</div><div class="pdm-notes-list">${p.notes.map(n => `<span class="note-chip">${n}</span>`).join('')}</div></div>` : ''}
        <div class="pdm-notes-label" style="margin-bottom:7px;">Volume / Versão</div>
        <div class="pdm-sizes">${sizes.map((s, idx) => `<button type="button" class="size-btn ${idx === selectedSizeIdx ? 'active' : ''}" data-sz="${idx}">${s.label}</button>`).join('')}</div>
        <div class="pdm-price-box">
          ${old > 0 ? `<div class="price-from"><span>De</span><span class="price-old">${fmtBRL(old)}</span></div>` : ''}
          <div class="price-pix-row"><span class="price-pix" style="font-size:24px;">${fmtBRL(pix * qty)}</span><span class="pix-badge">NO PIX</span></div>
          <div class="price-usd">${fmtUSD(pix * qty)} • Somente retirada em Ciudad del Este, PY</div>
        </div>
        <div class="pdm-qty-row">
          <div class="qty-control"><button type="button" class="qty-btn" id="pdmDec">−</button><span class="qty-val">${qty}</span><button type="button" class="qty-btn" id="pdmInc">+</button></div>
          <button type="button" class="btn-gold-solid" id="pdmAdd">Adicionar ao Carrinho</button>
        </div>
      </div>
    `;
    body.querySelectorAll('[data-sz]').forEach(btn => btn.addEventListener('click', () => { selectedSizeIdx = Number(btn.dataset.sz); render(); }));
    document.getElementById('pdmDec').addEventListener('click', () => { if (qty > 1) { qty--; render(); } });
    document.getElementById('pdmInc').addEventListener('click', () => { qty++; render(); });
    document.getElementById('pdmAdd').addEventListener('click', () => { addToCart(p.id, sz.label, qty); closeModal('productModal'); openCart(); });
  };
  render();
  openModal('productModal');
}

function renderQuizResults() {
  const perfumesOnly = STORE.products.filter(p =>
    (p.categories.includes('perfumes') || p.categories.includes('arabes') || p.categories.includes('nicho')) &&
    !p.categories.includes('kits') && !p.categories.includes('cabelos')
  );
  const matches = perfumesOnly.filter(p => p.family === quizState.family && (p.occasion || []).includes(quizState.occasion));
  const fallback = perfumesOnly.filter(p => (p.family === quizState.family || (p.occasion || []).includes(quizState.occasion)) && !matches.some(m => m.id === p.id));
  const list = (matches.length >= 2 ? matches : [...matches, ...fallback]).slice(0, 2);

  document.getElementById('quizResults').innerHTML = list.map(p => `
    <button type="button" class="quiz-rec" data-quiz-open="${p.id}">
      <img src="${p.img}" alt="${p.name}" />
      <div style="min-width:0;">
        <div style="font-size:10px;font-weight:800;color:var(--gold-deep);text-transform:uppercase;">${p.brand}</div>
        <div style="font-size:12px;font-weight:800;line-height:1.25;margin-bottom:2px;">${p.name}</div>
        <div style="font-size:12px;font-weight:800;color:var(--black);">${fmtBRL(p.pixPrice)}</div>
      </div>
    </button>
  `).join('');
  document.querySelectorAll('[data-quiz-open]').forEach(btn => btn.addEventListener('click', () => { closeModal('guideModal'); openProductModal(btn.dataset.quizOpen); }));
}

/* ============================================
   ADMIN PANEL (FULL PERSISTENT CMS)
   ============================================ */
function openAdm() {
  if (admUnlocked) {
    renderAdmView();
    openModal('admModal');
  } else {
    document.getElementById('admPassInput').value = '';
    populateAdmLoginSelect(); openModal('admLoginModal');
  }
}

function readFileAsDataUrl(file, cb) {
  const reader = new FileReader();
  reader.onload = () => cb(reader.result);
  reader.readAsDataURL(file);
}

function readReceiptCompressed(file, cb) {
  if (!file) return cb(null);
  if (file.type && file.type.startsWith('image/') && file.type !== 'image/svg+xml') {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        try {
          const maxSide = 1200;
          let w = img.naturalWidth || img.width;
          let h = img.naturalHeight || img.height;
          if (w > maxSide || h > maxSide) {
            if (w >= h) { h = Math.round(h * (maxSide / w)); w = maxSide; }
            else { w = Math.round(w * (maxSide / h)); h = maxSide; }
          }
          const canvas = document.createElement('canvas');
          canvas.width = w; canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          let out = canvas.toDataURL('image/jpeg', 0.8);
          if (out.length > 600000) out = canvas.toDataURL('image/jpeg', 0.62);
          cb(out);
        } catch (_) {
          cb(reader.result);
        }
      };
      img.onerror = () => cb(reader.result);
      img.src = reader.result;
    };
    reader.onerror = () => cb(null);
    reader.readAsDataURL(file);
  } else {
    readFileAsDataUrl(file, cb);
  }
}

function renderAdmViewCore() {
  document.querySelectorAll('.adm-nav-btn[data-adm-tab]').forEach(b => b.classList.toggle('active', b.dataset.admTab === admTab));
  const container = document.getElementById('admMainContent');

  if (admTab === 'accounting') { renderAccountingTab(container); return; }
  if (admTab === 'encomendas') { renderEncomendasAdm(container); return; }

  if (admTab === 'orders') {
    updateAdmOperatorBadge();
    ORDERS.forEach(normalizeOrder);
    const periodOrders = ORDERS.filter(o => isOrderInPeriod(o, ordPeriodFilter));
    const counts = {
      all: periodOrders.length,
      financeiro: periodOrders.filter(o => o.stage === 'financeiro').length,
      estoque: periodOrders.filter(o => o.stage === 'estoque').length,
      pronto: periodOrders.filter(o => o.stage === 'pronto').length,
      entregue: periodOrders.filter(o => o.stage === 'entregue').length,
      pendencia: periodOrders.filter(o => o.stage === 'pendencia').length
    };
    const paidList = periodOrders.filter(o => ['estoque', 'pronto', 'entregue'].includes(o.stage));
    const sumPaid = paidList.reduce((a, o) => a + Number(o.total || 0), 0);
    const sumWait = periodOrders.filter(o => o.stage === 'financeiro').reduce((a, o) => a + Number(o.total || 0), 0);
    const sumPix = paidList.filter(o => String(o.payment).includes('PIX')).reduce((a, o) => a + Number(o.total || 0), 0);
    const sumUsdt = paidList.filter(o => String(o.payment).includes('USDT')).reduce((a, o) => a + Number(o.total || 0), 0);
    const periodLbl = getPeriodLabel(ordPeriodFilter);
    const stageMeta = {
      financeiro: { label: 'Aguardando Financeiro', cls: 'financeiro', step: 1 },
      estoque: { label: 'Pago ✓ — Separar', cls: 'estoque', step: 2 },
      pronto: { label: 'Pronto p/ Retirada', cls: 'pronto', step: 3 },
      entregue: { label: 'Entregue ✓', cls: 'entregue', step: 4 },
      pendencia: { label: 'Pendência / Recusado', cls: 'pendencia', step: 0 }
    };

    const q = ordSearchQuery.trim().toLowerCase();
    const filtered = ORDERS.map((o, idx) => ({ o, idx })).filter(({ o }) => {
      if (!isOrderInPeriod(o, ordPeriodFilter)) return false;
      if (ordStageFilter !== 'all' && o.stage !== ordStageFilter) return false;
      if (!q) return true;
      return [o.code, o.customer, o.phone, o.doc, o.pickedUpByName, o.pickedUpDoc].some(v => String(v || '').toLowerCase().includes(q));
    });

    const tabs = [
      { key: 'all', lbl: 'Todos' },
      { key: 'financeiro', lbl: '1. Financeiro' },
      { key: 'estoque', lbl: '2. Estoque' },
      { key: 'pronto', lbl: '3. Balcão / Entrega' },
      { key: 'entregue', lbl: '4. Finalizados' },
      { key: 'pendencia', lbl: 'Pendências' }
    ];

    container.innerHTML = `
      <div class="adm-header">
        <div>
          <h2 class="adm-title">Pedidos &amp; Contabilidade (${periodOrders.length})</h2>
          <p class="adm-sub">Histórico salvo por <strong>30+ dias</strong> (com comprovantes em alta capacidade). Operando como <strong>${opName()}</strong>.</p>
        </div>
      </div>

      <div class="acc-period-bar">
        <select class="field-select ord-period-sel" id="ordPeriodSelect" aria-label="Período contábil">
          <option value="30d" ${ordPeriodFilter === '30d' ? 'selected' : ''}>Últimos 30 dias</option>
          <option value="7d" ${ordPeriodFilter === '7d' ? 'selected' : ''}>Últimos 7 dias</option>
          <option value="today" ${ordPeriodFilter === 'today' ? 'selected' : ''}>Hoje</option>
          <option value="month" ${ordPeriodFilter === 'month' ? 'selected' : ''}>Mês atual</option>
          <option value="all" ${ordPeriodFilter === 'all' ? 'selected' : ''}>Todo o histórico</option>
        </select>
        <div class="acc-export-row">
          <button type="button" class="acc-exp-btn acc-exp-btn--gold" id="ordExportCsvBtn">📊 Baixar Excel / CSV</button>
          <button type="button" class="acc-exp-btn" id="ordExportPdfBtn">🖨️ Relatório PDF</button>
          <button type="button" class="acc-exp-btn" id="ordExportJsonBtn">💾 Backup JSON</button>
        </div>
      </div>

      <div class="acc-summary-grid">
        <div class="acc-stat acc-stat--dark">
          <div class="acc-stat-lbl">Pago / Confirmado</div>
          <div class="acc-stat-val">${fmtBRL(sumPaid)}</div>
          <div class="acc-stat-sub">${fmtUSD(sumPaid)} • ${paidList.length} pedido(s)</div>
        </div>
        <div class="acc-stat">
          <div class="acc-stat-lbl">Aguard. Financeiro</div>
          <div class="acc-stat-val">${fmtBRL(sumWait)}</div>
          <div class="acc-stat-sub">${fmtUSD(sumWait)} • ${counts.financeiro} pedido(s)</div>
        </div>
        <div class="acc-stat">
          <div class="acc-stat-lbl">PIX / USDT (Pago)</div>
          <div class="acc-stat-val" style="font-size:14.5px;">${fmtBRL(sumPix)}</div>
          <div class="acc-stat-sub">USDT: ${fmtUSD(sumUsdt)}</div>
        </div>
        <div class="acc-stat">
          <div class="acc-stat-lbl">Período (${periodLbl})</div>
          <div class="acc-stat-val">${periodOrders.length}</div>
          <div class="acc-stat-sub">${counts.entregue} entregue(s) • ${counts.pendencia} pend.</div>
        </div>
      </div>

      <div class="ord-stage-tabs">
        ${tabs.map(t => `
          <button type="button" class="ord-stage-tab ${ordStageFilter === t.key ? 'active' : ''}" data-ord-stage="${t.key}">
            ${t.lbl} <span class="ord-stage-count">${counts[t.key]}</span>
          </button>
        `).join('')}
      </div>

      <div class="ord-toolbar">
        <input class="field-input ord-search" id="ordSearchInput" value="${ordSearchQuery.replace(/"/g,'&quot;')}" placeholder="Buscar por #IU-..., nome, WhatsApp ou documento..." />
      </div>

      ${filtered.length ? filtered.map(({ o, idx }) => {
        const meta = stageMeta[o.stage] || stageMeta.financeiro;
        const step = meta.step;
        const allChecked = o.items.length > 0 && o.items.every((_, ii) => (o.checkedItems || []).some(c => c.idx === ii));
        const waMsg = o.stage === 'pronto'
          ? `Olá ${o.customer}! Seu pedido *${o.code}* na *${STORE.settings.storeName}* já está *SEPARADO e PRONTO para retirada* em Ciudad del Este, PY (${STORE.settings.hours}).`
          : o.stage === 'estoque'
            ? `Olá ${o.customer}! Confirmamos o pagamento do seu pedido *${o.code}*. Ele já está com nosso estoque para separação!`
            : o.stage === 'pendencia'
              ? `Olá ${o.customer}! Sobre seu pedido *${o.code}*: ${o.pendencyReason || 'precisamos confirmar o comprovante de pagamento.'}`
              : `Olá ${o.customer}! Tudo bem? Falando da *${STORE.settings.storeName}* sobre o pedido *${o.code}*.`;

        return `
        <div class="ord-card">
          <div class="ord-card-head">
            <div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="order-code-pill">${o.code}</span>
                <span class="ord-badge ord-badge--${meta.cls}">${meta.label}</span>
              </div>
              <div class="ord-meta-line">
                <strong>${o.customer}</strong> • ${o.phone || '-'}${o.doc ? ` • Doc: ${o.doc}` : ''}<br>
                ${o.date} • <strong>${o.payment}</strong>${o.receiptName ? ` • 📎 ${o.receiptName}` : ''}
              </div>
            </div>
            <div class="ord-price-box">
              <strong>${fmtBRL(o.total)}</strong>
              <span>${fmtUSD(o.total)}</span>
            </div>
          </div>

          <div class="ord-progress">
            <div class="ord-step ${step >= 1 ? (step === 1 ? 'now' : 'done') : ''}">1. Financeiro${o.paymentConfirmedBy ? `<br>✓ ${o.paymentConfirmedBy}` : ''}</div>
            <div class="ord-step ${step >= 2 ? (step === 2 ? 'now' : 'done') : ''}">2. Estoque${o.packedBy ? `<br>✓ ${o.packedBy}` : ''}</div>
            <div class="ord-step ${step >= 3 ? (step === 3 ? 'now' : 'done') : ''}">3. Balcão${o.deliveredBy ? `<br>✓ ${o.deliveredBy}` : ''}</div>
            <div class="ord-step ${step === 4 ? 'done' : ''}">4. Entregue${o.pickedUpByName ? `<br>${o.pickedUpByName.split(' ')[0]}` : ''}</div>
          </div>

          <div class="ord-items-box">
            <div style="font-size:10.5px;font-weight:800;color:#6B7280;text-transform:uppercase;margin-bottom:4px;">Itens / Checklist do Estoque</div>
            ${o.items.map((it, ii) => {
              const chk = (o.checkedItems || []).find(c => c.idx === ii);
              return `
                <label class="ord-check-item ${chk ? 'checked' : ''}">
                  <input type="checkbox" data-ord-chk="${idx}:${ii}" ${chk ? 'checked' : ''} />
                  <span class="ord-check-txt"><strong>${it.qty}×</strong> ${it.name} (${it.size})</span>
                  ${chk ? `<span class="ord-check-by">✓ ${chk.by}</span>` : ''}
                </label>`;
            }).join('')}
          </div>

          ${o.stage === 'financeiro' ? `
            <div class="ord-action-box">
              <div style="font-size:11.5px;font-weight:800;color:#92400E;margin-bottom:8px;">Etapa 1 — Confirmação Financeira (PIX / USDT)</div>
              <div class="ord-btn-row">
                <button type="button" class="ord-btn-ok" data-ord-pay-ok="${idx}">✓ Confirmar Pagamento</button>
                <button type="button" class="ord-btn-warn" data-ord-pay-rej="${idx}">✕ Marcar Pendência</button>
                ${o.receiptName ? `<button type="button" class="ord-btn-util" data-ord-view-rec="${idx}">📎 Ver Comprovante</button>` : ''}
              </div>
            </div>
          ` : ''}

          ${o.stage === 'pendencia' ? `
            <div class="ord-action-box" style="border-color:#FCA5A5;background:#FEF2F2;">
              <div style="font-size:12px;color:#991B1B;margin-bottom:8px;"><strong>Pendência:</strong> ${o.pendencyReason || 'Comprovante em verificação.'}</div>
              <div class="ord-btn-row">
                <button type="button" class="ord-btn-ok" data-ord-pay-ok="${idx}">✓ Resolver e Confirmar Pago</button>
                ${o.stockDeducted ? `<button type="button" class="ord-btn-util" data-ord-restock="${idx}">↩ Devolver ao Estoque</button>` : '<span style="font-size:11.5px;color:#166534;font-weight:700;">Estoque já devolvido ✓</span>'}
                ${o.receiptName ? `<button type="button" class="ord-btn-util" data-ord-view-rec="${idx}">📎 Ver Comprovante</button>` : ''}
              </div>
            </div>
          ` : ''}

          ${o.stage === 'estoque' ? `
            <div class="ord-action-box">
              <div style="font-size:11.5px;font-weight:800;color:#1E40AF;margin-bottom:8px;">Etapa 2 — Estoque / Separação ${allChecked ? '(Todos os itens conferidos ✓)' : '(Marque os itens acima)'}</div>
              <input class="field-input" style="margin-bottom:8px;background:#F9FAFB;" data-ord-stock-note="${idx}" value="${(o.stockNote || '').replace(/"/g,'&quot;')}" placeholder="Obs. do estoque (ex.: sacola 04, balcão fundo)..." />
              <div class="ord-btn-row">
                <button type="button" class="ord-btn-ok" data-ord-pack-ok="${idx}">✓ Separado — Pronto p/ Retirada</button>
                <button type="button" class="ord-btn-util" data-ord-label="${idx}">🖨️ Etiqueta da Sacola</button>
                <button type="button" class="ord-btn-util" data-ord-back-fin="${idx}">↩ Voltar p/ Financeiro</button>
              </div>
            </div>
          ` : ''}

          ${o.stage === 'pronto' ? `
            <div class="ord-action-box">
              <div style="font-size:11.5px;font-weight:800;color:#166534;margin-bottom:8px;">Etapa 3 — Entrega no Balcão (Registrar quem retirou)</div>
              <div class="ord-delivery-grid">
                <div><label class="field-label">Entregue para (nome) *</label><input class="field-input" data-ord-recv-name="${idx}" value="${(o.pickedUpByName || o.customer || '').replace(/"/g,'&quot;')}" placeholder="Nome de quem retirou" /></div>
                <div><label class="field-label">Documento de quem retirou *</label><input class="field-input" data-ord-recv-doc="${idx}" value="${(o.pickedUpDoc || o.doc || '').replace(/"/g,'&quot;')}" placeholder="RG / CPF / CI / RUC" /></div>
              </div>
              <input class="field-input" style="margin-bottom:8px;background:#F9FAFB;" data-ord-recv-note="${idx}" value="${(o.deliveryNotes || '').replace(/"/g,'&quot;')}" placeholder="Obs. da entrega (ex.: retirou pessoalmente / motoboy / guia)..." />
              <div class="ord-btn-row">
                <button type="button" class="ord-btn-ok" data-ord-deliver="${idx}">✓ Confirmar Entrega</button>
                <button type="button" class="ord-btn-util" data-ord-label="${idx}">🖨️ Etiqueta</button>
              </div>
            </div>
          ` : ''}

          ${o.stage === 'entregue' ? `
            <div class="ord-delivered-banner">
              <strong>✓ ENTREGUE PARA:</strong> ${o.pickedUpByName || o.customer} (${o.pickedUpDoc || o.doc || 'sem doc'})<br>
              <strong>Entregue por:</strong> ${o.deliveredBy || '-'} • ${o.deliveredAt || '-'}${o.deliveryNotes ? `<br><strong>Obs.:</strong> ${o.deliveryNotes}` : ''}
            </div>
          ` : ''}

          <div class="ord-btn-row" style="margin-bottom:6px;">
            <a href="${waUrl(waMsg)}" target="_blank" rel="noopener" class="ord-btn-util" style="color:#166534;border-color:#86EFAC;">💬 Avisar no WhatsApp</a>
            ${o.stage !== 'financeiro' && o.receiptName ? `<button type="button" class="ord-btn-util" data-ord-view-rec="${idx}">📎 Comprovante</button>` : ''}
            ${o.stage === 'entregue' ? `<button type="button" class="ord-btn-util" data-ord-label="${idx}">🖨️ Reimprimir Etiqueta</button>` : ''}
            <button type="button" class="ord-btn-util" data-ord-del="${idx}" style="margin-left:auto;color:#991B1B;border-color:#FECACA;">🗑️ Excluir</button>
          </div>

          <details class="ord-timeline">
            <summary>Histórico de alterações (${(o.log || []).length})</summary>
            <div class="ord-log-list">
              ${(o.log || []).map(l => `<div class="ord-log-item"><strong>${l.by}</strong> (${l.at}): ${l.msg}</div>`).join('')}
            </div>
          </details>
        </div>`;
      }).join('') : '<div class="adm-panel" style="text-align:center;color:var(--text-muted);padding:30px;">Nenhum pedido nesta etapa/busca.</div>'}
    `;

    // Period filter & accounting exports
    const pSel = document.getElementById('ordPeriodSelect');
    if (pSel) pSel.addEventListener('change', () => { ordPeriodFilter = pSel.value; renderAdmView(); });
    document.getElementById('ordExportCsvBtn')?.addEventListener('click', () => exportOrdersCSV(periodOrders, periodLbl));
    document.getElementById('ordExportPdfBtn')?.addEventListener('click', () => exportOrdersPrintReport(periodOrders, periodLbl));
    document.getElementById('ordExportJsonBtn')?.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), settings: STORE.settings, orders: ORDERS, products: STORE.products }, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `importuai-contabilidade-backup-${new Date().toISOString().slice(0,10)}.json`;
      a.click();
      showToast('Backup JSON salvo!');
    });

    container.querySelectorAll('[data-ord-del]').forEach(b => b.addEventListener('click', () => {
      const idx = Number(b.dataset.ordDel);
      const ord = ORDERS[idx];
      if (!ord) return;
      if (!confirm(`Excluir permanentemente o pedido ${ord.code} (${ord.customer})?`)) return;
      if (ord.stockDeducted && confirm('Devolver os itens deste pedido ao estoque antes de excluir?')) {
        ord.items.forEach(item => {
          const prod = STORE.products.find(x => x.id === item.id);
          if (prod) prod.stock = getProductStock(prod) + item.qty;
        });
        saveStore();
        refreshAllViews();
      }
      deleteReceiptFromIDB(ord.code);
      ORDERS.splice(idx, 1);
      saveJSON(ORDERS_KEY, ORDERS);
      showToast(`Pedido ${ord.code} excluído.`);
      renderAdmView();
    }));

    // Bind stage filter tabs
    container.querySelectorAll('[data-ord-stage]').forEach(b => b.addEventListener('click', () => {
      ordStageFilter = b.dataset.ordStage;
      renderAdmView();
    }));
    const sInput = document.getElementById('ordSearchInput');
    if (sInput) {
      sInput.addEventListener('input', () => {
        ordSearchQuery = sInput.value;
        renderAdmView();
        const nf = document.getElementById('ordSearchInput');
        if (nf) { nf.focus(); nf.setSelectionRange(nf.value.length, nf.value.length); }
      });
    }

    // Bind checklist
    container.querySelectorAll('[data-ord-chk]').forEach(cb => cb.addEventListener('change', () => {
      const [oi, ii] = cb.dataset.ordChk.split(':').map(Number);
      const ord = ORDERS[oi];
      if (!ord) return;
      ord.checkedItems = (ord.checkedItems || []).filter(c => c.idx !== ii);
      if (cb.checked) {
        ord.checkedItems.push({ idx: ii, by: opName(), at: nowStamp() });
        addOrderLog(ord, `Item conferido: ${ord.items[ii].qty}× ${ord.items[ii].name}`);
      } else {
        addOrderLog(ord, `Item desmarcado: ${ord.items[ii].name}`);
      }
      saveJSON(ORDERS_KEY, ORDERS);
      renderAdmView();
    }));

    // Financeiro actions
    container.querySelectorAll('[data-ord-pay-ok]').forEach(b => b.addEventListener('click', () => {
      const ord = ORDERS[Number(b.dataset.ordPayOk)];
      ord.stage = 'estoque';
      ord.status = 'Em separação';
      ord.paymentConfirmedBy = opName();
      ord.paymentConfirmedAt = nowStamp();
      addOrderLog(ord, 'Pagamento confirmado (liberado para o Estoque)');
      saveJSON(ORDERS_KEY, ORDERS);
      showToast(`${ord.code} pago ✓ — enviado ao Estoque!`);
      renderAdmView();
    }));
    container.querySelectorAll('[data-ord-pay-rej]').forEach(b => b.addEventListener('click', () => {
      const ord = ORDERS[Number(b.dataset.ordPayRej)];
      const reason = prompt('Motivo da pendência (ex.: valor divergente, comprovante ilegível):');
      if (reason === null) return;
      ord.stage = 'pendencia';
      ord.status = 'Pendência';
      ord.pendencyReason = reason.trim() || 'Pagamento não localizado';
      addOrderLog(ord, `Marcado como pendência: ${ord.pendencyReason}`);
      saveJSON(ORDERS_KEY, ORDERS);
      showToast(`${ord.code} marcado como pendência.`);
      renderAdmView();
    }));

    // Estoque actions
    container.querySelectorAll('[data-ord-pack-ok]').forEach(b => b.addEventListener('click', () => {
      const idx = Number(b.dataset.ordPackOk);
      const ord = ORDERS[idx];
      const noteEl = container.querySelector(`[data-ord-stock-note="${idx}"]`);
      if (noteEl) ord.stockNote = noteEl.value.trim();
      ord.stage = 'pronto';
      ord.status = 'Pronto p/ retirada';
      ord.packedBy = opName();
      ord.packedAt = nowStamp();
      addOrderLog(ord, `Pedido separado e pronto p/ retirada${ord.stockNote ? ` (${ord.stockNote})` : ''}`);
      saveJSON(ORDERS_KEY, ORDERS);
      showToast(`${ord.code} separado ✓ — pronto no Balcão!`);
      renderAdmView();
    }));
    container.querySelectorAll('[data-ord-back-fin]').forEach(b => b.addEventListener('click', () => {
      const ord = ORDERS[Number(b.dataset.ordBackFin)];
      ord.stage = 'financeiro';
      ord.status = 'Aguardando';
      addOrderLog(ord, 'Devolvido ao Financeiro para rechecagem');
      saveJSON(ORDERS_KEY, ORDERS);
      renderAdmView();
    }));

    // Balcão / Entrega action
    container.querySelectorAll('[data-ord-deliver]').forEach(b => b.addEventListener('click', () => {
      const idx = Number(b.dataset.ordDeliver);
      const ord = ORDERS[idx];
      const rName = (container.querySelector(`[data-ord-recv-name="${idx}"]`)?.value || '').trim();
      const rDoc = (container.querySelector(`[data-ord-recv-doc="${idx}"]`)?.value || '').trim();
      const rNote = (container.querySelector(`[data-ord-recv-note="${idx}"]`)?.value || '').trim();
      if (!rName || !rDoc) {
        return showToast('Informe nome e documento de quem retirou o pedido!');
      }
      ord.pickedUpByName = rName;
      ord.pickedUpDoc = rDoc;
      ord.deliveryNotes = rNote;
      ord.deliveredBy = opName();
      ord.deliveredAt = nowStamp();
      ord.stage = 'entregue';
      ord.status = 'Retirado';
      addOrderLog(ord, `Entregue para ${rName} (Doc: ${rDoc})${rNote ? ` — ${rNote}` : ''}`);
      saveJSON(ORDERS_KEY, ORDERS);
      showToast(`${ord.code} entregue para ${rName}!`);
      renderAdmView();
    }));

    container.querySelectorAll('[data-ord-restock]').forEach(b => b.addEventListener('click', () => {
      const ord = ORDERS[Number(b.dataset.ordRestock)];
      if (!ord || !ord.stockDeducted) return;
      ord.items.forEach(item => {
        const prod = STORE.products.find(x => x.id === item.id);
        if (prod) prod.stock = getProductStock(prod) + item.qty;
      });
      ord.stockDeducted = false;
      addOrderLog(ord, 'Itens devolvidos ao estoque');
      saveStore();
      saveJSON(ORDERS_KEY, ORDERS);
      refreshAllViews();
      showToast(`Estoque de ${ord.code} devolvido com sucesso!`);
      renderAdmView();
    }));

    // Receipt preview & Bag Label
    container.querySelectorAll('[data-ord-view-rec]').forEach(b => b.addEventListener('click', () => {
      openReceiptPreview(ORDERS[Number(b.dataset.ordViewRec)]);
    }));
    container.querySelectorAll('[data-ord-label]').forEach(b => b.addEventListener('click', () => {
      printOrderBagLabel(ORDERS[Number(b.dataset.ordLabel)]);
    }));
    return;
  }

  if (admTab === 'team') {
    updateAdmOperatorBadge();
    const team = getTeamList();
    container.innerHTML = `
      <div class="adm-header">
        <div>
          <h2 class="adm-title">Equipe &amp; Senhas Individuais</h2>
          <p class="adm-sub">Todo mundo acessa o painel completo, mas cada pessoa entra com o próprio nome e senha para sabermos quem fez cada mudança.</p>
        </div>
      </div>
      <div class="adm-panel">
        <div id="admTeamList">
          ${team.map((m, i) => `
            <div class="adm-team-row">
              <div>
                <strong>${m.name}</strong><span class="adm-team-role">${m.role || 'Equipe'}</span>
                <div style="font-size:11.5px;color:#6B7280;margin-top:2px;">Senha atual: <code style="background:#fff;padding:1px 6px;border-radius:5px;border:1px solid #E5E7EB;">${m.pass}</code></div>
              </div>
              <div style="display:flex;gap:6px;">
                <button type="button" class="adm-action-btn" data-team-pass="${i}">Alterar senha</button>
                ${team.length > 1 ? `<button type="button" class="adm-action-btn adm-action-btn--danger" data-team-del="${i}">Remover</button>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
      <form class="adm-panel" id="addTeamForm">
        <h3 style="font-size:15px;font-weight:800;margin-bottom:10px;">+ Adicionar Pessoa da Equipe</h3>
        <div class="adm-form-grid">
          <div><label class="field-label">Nome *</label><input class="field-input" id="tmName" placeholder="Ex: Carla" required /></div>
          <div><label class="field-label">Função (opcional)</label><input class="field-input" id="tmRole" placeholder="Ex: Estoque / Balcão" /></div>
          <div><label class="field-label">Senha pessoal *</label><input class="field-input" id="tmPass" placeholder="Ex: carla2026" required /></div>
        </div>
        <button type="submit" class="btn-gold-solid">Adicionar à Equipe</button>
      </form>
      <div class="how-callout" style="margin-top:6px;">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        <div><strong>Nota importante:</strong> hoje os pedidos e senhas ficam salvos neste aparelho (<code>localStorage</code>). Para sincronizar em tempo real entre vários celulares/PCs da equipe, o próximo passo é ligar o <strong>Supabase</strong> (gratuito).</div>
      </div>
    `;
    container.querySelectorAll('[data-team-pass]').forEach(b => b.addEventListener('click', () => {
      const m = team[Number(b.dataset.teamPass)];
      const np = prompt(`Nova senha para ${m.name}:`, m.pass);
      if (!np || !np.trim()) return;
      m.pass = np.trim();
      if (m.id === 'admin') STORE.settings.adminPass = m.pass;
      saveStore(); showToast(`Senha de ${m.name} atualizada!`); renderAdmView();
    }));
    container.querySelectorAll('[data-team-del]').forEach(b => b.addEventListener('click', () => {
      const idx = Number(b.dataset.teamDel);
      const m = team[idx];
      if (!confirm(`Remover ${m.name} da equipe?`)) return;
      team.splice(idx, 1);
      saveStore(); showToast(`${m.name} removido(a).`); renderAdmView();
    }));
    document.getElementById('addTeamForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('tmName').value.trim();
      const role = (document.getElementById('tmRole').value || 'Equipe').trim();
      const pass = document.getElementById('tmPass').value.trim();
      if (!name || !pass) return;
      const prof = document.getElementById('tmRole').selectedOptions?.[0]?.dataset.prof;
      team.push({ id: 'u-' + Date.now(), name, role, pass, ...(prof ? { profile: prof } : {}) });
      saveStore(); showToast(`${name} adicionado(a) à equipe!`); renderAdmView();
    });
    return;
  }

  if (admTab === 'dashboard') {
    const promos = STORE.products.filter(p => p.categories.includes('promocoes')).length;
    const lowStock = STORE.products.filter(p => getProductStock(p) <= (p.minStock != null ? Number(p.minStock) : 5)).length;
    container.innerHTML = `
      <div class="adm-header">
        <div><h2 class="adm-title">Visão Geral</h2><p class="adm-sub">Alterações salvam neste aparelho. Clique em <strong>Publicar no site</strong> para os clientes verem.</p></div>
        <button type="button" class="btn-gold-solid" id="dashNewProd">+ Novo Produto</button>
      </div>
      <div class="adm-stats">
        <div class="adm-stat-card"><div class="adm-stat-label">Produtos</div><div class="adm-stat-val">${STORE.products.length}</div></div>
        <div class="adm-stat-card"><div class="adm-stat-label">Estoque Baixo / Zero</div><div class="adm-stat-val" style="color:${lowStock > 0 ? '#DC2626' : '#166534'};">${lowStock}</div></div>
        <div class="adm-stat-card"><div class="adm-stat-label">Pedidos no Site</div><div class="adm-stat-val">${ORDERS.length}</div></div>
        <div class="adm-stat-card"><div class="adm-stat-label">Dólar Base</div><div class="adm-stat-val">R$ ${Number(STORE.settings.usdRate).toFixed(2)}</div></div>
      </div>
      <div class="adm-panel">
        <h3 style="font-size:15px;font-weight:800;margin-bottom:8px;">Como funciona o salvamento</h3>
        <p style="font-size:13px;color:var(--text-secondary);line-height:1.55;">
          Tudo que você editar aqui (novos produtos, fotos enviadas do celular/PC, preços, banners, estoque, equipe e WhatsApp) fica salvo imediatamente no navegador (<code>localStorage</code>). Use a aba <strong>Backup JSON</strong> para baixar uma cópia de segurança e importar em outro dispositivo.
        </p>
      </div>
    `;
    document.getElementById('dashNewProd').addEventListener('click', () => { admTab = 'products'; editingProductId = 'NEW'; renderAdmView(); });
    return;
  }

  if (admTab === 'products') {
    if (editingProductId) {
      const isNew = editingProductId === 'NEW';
      const p = isNew ? {
        id: 'prod-' + Date.now(), name: '', brand: '', img: GALLERY_PRESETS[0],
        oldPrice: 0, pixPrice: 299, categories: ['perfumes', 'novidades'], badgeType: 'new',
        family: 'floral', occasion: ['dia'], rating: 5.0, reviews: 12,
        stock: 10, description: '', notes: ['Original Lacrado'], sizes: [{ label: '100ml', mult: 1 }]
      } : structuredClone(STORE.products.find(x => x.id === editingProductId));

      const allCats = ['promocoes', 'kits', 'miniaturas', 'feminino', 'masculino', 'arabes', 'nicho', 'skincare', 'cabelos', 'novidades', 'perfumes'];
      container.innerHTML = `
        <div class="adm-header">
          <div><h2 class="adm-title">${isNew ? 'Novo Produto' : 'Editar Produto'}</h2><p class="adm-sub">Preencha os dados e salve para atualizar a vitrine.</p></div>
          <button type="button" class="btn-black-solid" id="admBackProds">← Voltar à lista</button>
        </div>
        <form class="adm-panel" id="admProdForm">
          <div class="adm-form-grid">
            <div><label class="field-label">Nome do Produto *</label><input class="field-input" id="fName" value="${p.name.replace(/"/g,'&quot;')}" required placeholder="Ex: Sauvage Dior EDP 100ml" /></div>
            <div><label class="field-label">Marca *</label><input class="field-input" id="fBrand" value="${p.brand.replace(/"/g,'&quot;')}" required placeholder="Ex: Dior, Lattafa..." /></div>
            <div><label class="field-label">💵 Preço de Venda (US$) *</label><input class="field-input" type="number" step="0.01" min="0" id="fSaleUsd" value="${(Number(p.pixPrice || 0) / Number(STORE.settings.usdRate || 5.70)).toFixed(2)}" required style="border-color:var(--gold);" /></div>
            <div><label class="field-label">🇧🇷 Preço de Venda (R$) * <span style="font-weight:600;color:#6B7280;text-transform:none;">(auto pela cotação)</span></label><input class="field-input" type="number" step="0.01" min="0" id="fPix" value="${Number(p.pixPrice || 0).toFixed(2)}" required /></div>
            <div><label class="field-label">📦 Valor de Compra Atual (US$) <span style="font-weight:600;color:#6B7280;text-transform:none;">(interno)</span></label><input class="field-input" type="number" step="0.01" min="0" id="fCostUsd" value="${Number(p.costUsd != null ? p.costUsd : (Number(p.cost || 0) / Number(STORE.settings.usdRate || 5.70))).toFixed(2)}" /></div>
            <div><label class="field-label">📦 Valor de Compra Atual (R$) <span style="font-weight:600;color:#6B7280;text-transform:none;">(p/ contabilidade)</span></label><input class="field-input" type="number" step="0.01" min="0" id="fCost" value="${Number(p.cost || 0).toFixed(2)}" /></div>
            <div><label class="field-label">🕒 Valor Antigo das Últimas Peças (US$)</label><input class="field-input" type="number" step="0.01" min="0" id="fLastCostUsd" value="${Number(p.lastCostUsd || 0).toFixed(2)}" /></div>
            <div><label class="field-label">🏷️ Preço "De" riscado (R$, 0 = sem promo)</label><input class="field-input" type="number" step="0.01" min="0" id="fOld" value="${Number(p.oldPrice || 0).toFixed(2)}" /></div>
            <div><label class="field-label">Quantidade em Estoque * <span style="font-weight:600;color:#6B7280;text-transform:none;">(0 = Esgotado)</span></label><input class="field-input" type="number" min="0" step="1" id="fStock" value="${getProductStock(p)}" required style="border-color:var(--gold);" /></div>
            <div><label class="field-label">🚨 Avisar Estoque Baixo com (un.)</label><input class="field-input" type="number" min="0" step="1" id="fMinStock" value="${p.minStock != null ? p.minStock : 5}" placeholder="Ex: 5" /></div>
            <div style="display:flex;align-items:center;"><div id="fMarginPreview" style="font-size:12px;font-weight:700;color:#166534;background:#F0FDF4;border:1px solid #BBF7D0;border-radius:10px;padding:8px 12px;width:100%;"></div></div>
            <div>
              <label class="field-label">Selo (Badge)</label>
              <select class="field-select" id="fBadge">
                <option value="" ${!p.badgeType ? 'selected' : ''}>Automático (% OFF)</option>
                <option value="new" ${p.badgeType === 'new' ? 'selected' : ''}>Lançamento</option>
                <option value="kit" ${p.badgeType === 'kit' ? 'selected' : ''}>Kit / Combo</option>
              </select>
            </div>
            <div>
              <label class="field-label">Família Olfativa (Guia)</label>
              <select class="field-select" id="fFamily">
                <option value="floral" ${p.family === 'floral' ? 'selected' : ''}>Floral / Doce</option>
                <option value="amadeirado" ${p.family === 'amadeirado' ? 'selected' : ''}>Amadeirado</option>
                <option value="oriental" ${p.family === 'oriental' ? 'selected' : ''}>Árabe / Âmbar</option>
                <option value="fresco" ${p.family === 'fresco' ? 'selected' : ''}>Fresco / Cítrico</option>
              </select>
            </div>
          </div>
          <label class="field-label">Categorias</label>
          <div class="adm-check-group">
            ${allCats.map(c => `<label class="adm-check-pill"><input type="checkbox" name="fCats" value="${c}" ${p.categories.includes(c) ? 'checked' : ''} /> ${c}</label>`).join('')}
          </div>
          <label class="field-label">Imagem do Produto (envie do PC/celular ou cole URL)</label>
          <div class="adm-upload-row">
            <img src="${p.img}" class="adm-preview-img" id="fImgPreview" alt="Preview" />
            <div style="flex:1;min-width:200px;">
              <input type="file" accept="image/*" id="fImgFile" style="font-size:12px;margin-bottom:8px;display:block;" />
              <input class="field-input" id="fImgUrl" value="${p.img.startsWith('data:') ? '' : p.img}" placeholder="Ou cole URL / escolha preset abaixo" style="margin-bottom:0;" />
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px;">
            ${GALLERY_PRESETS.slice(0, 8).map(g => `<button type="button" data-pick-img="${g}" style="border:1px solid var(--border);border-radius:8px;padding:2px;background:#fff;"><img src="${g}" style="width:32px;height:32px;object-fit:cover;border-radius:6px;" /></button>`).join('')}
          </div>
          <label class="field-label">Notas Olfativas / Ativos (separados por vírgula)</label>
          <input class="field-input" id="fNotes" value="${(p.notes || []).join(', ')}" placeholder="Bergamota, Baunilha, Âmbar" />
          <label class="field-label">Tamanhos / Volumes (ex: 50ml:0.7, 100ml:1)</label>
          <input class="field-input" id="fSizes" value="${(p.sizes || [{label:'100ml',mult:1}]).map(s => `${s.label}:${s.mult}`).join(', ')}" />
          <label class="field-label">Descrição</label>
          <textarea class="field-textarea" id="fDesc">${p.description || ''}</textarea>
          <div style="display:flex;gap:10px;justify-content:flex-end;">
            <button type="button" class="btn-black-solid" id="admCancelProd">Cancelar</button>
            <button type="submit" class="btn-gold-solid" style="flex:0 0 auto;padding:0 26px;">Salvar Produto</button>
          </div>
        </form>
      `;

      let currentImg = p.img;
      document.getElementById('admBackProds').addEventListener('click', () => { editingProductId = null; renderAdmView(); });
      document.getElementById('admCancelProd').addEventListener('click', () => { editingProductId = null; renderAdmView(); });
      document.getElementById('fImgFile').addEventListener('change', (e) => {
        if (e.target.files[0]) readFileAsDataUrl(e.target.files[0], (url) => { currentImg = url; document.getElementById('fImgPreview').src = url; });
      });
      document.getElementById('fImgUrl').addEventListener('input', (e) => {
        if (e.target.value.trim()) { currentImg = e.target.value.trim(); document.getElementById('fImgPreview').src = currentImg; }
      });
      container.querySelectorAll('[data-pick-img]').forEach(btn => btn.addEventListener('click', () => {
        currentImg = btn.dataset.pickImg;
        document.getElementById('fImgPreview').src = currentImg;
        document.getElementById('fImgUrl').value = '';
      }));

      document.getElementById('admProdForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const cats = Array.from(document.querySelectorAll('input[name="fCats"]:checked')).map(c => c.value);
        const sizesRaw = document.getElementById('fSizes').value.split(',').map(x => x.trim()).filter(Boolean);
        const sizes = sizesRaw.map(s => {
          const [lbl, m] = s.split(':');
          return { label: (lbl || '100ml').trim(), mult: parseFloat(m) || 1 };
        });
        const updated = {
          ...p,
          name: document.getElementById('fName').value.trim(),
          brand: document.getElementById('fBrand').value.trim(),
          pixPrice: parseFloat(document.getElementById('fPix').value) || 0,
          oldPrice: parseFloat(document.getElementById('fOld').value) || 0,
          stock: Math.max(0, parseInt(document.getElementById('fStock').value, 10) || 0),
          minStock: Math.max(0, parseInt(document.getElementById('fMinStock')?.value, 10) || 0),
          cost: Math.max(0, parseFloat(document.getElementById('fCost').value) || 0),
          costUsd: Math.max(0, parseFloat(document.getElementById('fCostUsd')?.value) || 0),
          lastCostUsd: Math.max(0, parseFloat(document.getElementById('fLastCostUsd')?.value) || 0),
          badgeType: document.getElementById('fBadge').value,
          family: document.getElementById('fFamily').value,
          categories: cats.length ? cats : ['perfumes'],
          img: currentImg,
          images: [currentImg, ...(() => { try { return JSON.parse(document.getElementById('fExtraImagesJson')?.value || '[]'); } catch(_) { return []; } })()].filter(Boolean).slice(0, 5),
          notes: document.getElementById('fNotes').value.split(',').map(x => x.trim()).filter(Boolean),
          pyramid: {
            top: (document.getElementById('fPyrTop')?.value || '').split(',').map(x => x.trim()).filter(Boolean),
            heart: (document.getElementById('fPyrHeart')?.value || '').split(',').map(x => x.trim()).filter(Boolean),
            base: (document.getElementById('fPyrBase')?.value || '').split(',').map(x => x.trim()).filter(Boolean)
          },
          accords: (document.getElementById('fAccords')?.value || '').split(',').map(x => x.trim()).filter(Boolean),
          sizes: sizes.length ? sizes : [{ label: '100ml', mult: 1 }],
          description: document.getElementById('fDesc').value.trim()
        };
        if (isNew) STORE.products.unshift(updated);
        else {
          const idx = STORE.products.findIndex(x => x.id === updated.id);
          if (idx >= 0) STORE.products[idx] = updated;
        }
        saveStore(); refreshAllViews();
        editingProductId = null; renderAdmView();
        showToast(isNew ? 'Produto criado e publicado na loja!' : 'Produto atualizado com sucesso!');
      });
      return;
    }

    container.innerHTML = `
      <div class="adm-header">
        <div><h2 class="adm-title">Produtos (${STORE.products.length})</h2><p class="adm-sub">Adicione, edite ou remova itens da vitrine.</p></div>
        <button type="button" class="btn-gold-solid" id="admNewProdBtn" style="flex:0 0 auto;">+ Novo Produto</button>
      </div>
      <div class="adm-panel adm-table-wrap">
        <table class="adm-table">
          <thead><tr><th>Foto</th><th>Produto</th><th>Estoque</th><th>PIX (R$)</th><th>Ações</th></tr></thead>
          <tbody>
            ${STORE.products.map(p => `
              <tr>
                <td><img src="${p.img}" class="adm-thumb" alt="${p.name}" /></td>
                <td><strong>${p.name}</strong><div style="font-size:11px;color:var(--text-muted);">${p.brand} • ${p.categories.slice(0,3).join(', ')}</div></td>
                <td>
                  ${(() => {
                    const st = getProductStock(p);
                    const cls = st <= 0 ? 'zero' : (st <= 3 ? 'low' : 'ok');
                    const lbl = st <= 0 ? 'Esgotado' : (st <= 3 ? 'Baixo' : 'OK');
                    return `<div class="adm-stock-ctrl">
                      <button type="button" class="adm-stock-btn" data-stock-dec="${p.id}">−</button>
                      <input type="number" min="0" step="1" class="adm-stock-num" data-stock-val="${p.id}" value="${st}" aria-label="Estoque ${p.name}" />
                      <button type="button" class="adm-stock-btn" data-stock-inc="${p.id}">+</button>
                    </div><div><span class="adm-stock-badge adm-stock-badge--${cls}">${lbl}</span></div>`;
                  })()}
                </td>
                <td><strong>${fmtBRL(p.pixPrice)}</strong><div style="font-size:11px;color:var(--text-muted);">${fmtUSD(p.pixPrice)}</div></td>
                <td style="white-space:nowrap;">
                  <button type="button" class="adm-action-btn" data-adm-edit="${p.id}">Editar</button>
                  <button type="button" class="adm-action-btn adm-action-btn--danger" data-adm-del="${p.id}">Excluir</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
    const setStock = (pid, val) => {
      const prod = STORE.products.find(x => x.id === pid);
      if (!prod) return;
      prod.stock = Math.max(0, Math.floor(Number(val) || 0));
      saveStore(); refreshAllViews(); renderAdmView();
      showToast(`${prod.name}: estoque = ${prod.stock} un.`);
    };
    container.querySelectorAll('[data-stock-dec]').forEach(b => b.addEventListener('click', () => {
      const pid = b.dataset.stockDec;
      setStock(pid, getProductStockById(pid) - 1);
    }));
    container.querySelectorAll('[data-stock-inc]').forEach(b => b.addEventListener('click', () => {
      const pid = b.dataset.stockInc;
      setStock(pid, getProductStockById(pid) + 1);
    }));
    container.querySelectorAll('[data-stock-val]').forEach(inp => inp.addEventListener('change', () => {
      setStock(inp.dataset.stockVal, inp.value);
    }));
    document.getElementById('admNewProdBtn').addEventListener('click', () => { editingProductId = 'NEW'; renderAdmView(); });
    container.querySelectorAll('[data-adm-edit]').forEach(b => b.addEventListener('click', () => { editingProductId = b.dataset.admEdit; renderAdmView(); }));
    container.querySelectorAll('[data-adm-del]').forEach(b => b.addEventListener('click', () => {
      if (confirm('Excluir este produto da vitrine?')) {
        STORE.products = STORE.products.filter(x => x.id !== b.dataset.admDel);
        saveStore(); refreshAllViews(); renderAdmView();
        showToast('Produto removido.');
      }
    }));
    return;
  }

  if (admTab === 'banners') {
    container.innerHTML = `
      <div class="adm-header">
        <div><h2 class="adm-title">Banners Hero</h2><p class="adm-sub">Troque textos, destaques e imagens do carrossel principal.</p></div>
      </div>
      ${STORE.banners.map((b, i) => `
        <div class="adm-banner-item">
          <div>
            <img src="${b.img}" class="adm-banner-preview" id="bPrev${i}" alt="Banner ${i+1}" />
            <input type="file" accept="image/*" data-b-file="${i}" style="font-size:11px;margin-top:8px;width:100%;" />
          </div>
          <div>
            <div class="adm-form-grid">
              <div><label class="field-label">Selo (Eyebrow)</label><input class="field-input" data-b-field="${i}:eyebrow" value="${b.eyebrow.replace(/"/g,'&quot;')}" /></div>
              <div><label class="field-label">Tema</label><select class="field-select" data-b-field="${i}:theme"><option value="light" ${b.theme === 'light' ? 'selected' : ''}>Claro (Branco)</option><option value="dark" ${b.theme === 'dark' ? 'selected' : ''}>Escuro (Preto)</option></select></div>
              <div><label class="field-label">Título (antes do dourado)</label><input class="field-input" data-b-field="${i}:titleBefore" value="${b.titleBefore.replace(/"/g,'&quot;')}" /></div>
              <div><label class="field-label">Palavra em Dourado</label><input class="field-input" data-b-field="${i}:titleAccent" value="${b.titleAccent.replace(/"/g,'&quot;')}" /></div>
            </div>
            <label class="field-label">Subtítulo</label>
            <input class="field-input" data-b-field="${i}:subtitle" value="${b.subtitle.replace(/"/g,'&quot;')}" />
          </div>
        </div>
      `).join('')}
      <button type="button" class="btn-gold-solid" id="admSaveBanners">Salvar Banners</button>
    `;
    container.querySelectorAll('[data-b-file]').forEach(inp => inp.addEventListener('change', (e) => {
      const idx = Number(inp.dataset.bFile);
      if (e.target.files[0]) readFileAsDataUrl(e.target.files[0], (url) => { STORE.banners[idx].img = url; document.getElementById(`bPrev${idx}`).src = url; });
    }));
    document.getElementById('admSaveBanners').addEventListener('click', () => {
      container.querySelectorAll('[data-b-field]').forEach(el => {
        const [idx, field] = el.dataset.bField.split(':');
        STORE.banners[Number(idx)][field] = el.value;
      });
      saveStore(); refreshAllViews(); showToast('Banners salvos e atualizados!');
    });
    return;
  }

  if (admTab === 'settings') {
    const s = STORE.settings;
    container.innerHTML = `
      <div class="adm-header"><div><h2 class="adm-title">Loja &amp; Pagamentos</h2><p class="adm-sub">Configure WhatsApp, Comunidade VIP, cotação do dólar, PIX, USDT, aviso superior e senha.</p></div></div>
      <form class="adm-panel" id="admSettingsForm">
        <div class="adm-form-grid">
          <div><label class="field-label">Nome da Loja</label><input class="field-input" id="sName" value="${s.storeName}" /></div>
          <div><label class="field-label">WhatsApp (somente números c/ DDI)</label><input class="field-input" id="sWa" value="${s.whatsapp}" /></div>
          <div><label class="field-label">WhatsApp (exibição)</label><input class="field-input" id="sWaDisp" value="${s.whatsappDisplay}" /></div>
          <div><label class="field-label">Link da Comunidade VIP (WhatsApp)</label><input class="field-input" id="sComm" value="${(s.communityUrl || DEFAULT_SETTINGS.communityUrl).replace(/"/g,'&quot;')}" /></div>
          <div><label class="field-label">Cotação do Dólar (R$ 1 USD =)</label><input class="field-input" type="number" step="0.01" id="sUsd" value="${s.usdRate}" /></div>
          <div><label class="field-label">Endereço de Retirada</label><input class="field-input" id="sAddr" value="${s.address}" /></div>
          <div><label class="field-label">Horário de Atendimento</label><input class="field-input" id="sHours" value="${s.hours}" /></div>
          <div><label class="field-label">Código PIX (Copia e Cola)</label><input class="field-input" id="sPix" value="${(s.pixKey || '').replace(/"/g,'&quot;')}" /></div>
          <div><label class="field-label">Carteira USDT (TRC-20)</label><input class="field-input" id="sUsdt" value="${(s.usdtWallet || '').replace(/"/g,'&quot;')}" /></div>
        </div>
        <label class="field-label">Barra de Aviso Superior (aceita &lt;strong&gt;)</label>
        <input class="field-input" id="sAnn" value="${s.announcement.replace(/"/g,'&quot;')}" />
        <label class="field-label">Nova Senha do ADM</label>
        <input class="field-input" type="text" id="sPass" value="${s.adminPass}" />
        <button type="submit" class="btn-gold-solid">Salvar Configurações da Loja</button>
      </form>
    `;
    document.getElementById('admSettingsForm').addEventListener('submit', (e) => {
      e.preventDefault();
      STORE.settings.storeName = document.getElementById('sName').value.trim();
      STORE.settings.whatsapp = document.getElementById('sWa').value.replace(/\D/g, '');
      STORE.settings.whatsappDisplay = document.getElementById('sWaDisp').value.trim();
      STORE.settings.communityUrl = document.getElementById('sComm').value.trim() || DEFAULT_SETTINGS.communityUrl;
      STORE.settings.usdRate = parseFloat(document.getElementById('sUsd').value) || 5.70;
      STORE.settings.address = document.getElementById('sAddr').value.trim();
      STORE.settings.hours = document.getElementById('sHours').value.trim();
      STORE.settings.pixKey = document.getElementById('sPix').value.trim();
      STORE.settings.usdtWallet = document.getElementById('sUsdt').value.trim();
      STORE.settings.announcement = document.getElementById('sAnn').value;
      STORE.settings.adminPass = document.getElementById('sPass').value.trim() || 'uai2026';
      const admMem = getTeamList().find(m => m.id === 'admin');
      if (admMem) admMem.pass = STORE.settings.adminPass;
      saveStore(); refreshAllViews(); showToast('Configurações atualizadas na loja!');
    });
    return;
  }

  if (admTab === 'backup') {
    container.innerHTML = `
      <div class="adm-header"><div><h2 class="adm-title">Backup &amp; Restauração</h2><p class="adm-sub">Exporte todas as alterações ou importe em outro dispositivo.</p></div></div>
      <div class="adm-panel" style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;">
        <button type="button" class="btn-gold-solid" style="flex:0 0 auto;" id="exportJsonBtn">↓ Exportar Backup JSON</button>
        <label class="btn-black-solid" style="cursor:pointer;">↑ Importar JSON <input type="file" accept=".json" id="importJsonInput" hidden /></label>
        <button type="button" class="adm-action-btn adm-action-btn--danger" style="height:42px;padding:0 16px;" id="resetDefaultBtn">Restaurar Padrão</button>
      </div>
    `;
    document.getElementById('exportJsonBtn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(STORE, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'importuai-backup.json';
      a.click();
      showToast('Backup JSON baixado!');
    });
    document.getElementById('importJsonInput').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      file.text().then(txt => {
        try {
          const data = JSON.parse(txt);
          if (data.products && data.settings) {
            STORE = data; saveStore(); refreshAllViews(); renderAdmView();
            showToast('Backup restaurado com sucesso!');
          } else showToast('Arquivo JSON inválido.');
        } catch { showToast('Erro ao ler arquivo JSON.'); }
      });
    });
    document.getElementById('resetDefaultBtn').addEventListener('click', () => {
      if (confirm('Restaurar todos os produtos, banners e configurações para o padrão inicial?')) {
        localStorage.removeItem(STORAGE_KEY);
        STORE = loadStore(); refreshAllViews(); renderAdmView();
        showToast('Loja restaurada ao padrão.');
      }
    });
  }
}

/* ============================================
   MODAL & EVENT HELPERS
   ============================================ */
function openModal(id) { document.getElementById(id).classList.add('open'); document.getElementById(id).setAttribute('aria-hidden', 'false'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); document.getElementById(id).setAttribute('aria-hidden', 'true'); if (id === 'camerasModal') { clearInterval(camClockTimer); stopActiveCamera(); } }
function openCart() { document.getElementById('cartOverlay').classList.add('open'); document.getElementById('cartOverlay').setAttribute('aria-hidden', 'false'); }
function closeCart() { document.getElementById('cartOverlay').classList.remove('open'); document.getElementById('cartOverlay').setAttribute('aria-hidden', 'true'); }


/* ============================================
   LIVE EXCHANGE RATE (precosnoparaguai.com.br/cambio)
   Reads auto-updated cambio.json (updated by GitHub Actions)
   ============================================ */
let LIVE_CAMBIO = {
  usdBrl: 5.70,
  usdPyg: 6200,
  usdArs: 1950,
  source: 'https://precosnoparaguai.com.br/cambio',
  updatedAt: null
};

function fmtRateBR(v) {
  return Number(v || 5.70).toFixed(2).replace('.', ',');
}

function updateCambioUI() {
  const rate = Number(STORE.settings.usdRate || LIVE_CAMBIO.usdBrl || 5.70);
  const txt = `US$ 1 = R$ ${fmtRateBR(rate)}`;
  const desk = document.getElementById('cambioDeskText');
  const mob = document.getElementById('cambioMobText');
  if (desk) desk.textContent = txt;
  if (mob) mob.textContent = txt;
}

async function loadLiveCambio() {
  try {
    const res = await fetch(`cambio.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return;
    const data = await res.json();
    if (data && Number(data.usdBrl) > 2 && Number(data.usdBrl) < 20) {
      LIVE_CAMBIO = { ...LIVE_CAMBIO, ...data };
      const changed = Math.abs(Number(STORE.settings.usdRate) - Number(data.usdBrl)) > 0.001;
      STORE.settings.usdRate = Number(data.usdBrl);
      updateCambioUI();
      if (changed) {
        if (typeof renderCatalog === 'function') renderCatalog();
        if (typeof renderFeaturedSections === 'function') renderFeaturedSections();
        if (typeof updateCartUI === 'function') updateCartUI();
        if (currentRoute === 'produto' && currentPdpId) renderProductDetailPage(currentPdpId);
        if (currentRoute === 'carrinho') renderFullCartPage();
      }
    }
  } catch (_) {
    updateCambioUI();
  }
}

function openCambioModal() {
  const rate = Number(STORE.settings.usdRate || LIVE_CAMBIO.usdBrl || 5.70);
  const pyg = LIVE_CAMBIO.usdPyg ? `Gs. ${Number(LIVE_CAMBIO.usdPyg).toLocaleString('pt-BR')}` : '—';
  const ars = LIVE_CAMBIO.usdArs ? `ARS ${Number(LIVE_CAMBIO.usdArs).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}` : '—';
  let updatedLabel = 'Atualização automática a cada 2h';
  if (LIVE_CAMBIO.updatedAt) {
    try {
      const dt = new Date(LIVE_CAMBIO.updatedAt);
      updatedLabel = `Atualizado: ${dt.toLocaleDateString('pt-BR')} ${dt.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;
    } catch (_) {}
  }

  const body = document.getElementById('cambioModalBody');
  body.innerHTML = `
    <span class="eyebrow eyebrow--pill">Câmbio em Tempo Real • CDE</span>
    <h2 class="simple-modal-title">Cotação Dólar &amp; Real</h2>
    <p class="simple-modal-sub">Todos os preços da loja são convertidos automaticamente pela cotação atual do Paraguai.</p>
    <div class="cambio-hero-box">
      <div class="cambio-hero-lbl">US$ 1,00 equivale a</div>
      <div class="cambio-hero-val">R$ ${fmtRateBR(rate)}</div>
    </div>
    <div class="cambio-mini-row">
      <div class="cambio-mini-card"><span>Guarani (PYG)</span><strong>${pyg}</strong></div>
      <div class="cambio-mini-card"><span>Peso (ARS)</span><strong>${ars}</strong></div>
    </div>
    <div class="pdm-notes-label" style="margin-bottom:8px;">Conversor Instantâneo</div>
    <div class="cambio-conv-grid">
      <div>
        <label class="field-label" for="convUsd">Valor em Dólar (US$)</label>
        <input class="field-input" type="number" step="0.01" inputmode="decimal" id="convUsd" value="100" style="margin-bottom:0;" />
      </div>
      <div>
        <label class="field-label" for="convBrl">Valor em Real (R$)</label>
        <input class="field-input" type="number" step="0.01" inputmode="decimal" id="convBrl" value="${(100 * rate).toFixed(2)}" style="margin-bottom:0;" />
      </div>
    </div>
    <div class="cambio-source-line">
      <span>${updatedLabel}</span>
      <a href="https://precosnoparaguai.com.br/cambio" target="_blank" rel="noopener">precosnoparaguai.com.br/cambio →</a>
    </div>
  `;
  const usdEl = document.getElementById('convUsd');
  const brlEl = document.getElementById('convBrl');
  usdEl.addEventListener('input', () => {
    const v = parseFloat(usdEl.value);
    brlEl.value = isNaN(v) ? '' : (v * rate).toFixed(2);
  });
  brlEl.addEventListener('input', () => {
    const v = parseFloat(brlEl.value);
    usdEl.value = isNaN(v) ? '' : (v / rate).toFixed(2);
  });
  openModal('cambioModal');
}

document.addEventListener('DOMContentLoaded', () => {
  refreshAllViews();
  updateCartUI(false);
  startHeroAuto();

  if (location.search.includes('adm=1')) openAdm();

  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 12), { passive: true });

  // Category dropdown
  const catDropdown = document.getElementById('catDropdown');
  const catTrigger = document.getElementById('catTrigger');
  catTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = catDropdown.classList.toggle('open');
    catTrigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  document.addEventListener('click', (e) => {
    if (!catDropdown.contains(e.target)) { catDropdown.classList.remove('open'); catTrigger.setAttribute('aria-expanded', 'false'); }
    if (!e.target.closest('.search-wrap')) document.getElementById('searchResults').classList.remove('open');
    if (!e.target.closest('.support-popover') && !e.target.closest('.wa-floating') && !e.target.closest('#btnLiveConsult')) {
      document.getElementById('supportPopover').classList.remove('open');
    }
    const encP = e.target.closest('[data-enc-prefill]');
    if (encP) { document.getElementById('searchResults')?.classList.remove('open'); navigateTo('encomenda', { prefill: encP.dataset.encPrefill || '' }); return; }
    const rt = e.target.closest('[data-route]');
    if (rt) { navigateTo(rt.dataset.route, { reset: rt.dataset.route === 'produtos' }); return; }
    const br = e.target.closest('[data-brand-filter]');
    if (br) { navigateTo('produtos', { reset: true, brand: br.dataset.brandFilter }); return; }
    const l5 = e.target.closest('[data-levar5]');
    if (l5) { const it = cart.find(i => i.key === l5.dataset.levar5); if (it) { const av = getProductStockById(it.id); if (av < 5) { showToast(`Estoque disponível: apenas ${av} un.`); return; } it.qty = 5; updateCartUI(true); if (currentRoute === 'carrinho') renderFullCartPage(); showToast('Quantidade atualizada para 5 un.'); } return; }
    const sf = e.target.closest('[data-filter], [data-scroll-filter]');
    if (sf) { const fk = sf.dataset.filter || sf.dataset.scrollFilter; if (currentRoute !== 'home') navigateTo('home'); applyFilterAndScroll(fk); return; }
    if (e.target.closest('[data-open-guide]')) { openModal('guideModal'); return; }
    const addBtn = e.target.closest('[data-add-cart]');
    if (addBtn) {
      if (addBtn.disabled) return;
      const ok = addToCart(addBtn.dataset.addCart);
      if (ok === false) return;
      addBtn.classList.add('added'); const prev = addBtn.innerHTML; addBtn.textContent = '✓ Adicionado';
      setTimeout(() => { addBtn.classList.remove('added'); addBtn.innerHTML = prev; }, 1100);
      return;
    }
    const openBtn = e.target.closest('[data-open-product]');
    if (openBtn) { navigateTo('produto', { id: openBtn.dataset.openProduct }); return; }
    const dec = e.target.closest('[data-cart-dec]');
    if (dec) { const it = cart.find(i => i.key === dec.dataset.cartDec); if (it) { it.qty > 1 ? it.qty-- : (cart = cart.filter(x => x.key !== it.key)); updateCartUI(); if (currentRoute === 'carrinho') renderFullCartPage(); } return; }
    const inc = e.target.closest('[data-cart-inc]');
    if (inc) { const it = cart.find(i => i.key === inc.dataset.cartInc); if (it) { const av = getProductStockById(it.id); if (it.qty >= av) { showToast(`Estoque máximo disponível: ${av} un.`); return; } it.qty++; updateCartUI(); if (currentRoute === 'carrinho') renderFullCartPage(); } return; }
    const rem = e.target.closest('[data-cart-rem]');
    if (rem) { cart = cart.filter(x => x.key !== rem.dataset.cartRem); updateCartUI(); return; }
    const closeM = e.target.closest('[data-close-modal]');
    if (closeM) closeModal(closeM.dataset.closeModal);
  });

  // Catalog tabs
  document.querySelectorAll('.catalog-tab').forEach(tab => tab.addEventListener('click', () => {
    document.querySelectorAll('.catalog-tab').forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
    tab.classList.add('active'); tab.setAttribute('aria-selected', 'true');
    activeTab = tab.dataset.tab; activeFilter = null; renderCatalog();
  }));
  document.getElementById('clearFilterBtn').addEventListener('click', () => { activeFilter = null; renderCatalog(); });
  document.getElementById('catalogViewAllBtn').addEventListener('click', () => {
    document.getElementById('catalogGrid').innerHTML = STORE.products.map(renderCard).join('');
    document.getElementById('activeFilterBar').classList.add('open');
    document.getElementById('activeFilterText').textContent = `Exibindo catálogo completo (${STORE.products.length} produtos)`;
    document.getElementById('catalogViewAllBtn').style.display = 'none';
  });

  // Hero arrows
  document.getElementById('heroPrev').addEventListener('click', () => { goToSlide(heroIndex - 1); startHeroAuto(); });
  document.getElementById('heroNext').addEventListener('click', () => { goToSlide(heroIndex + 1); startHeroAuto(); });

  // Search with '/'
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) { e.preventDefault(); searchInput.focus(); }
    if (e.key === 'Escape') {
      searchResults.classList.remove('open'); closeCart();
      ['productModal', 'guideModal', 'howModal', 'accountModal', 'checkoutModal', 'camerasModal', 'cambioModal', 'receiptPreviewModal', 'admLoginModal', 'admModal'].forEach(closeModal); clearInterval(camClockTimer);
      document.getElementById('supportPopover').classList.remove('open');
    }
  });
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) return searchResults.classList.remove('open');
    const found = STORE.products.filter(p => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || (p.categories || []).some(c => c.includes(q)) || (p.notes || []).some(n => n.toLowerCase().includes(q)));
    searchResults.innerHTML = found.length ? found.slice(0, 6).map(p => `
      <button type="button" class="search-result-item" data-search-open="${p.id}">
        <img class="search-result-img" src="${p.img}" alt="${p.name}" />
        <div class="search-result-info"><div class="search-result-brand">${p.brand}</div><div class="search-result-name">${p.name}</div></div>
        <span class="search-result-price">${fmtUSD(p.pixPrice)}</span>
      </button>
    `).join('') : `<div class="search-empty">Nenhum produto encontrado para "<strong>${q}</strong>".<button type="button" class="search-enc-btn" data-enc-prefill="${String(q).replace(/"/g, '&quot;')}">Não achou? Faça uma encomenda →</button></div>`;
    searchResults.querySelectorAll('[data-search-open]').forEach(btn => btn.addEventListener('click', () => { searchResults.classList.remove('open'); openProductModal(btn.dataset.searchOpen); }));
    searchResults.classList.add('open');
  });

  // Backdrops
  ['productModal', 'guideModal', 'howModal', 'accountModal', 'checkoutModal', 'camerasModal', 'cambioModal', 'receiptPreviewModal', 'admLoginModal', 'admModal'].forEach(id => {
    document.getElementById(id).addEventListener('click', (e) => { if (e.target.id === id) closeModal(id); });
  });

  // Cart actions
  document.getElementById('btnOpenCart').addEventListener('click', openCart);
  document.getElementById('footCartBtn').addEventListener('click', openCart);
  document.getElementById('btnCloseCart').addEventListener('click', closeCart);
  document.getElementById('cartOverlay').addEventListener('click', (e) => { if (e.target.id === 'cartOverlay') closeCart(); });



  document.getElementById('checkoutBtn').addEventListener('click', openCheckoutModal);

  // Utility modals
  // btnHowToBuy routed via data-route='como-comprar'
  document.getElementById('howGoCatalogBtn').addEventListener('click', () => { closeModal('howModal'); applyFilterAndScroll('all'); });
  document.getElementById('howSideCatalogBtn').addEventListener('click', () => { closeModal('howModal'); applyFilterAndScroll('all'); });
  // footHowBtn routed via data-route='como-comprar'
  document.getElementById('btnOlfactoryGuide').addEventListener('click', () => openModal('guideModal'));
  document.getElementById('footGuideBtn').addEventListener('click', () => openModal('guideModal'));
  updateAccountBtn();
  document.getElementById('btnAccount').addEventListener('click', () => { renderAccountModal(); openModal('accountModal'); });
  document.getElementById('btnBridgeCams').addEventListener('click', openCamerasModal);
  document.getElementById('footCamsBtn').addEventListener('click', openCamerasModal);
  document.getElementById('quickCamsBtn').addEventListener('click', () => { document.getElementById('supportPopover').classList.remove('open'); openCamerasModal(); });
  document.querySelectorAll('[data-cam-id]').forEach(el => el.addEventListener('click', (e) => {
    e.stopPropagation();
    switchCamera(el.dataset.camId);
  }));
  document.getElementById('camMuteBtn').addEventListener('click', () => {
    const vid = document.getElementById('camVideo');
    if (!vid) return;
    vid.muted = !vid.muted;
    document.getElementById('camMuteBtn').textContent = vid.muted ? '🔇 Ativar som' : '🔊 Silenciar';
  });
  document.getElementById('camReloadBtn').addEventListener('click', () => {
    switchCamera(activeCamId, true);
    showToast('Transmissão recarregada!');
  });
  document.getElementById('camFullBtn').addEventListener('click', () => {
    const box = document.getElementById('camFrameBox');
    if (box.requestFullscreen) box.requestFullscreen();
  });
  document.getElementById('camShareBtn').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(location.href); } catch {}
    showToast('Link da loja e câmeras copiado!');
  });
  document.getElementById('camGoCatalogBtn').addEventListener('click', () => {
    closeModal('camerasModal'); applyFilterAndScroll('all');
  });

  // ADM triggers & sidebar
  const ba = document.getElementById('btnOpenAdm'); if (ba) ba.addEventListener('click', openAdm);
  const fa = document.getElementById('footAdmBtn'); if (fa) fa.addEventListener('click', openAdm);
  const fcb = document.getElementById('openFullCartBtn'); if (fcb) fcb.addEventListener('click', () => { closeCart(); navigateTo('carrinho'); });
  const nh = document.getElementById('navHome'); if (nh) nh.addEventListener('click', (e) => { e.preventDefault(); navigateTo('home'); });
  document.getElementById('admLoginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const memberId = document.getElementById('admMemberSelect')?.value;
    const val = document.getElementById('admPassInput').value.trim();
    const team = getTeamList();
    const member = team.find(m => m.id === memberId) || team[0];
    if (member && val === member.pass) {
      const mTabs = tabsOfMember(member);
      admCurrentUser = { id: member.id, name: member.name, role: member.role, profile: profileOf(member), customTabs: mTabs };
      admTab = mTabs[0] || 'orders';
      admUnlocked = true;
      document.getElementById('admPassInput').value = '';
      updateAdmOperatorBadge();
      closeModal('admLoginModal'); renderAdmView(); openModal('admModal');
      showToast(`Bem-vindo(a), ${member.name}!`);
    } else showToast('Senha incorreta!');
  });
  document.querySelectorAll('.adm-nav-btn[data-adm-tab]').forEach(btn => btn.addEventListener('click', () => {
    admTab = btn.dataset.admTab; editingProductId = null; renderAdmView();
  }));
  document.getElementById('admViewSiteBtn').addEventListener('click', () => closeModal('admModal'));
  document.getElementById('admLogoutBtn').addEventListener('click', () => { admUnlocked = false; admCurrentUser = null; closeModal('admModal'); showToast('Você saiu do Painel ADM.'); });

  // Quiz
  document.querySelectorAll('[data-quiz]').forEach(group => group.querySelectorAll('.quiz-opt').forEach(opt => {
    opt.addEventListener('click', () => {
      group.querySelectorAll('.quiz-opt').forEach(o => o.classList.remove('active'));
      opt.classList.add('active'); quizState[group.dataset.quiz] = opt.dataset.val; renderQuizResults();
    });
  }));

  // Support popover
  const toggleSupport = () => document.getElementById('supportPopover').classList.toggle('open');
  document.getElementById('waPillBtn').addEventListener('click', toggleSupport);
  document.getElementById('waFabBtn').addEventListener('click', toggleSupport);
  const liveBtn = document.getElementById('btnLiveConsult'); if (liveBtn) liveBtn.addEventListener('click', toggleSupport);
  document.getElementById('closeSupportBtn').addEventListener('click', () => document.getElementById('supportPopover').classList.remove('open'));
  document.getElementById('quickGuideBtn').addEventListener('click', () => { document.getElementById('supportPopover').classList.remove('open'); openModal('guideModal'); });

  // Community (Canal Oficial no WhatsApp) & Newsletter
  const COMMUNITY_URL = 'https://whatsapp.com/channel/0029VbEY4NE6BIEZEcBORF1j';
  document.getElementById('btnJoinCommunity').addEventListener('click', () => {
    window.open(STORE.settings.communityUrl || COMMUNITY_URL, '_blank', 'noopener');
    showToast('Abrindo a Comunidade VIP da Import Uai!');
  });
  document.getElementById('btnCopyLink').addEventListener('click', async () => {
    const link = STORE.settings.communityUrl || COMMUNITY_URL;
    try { await navigator.clipboard.writeText(link); } catch (_) {}
    showToast('Link da Comunidade VIP copiado!');
  });
  const mobCommBtn = document.getElementById('mobCommunityBtn');
  if (mobCommBtn) {
    mobCommBtn.addEventListener('click', () => {
      window.open(STORE.settings.communityUrl || COMMUNITY_URL, '_blank', 'noopener');
      document.getElementById('mobileMenuOverlay')?.classList.remove('open');
      showToast('Abrindo a Comunidade VIP da Import Uai!');
    });
  }

  // Mobile Menu Drawer
  const mobOverlay = document.getElementById('mobileMenuOverlay');
  const openMobMenu = () => { if (mobOverlay) { mobOverlay.classList.add('open'); mobOverlay.setAttribute('aria-hidden', 'false'); } };
  const closeMobMenu = () => { if (mobOverlay) { mobOverlay.classList.remove('open'); mobOverlay.setAttribute('aria-hidden', 'true'); } };
  document.getElementById('btnMobileMenu')?.addEventListener('click', openMobMenu);
  document.getElementById('mobMenuClose')?.addEventListener('click', closeMobMenu);
  mobOverlay?.addEventListener('click', (e) => { if (e.target === mobOverlay) closeMobMenu(); });
  mobOverlay?.querySelectorAll('[data-mob-route]').forEach(b => b.addEventListener('click', () => {
    closeMobMenu();
    navigateTo(b.dataset.mobRoute);
  }));
  document.getElementById('mobGuideBtn')?.addEventListener('click', () => { closeMobMenu(); renderQuizResults(); openModal('guideModal'); });
  document.getElementById('mobCamsBtn')?.addEventListener('click', () => { closeMobMenu(); openCamerasModal(); });
  document.getElementById('mobWaBtn')?.addEventListener('click', () => {
    closeMobMenu();
    window.open(waUrl(`Olá, ${STORE.settings.storeName}! Vim pelo celular e gostaria de atendimento.`), '_blank', 'noopener');
  });

  // Mobile-First Quick Shortcuts & Bottom Tab Bar
  document.getElementById('mobQuickGuide')?.addEventListener('click', () => { renderQuizResults(); openModal('guideModal'); });
  document.getElementById('mobQuickCommunity')?.addEventListener('click', () => {
    window.open(STORE.settings.communityUrl || COMMUNITY_URL, '_blank', 'noopener');
    showToast('Abrindo a Comunidade VIP da Import Uai!');
  });
  document.getElementById('mobNavHome')?.addEventListener('click', () => navigateTo('home'));
  document.getElementById('mobNavProds')?.addEventListener('click', () => navigateTo('produtos', { reset: true }));
  document.getElementById('mobNavCams')?.addEventListener('click', () => openCamerasModal());
  document.getElementById('mobNavCart')?.addEventListener('click', () => openCart());
  document.getElementById('mobNavAccount')?.addEventListener('click', () => { renderAccountModal(); openModal('accountModal'); });
  document.getElementById('btnCambioDesk')?.addEventListener('click', openCambioModal);
  document.getElementById('btnCambioMob')?.addEventListener('click', openCambioModal);
  document.getElementById('mobCambioBtn')?.addEventListener('click', () => { closeMobMenu(); openCambioModal(); });
  updateCambioUI();
  loadLiveCambio();

  // Hero touch swipe on mobile
  const heroBox = document.getElementById('heroCarousel');
  if (heroBox) {
    let sx = 0, sy = 0;
    heroBox.addEventListener('touchstart', (e) => {
      if (!e.touches.length) return;
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
    }, { passive: true });
    heroBox.addEventListener('touchend', (e) => {
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
        goToSlide(heroIndex + (dx < 0 ? 1 : -1));
        startHeroAuto();
      }
    }, { passive: true });
  }

  document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault(); document.getElementById('newsletterEmail').value = '';
    showToast('E-mail cadastrado para receber reposições de CDE!');
  });
});


/* ====================================================
   v11 — SPA PAGES (BYPHARMACON FULL PARITY)
   Routes: home | produtos | produto | carrinho | politicas
   ==================================================== */
let currentRoute = 'home';
let currentPdpId = null;
let prodFilters = { promo: false, kits: false, cat: 'all', brand: 'all', sort: 'default', page: 1, q: '' };
const PER_PAGE = 12;

function setActiveNav(route) {
  const nh = document.getElementById('navHome');
  const np = document.getElementById('navProducts');
  if (nh) nh.classList.toggle('active', route === 'home');
  if (np) np.classList.toggle('active', route === 'produtos' || route === 'produto');
  document.getElementById('mobNavHome')?.classList.toggle('active', route === 'home');
  document.getElementById('mobNavProds')?.classList.toggle('active', route === 'produtos' || route === 'produto');
  document.getElementById('mobNavCart')?.classList.toggle('active', route === 'carrinho');
  document.getElementById('btnEncomenda')?.classList.toggle('active', route === 'encomenda');
  document.body.classList.toggle('on-pdp', route === 'produto');
}

function navigateTo(route, opts = {}) {
  currentRoute = route;
  const homeEl = document.getElementById('homeView');
  const spaEl = document.getElementById('spaView');
  if (!homeEl || !spaEl) return;

  if (route === 'home') {
    homeEl.style.display = '';
    spaEl.style.display = 'none';
    setActiveNav('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  homeEl.style.display = 'none';
  spaEl.style.display = 'block';
  setActiveNav(route);
  if (route === 'produtos') {
    if (opts.reset) prodFilters = { promo: false, kits: false, cat: 'all', brand: 'all', sort: 'default', page: 1, q: '' };
    if (opts.promo !== undefined) prodFilters.promo = opts.promo;
    if (opts.kits !== undefined) prodFilters.kits = opts.kits;
    if (opts.cat !== undefined) prodFilters.cat = opts.cat;
    if (opts.brand !== undefined) prodFilters.brand = opts.brand;
    if (opts.q !== undefined) prodFilters.q = opts.q;
    if (opts.page !== undefined) prodFilters.page = opts.page;
    renderProductsPage();
  } else if (route === 'produto') {
    currentPdpId = opts.id;
    renderProductDetailPage(opts.id);
  } else if (route === 'carrinho') {
    renderFullCartPage();
  } else if (route === 'politicas') {
    renderPoliciesPage();
  } else if (route === 'como-comprar') {
    renderHowToBuyPage();
  } else if (route === 'encomenda') {
    renderEncomendaPage(opts.prefill || '');
  } else if (route === 'favoritos') {
    renderFavoritesPage();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function getFilteredProductsList() {
  let list = [...STORE.products];
  if (prodFilters.promo) list = list.filter(p => (p.categories || []).includes('promocoes') || getDiscountPct(p) > 0);
  if (prodFilters.kits) list = list.filter(p => (p.categories || []).includes('kits'));
  if (prodFilters.cat && prodFilters.cat !== 'all') list = list.filter(p => (p.categories || []).includes(prodFilters.cat));
  if (prodFilters.brand && prodFilters.brand !== 'all') list = list.filter(p => p.brand.toLowerCase() === prodFilters.brand.toLowerCase());
  if (prodFilters.q) {
    const q = prodFilters.q.toLowerCase();
    list = list.filter(p => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q));
  }
  if (prodFilters.sort === 'price-asc') list.sort((a, b) => a.pixPrice - b.pixPrice);
  else if (prodFilters.sort === 'price-desc') list.sort((a, b) => b.pixPrice - a.pixPrice);
  else if (prodFilters.sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
  else if (prodFilters.sort === 'newest') list.sort((a, b) => (b.categories.includes('novidades') ? 1 : 0) - (a.categories.includes('novidades') ? 1 : 0));
  return list;
}

function renderProductsPage() {
  const spa = document.getElementById('spaView');
  const all = STORE.products;
  const promoCnt = all.filter(p => p.categories.includes('promocoes') || getDiscountPct(p) > 0).length;
  const kitCnt = all.filter(p => p.categories.includes('kits')).length;
  const catOptions = [
    ['all', 'Todas'], ['promocoes', 'Promoções'], ['kits', 'Kits'], ['miniaturas', 'Miniaturas'], ['feminino', 'Feminino'], ['masculino', 'Masculino'], ['arabes', 'Árabes'], ['nicho', 'Nicho'], ['skincare', 'Skincare'], ['cabelos', 'Cabelos']
  ];
  const brands = Array.from(new Set(all.map(p => p.brand))).sort();
  const filtered = getFilteredProductsList();
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  if (prodFilters.page > totalPages) prodFilters.page = 1;
  const startIdx = (prodFilters.page - 1) * PER_PAGE;
  const pageItems = filtered.slice(startIdx, startIdx + PER_PAGE);

  const chips = [];
  if (prodFilters.promo) chips.push(`<button type="button" class="filter-chip" data-clear-chip="promo">Promoções ×</button>`);
  if (prodFilters.kits) chips.push(`<button type="button" class="filter-chip" data-clear-chip="kits">Kits & Combos ×</button>`);
  if (prodFilters.cat !== 'all') chips.push(`<button type="button" class="filter-chip" data-clear-chip="cat">${prodFilters.cat} ×</button>`);
  if (prodFilters.brand !== 'all') chips.push(`<button type="button" class="filter-chip" data-clear-chip="brand">${prodFilters.brand} ×</button>`);

  spa.innerHTML = `
    <div class="container">
      <button type="button" class="spa-back-link" data-route="home">← Voltar para Início</button>
      <h1 class="spa-page-title">Produtos</h1>
      <p class="spa-page-sub">Explore nossa linha completa de perfumes importados, árabes, skincare e Marca Própria.</p>

      <div class="catalog-page-layout">
        <aside class="filters-card" id="filtersSidebar">
          <div class="filters-title">
            <span>Filtros</span>
            <button type="button" class="filter-clear-link" id="clearAllFiltersBtn">Limpar</button>
          </div>
          <button type="button" class="filter-toggle-btn ${prodFilters.promo ? 'active' : ''}" id="fltPromoBtn">
            <span>Apenas Promoções</span><span>${promoCnt}</span>
          </button>
          <button type="button" class="filter-toggle-btn ${prodFilters.kits ? 'active' : ''}" id="fltKitsBtn">
            <span>Apenas Kits & Combos</span><span>${kitCnt}</span>
          </button>
          <div class="filter-section-label">Categorias</div>
          <div class="filter-cat-list">
            ${catOptions.map(([k, lbl]) => {
              const cnt = k === 'all' ? all.length : all.filter(p => p.categories.includes(k)).length;
              return `<button type="button" class="filter-cat-btn ${prodFilters.cat === k ? 'active' : ''}" data-flt-cat="${k}"><span>${lbl}</span><span>${cnt}</span></button>`;
            }).join('')}
          </div>
          <div class="filter-section-label">Marcas</div>
          <div class="filter-brands-wrap">
            <button type="button" class="filter-brand-pill ${prodFilters.brand === 'all' ? 'active' : ''}" data-flt-brand="all">Todas</button>
            ${brands.map(b => `<button type="button" class="filter-brand-pill ${prodFilters.brand.toLowerCase() === b.toLowerCase() ? 'active' : ''}" data-flt-brand="${b}">${b}</button>`).join('')}
          </div>
        </aside>

        <div>
          <div class="catalog-toolbar">
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <button type="button" class="mobile-filters-btn" id="toggleMobileFilters">☰ Filtros</button>
              <span class="catalog-range">${filtered.length ? `${startIdx + 1} – ${Math.min(startIdx + PER_PAGE, filtered.length)} de ${filtered.length} produtos` : '0 produtos encontrados'}</span>
            </div>
            <select class="catalog-sort" id="catalogSortSelect" aria-label="Ordenar produtos">
              <option value="default" ${prodFilters.sort === 'default' ? 'selected' : ''}>Relevância</option>
              <option value="newest" ${prodFilters.sort === 'newest' ? 'selected' : ''}>Novidades / Mais Recentes</option>
              <option value="price-asc" ${prodFilters.sort === 'price-asc' ? 'selected' : ''}>Menor Preço</option>
              <option value="price-desc" ${prodFilters.sort === 'price-desc' ? 'selected' : ''}>Maior Preço</option>
              <option value="name" ${prodFilters.sort === 'name' ? 'selected' : ''}>Nome (A-Z)</option>
            </select>
          </div>
          ${chips.length ? `<div class="chips-row">${chips.join('')}</div>` : ''}
          ${pageItems.length ? `<div class="product-grid" style="grid-template-columns:repeat(3,minmax(0,1fr));">${pageItems.map(renderCard).join('')}</div>` : `<div class="cart-page-card" style="text-align:center;padding:40px;"><strong>Nenhum produto encontrado.</strong><p style="font-size:13px;color:#6B7280;margin:6px 0 14px;">Tente limpar os filtros para ver todo o catálogo.</p><button type="button" class="btn-black-solid" id="emptyResetFilters">Ver todos</button><div style="margin-top:12px;"><button type="button" class="search-enc-btn" data-enc-prefill="${String(prodFilters.q || '').replace(/"/g, '&quot;')}">Não achou? Faça uma encomenda →</button></div></div>`}
          ${totalPages > 1 ? `
            <div class="pagination-bar">
              <button type="button" class="page-btn" data-pg="${prodFilters.page - 1}" ${prodFilters.page <= 1 ? 'disabled' : ''}>Anterior</button>
              ${Array.from({ length: totalPages }, (_, i) => i + 1).map(n => `<button type="button" class="page-btn ${n === prodFilters.page ? 'active' : ''}" data-pg="${n}">${n}</button>`).join('')}
              <button type="button" class="page-btn" data-pg="${prodFilters.page + 1}" ${prodFilters.page >= totalPages ? 'disabled' : ''}>Próxima</button>
            </div>
          ` : ''}
        </div>
      </div>
    </div>
  `;

  document.getElementById('clearAllFiltersBtn').addEventListener('click', () => navigateTo('produtos', { reset: true }));
  const er = document.getElementById('emptyResetFilters'); if (er) er.addEventListener('click', () => navigateTo('produtos', { reset: true }));
  document.getElementById('fltPromoBtn').addEventListener('click', () => { prodFilters.promo = !prodFilters.promo; prodFilters.page = 1; renderProductsPage(); });
  document.getElementById('fltKitsBtn').addEventListener('click', () => { prodFilters.kits = !prodFilters.kits; prodFilters.page = 1; renderProductsPage(); });
  document.getElementById('catalogSortSelect').addEventListener('change', (e) => { prodFilters.sort = e.target.value; prodFilters.page = 1; renderProductsPage(); });
  document.getElementById('toggleMobileFilters').addEventListener('click', () => document.getElementById('filtersSidebar').classList.toggle('open'));
  spa.querySelectorAll('[data-flt-cat]').forEach(b => b.addEventListener('click', () => { prodFilters.cat = b.dataset.fltCat; prodFilters.page = 1; renderProductsPage(); }));
  spa.querySelectorAll('[data-flt-brand]').forEach(b => b.addEventListener('click', () => { prodFilters.brand = b.dataset.fltBrand; prodFilters.page = 1; renderProductsPage(); }));
  spa.querySelectorAll('[data-pg]').forEach(b => b.addEventListener('click', () => { const pg = Number(b.dataset.pg); if (pg >= 1 && pg <= totalPages) { prodFilters.page = pg; renderProductsPage(); window.scrollTo({ top: 0, behavior: 'smooth' }); } }));
  spa.querySelectorAll('[data-clear-chip]').forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.clearChip;
    if (k === 'promo') prodFilters.promo = false;
    if (k === 'kits') prodFilters.kits = false;
    if (k === 'cat') prodFilters.cat = 'all';
    if (k === 'brand') prodFilters.brand = 'all';
    prodFilters.page = 1; renderProductsPage();
  }));
}

function renderProductDetailPage(id) {
  const p = STORE.products.find(x => x.id === id);
  if (!p) return navigateTo('produtos', { reset: true });
  const sizes = (p.sizes && p.sizes.length) ? p.sizes : [{ label: 'Único', mult: 1 }];
  let szIdx = Math.max(0, sizes.findIndex(s => s.mult === 1));
  let qty = 1;
  if (typeof trackProductEvent === 'function') trackProductEvent(p.id, 'views', 1);
  const related = STORE.products.filter(x => x.id !== p.id).slice(0, 8);
  const spa = document.getElementById('spaView');

  const draw = () => {
    const sz = sizes[szIdx];
    const base = p.pixPrice * sz.mult;
    const unitFinal = base;
    const totalVal = unitFinal * qty;
    spa.innerHTML = `
      <div class="container">
        <button type="button" class="spa-back-link" data-route="produtos">← Voltar para Produtos</button>
        <div class="pdp-card">
          <div class="pdp-img-col">
            <div class="pdp-img-box">
              <span class="pdp-orig-badge">Original &amp; Importado</span>
              <img src="${p.img}" alt="${p.name}" id="pdpMainImg" />
            </div>
            ${(Array.isArray(p.images) && p.images.length > 1) ? `<div class="pdp-thumbs">${p.images.slice(0, 5).map((src, i) => `<button type="button" class="pdp-thumb ${i === 0 ? 'active' : ''}" data-pdp-thumb="${accEsc(src)}"><img src="${src}" alt="Foto ${i + 1}" /></button>`).join('')}</div>` : ''}
          </div>
          <div>
            <div class="pdp-meta-row">
              <span class="pdm-brand" style="margin:0;">${p.brand}</span>
              ${(() => {
  const st = getProductStock(p);
  if (st <= 0) return '<span class="pdp-stock-pill pdp-stock-pill--zero">● Esgotado</span>';
  if (st <= (p.minStock != null ? Number(p.minStock) : 4)) return `<span class="pdp-stock-pill pdp-stock-pill--low">● Restam ${st} un.</span>`;
  return `<span class="pdp-stock-pill">● Em estoque</span>`;
})()}
              <span style="font-size:12px;color:#6B7280;font-weight:700;">★ ${(p.rating || 4.9).toFixed(1)}</span>
            </div>
            <h1 class="pdm-title" style="font-size:26px;">${p.name}</h1>
            <p class="pdm-desc">${p.description || ''}</p>
            ${sizes.length > 1 ? `<div class="pdm-notes-label">Volume / Versão</div><div class="pdm-sizes">${sizes.map((s, i) => `<button type="button" class="size-btn ${i === szIdx ? 'active' : ''}" data-pdp-sz="${i}">${s.label}</button>`).join('')}</div>` : ''}
            <div class="pdm-notes-label">Preço</div>
            <div class="pdp-tier-grid pdp-tier-grid--2">
              <div class="pdp-tier-card active">
                <div class="pdp-tier-name">Varejo</div><div class="pdp-tier-range">Preço por unidade</div>
                <div class="pdp-tier-brl">${fmtUSD(base)}</div><div class="pdp-tier-usd">${fmtBRL(base)}</div>
              </div>
              <a class="pdp-tier-card pdp-tier-card--wholesale" href="${waUrl(`Olá! Quero comprar no *atacado* (a partir de 12 peças): *${p.name}*. Pode me passar o preço?`)}" target="_blank" rel="noopener">
                <div class="pdp-tier-name">Atacado</div><div class="pdp-tier-range">A partir de 12 peças</div>
                <div class="pdp-tier-brl pdp-tier-consult">Preço a consultar</div><div class="pdp-tier-usd">Chamar no WhatsApp →</div>
              </a>
            </div>
            <div class="pdp-total-line">
              <div><div style="font-size:11px;font-weight:700;color:#6B7280;text-transform:uppercase;">Total (${qty} un.)</div></div>
              <div style="text-align:right;"><div style="font-size:23px;font-weight:800;">${fmtUSD(totalVal)}</div><div style="font-size:12px;color:#6B7280;font-weight:600;">${fmtBRL(totalVal)}</div></div>
            </div>
            <div class="pdm-qty-row" style="margin-bottom:10px;flex-wrap:wrap;">
              <div class="qty-control"><button type="button" class="qty-btn" id="pdpDec">−</button><span class="qty-val">${qty}</span><button type="button" class="qty-btn" id="pdpInc">+</button></div>
              ${getProductStock(p) <= 0 ? `<button type="button" class="btn-gold-solid" style="flex:1;height:44px;" data-waitlist-id="${p.id}">🔔 Avise-me quando chegar</button><button type="button" id="pdpAddOnly" hidden></button>` : `<button type="button" class="btn-black-solid" style="flex:1;height:44px;" id="pdpAddOnly">Adicionar ao Carrinho</button>`}
              <button type="button" class="btn-gold-solid" style="flex:1;height:44px;" id="pdpBuyNow" ${getProductStock(p) <= 0 ? 'disabled' : ''}>Comprar Agora</button>
            </div>
            <a href="${waUrl(`Olha esse produto na ${STORE.settings.storeName}: *${p.name}* (${fmtBRL(base)} / ${fmtUSD(base)}) — https://importuai.github.io/`)}" target="_blank" rel="noopener" style="font-size:12.5px;font-weight:700;color:var(--gold-deep);display:inline-flex;align-items:center;gap:6px;">Compartilhar no WhatsApp →</a>
            <div class="pdp-info-grid">
              <div class="pdp-info-box"><strong>Retirada em Ciudad del Este</strong>${STORE.settings.hours}</div>
              <div class="pdp-info-box"><strong>PIX ou Dólar USDT</strong>Reais ou rede TRC-20</div>
              <button type="button" class="pdp-info-box" style="text-align:left;" data-route="politicas"><strong>Original e lacrado</strong>Ver políticas da loja →</button>
              <div class="pdp-info-box"><strong>Não enviamos ao Brasil</strong>Operamos exclusivamente no Paraguay</div>
            </div>
          </div>
        </div>
        ${renderFragranticaCard(p)}
        <div class="section-header"><div><span class="eyebrow">Sugestões</span><h2 class="section-title">Você também pode gostar</h2></div></div>
        <div class="product-grid">${related.map(renderCard).join('')}</div>
      </div>
      <div class="pdp-sticky-bar" aria-label="Compra rápida">
        <div class="pdp-sticky-price">
          <strong>${fmtUSD(totalVal)}</strong>
          <span>${fmtBRL(totalVal)}</span>
        </div>
        <button type="button" class="btn-black-solid" id="pdpStickyAdd" ${getProductStock(p) <= 0 ? 'disabled' : ''}>${getProductStock(p) <= 0 ? 'Esgotado' : '+ Carrinho'}</button>
        <button type="button" class="btn-gold-solid" id="pdpStickyBuy" ${getProductStock(p) <= 0 ? 'disabled' : ''}>Comprar Agora</button>
      </div>
    `;
    spa.querySelectorAll('[data-pdp-sz]').forEach(b => b.addEventListener('click', () => { szIdx = Number(b.dataset.pdpSz); draw(); }));
    spa.querySelectorAll('[data-pdp-thumb]').forEach(b => b.addEventListener('click', () => {
      const main = document.getElementById('pdpMainImg');
      if (main) main.src = b.dataset.pdpThumb;
      spa.querySelectorAll('[data-pdp-thumb]').forEach(x => x.classList.toggle('active', x === b));
    }));
    document.getElementById('pdpDec').addEventListener('click', () => { if (qty > 1) { qty--; draw(); } });
    document.getElementById('pdpInc').addEventListener('click', () => {
      const av = getProductStock(p);
      if (qty >= av) { showToast(`Estoque máximo disponível: ${av} un.`); return; }
      qty++; draw();
    });
    document.getElementById('pdpAddOnly').addEventListener('click', () => addToCart(p.id, sz.label, qty));
    document.getElementById('pdpBuyNow').addEventListener('click', () => { addToCart(p.id, sz.label, qty, false); openCheckoutModal(); });
    document.getElementById('pdpStickyAdd')?.addEventListener('click', () => addToCart(p.id, sz.label, qty));
    document.getElementById('pdpStickyBuy')?.addEventListener('click', () => { addToCart(p.id, sz.label, qty, false); openCheckoutModal(); });
  };
  draw();
}

function renderFullCartPage() {
  const spa = document.getElementById('spaView');
  if (!cart.length) {
    spa.innerHTML = `<div class="container"><div class="cart-page-card" style="text-align:center;padding:64px 20px;">
      <h1 style="font-size:26px;font-weight:800;margin-bottom:8px;">Seu carrinho está vazio</h1>
      <p style="font-size:14px;color:#6B7280;margin-bottom:20px;">Navegue pelo catálogo e adicione seus perfumes e cosméticos.</p>
      <button type="button" class="btn-gold-solid" style="padding:0 26px;" data-route="produtos">Ver Produtos →</button>
    </div></div>`;
    return;
  }
  const { subtotal, tierDiscount, total } = getCartTotals();
  const upsell = STORE.products.filter(p => !cart.some(i => i.id === p.id)).slice(0, 4);

  spa.innerHTML = `
    <div class="container">
      <button type="button" class="spa-back-link" data-route="produtos">← Continuar comprando</button>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:18px;">
        <div><h1 class="spa-page-title">Meu Carrinho</h1><p class="spa-page-sub" style="margin:0;">Revise os itens antes de finalizar.</p></div>
        <button type="button" class="clear-cart-red" id="clearFullCartBtn">Limpar</button>
      </div>
      <div class="cart-page-layout">
        <div>
          <div class="cart-page-card" style="margin-bottom:24px;">
            ${cart.map(item => `
              <div class="cart-item" style="margin-bottom:12px;">
                <img src="${item.img}" alt="${item.name}" />
                <div>
                  <div class="cart-item-title">${item.name}</div>
                  <div class="cart-item-meta">${item.brand} • ${item.size} </div>
                  <div class="cart-item-price">${fmtUSD(item.price * item.qty)} <span style="font-size:11.5px;color:#6B7280;font-weight:600;">${fmtBRL(item.price * item.qty)}</span></div>
                  <div class="cart-item-qty">
                    <button type="button" data-cart-dec="${item.key}">−</button><span>${item.qty}</span><button type="button" data-cart-inc="${item.key}">+</button>
                  </div>
                </div>
                <button type="button" class="cart-remove" data-cart-rem="${item.key}">✕</button>
              </div>
            `).join('')}
          </div>
          <h2 style="font-size:20px;font-weight:800;color:#fff;margin-bottom:14px;">Aproveite e leve junto</h2>
          <div class="product-grid">${upsell.map(renderCard).join('')}</div>
        </div>
        <div class="cart-summary-card">
          <h2 style="font-size:18px;font-weight:800;margin-bottom:14px;">Resumo</h2>
          <div class="cart-summary-line"><span>Subtotal (${cart.reduce((a,i)=>a+i.qty,0)} itens)</span><span>${fmtBRL(subtotal)}</span></div>
          ${tierDiscount > 0 ? `<div class="cart-summary-line" style="color:var(--gold-deep);font-weight:700;"><span>Desconto</span><span>-${fmtBRL(tierDiscount)}</span></div>` : ''}
          <div class="cart-summary-line"><span>Retirada CDE</span><span style="font-weight:700;">Grátis</span></div>
          <div class="cart-summary-total"><span>TOTAL</span><span>${fmtUSD(total)}</span></div>
          <div class="cart-summary-line" style="margin-top:-8px;margin-bottom:14px;"><span>Em reais</span><span>${fmtBRL(total)}</span></div>
          ${cart.reduce((a, i) => a + i.qty, 0) >= 12 ? `<div class="wholesale-note" style="margin-bottom:12px;">📦 Levando <strong>12 peças ou mais</strong>? Preço de <strong>atacado</strong> a consultar. <a href="${waUrl('Olá! Quero comprar no *atacado* (a partir de 12 peças). Pode me passar os preços?')}" target="_blank" rel="noopener">Consultar →</a></div>` : ''}
          <button type="button" class="btn-gold-solid" style="width:100%;" id="fullCartCheckoutBtn">Finalizar Pedido →</button>
        </div>
      </div>
    </div>
  `;
  document.getElementById('clearFullCartBtn').addEventListener('click', () => { cart = []; updateCartUI(); renderFullCartPage(); showToast('Carrinho esvaziado.'); });
  document.getElementById('fullCartCheckoutBtn').addEventListener('click', openCheckoutModal);
}

function renderPoliciesPage() {
  document.getElementById('spaView').innerHTML = `
    <div class="container">
      <button type="button" class="spa-back-link" data-route="home">← Voltar para Início</button>
      <h1 class="spa-page-title">Políticas da Loja</h1>
      <p class="spa-page-sub">Leia com atenção antes de finalizar sua compra.</p>
      <div class="policy-grid">
        <div class="policy-card"><span class="policy-num">01</span><h3>Trocas e devoluções</h3><p>Não fazemos trocas ou devoluções após a retirada. Confira todos os produtos e lacres no balcão antes de finalizar seu atendimento.</p></div>
        <div class="policy-card"><span class="policy-num">02</span><h3>Retirada</h3><p>Operamos exclusivamente em <strong>Ciudad del Este, Paraguai</strong> (não fazemos envios para o Brasil). Retirada de <strong>${STORE.settings.hours}</strong> apresentando o print do número do pedido.</p></div>
        <div class="policy-card"><span class="policy-num">03</span><h3>Imagens</h3><p>As fotos exibidas no catálogo são meramente ilustrativas. Embalagens podem variar conforme o lote oficial do fabricante.</p></div>
        <div class="policy-card"><span class="policy-num">04</span><h3>Estoque</h3><p>Todos os produtos estão sujeitos à disponibilidade e confirmação de estoque no momento da conferência do comprovante.</p></div>
      </div>
    </div>
  `;
}


function renderHowToBuyPage() {
  const logoSrc = (document.querySelector('.brand-logo-img') || {}).src || 'assets/logo_importuai_white.png';
  document.getElementById('spaView').innerHTML = `
    <div class="container como-page-wrap">
      <div class="how-breadcrumb" style="color:rgba(255,255,255,0.62);margin-bottom:10px;">
        <button type="button" data-route="home" style="color:rgba(255,255,255,0.78);font-weight:600;">Início</button> &rsaquo; <strong style="color:#fff;">Como comprar</strong>
      </div>
      <span class="eyebrow eyebrow--pill" style="background:var(--gold-tint);color:var(--gold-deep);border:1px solid var(--gold-border);margin-bottom:10px;">✦ Guia Oficial • Import Uai</span>
      <h1 class="spa-page-title" style="margin-bottom:20px;">Como comprar</h1>

      <div class="how-layout">
        <div class="how-main-card">
          <div class="how-step-block">
            <div class="how-step-head"><span class="how-step-num">1</span><h3>Adicione ao carrinho</h3></div>
            <p class="how-step-text">Escolha seus produtos e adicione ao carrinho. Vendemos no <strong>varejo</strong> pelo preço do site. Para <strong>atacado</strong> (a partir de 12 peças), o preço é a consultar no WhatsApp:</p>
            <div class="how-tiers how-tiers--2">
              <div class="how-tier-card"><strong>Varejo</strong><span>1 a 11 peças</span><em>Preço do site</em></div>
              <div class="how-tier-card"><strong>Atacado</strong><span>12+ peças</span><em>Preço a consultar</em></div>
            </div>
          </div>

          <div class="how-step-block">
            <div class="how-step-head"><span class="how-step-num">2</span><h3>Preencha seus dados</h3></div>
            <div class="how-two-col">
              <div class="how-mini-card">
                <strong>Seus dados:</strong> nome, sobrenome, e-mail, WhatsApp e documento (<strong>RUC / CI / CPF</strong>).
                <div class="mock-ui">
                  <div style="font-weight:800;font-size:11px;margin-bottom:4px;">1 Dados do Comprador</div>
                  <div class="mock-ui-field">Nome * — Maria Exemplo</div>
                  <div class="mock-ui-field">WhatsApp * — +595 0981 000000</div>
                  <div class="mock-ui-field">Documento (RUC / CI / CPF) * — 1234567</div>
                </div>
              </div>
              <div class="how-mini-card">
                <strong>Pagamento:</strong> escolha <strong>PIX (Reais)</strong> ou <strong>Dólar USDT (TRC-20)</strong> e toque em <strong>Continuar para Pagamento</strong>.
                <div class="mock-ui">
                  <div style="font-size:10.5px;color:#6B7280;">Total a pagar:</div>
                  <div style="font-size:16px;font-weight:800;color:#0B0B0D;">R$ 486,00 <span style="font-size:11px;color:#6B7280;font-weight:600;">(US$ 86,02)</span></div>
                  <span class="mock-ui-btn">Finalizar pedido</span>
                </div>
              </div>
            </div>
          </div>

          <div class="how-step-block">
            <div class="how-step-head"><span class="how-step-num">3</span><h3>Pague e envie o comprovante</h3></div>
            <div class="how-two-col">
              <div class="how-mini-card">
                <strong>Pague:</strong> copie o código PIX ou endereço USDT e cole no app do seu banco (em <strong>Dólar</strong>, pague direto na retirada).
                <div class="mock-ui">
                  <div style="font-weight:800;font-size:11px;">1 Pagar com PIX / USDT</div>
                  <span class="mock-ui-btn">Copiar Código PIX (Copia e Cola)</span>
                </div>
              </div>
              <div class="how-mini-card">
                <strong>Volte ao site:</strong> anexe o comprovante e toque em enviar.
                <div class="mock-ui">
                  <div style="font-weight:800;font-size:11px;">2 Anexar Comprovante <span class="required-pill">OBRIGATÓRIO</span></div>
                  <div class="mock-ui-drop">Foto (JPEG/PNG) ou PDF</div>
                  <span class="mock-ui-btn">Confirmar e Enviar Comprovante</span>
                </div>
              </div>
            </div>
            <div class="how-callout">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
              <div><strong>Sem comprovante enviado (PIX/USDT), o pedido não é criado.</strong> Conferimos em até 1 hora, de segunda a sábado, das <strong>05:00 às 15:00</strong>.</div>
            </div>
          </div>

          <div class="how-step-block">
            <div class="how-step-head"><span class="how-step-num">✓</span><h3>Pronto! Agora é só retirar</h3></div>
            <p class="how-step-text"><strong>Tire um print da tela com o número do pedido.</strong> Com o pagamento aprovado, é só mostrar esse print na retirada, em Ciudad del Este.</p>
            <div class="how-mock-receipt">
              <div class="how-mock-receipt-head"><span>IMPORT UAI</span><span>COMPROVANTE DE COMPRA</span></div>
              <div class="how-mock-receipt-body">
                <div style="background:var(--gold-tint);border:1px solid var(--gold-border);border-radius:10px;padding:8px 12px;text-align:center;font-family:monospace;font-size:15px;font-weight:800;color:#0B0B0D;margin-bottom:8px;">PEDIDO #IU-2026-1234</div>
                <div><strong>CLIENTE:</strong> Maria Exemplo</div>
                <div>2× Perfume Importado 100ml</div>
                <div style="display:flex;justify-content:space-between;border-top:1px solid #EFEFF1;margin-top:8px;padding-top:8px;">
                  <span>Total: <strong>US$ 86,02</strong> (R$ 486,00)</span>
                  <span style="background:#DCFCE7;color:#166534;padding:2px 8px;border-radius:99px;font-size:10px;font-weight:800;">Enviado</span>
                </div>
                <div style="font-size:11px;color:#6B7280;margin-top:6px;">Retirada: Ciudad del Este, PY • ${STORE.settings.hours}</div>
              </div>
            </div>
            <div class="how-callout">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
              <div><strong>Não precisa pedir nota no WhatsApp.</strong> O print com o número do pedido já basta para retirar.</div>
            </div>
            <p class="how-step-text" style="margin-top:12px;"><strong>Confira os produtos na hora da retirada.</strong> Não fazemos trocas ou devoluções depois.</p>
            <button type="button" class="btn-gold-solid" style="padding:0 24px;" data-route="produtos">Ver catálogo de produtos →</button>
          </div>
        </div>

        <aside class="how-sidebar">
          <div class="how-sidebar-dark">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;position:relative;z-index:2;">
              <img src="${logoSrc}" alt="Import Uai" style="height:26px;width:auto;" />
              <span class="how-orig-badge">100% ORIGINAL</span>
            </div>
            <h3 style="font-size:19px;font-weight:800;margin-bottom:6px;position:relative;z-index:2;">Retirada Presencial</h3>
            <p style="font-size:12.5px;color:rgba(255,255,255,0.72);line-height:1.45;position:relative;z-index:2;">Procedência garantida, produtos lacrados e entrega direta no balcão.</p>
          </div>
          <div class="how-sidebar-list">
            <div class="how-rule-item">
              <span class="how-rule-icon how-rule-icon--warn"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg></span>
              <div><strong>Não fazemos envios para o Brasil</strong>Operamos exclusivamente no Paraguay.</div>
            </div>
            <div class="how-rule-item">
              <span class="how-rule-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></span>
              <div><strong>Horário de Atendimento</strong>Segunda a Sábado: 05:00 às 15:00</div>
            </div>
            <div class="how-rule-item">
              <span class="how-rule-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg></span>
              <div><strong>Formas de Pagamento</strong>PIX ou Dólar USDT (TRC-20).</div>
            </div>
            <div class="how-rule-item">
              <span class="how-rule-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z"/></svg></span>
              <div><strong>Conferência na Entrega</strong>Inspeção obrigatória na hora da retirada.</div>
            </div>
            <button type="button" class="btn-black-solid" style="width:100%;margin-top:6px;" data-route="produtos">Ir para o Catálogo →</button>
          </div>
        </aside>
      </div>
    </div>
  `;
}

/* ============================================
   v31 — ENCOMENDAS (cliente) + CONTABILIDADE (contador)
   ============================================ */
const ENC_KEY = 'importuai_encomendas_v1';
const EXP_KEY = 'importuai_despesas_v1';
let ENCOMENDAS = loadJSON(ENC_KEY, []);
let DESPESAS = loadJSON(EXP_KEY, []);
let encStatusFilter = 'all';
let encSearch = '';
let accRange = null;

function saveEncomendas() { try { saveJSON(ENC_KEY, ENCOMENDAS); } catch (_) { showToast('Memória cheia: exporte e limpe registros antigos.'); } }
function saveDespesas() { try { saveJSON(EXP_KEY, DESPESAS); } catch (_) { showToast('Memória cheia: exporte e limpe registros antigos.'); } }
function accEsc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function genEncCode() { return `#EN-${String(Date.now()).slice(-6)}${Math.floor(Math.random() * 10)}`; }
const ENC_STATUS = {
  nova: { lbl: 'Nova', cls: 'nova' },
  buscando: { lbl: 'Procurando', cls: 'buscando' },
  disponivel: { lbl: 'Chegou — avisar', cls: 'disponivel' },
  concluida: { lbl: 'Concluída', cls: 'concluida' },
  cancelada: { lbl: 'Cancelada', cls: 'cancelada' }
};

/* ---------- Cliente: página de encomenda ---------- */
function renderEncomendaPage(prefill = '') {
  const spa = document.getElementById('spaView');
  spa.innerHTML = `
    <div class="container enc-page">
      <button type="button" class="spa-back-link" data-route="home">← Voltar para Início</button>
      <div class="enc-card" id="encCard">
        <span class="enc-eyebrow">✦ Encomendas</span>
        <h1 class="enc-title">Não achou o que procura?</h1>
        <p class="enc-sub">Faça sua encomenda. Nossa equipe procura o produto e te chama no WhatsApp com disponibilidade e preço.</p>
        <form id="encForm" class="enc-form" novalidate>
          <label class="field-label" for="encProduct">Nome do produto *</label>
          <input class="field-input" id="encProduct" maxlength="140" placeholder="Ex: Lattafa Khamrah 100ml" value="${accEsc(prefill)}" autocomplete="off" />
          <label class="field-label" for="encQty">Quantidade *</label>
          <div class="enc-qty">
            <button type="button" id="encQtyDec" aria-label="Diminuir">−</button>
            <input class="field-input" id="encQty" type="number" inputmode="numeric" min="1" step="1" value="1" />
            <button type="button" id="encQtyInc" aria-label="Aumentar">+</button>
          </div>
          <label class="field-label" for="encName">Seu nome *</label>
          <input class="field-input" id="encName" maxlength="80" placeholder="Nome e sobrenome" autocomplete="name" />
          <label class="field-label" for="encPhone">WhatsApp *</label>
          <input class="field-input" id="encPhone" type="tel" inputmode="tel" maxlength="25" placeholder="+595 9xx xxx xxx ou +55 ..." autocomplete="tel" />
          <div class="enc-err" id="encErr" role="alert"></div>
          <button type="submit" class="btn-gold-solid enc-submit">Enviar encomenda →</button>
          <p class="enc-note">Retirada em Ciudad del Este, PY • ${accEsc(STORE.settings.hours || 'Seg – Sáb: 05:00 às 15:00')}</p>
        </form>
      </div>
    </div>`;
  const qtyEl = document.getElementById('encQty');
  document.getElementById('encQtyDec').addEventListener('click', () => { qtyEl.value = Math.max(1, (parseInt(qtyEl.value, 10) || 1) - 1); });
  document.getElementById('encQtyInc').addEventListener('click', () => { qtyEl.value = Math.min(999, (parseInt(qtyEl.value, 10) || 0) + 1); });
  document.getElementById('encForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const product = document.getElementById('encProduct').value.trim();
    const qty = Math.max(1, parseInt(qtyEl.value, 10) || 0);
    const name = document.getElementById('encName').value.trim();
    const phone = document.getElementById('encPhone').value.trim();
    const errEl = document.getElementById('encErr');
    const digits = phone.replace(/\D/g, '');
    if (!product) { errEl.textContent = 'Informe o nome do produto.'; return; }
    if (!(parseInt(qtyEl.value, 10) >= 1)) { errEl.textContent = 'Informe a quantidade.'; return; }
    if (name.length < 2) { errEl.textContent = 'Informe seu nome.'; return; }
    if (digits.length < 8) { errEl.textContent = 'Informe um WhatsApp válido.'; return; }
    errEl.textContent = '';
    const enc = {
      code: genEncCode(),
      createdAt: new Date().toISOString(),
      date: new Date().toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      product, qty, name, phone,
      status: 'nova',
      source: 'Site',
      log: [{ at: nowStamp(), by: 'Site', msg: 'Encomenda criada pelo cliente' }]
    };
    ENCOMENDAS.unshift(enc);
    saveEncomendas();
    const waText = [
      `Olá, *${STORE.settings.storeName}*! Quero fazer uma encomenda (*${enc.code}*):`,
      `• Produto: ${product}`,
      `• Quantidade: ${qty}`,
      `• Nome: ${name}`,
      `• WhatsApp: ${phone}`
    ].join('\n');
    document.getElementById('encCard').innerHTML = `
      <div class="enc-success">
        <div class="enc-success-icon">✓</div>
        <h2 class="enc-title" style="font-size:22px;">Encomenda registrada!</h2>
        <div class="enc-code">${enc.code}</div>
        <div class="enc-summary">
          <div><span>Produto</span><strong>${accEsc(product)}</strong></div>
          <div><span>Quantidade</span><strong>${qty}</strong></div>
          <div><span>Nome</span><strong>${accEsc(name)}</strong></div>
          <div><span>WhatsApp</span><strong>${accEsc(phone)}</strong></div>
        </div>
        <p class="enc-sub" style="margin-bottom:14px;"><strong>Último passo:</strong> toque no botão abaixo para enviar a encomenda para nossa equipe no WhatsApp.</p>
        <a class="btn-gold-solid enc-submit" href="${waUrl(waText)}" target="_blank" rel="noopener">Enviar no WhatsApp →</a>
        <button type="button" class="btn-black-solid enc-again" id="encAgainBtn">Fazer outra encomenda</button>
      </div>`;
    document.getElementById('encAgainBtn').addEventListener('click', () => renderEncomendaPage());
    showToast(`Encomenda ${enc.code} registrada!`);
  });
}

/* ---------- ADM: Encomendas ---------- */
function renderEncomendasAdm(container) {
  updateAdmOperatorBadge();
  const counts = { all: ENCOMENDAS.length };
  Object.keys(ENC_STATUS).forEach(k => { counts[k] = ENCOMENDAS.filter(e => e.status === k).length; });
  const q = encSearch.trim().toLowerCase();
  const list = ENCOMENDAS.map((e, idx) => ({ e, idx })).filter(({ e }) => {
    if (encStatusFilter !== 'all' && e.status !== encStatusFilter) return false;
    if (!q) return true;
    return [e.code, e.product, e.name, e.phone].some(v => String(v || '').toLowerCase().includes(q));
  });
  const waFor = (e) => {
    const base = `Olá ${e.name}! Aqui é da *${STORE.settings.storeName}* sobre sua encomenda *${e.code}* (${e.qty}x ${e.product}).`;
    if (e.status === 'disponivel') return `${base} Boa notícia: o produto *chegou* e está disponível para retirada em Ciudad del Este, PY (${STORE.settings.hours}).`;
    if (e.status === 'buscando') return `${base} Já estamos procurando com nossos fornecedores e te avisamos assim que tivermos retorno.`;
    if (e.status === 'cancelada') return `${base} Infelizmente não conseguimos esse produto no momento.`;
    return `${base} Recebemos seu pedido!`;
  };
  container.innerHTML = `
    <div class="adm-header">
      <div>
        <h2 class="adm-title">Encomendas (${ENCOMENDAS.length})</h2>
        <p class="adm-sub">Pedidos de produtos que o cliente não encontrou no site. Operando como <strong>${accEsc(opName())}</strong>.</p>
      </div>
      <button type="button" class="acc-exp-btn" id="encExportBtn">📊 Baixar Excel / CSV</button>
    </div>

    <details class="adm-panel enc-add-panel">
      <summary><strong>＋ Registrar encomenda recebida pelo WhatsApp / balcão</strong></summary>
      <form id="encAdmForm" class="enc-adm-form">
        <div><label class="field-label">Nome do produto *</label><input class="field-input" id="eaProduct" required /></div>
        <div><label class="field-label">Quantidade *</label><input class="field-input" id="eaQty" type="number" min="1" value="1" required /></div>
        <div><label class="field-label">Nome do cliente *</label><input class="field-input" id="eaName" required /></div>
        <div><label class="field-label">WhatsApp *</label><input class="field-input" id="eaPhone" type="tel" required /></div>
        <button type="submit" class="btn-gold-solid" style="grid-column:1/-1;">Salvar encomenda</button>
      </form>
    </details>

    <div class="ord-stage-tabs">
      <button type="button" class="ord-stage-tab ${encStatusFilter === 'all' ? 'active' : ''}" data-enc-filter="all">Todas <span class="ord-stage-count">${counts.all}</span></button>
      ${Object.entries(ENC_STATUS).map(([k, v]) => `<button type="button" class="ord-stage-tab ${encStatusFilter === k ? 'active' : ''}" data-enc-filter="${k}">${v.lbl} <span class="ord-stage-count">${counts[k]}</span></button>`).join('')}
    </div>
    <div class="ord-toolbar">
      <input class="field-input ord-search" id="encSearchInput" value="${accEsc(encSearch)}" placeholder="Buscar por #EN-..., produto, nome ou WhatsApp..." />
    </div>

    ${list.length ? list.map(({ e, idx }) => `
      <div class="enc-adm-card enc-adm-card--${(ENC_STATUS[e.status] || ENC_STATUS.nova).cls}">
        <div class="enc-adm-top">
          <div>
            <div class="enc-adm-code">${accEsc(e.code)} <span class="enc-badge enc-badge--${(ENC_STATUS[e.status] || ENC_STATUS.nova).cls}">${(ENC_STATUS[e.status] || ENC_STATUS.nova).lbl}</span></div>
            <div class="enc-adm-date">${accEsc(e.date)} • via ${accEsc(e.source || 'Site')}</div>
          </div>
          <select class="field-select enc-status-sel" data-enc-status="${idx}" aria-label="Status da encomenda">
            ${Object.entries(ENC_STATUS).map(([k, v]) => `<option value="${k}" ${e.status === k ? 'selected' : ''}>${v.lbl}</option>`).join('')}
          </select>
        </div>
        <div class="enc-adm-grid">
          <div><span>Produto</span><strong>${accEsc(e.product)}</strong></div>
          <div><span>Qtd.</span><strong>${accEsc(e.qty)}</strong></div>
          <div><span>Cliente</span><strong>${accEsc(e.name)}</strong></div>
          <div><span>WhatsApp</span><strong>${accEsc(e.phone)}</strong></div>
        </div>
        <div class="enc-adm-actions">
          <a class="adm-action-btn enc-wa-btn" href="https://wa.me/${String(e.phone || '').replace(/\D/g, '')}?text=${encodeURIComponent(waFor(e))}" target="_blank" rel="noopener">💬 Chamar cliente</a>
          <button type="button" class="adm-action-btn adm-action-btn--danger" data-enc-del="${idx}">🗑️ Excluir</button>
        </div>
        ${(e.log && e.log.length) ? `<details class="enc-log"><summary>Histórico (${e.log.length})</summary>${e.log.map(l => `<div>${accEsc(l.at)} — <strong>${accEsc(l.by)}</strong>: ${accEsc(l.msg)}</div>`).join('')}</details>` : ''}
      </div>`).join('') : `<div class="adm-panel" style="text-align:center;color:#6B7280;">Nenhuma encomenda nesta etapa/busca.</div>`}
  `;
  container.querySelectorAll('[data-enc-filter]').forEach(b => b.addEventListener('click', () => { encStatusFilter = b.dataset.encFilter; renderAdmView(); }));
  const si = document.getElementById('encSearchInput');
  si.addEventListener('input', () => { encSearch = si.value; clearTimeout(si._t); si._t = setTimeout(() => { renderAdmView(); const n = document.getElementById('encSearchInput'); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } }, 350); });
  container.querySelectorAll('[data-enc-status]').forEach(sel => sel.addEventListener('change', () => {
    const e = ENCOMENDAS[Number(sel.dataset.encStatus)];
    if (!e) return;
    const old = (ENC_STATUS[e.status] || {}).lbl || e.status;
    e.status = sel.value;
    if (!Array.isArray(e.log)) e.log = [];
    e.log.unshift({ at: nowStamp(), by: opName(), msg: `Status: ${old} → ${ENC_STATUS[sel.value].lbl}` });
    saveEncomendas();
    renderAdmView();
    showToast(`Encomenda ${e.code}: ${ENC_STATUS[sel.value].lbl}`);
  }));
  container.querySelectorAll('[data-enc-del]').forEach(b => b.addEventListener('click', () => {
    const e = ENCOMENDAS[Number(b.dataset.encDel)];
    if (!e || !confirm(`Excluir a encomenda ${e.code}?`)) return;
    ENCOMENDAS.splice(Number(b.dataset.encDel), 1);
    saveEncomendas();
    renderAdmView();
    showToast('Encomenda excluída.');
  }));
  document.getElementById('encAdmForm').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const product = document.getElementById('eaProduct').value.trim();
    const name = document.getElementById('eaName').value.trim();
    const phone = document.getElementById('eaPhone').value.trim();
    const qty = Math.max(1, parseInt(document.getElementById('eaQty').value, 10) || 1);
    if (!product || !name || !phone) return showToast('Preencha todos os campos.');
    ENCOMENDAS.unshift({
      code: genEncCode(), createdAt: new Date().toISOString(),
      date: new Date().toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      product, qty, name, phone, status: 'nova', source: `ADM (${opName()})`,
      log: [{ at: nowStamp(), by: opName(), msg: 'Encomenda registrada manualmente' }]
    });
    saveEncomendas();
    renderAdmView();
    showToast('Encomenda registrada!');
  });
  document.getElementById('encExportBtn').addEventListener('click', () => {
    const header = ['Código', 'Data', 'Produto', 'Quantidade', 'Cliente', 'WhatsApp', 'Status', 'Origem'];
    const rows = ENCOMENDAS.map(e => [e.code, e.date, e.product, e.qty, e.name, e.phone, (ENC_STATUS[e.status] || {}).lbl || e.status, e.source || 'Site']);
    accDownloadCSV(`importuai-encomendas-${ymd(new Date())}.csv`, header, rows);
  });
}

/* ---------- Contabilidade: helpers ---------- */
function ymd(d) { const z = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`; }
function brDate(s) { const [y, m, d] = String(s).split('-'); return d ? `${d}/${m}/${y}` : s; }
function accPreset(p) {
  const now = new Date();
  let f = new Date(now.getFullYear(), now.getMonth(), 1), t = new Date(now);
  if (p === 'lastmonth') { f = new Date(now.getFullYear(), now.getMonth() - 1, 1); t = new Date(now.getFullYear(), now.getMonth(), 0); }
  else if (p === '30d') { f = new Date(now.getTime() - 29 * 86400000); }
  else if (p === 'year') { f = new Date(now.getFullYear(), 0, 1); }
  else if (p === 'all') { f = new Date(2020, 0, 1); }
  return { preset: p, from: ymd(f), to: ymd(t) };
}
function accInRange(ts) {
  const f = new Date(accRange.from + 'T00:00:00').getTime();
  const t = new Date(accRange.to + 'T23:59:59').getTime();
  return ts >= f && ts <= t;
}
function expTs(e) { const t = new Date((e.date || '') + 'T12:00:00').getTime(); return isNaN(t) ? Date.now() : t; }
function orderRate(o) { return Number(o.usdRate || STORE.settings.usdRate || 5.70); }
function isPaidStage(o) { return ['estoque', 'pronto', 'entregue'].includes(o.stage); }
function itemCost(i) {
  if (typeof i.cost === 'number' && i.cost > 0) return i.cost;
  const p = STORE.products.find(x => x.id === i.id);
  if (!p || !(Number(p.cost) > 0)) return null;
  const sz = (p.sizes || []).find(s => s.label === i.size);
  return Number(p.cost) * (sz ? Number(sz.mult) || 1 : 1);
}
function expBRL(e) { return e.currency === 'USD' ? Number(e.amount || 0) * Number(e.rate || STORE.settings.usdRate || 5.70) : Number(e.amount || 0); }
function num2(v) { return Number(v || 0).toFixed(2).replace('.', ','); }
function accDownloadCSV(filename, header, rows) {
  const esc = (v) => `"${String(v == null ? '' : v).replace(/"/g, '""').replace(/\r?\n/g, ' ')}"`;
  const csv = '\uFEFF' + [header.map(esc).join(';'), ...rows.map(r => r.map(esc).join(';'))].join('\r\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  showToast('Planilha baixada (abre no Excel)!');
}
const EXP_CATS = ['Aluguel', 'Salários / Comissões', 'Fornecedor / Frete', 'Marketing / Anúncios', 'Taxas bancárias / Cripto', 'Impostos e taxas', 'Embalagens', 'Energia / Internet', 'Outros'];

function computeAccounting() {
  ORDERS.forEach(normalizeOrder);
  const ivaRate = Number(STORE.settings.ivaRate == null ? 10 : STORE.settings.ivaRate);
  const ords = ORDERS.filter(o => accInRange(getOrderTimestamp(o)));
  const paid = ords.filter(isPaidStage).sort((a, b) => getOrderTimestamp(a) - getOrderTimestamp(b));
  const waiting = ords.filter(o => o.stage === 'financeiro');
  const refused = ords.filter(o => o.stage === 'pendencia');
  const sum = (arr, f) => arr.reduce((a, x) => a + f(x), 0);
  const gross = sum(paid, o => Number(o.total || 0));
  const grossUsd = sum(paid, o => Number(o.total || 0) / orderRate(o));
  const pixList = paid.filter(o => String(o.payment).includes('PIX'));
  const usdtList = paid.filter(o => String(o.payment).includes('USDT'));
  const pix = sum(pixList, o => Number(o.total || 0));
  const usdtBrl = sum(usdtList, o => Number(o.total || 0));
  const usdtUsd = sum(usdtList, o => Number(o.total || 0) / orderRate(o));
  const iva = ivaRate > 0 ? gross * ivaRate / (100 + ivaRate) : 0;
  const netRevenue = gross - iva;
  let cmv = 0, missingCost = 0, units = 0;
  const byProduct = {};
  const saleLines = [];
  paid.forEach(o => (o.items || []).forEach(i => {
    const qty = Number(i.qty || 0);
    const rev = Number(i.price || 0) * qty;
    const c = itemCost(i);
    units += qty;
    if (c == null) missingCost++; else cmv += c * qty;
    const k = `${i.name} (${i.size || '-'})`;
    if (!byProduct[k]) byProduct[k] = { name: k, qty: 0, rev: 0, cost: 0, noCost: false };
    byProduct[k].qty += qty; byProduct[k].rev += rev;
    if (c == null) byProduct[k].noCost = true; else byProduct[k].cost += c * qty;
    saleLines.push({ o, i, qty, rev, c });
  }));
  const grossProfit = netRevenue - cmv;
  const exps = DESPESAS.filter(e => accInRange(expTs(e))).sort((a, b) => expTs(a) - expTs(b));
  const expTotal = sum(exps, expBRL);
  const expByCat = {};
  exps.forEach(e => { expByCat[e.category || 'Outros'] = (expByCat[e.category || 'Outros'] || 0) + expBRL(e); });
  const result = grossProfit - expTotal;
  const byDay = {};
  paid.forEach(o => {
    const d = ymd(new Date(getOrderTimestamp(o)));
    if (!byDay[d]) byDay[d] = { d, n: 0, pix: 0, usdt: 0, usdtUsd: 0, total: 0 };
    byDay[d].n++; byDay[d].total += Number(o.total || 0);
    if (String(o.payment).includes('USDT')) { byDay[d].usdt += Number(o.total || 0); byDay[d].usdtUsd += Number(o.total || 0) / orderRate(o); }
    else byDay[d].pix += Number(o.total || 0);
  });
  const ledger = [
    ...paid.map(o => ({ ts: getOrderTimestamp(o), type: 'Entrada', docRef: o.code, desc: `Venda — ${o.customer}`, cat: 'Venda de mercadorias', method: o.payment, inBRL: Number(o.total || 0), outBRL: 0, rate: orderRate(o) })),
    ...exps.map(e => ({ ts: expTs(e), type: 'Saída', docRef: e.code, desc: e.desc, cat: e.category, method: e.method, inBRL: 0, outBRL: expBRL(e), rate: Number(e.rate || STORE.settings.usdRate || 5.70) }))
  ].sort((a, b) => a.ts - b.ts);
  let bal = 0; ledger.forEach(l => { bal += l.inBRL - l.outBRL; l.balance = bal; });
  return {
    ivaRate, ords, paid, waiting, refused, gross, grossUsd, pix, pixList, usdtBrl, usdtUsd, usdtList, iva, netRevenue,
    cmv, missingCost, units, grossProfit, exps, expTotal, expByCat, result, byDay: Object.values(byDay).sort((a, b) => a.d.localeCompare(b.d)),
    byProduct: Object.values(byProduct).sort((a, b) => b.rev - a.rev), ledger, saleLines,
    waitingTotal: sum(waiting, o => Number(o.total || 0)), refusedTotal: sum(refused, o => Number(o.total || 0)),
    ticket: paid.length ? gross / paid.length : 0
  };
}

function monthlyClosing() {
  const now = new Date();
  const out = [];
  const saved = accRange;
  for (let k = 11; k >= 0; k--) {
    const f = new Date(now.getFullYear(), now.getMonth() - k, 1);
    const t = new Date(now.getFullYear(), now.getMonth() - k + 1, 0);
    accRange = { preset: 'custom', from: ymd(f), to: ymd(t) };
    const a = computeAccounting();
    if (a.paid.length || a.exps.length) out.push({ lbl: f.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' }), a });
  }
  accRange = saved;
  return out;
}

/* ---------- ADM: Contabilidade ---------- */
function renderAccountingTab(container) {
  updateAdmOperatorBadge();
  if (!accRange) accRange = accPreset('month');
  const A = computeAccounting();
  const rate = Number(STORE.settings.usdRate || 5.70);
  const usd = (brl) => `US$ ${num2(brl / rate)}`;
  const pct = (v) => (A.netRevenue > 0 ? ((v / A.netRevenue) * 100).toFixed(1).replace('.', ',') + '%' : '—');
  const months = monthlyClosing();
  const row = (lbl, val, help, cls = '') => `
    <tr class="${cls}"><td><strong>${lbl}</strong><div class="acc-help">${help}</div></td><td class="acc-num">${fmtBRL(val)}</td><td class="acc-num acc-muted">${usd(val)}</td><td class="acc-num acc-muted">${pct(val)}</td></tr>`;

  container.innerHTML = `
    <div class="adm-header">
      <div>
        <h2 class="adm-title">📒 Contabilidade</h2>
        <p class="adm-sub">Tudo organizado para o contador: vendas, recebimentos, custos, despesas, livro caixa e fechamento mensal — com cada número explicado.</p>
      </div>
    </div>

    <div class="adm-panel acc-range-panel">
      <div class="acc-presets">
        ${[['month', 'Este mês'], ['lastmonth', 'Mês passado'], ['30d', 'Últimos 30 dias'], ['year', 'Este ano'], ['all', 'Tudo']].map(([k, l]) => `<button type="button" class="ord-stage-tab ${accRange.preset === k ? 'active' : ''}" data-acc-preset="${k}">${l}</button>`).join('')}
      </div>
      <div class="acc-range-inputs">
        <label>De <input type="date" class="field-input" id="accFrom" value="${accRange.from}" /></label>
        <label>Até <input type="date" class="field-input" id="accTo" value="${accRange.to}" /></label>
        <label title="Alíquota usada para estimar o IVA incluso no preço">IVA % <input type="number" min="0" max="30" step="0.5" class="field-input acc-iva" id="accIva" value="${A.ivaRate}" /></label>
      </div>
      <div class="acc-export-row acc-export-row--wrap">
        <button type="button" class="acc-exp-btn acc-exp-btn--gold" id="accPdfBtn">🖨️ Relatório do Contador (PDF)</button>
        <button type="button" class="acc-exp-btn" id="accLedgerCsv">📊 Livro Caixa (Excel)</button>
        <button type="button" class="acc-exp-btn" id="accSalesCsv">📊 Vendas por item (Excel)</button>
        <button type="button" class="acc-exp-btn" id="accExpCsv">📊 Despesas (Excel)</button>
        <button type="button" class="acc-exp-btn" id="accJsonBtn">💾 Pacote completo (JSON)</button>
      </div>
    </div>

    ${A.missingCost ? `<div class="acc-alert">⚠️ <strong>${A.missingCost} item(ns) vendido(s) sem custo cadastrado.</strong> O CMV e o lucro ficam incompletos. Cadastre o <strong>Custo unitário</strong> em Produtos → Editar.</div>` : ''}
    ${A.waiting.length ? `<div class="acc-alert acc-alert--info">⏳ <strong>${A.waiting.length} pedido(s) aguardando o Financeiro</strong> (${fmtBRL(A.waitingTotal)}). Só entram na receita depois que o pagamento for confirmado.</div>` : ''}

    <div class="acc-summary-grid">
      <div class="acc-stat acc-stat--dark"><div class="acc-stat-lbl">Receita bruta</div><div class="acc-stat-val">${fmtBRL(A.gross)}</div><div class="acc-stat-sub">${A.paid.length} venda(s) • ${A.units} peça(s)</div></div>
      <div class="acc-stat"><div class="acc-stat-lbl">Lucro bruto</div><div class="acc-stat-val">${fmtBRL(A.grossProfit)}</div><div class="acc-stat-sub">Margem ${pct(A.grossProfit)}</div></div>
      <div class="acc-stat"><div class="acc-stat-lbl">Despesas</div><div class="acc-stat-val">${fmtBRL(A.expTotal)}</div><div class="acc-stat-sub">${A.exps.length} lançamento(s)</div></div>
      <div class="acc-stat ${A.result >= 0 ? 'acc-stat--pos' : 'acc-stat--neg'}"><div class="acc-stat-lbl">Resultado do período</div><div class="acc-stat-val">${fmtBRL(A.result)}</div><div class="acc-stat-sub">${usd(A.result)}</div></div>
    </div>

    <div class="adm-panel">
      <h3 class="acc-h3">1. DRE simplificada <span>(Demonstração do Resultado • ${brDate(accRange.from)} a ${brDate(accRange.to)})</span></h3>
      <div class="adm-table-wrap"><table class="adm-table acc-table">
        <thead><tr><th>Conta</th><th class="acc-num">R$</th><th class="acc-num">US$ (ref.)</th><th class="acc-num">% Rec. líq.</th></tr></thead>
        <tbody>
          ${row('Receita bruta de vendas', A.gross, 'Soma dos pedidos com pagamento <strong>confirmado pelo Financeiro</strong> (etapas Estoque, Balcão e Finalizados), pela data do pedido.')}
          ${row(`(−) IVA incluso estimado (${String(A.ivaRate).replace('.', ',')}%)`, -A.iva, `Imposto embutido no preço: Receita × ${A.ivaRate} ÷ (100 + ${A.ivaRate}). Estimativa — confirme a alíquota/regime com o contador.`)}
          ${row('(=) Receita líquida', A.netRevenue, 'Receita bruta menos o IVA incluso.', 'acc-subtotal')}
          ${row('(−) CMV — Custo das mercadorias vendidas', -A.cmv, 'Custo unitário cadastrado de cada produto × quantidade vendida (valor fixado no momento da venda).')}
          ${row('(=) Lucro bruto', A.grossProfit, 'Quanto sobra das vendas depois de pagar a mercadoria e o imposto.', 'acc-subtotal')}
          ${row('(−) Despesas operacionais', -A.expTotal, 'Lançamentos da seção 5 (aluguel, salários, frete, taxas etc.). Compras de estoque não entram aqui — já estão no CMV.')}
          ${row('(=) Resultado líquido do período', A.result, 'Lucro (ou prejuízo) final do período selecionado.', 'acc-total')}
        </tbody>
      </table></div>
    </div>

    <div class="adm-panel">
      <h3 class="acc-h3">2. Recebimentos por forma de pagamento</h3>
      <div class="adm-table-wrap"><table class="adm-table acc-table">
        <thead><tr><th>Forma</th><th class="acc-num">Vendas</th><th class="acc-num">Valor R$</th><th class="acc-num">Valor US$</th><th class="acc-num">% do total</th></tr></thead>
        <tbody>
          <tr><td><strong>PIX (Reais)</strong><div class="acc-help">Recebido em conta brasileira, em R$.</div></td><td class="acc-num">${A.pixList.length}</td><td class="acc-num">${fmtBRL(A.pix)}</td><td class="acc-num acc-muted">${usd(A.pix)}</td><td class="acc-num">${A.gross ? ((A.pix / A.gross) * 100).toFixed(1).replace('.', ',') : '0,0'}%</td></tr>
          <tr><td><strong>Dólar USDT (TRC-20)</strong><div class="acc-help">Recebido em carteira cripto. US$ calculado pela cotação do dia de cada pedido.</div></td><td class="acc-num">${A.usdtList.length}</td><td class="acc-num">${fmtBRL(A.usdtBrl)}</td><td class="acc-num"><strong>US$ ${num2(A.usdtUsd)}</strong></td><td class="acc-num">${A.gross ? ((A.usdtBrl / A.gross) * 100).toFixed(1).replace('.', ',') : '0,0'}%</td></tr>
          <tr class="acc-total"><td><strong>Total recebido</strong></td><td class="acc-num">${A.paid.length}</td><td class="acc-num">${fmtBRL(A.gross)}</td><td class="acc-num">US$ ${num2(A.grossUsd)}</td><td class="acc-num">100%</td></tr>
        </tbody>
      </table></div>
      <div class="acc-mini-grid">
        <div><span>Ticket médio</span><strong>${fmtBRL(A.ticket)}</strong></div>
        <div><span>A receber (aguard. Financeiro)</span><strong>${fmtBRL(A.waitingTotal)}</strong></div>
        <div><span>Recusados / Pendências</span><strong>${A.refused.length} • ${fmtBRL(A.refusedTotal)}</strong></div>
        <div><span>Cotação atual</span><strong>US$ 1 = ${fmtBRL(rate)}</strong></div>
      </div>
    </div>

    <div class="adm-panel">
      <h3 class="acc-h3">3. Vendas por dia</h3>
      <div class="adm-table-wrap"><table class="adm-table acc-table">
        <thead><tr><th>Data</th><th class="acc-num">Vendas</th><th class="acc-num">PIX R$</th><th class="acc-num">USDT R$</th><th class="acc-num">USDT US$</th><th class="acc-num">Total R$</th></tr></thead>
        <tbody>${A.byDay.length ? A.byDay.map(d => `<tr><td>${brDate(d.d)}</td><td class="acc-num">${d.n}</td><td class="acc-num">${fmtBRL(d.pix)}</td><td class="acc-num">${fmtBRL(d.usdt)}</td><td class="acc-num">US$ ${num2(d.usdtUsd)}</td><td class="acc-num"><strong>${fmtBRL(d.total)}</strong></td></tr>`).join('') : '<tr><td colspan="6" class="acc-empty">Sem vendas confirmadas no período.</td></tr>'}</tbody>
      </table></div>
    </div>

    <div class="adm-panel">
      <h3 class="acc-h3">4. Vendas e margem por produto</h3>
      <div class="adm-table-wrap"><table class="adm-table acc-table">
        <thead><tr><th>Produto</th><th class="acc-num">Qtd.</th><th class="acc-num">Receita</th><th class="acc-num">Custo</th><th class="acc-num">Margem</th></tr></thead>
        <tbody>${A.byProduct.length ? A.byProduct.map(p => `<tr><td>${accEsc(p.name)}</td><td class="acc-num">${p.qty}</td><td class="acc-num">${fmtBRL(p.rev)}</td><td class="acc-num">${p.noCost ? '<span class="acc-warn">sem custo</span>' : fmtBRL(p.cost)}</td><td class="acc-num">${p.noCost ? '—' : `${fmtBRL(p.rev - p.cost)} <span class="acc-muted">(${p.rev ? (((p.rev - p.cost) / p.rev) * 100).toFixed(0) : 0}%)</span>`}</td></tr>`).join('') : '<tr><td colspan="5" class="acc-empty">Sem vendas confirmadas no período.</td></tr>'}</tbody>
      </table></div>
    </div>

    <div class="adm-panel">
      <h3 class="acc-h3">5. Despesas do período <span>(saídas de caixa)</span></h3>
      <form id="accExpForm" class="acc-exp-form">
        <div><label class="field-label">Data *</label><input type="date" class="field-input" id="exDate" value="${ymd(new Date())}" required /></div>
        <div class="acc-span2"><label class="field-label">Descrição *</label><input class="field-input" id="exDesc" placeholder="Ex: Aluguel da loja — dezembro" required maxlength="140" /></div>
        <div><label class="field-label">Categoria</label><select class="field-select" id="exCat">${EXP_CATS.map(c => `<option>${c}</option>`).join('')}</select></div>
        <div><label class="field-label">Valor *</label><input type="number" step="0.01" min="0" class="field-input" id="exAmount" required /></div>
        <div><label class="field-label">Moeda</label><select class="field-select" id="exCur"><option value="BRL">R$ (Reais)</option><option value="USD">US$ (Dólar / USDT)</option></select></div>
        <div><label class="field-label">Pago via</label><select class="field-select" id="exMethod"><option>PIX</option><option>USDT</option><option>Dinheiro</option><option>Transferência</option><option>Cartão</option></select></div>
        <div class="acc-span2"><label class="field-label">Nº nota / observação</label><input class="field-input" id="exNote" maxlength="140" placeholder="Opcional" /></div>
        <button type="submit" class="btn-gold-solid acc-exp-submit">＋ Lançar despesa</button>
      </form>
      <div class="adm-table-wrap"><table class="adm-table acc-table">
        <thead><tr><th>Data</th><th>Descrição</th><th>Categoria</th><th>Via</th><th class="acc-num">Valor</th><th class="acc-num">Em R$</th><th>Lançado por</th><th></th></tr></thead>
        <tbody>${A.exps.length ? A.exps.map(e => `<tr><td>${brDate(e.date)}</td><td>${accEsc(e.desc)}${e.note ? `<div class="acc-help">${accEsc(e.note)}</div>` : ''}</td><td>${accEsc(e.category)}</td><td>${accEsc(e.method)}</td><td class="acc-num">${e.currency === 'USD' ? `US$ ${num2(e.amount)}` : fmtBRL(e.amount)}</td><td class="acc-num"><strong>${fmtBRL(expBRL(e))}</strong></td><td class="acc-muted">${accEsc(e.by || '-')}</td><td><button type="button" class="adm-action-btn adm-action-btn--danger" data-exp-del="${accEsc(e.code)}">Excluir</button></td></tr>`).join('') : '<tr><td colspan="8" class="acc-empty">Nenhuma despesa lançada no período.</td></tr>'}</tbody>
      </table></div>
      ${Object.keys(A.expByCat).length ? `<div class="acc-mini-grid">${Object.entries(A.expByCat).map(([c, v]) => `<div><span>${accEsc(c)}</span><strong>${fmtBRL(v)}</strong></div>`).join('')}</div>` : ''}
    </div>

    <div class="adm-panel">
      <h3 class="acc-h3">6. Livro caixa <span>(entradas e saídas em ordem cronológica)</span></h3>
      <div class="adm-table-wrap acc-scroll"><table class="adm-table acc-table">
        <thead><tr><th>Data</th><th>Doc.</th><th>Histórico</th><th>Forma</th><th class="acc-num">Entrada</th><th class="acc-num">Saída</th><th class="acc-num">Saldo</th></tr></thead>
        <tbody>${A.ledger.length ? A.ledger.map(l => `<tr><td>${new Date(l.ts).toLocaleDateString('pt-BR')}</td><td>${accEsc(l.docRef)}</td><td>${accEsc(l.desc)}<div class="acc-help">${accEsc(l.cat)}</div></td><td>${accEsc(l.method)}</td><td class="acc-num acc-in">${l.inBRL ? fmtBRL(l.inBRL) : ''}</td><td class="acc-num acc-out">${l.outBRL ? fmtBRL(l.outBRL) : ''}</td><td class="acc-num"><strong>${fmtBRL(l.balance)}</strong></td></tr>`).join('') : '<tr><td colspan="7" class="acc-empty">Sem movimentações no período.</td></tr>'}</tbody>
      </table></div>
    </div>

    <div class="adm-panel">
      <h3 class="acc-h3">7. Fechamento mensal <span>(últimos 12 meses com movimento)</span></h3>
      <div class="adm-table-wrap"><table class="adm-table acc-table">
        <thead><tr><th>Mês</th><th class="acc-num">Vendas</th><th class="acc-num">Receita bruta</th><th class="acc-num">IVA est.</th><th class="acc-num">CMV</th><th class="acc-num">Despesas</th><th class="acc-num">Resultado</th></tr></thead>
        <tbody>${months.length ? months.map(m => `<tr><td style="text-transform:capitalize;">${m.lbl}</td><td class="acc-num">${m.a.paid.length}</td><td class="acc-num">${fmtBRL(m.a.gross)}</td><td class="acc-num">${fmtBRL(m.a.iva)}</td><td class="acc-num">${fmtBRL(m.a.cmv)}</td><td class="acc-num">${fmtBRL(m.a.expTotal)}</td><td class="acc-num"><strong class="${m.a.result >= 0 ? 'acc-in' : 'acc-out'}">${fmtBRL(m.a.result)}</strong></td></tr>`).join('') : '<tr><td colspan="7" class="acc-empty">Ainda sem movimento.</td></tr>'}</tbody>
      </table></div>
    </div>

    <div class="adm-panel acc-notes">
      <h3 class="acc-h3">8. Notas para o contador <span>(critérios usados)</span></h3>
      <ol>
        <li><strong>Regime de caixa:</strong> a venda só entra quando o Financeiro confirma o pagamento. Pedidos "Aguardando Financeiro" aparecem como <em>a receber</em>; recusados/pendências não entram.</li>
        <li><strong>Data:</strong> usa a data/hora em que o cliente fez o pedido no site.</li>
        <li><strong>Moeda:</strong> valores base em R$. O equivalente em US$ usa a cotação gravada no dia de cada pedido (fonte: precosnoparaguai.com.br/cambio). USDT é tratado como US$ 1:1.</li>
        <li><strong>IVA:</strong> estimado como imposto já incluso no preço, com a alíquota informada acima (padrão 10%). Ajuste ou zere conforme o regime da empresa.</li>
        <li><strong>CMV:</strong> custo unitário cadastrado em cada produto, gravado no momento da venda (mudar o custo depois não altera vendas antigas).</li>
        <li><strong>Despesas:</strong> lançadas manualmente pela equipe, com responsável e data. Despesas em US$ são convertidas pela cotação do dia do lançamento.</li>
        <li><strong>Rastreabilidade:</strong> cada pedido tem código único (#IU-...), comprovante anexado e histórico de quem confirmou, separou e entregou (aba Pedidos &amp; Fluxo).</li>
      </ol>
    </div>
  `;

  container.querySelectorAll('[data-acc-preset]').forEach(b => b.addEventListener('click', () => { accRange = accPreset(b.dataset.accPreset); renderAdmView(); }));
  const onRange = () => {
    const f = document.getElementById('accFrom').value, t = document.getElementById('accTo').value;
    if (f && t && f <= t) { accRange = { preset: 'custom', from: f, to: t }; renderAdmView(); }
  };
  document.getElementById('accFrom').addEventListener('change', onRange);
  document.getElementById('accTo').addEventListener('change', onRange);
  document.getElementById('accIva').addEventListener('change', (e) => {
    const v = Math.max(0, Math.min(30, parseFloat(e.target.value) || 0));
    STORE.settings.ivaRate = v; saveStore(); renderAdmView(); showToast(`Alíquota de IVA: ${v}%`);
  });
  document.getElementById('accExpForm').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const amount = parseFloat(document.getElementById('exAmount').value);
    const desc = document.getElementById('exDesc').value.trim();
    const date = document.getElementById('exDate').value;
    if (!desc || !date || !(amount > 0)) return showToast('Preencha data, descrição e valor.');
    DESPESAS.push({
      code: `#DP-${String(Date.now()).slice(-6)}`, date, desc,
      category: document.getElementById('exCat').value,
      amount, currency: document.getElementById('exCur').value,
      rate: Number(STORE.settings.usdRate || 5.70),
      method: document.getElementById('exMethod').value,
      note: document.getElementById('exNote').value.trim(),
      by: opName(), at: nowStamp()
    });
    saveDespesas(); renderAdmView(); showToast('Despesa lançada!');
  });
  container.querySelectorAll('[data-exp-del]').forEach(b => b.addEventListener('click', () => {
    const i = DESPESAS.findIndex(e => e.code === b.dataset.expDel);
    if (i < 0 || !confirm(`Excluir a despesa "${DESPESAS[i].desc}"?`)) return;
    DESPESAS.splice(i, 1); saveDespesas(); renderAdmView(); showToast('Despesa excluída.');
  }));
  const stamp = `${accRange.from}_a_${accRange.to}`;
  document.getElementById('accLedgerCsv').addEventListener('click', () => {
    accDownloadCSV(`importuai-livro-caixa-${stamp}.csv`,
      ['Data', 'Tipo', 'Documento', 'Histórico', 'Categoria', 'Forma', 'Entrada (R$)', 'Saída (R$)', 'Saldo (R$)', 'Cotação US$', 'Valor (US$)'],
      A.ledger.map(l => [new Date(l.ts).toLocaleDateString('pt-BR'), l.type, l.docRef, l.desc, l.cat, l.method, l.inBRL ? num2(l.inBRL) : '', l.outBRL ? num2(l.outBRL) : '', num2(l.balance), num2(l.rate), num2((l.inBRL || l.outBRL) / l.rate)]));
  });
  document.getElementById('accSalesCsv').addEventListener('click', () => {
    accDownloadCSV(`importuai-vendas-por-item-${stamp}.csv`,
      ['Data', 'Pedido', 'Cliente', 'Documento', 'Produto', 'Volume', 'Qtd', 'Preço unit. (R$)', 'Total (R$)', 'Custo unit. (R$)', 'Custo total (R$)', 'Margem (R$)', 'Pagamento', 'Cotação US$', 'Total (US$)', 'Confirmado por'],
      A.saleLines.map(s => [new Date(getOrderTimestamp(s.o)).toLocaleDateString('pt-BR'), s.o.code, s.o.customer, s.o.doc || '', s.i.name, s.i.size || '', s.qty, num2(s.i.price), num2(s.rev), s.c == null ? 'sem custo' : num2(s.c), s.c == null ? '' : num2(s.c * s.qty), s.c == null ? '' : num2(s.rev - s.c * s.qty), s.o.payment, num2(orderRate(s.o)), num2(s.rev / orderRate(s.o)), s.o.paymentConfirmedBy || '']));
  });
  document.getElementById('accExpCsv').addEventListener('click', () => {
    accDownloadCSV(`importuai-despesas-${stamp}.csv`,
      ['Código', 'Data', 'Descrição', 'Categoria', 'Valor', 'Moeda', 'Cotação', 'Valor (R$)', 'Pago via', 'Nota / Obs.', 'Lançado por', 'Lançado em'],
      A.exps.map(e => [e.code, brDate(e.date), e.desc, e.category, num2(e.amount), e.currency, num2(e.rate), num2(expBRL(e)), e.method, e.note || '', e.by || '', e.at || '']));
  });
  document.getElementById('accJsonBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify({ periodo: accRange, geradoEm: new Date().toISOString(), pedidos: A.ords.map(o => ({ ...o, receiptData: undefined })), despesas: A.exps, encomendas: ENCOMENDAS }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `importuai-contabil-${stamp}.json`; a.click();
    showToast('Pacote contábil (JSON) baixado!');
  });
  document.getElementById('accPdfBtn').addEventListener('click', () => accPrintReport(A, months));
}

function accPrintReport(A, months) {
  const win = window.open('', '_blank', 'width=960,height=720');
  if (!win) return showToast('Permita pop-ups para gerar o PDF.');
  const rate = Number(STORE.settings.usdRate || 5.70);
  const pct = (v) => (A.netRevenue > 0 ? ((v / A.netRevenue) * 100).toFixed(1).replace('.', ',') + '%' : '—');
  const tr = (cells, cls = '') => `<tr class="${cls}">${cells.map((c, i) => `<td${i ? ' class="n"' : ''}>${c}</td>`).join('')}</tr>`;
  win.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>Relatório do Contador — Import Uai — ${brDate(accRange.from)} a ${brDate(accRange.to)}</title>
  <style>body{font-family:Arial,sans-serif;color:#111;padding:24px;font-size:11.5px}h1{font-size:19px;margin:0}h2{font-size:13.5px;margin:22px 0 6px;border-bottom:2px solid #C89B3C;padding-bottom:4px}p{margin:2px 0 10px;color:#555}table{width:100%;border-collapse:collapse;margin-bottom:6px}th,td{border:1px solid #ddd;padding:5px 6px;text-align:left;vertical-align:top}th{background:#f3f4f6;font-size:10.5px;text-transform:uppercase}.n{text-align:right;white-space:nowrap}.sub td{background:#fafafa;font-weight:bold}.tot td{background:#111;color:#fff;font-weight:bold}.help{color:#666;font-size:10px}ol li{margin-bottom:4px}.sign{display:flex;gap:40px;margin-top:40px}.sign div{flex:1;border-top:1px solid #111;padding-top:4px;text-align:center}</style></head><body>
  <h1>IMPORT UAI — Relatório do Contador</h1>
  <p>Período: <strong>${brDate(accRange.from)} a ${brDate(accRange.to)}</strong> • Gerado em ${new Date().toLocaleString('pt-BR')} • Cotação atual: US$ 1 = ${fmtBRL(rate)} • Ciudad del Este, PY</p>
  <h2>1. DRE simplificada</h2>
  <table><thead><tr><th>Conta</th><th class="n">R$</th><th class="n">US$ (ref.)</th><th class="n">% Rec. líq.</th></tr></thead><tbody>
  ${tr(['Receita bruta de vendas<div class="help">Pedidos com pagamento confirmado</div>', fmtBRL(A.gross), 'US$ ' + num2(A.grossUsd), pct(A.gross)])}
  ${tr([`(−) IVA incluso estimado (${A.ivaRate}%)`, fmtBRL(-A.iva), 'US$ ' + num2(-A.iva / rate), pct(-A.iva)])}
  ${tr(['(=) Receita líquida', fmtBRL(A.netRevenue), 'US$ ' + num2(A.netRevenue / rate), '100%'], 'sub')}
  ${tr(['(−) CMV — custo das mercadorias vendidas' + (A.missingCost ? `<div class="help">Atenção: ${A.missingCost} item(ns) sem custo cadastrado</div>` : ''), fmtBRL(-A.cmv), 'US$ ' + num2(-A.cmv / rate), pct(-A.cmv)])}
  ${tr(['(=) Lucro bruto', fmtBRL(A.grossProfit), 'US$ ' + num2(A.grossProfit / rate), pct(A.grossProfit)], 'sub')}
  ${tr(['(−) Despesas operacionais', fmtBRL(-A.expTotal), 'US$ ' + num2(-A.expTotal / rate), pct(-A.expTotal)])}
  ${tr(['(=) Resultado líquido do período', fmtBRL(A.result), 'US$ ' + num2(A.result / rate), pct(A.result)], 'tot')}
  </tbody></table>
  <h2>2. Recebimentos por forma de pagamento</h2>
  <table><thead><tr><th>Forma</th><th class="n">Vendas</th><th class="n">R$</th><th class="n">US$</th></tr></thead><tbody>
  ${tr(['PIX (Reais)', A.pixList.length, fmtBRL(A.pix), 'US$ ' + num2(A.pix / rate)])}
  ${tr(['Dólar USDT (TRC-20)', A.usdtList.length, fmtBRL(A.usdtBrl), 'US$ ' + num2(A.usdtUsd)])}
  ${tr(['Total', A.paid.length, fmtBRL(A.gross), 'US$ ' + num2(A.grossUsd)], 'sub')}
  </tbody></table>
  <p>Ticket médio: <strong>${fmtBRL(A.ticket)}</strong> • A receber (aguardando Financeiro): <strong>${fmtBRL(A.waitingTotal)}</strong> (${A.waiting.length}) • Recusados/pendências: <strong>${A.refused.length}</strong></p>
  <h2>3. Vendas por dia</h2>
  <table><thead><tr><th>Data</th><th class="n">Vendas</th><th class="n">PIX R$</th><th class="n">USDT R$</th><th class="n">USDT US$</th><th class="n">Total R$</th></tr></thead><tbody>
  ${A.byDay.map(d => tr([brDate(d.d), d.n, fmtBRL(d.pix), fmtBRL(d.usdt), 'US$ ' + num2(d.usdtUsd), fmtBRL(d.total)])).join('') || '<tr><td colspan="6">Sem vendas.</td></tr>'}
  </tbody></table>
  <h2>4. Vendas e margem por produto</h2>
  <table><thead><tr><th>Produto</th><th class="n">Qtd.</th><th class="n">Receita</th><th class="n">Custo</th><th class="n">Margem</th></tr></thead><tbody>
  ${A.byProduct.map(p => tr([accEsc(p.name), p.qty, fmtBRL(p.rev), p.noCost ? 'sem custo' : fmtBRL(p.cost), p.noCost ? '—' : fmtBRL(p.rev - p.cost)])).join('') || '<tr><td colspan="5">Sem vendas.</td></tr>'}
  </tbody></table>
  <h2>5. Despesas</h2>
  <table><thead><tr><th>Data</th><th>Descrição</th><th>Categoria</th><th>Via</th><th class="n">Valor</th><th class="n">R$</th><th>Lançado por</th></tr></thead><tbody>
  ${A.exps.map(e => `<tr><td>${brDate(e.date)}</td><td>${accEsc(e.desc)}${e.note ? `<div class="help">${accEsc(e.note)}</div>` : ''}</td><td>${accEsc(e.category)}</td><td>${accEsc(e.method)}</td><td class="n">${e.currency === 'USD' ? 'US$ ' + num2(e.amount) : fmtBRL(e.amount)}</td><td class="n">${fmtBRL(expBRL(e))}</td><td>${accEsc(e.by || '')}</td></tr>`).join('') || '<tr><td colspan="7">Sem despesas.</td></tr>'}
  </tbody></table>
  <h2>6. Livro caixa</h2>
  <table><thead><tr><th>Data</th><th>Doc.</th><th>Histórico</th><th>Forma</th><th class="n">Entrada</th><th class="n">Saída</th><th class="n">Saldo</th></tr></thead><tbody>
  ${A.ledger.map(l => `<tr><td>${new Date(l.ts).toLocaleDateString('pt-BR')}</td><td>${accEsc(l.docRef)}</td><td>${accEsc(l.desc)}</td><td>${accEsc(l.method)}</td><td class="n">${l.inBRL ? fmtBRL(l.inBRL) : ''}</td><td class="n">${l.outBRL ? fmtBRL(l.outBRL) : ''}</td><td class="n">${fmtBRL(l.balance)}</td></tr>`).join('') || '<tr><td colspan="7">Sem movimentações.</td></tr>'}
  </tbody></table>
  <h2>7. Fechamento mensal (12 meses)</h2>
  <table><thead><tr><th>Mês</th><th class="n">Vendas</th><th class="n">Receita</th><th class="n">IVA est.</th><th class="n">CMV</th><th class="n">Despesas</th><th class="n">Resultado</th></tr></thead><tbody>
  ${months.map(m => tr([m.lbl, m.a.paid.length, fmtBRL(m.a.gross), fmtBRL(m.a.iva), fmtBRL(m.a.cmv), fmtBRL(m.a.expTotal), fmtBRL(m.a.result)])).join('') || '<tr><td colspan="7">Sem movimento.</td></tr>'}
  </tbody></table>
  <h2>8. Notas e critérios</h2>
  <ol>
    <li>Regime de caixa: só entram vendas com pagamento confirmado pelo Financeiro; aguardando = a receber; recusados não entram.</li>
    <li>Data de referência: data/hora do pedido no site.</li>
    <li>Base em R$; US$ pela cotação gravada no dia de cada pedido (precosnoparaguai.com.br/cambio). USDT = US$ 1:1.</li>
    <li>IVA estimado como incluso no preço (alíquota ${A.ivaRate}%). Confirmar regime/alíquota.</li>
    <li>CMV: custo unitário cadastrado, fixado no momento da venda.</li>
    <li>Despesas lançadas manualmente com responsável; em US$ convertidas pela cotação do lançamento.</li>
    <li>Cada pedido possui código único (#IU-...), comprovante e histórico de responsáveis no sistema.</li>
  </ol>
  <div class="sign"><div>Responsável — Import Uai</div><div>Contador(a)</div></div>
  <script>window.onload=function(){window.print();}<\/script>
  </body></html>`);
  win.document.close();
}

/* ============================================
   v31 — PERFIS DE ACESSO, REPOSIÇÃO, EDITOR DO SITE, PUBLICAR
   ============================================ */
const PROFILES = {
  admin: { lbl: 'ADM Criador (acesso total)', tabs: ['dashboard', 'analytics', 'orders', 'customers', 'accounting', 'encomendas', 'stock', 'products', 'siteeditor', 'team', 'settings', 'backup'] },
  adm_geral: { lbl: 'ADM Geral (opera tudo, sem layout/backup)', tabs: ['dashboard', 'analytics', 'orders', 'accounting', 'encomendas', 'stock', 'products', 'team'] },
  financeiro: { lbl: 'Financeiro (só visualiza)', tabs: ['orders', 'accounting'] },
  estoque: { lbl: 'Estoque (separar pedidos)', tabs: ['orders'] },
  balcao: { lbl: 'Balcão (entregar pedidos)', tabs: ['orders', 'encomendas'] },
  repositor: { lbl: 'Repositor (entrada / baixa)', tabs: ['stock'] },
  marketing: { lbl: 'Marketing (banners, fotos e textos)', tabs: ['analytics', 'siteeditor'] }
};
function profileOf(m) {
  if (!m) return 'admin';
  if (m.profile && PROFILES[m.profile]) return m.profile;
  const r = String(m.role || '').toLowerCase();
  if (m.id === 'admin' || r.includes('criador')) return 'admin';
  if (r.includes('geral') || r.includes('adm')) return 'adm_geral';
  if (r.includes('financ')) return 'financeiro';
  if (r.includes('repos')) return 'repositor';
  if (r.includes('estoq')) return 'estoque';
  if (r.includes('balc') || r.includes('entreg')) return 'balcao';
  if (r.includes('market')) return 'marketing';
  return 'balcao';
}
function profileLabel(k) {
  const custom = STORE.settings.profileLabels && STORE.settings.profileLabels[k];
  return custom || (PROFILES[k] ? PROFILES[k].lbl : k);
}
function curProfile() { return admCurrentUser ? (admCurrentUser.profile || 'admin') : 'admin'; }
function canTab(t) { if (admCurrentUser && Array.isArray(admCurrentUser.customTabs) && admCurrentUser.customTabs.length) return admCurrentUser.customTabs.includes(t); return PROFILES[curProfile()].tabs.includes(t); }
function isCreatorProfile() { return curProfile() === 'admin'; }
function isAdmProfile() { return curProfile() === 'admin' || curProfile() === 'adm_geral'; }

function getAdmMenuOrder() {
  const all = ADM_TABS_META.map(x => x[0]);
  const saved = Array.isArray(STORE.settings.admMenuOrder) ? STORE.settings.admMenuOrder.filter(k => all.includes(k)) : [];
  all.forEach(k => { if (!saved.includes(k)) saved.push(k); });
  return saved;
}
function applyAdmMenuOrder() {
  const btns = Array.from(document.querySelectorAll('.adm-nav-btn[data-adm-tab]'));
  if (!btns.length) return;
  const parent = btns[0].parentElement;
  const foot = parent.querySelector('#admViewSiteBtn')?.parentElement || null;
  const labels = STORE.settings.admMenuLabels || {};
  const ord = getAdmMenuOrder();
  ord.forEach(k => {
    const b = parent.querySelector(`.adm-nav-btn[data-adm-tab="${k}"]`);
    if (!b) return;
    const defLbl = (ADM_TABS_META.find(x => x[0] === k) || [k, b.textContent])[1];
    b.textContent = labels[k] || defLbl;
    if (foot) parent.insertBefore(b, foot); else parent.appendChild(b);
  });
}
function applyAdmNavPermissions() {
  applyAdmMenuOrder();
  document.querySelectorAll('.adm-nav-btn[data-adm-tab]').forEach(b => { b.style.display = canTab(b.dataset.admTab) ? '' : 'none'; });
}

function restrictOrdersUI(container) {
  const p = curProfile();
  if (p === 'admin' || p === 'adm_geral') return;
  const keep = {
    financeiro: ['data-ord-view-rec'],
    estoque: ['data-ord-pack-ok', 'data-ord-label', 'data-ord-chk', 'data-ord-stock-note', 'data-ord-view-rec'],
    balcao: ['data-ord-deliver', 'data-ord-label', 'data-ord-recv-name', 'data-ord-recv-doc', 'data-ord-recv-note']
  }[p] || [];
  const all = ['data-ord-pay-ok', 'data-ord-pay-rej', 'data-ord-pack-ok', 'data-ord-back-fin', 'data-ord-deliver', 'data-ord-restock', 'data-ord-del', 'data-ord-label', 'data-ord-view-rec'];
  all.filter(a => !keep.includes(a)).forEach(a => container.querySelectorAll(`[${a}]`).forEach(el => el.remove()));
  ['data-ord-chk', 'data-ord-stock-note', 'data-ord-recv-name', 'data-ord-recv-doc', 'data-ord-recv-note'].filter(a => !keep.includes(a))
    .forEach(a => container.querySelectorAll(`[${a}]`).forEach(el => { el.disabled = true; el.readOnly = true; }));
  container.querySelectorAll('[data-wa-status], a[href*="wa.me"]').forEach(el => { if (p === 'financeiro') el.remove(); });
  const note = document.createElement('div');
  note.className = 'acc-alert acc-alert--info';
  note.innerHTML = { financeiro: '🔒 <strong>Perfil Financeiro:</strong> você só visualiza pedidos, valores e comprovantes. Aprovações e edições são feitas pelo ADM.', estoque: '🔒 <strong>Perfil Estoque:</strong> você só marca os itens e confirma <strong>"Separado"</strong>.', balcao: '🔒 <strong>Perfil Balcão:</strong> você só confirma a <strong>entrega</strong> ao cliente.' }[p] || '';
  const hdr = container.querySelector('.adm-header');
  if (hdr && note.innerHTML) hdr.after(note);
}
function restrictAccountingUI(container) {
  if (isAdmProfile()) return;
  container.querySelector('#accExpForm')?.remove();
  container.querySelectorAll('[data-exp-del]').forEach(el => el.remove());
  const iva = container.querySelector('#accIva'); if (iva) iva.disabled = true;
}

function renderAdmView() {
  if (!canTab(admTab)) admTab = (admCurrentUser && Array.isArray(admCurrentUser.customTabs) && admCurrentUser.customTabs[0]) || PROFILES[curProfile()].tabs[0];
  applyAdmNavPermissions();
  const container = document.getElementById('admMainContent');
  if (admTab === 'customers') { document.querySelectorAll('.adm-nav-btn[data-adm-tab]').forEach(b => b.classList.toggle('active', b.dataset.admTab === admTab)); renderCustomersTab(container); return; }
  if (admTab === 'analytics') { document.querySelectorAll('.adm-nav-btn[data-adm-tab]').forEach(b => b.classList.toggle('active', b.dataset.admTab === admTab)); renderAnalyticsTab(container); return; }
  if (admTab === 'stock') { document.querySelectorAll('.adm-nav-btn[data-adm-tab]').forEach(b => b.classList.toggle('active', b.dataset.admTab === admTab)); renderStockTab(container); renderLowStockAlert(container); return; }
  if (admTab === 'siteeditor') { document.querySelectorAll('.adm-nav-btn[data-adm-tab]').forEach(b => b.classList.toggle('active', b.dataset.admTab === admTab)); renderSiteEditorTab(container); return; }
  renderAdmViewCore();
  if (admTab === 'orders') restrictOrdersUI(container);
  if (admTab === 'accounting') { restrictAccountingUI(container); appendAbcCurve(container); }
  if (admTab === 'dashboard') renderLowStockAlert(container);
  if (admTab === 'settings') renderCouponsManager(container);
  if (admTab === 'team') { enhanceTeamTab(container); enhanceTeamGranular(container); }
  if (admTab === 'products') { bindSmartOlfactoryForm(container); enhanceFragranticaAdmForm(container); bindMultiPhotosAdm(container); bindProdPriceSync(container); }
  if (canPublish()) injectPublishBar(container);
}

function enhanceTeamTab(container) {
  const team = getTeamList();
  const sub = container.querySelector('.adm-sub');
  if (sub) sub.innerHTML = 'Cada pessoa entra com o próprio nome e senha. O <strong>perfil</strong> define o que ela pode ver e fazer. Só o ADM acessa esta aba.';
  container.querySelectorAll('.adm-team-row').forEach((row, i) => {
    const m = team[i]; if (!m) return;
    const sel = document.createElement('select');
    sel.className = 'field-select team-prof-sel';
    sel.innerHTML = Object.entries(PROFILES).map(([k]) => `<option value="${k}" ${profileOf(m) === k ? 'selected' : ''}>${accEsc(profileLabel(k))}</option>`).join('');
    if (m.id === 'admin') sel.disabled = true;
    sel.addEventListener('change', () => { m.profile = sel.value; m.role = PROFILES[sel.value].lbl.split(' (')[0]; saveStore(); showToast(`${m.name}: ${PROFILES[sel.value].lbl}`); renderAdmView(); });
    row.querySelector('div[style*="display:flex"]')?.prepend(sel);
  });
  const roleInput = container.querySelector('#tmRole');
  if (roleInput) {
    const sel = document.createElement('select');
    sel.className = 'field-select'; sel.id = 'tmRole';
    sel.innerHTML = Object.entries(PROFILES).filter(([k]) => k !== 'admin').map(([k]) => `<option value="${accEsc(profileLabel(k).split(' (')[0])}" data-prof="${k}">${accEsc(profileLabel(k))}</option>`).join('');
    roleInput.replaceWith(sel);
    const lbl = sel.previousElementSibling; if (lbl) lbl.textContent = 'Perfil de acesso *';
    const form = container.querySelector('#addTeamForm');
    form?.addEventListener('submit', () => {
      setTimeout(() => {
        const last = team[team.length - 1];
        if (last && !last.profile) { last.profile = sel.selectedOptions[0]?.dataset.prof || 'balcao'; saveStore(); renderAdmView(); }
      }, 0);
    }, true);
  }
  const legend = document.createElement('div');
  legend.className = 'adm-panel perm-legend';
  legend.innerHTML = `<h3 class="acc-h3">O que cada perfil pode fazer</h3>
    <ul>
      <li><strong>ADM Criador (você):</strong> acesso 100% total — inclui layout/Editor do Site, configurações PIX/USDT, Backup JSON e controle total.</li>
      <li><strong>ADM Geral:</strong> opera e vê tudo (pedidos, aprovações, contabilidade, estoque, produtos, equipe), <em>sem</em> mexer no layout/padrão do site, configurações ou backup.</li>
      <li><strong>Financeiro:</strong> só <em>visualiza</em> pedidos, comprovantes e a contabilidade. Não aprova nem edita nada.</li>
      <li><strong>Estoque:</strong> só marca os itens e confirma que a mercadoria está <em>separada</em>.</li>
      <li><strong>Balcão:</strong> só confirma a <em>entrega</em> ao cliente (nome + documento de quem retirou) e atende encomendas.</li>
      <li><strong>Repositor:</strong> só dá <em>entrada</em> de mercadoria ou <em>baixa</em> no estoque — toda baixa exige motivo e explicação.</li>
      <li><strong>Marketing:</strong> só banners, fotos e textos da tela principal. Não mexe em estoque, preços ou pedidos.</li>
    </ul>`;
  container.appendChild(legend);
}

/* ---------- Repositor: Entrada / Baixa ---------- */
const STOCK_LOG_KEY = 'importuai_stock_log_v1';
let STOCK_LOG = loadJSON(STOCK_LOG_KEY, []);
let stockSearch = '';
const BAIXA_MOTIVOS = ['Sumiu a peça', 'Danificou'];
function renderStockTab(container) {
  updateAdmOperatorBadge();
  const q = stockSearch.trim().toLowerCase();
  const prods = STORE.products.filter(p => !q || p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q));
  container.innerHTML = `
    <div class="adm-header"><div>
      <h2 class="adm-title">📥 Estoque — Entrada &amp; Baixa</h2>
      <p class="adm-sub">Dê entrada quando chegar mercadoria. Para tirar do estoque (baixa), é obrigatório informar o <strong>motivo</strong> e <strong>explicar</strong>. Tudo fica registrado com seu nome.</p>
    </div></div>
    <div class="ord-toolbar"><input class="field-input ord-search" id="stkSearch" value="${accEsc(stockSearch)}" placeholder="Buscar produto ou marca..." /></div>
    <div class="adm-panel"><div class="adm-table-wrap"><table class="adm-table acc-table">
      <thead><tr><th>Produto</th><th class="acc-num">Atual</th><th>Qtd.</th><th>Ação</th></tr></thead>
      <tbody>${prods.map(p => {
        const st = getProductStock(p);
        return `<tr>
          <td><div style="display:flex;gap:10px;align-items:center;"><img src="${p.img}" alt="" style="width:38px;height:38px;object-fit:cover;border-radius:8px;" /><div><strong>${accEsc(p.name)}</strong><div class="acc-help">${accEsc(p.brand)}</div></div></div></td>
          <td class="acc-num"><span class="stk-badge ${st <= 0 ? 'stk-zero' : st <= 4 ? 'stk-low' : 'stk-ok'}">${st}</span></td>
          <td><input type="number" min="1" step="1" value="1" class="field-input stk-qty" data-stk-qty="${p.id}" inputmode="numeric" /></td>
          <td><div style="display:flex;gap:6px;flex-wrap:wrap;"><button type="button" class="adm-action-btn stk-in" data-stk-in="${p.id}">＋ Entrada</button><button type="button" class="adm-action-btn adm-action-btn--danger" data-stk-out="${p.id}">− Baixa</button></div></td>
        </tr>`; }).join('') || '<tr><td colspan="4" class="acc-empty">Nenhum produto.</td></tr>'}</tbody>
    </table></div></div>
    <div class="adm-panel">
      <h3 class="acc-h3">Histórico de movimentações <span>(${STOCK_LOG.length})</span></h3>
      <div class="adm-table-wrap acc-scroll"><table class="adm-table acc-table">
        <thead><tr><th>Quando</th><th>Quem</th><th>Produto</th><th>Tipo</th><th class="acc-num">Qtd.</th><th class="acc-num">Saldo</th><th>Motivo / explicação</th></tr></thead>
        <tbody>${STOCK_LOG.slice(0, 300).map(l => `<tr><td>${accEsc(l.at)}</td><td>${accEsc(l.by)}</td><td>${accEsc(l.product)}</td><td><strong class="${l.type === 'Entrada' ? 'acc-in' : 'acc-out'}">${l.type}</strong></td><td class="acc-num">${l.qty}</td><td class="acc-num">${l.after}</td><td>${accEsc(l.reason || '')}${l.note ? `<div class="acc-help">${accEsc(l.note)}</div>` : ''}</td></tr>`).join('') || '<tr><td colspan="7" class="acc-empty">Sem movimentações ainda.</td></tr>'}</tbody>
      </table></div>
      ${isAdmProfile() ? '<button type="button" class="acc-exp-btn" id="stkCsv" style="margin-top:10px;">📊 Baixar histórico (Excel)</button>' : ''}
    </div>
    <div class="stk-modal" id="stkModal" hidden>
      <form class="stk-modal-card" id="stkOutForm">
        <h3 class="acc-h3" id="stkOutTitle">Baixa no estoque</h3>
        <label class="field-label">Motivo *</label>
        <select class="field-select" id="stkReason">${BAIXA_MOTIVOS.map(m => `<option>${m}</option>`).join('')}</select>
        <label class="field-label">Explique o que aconteceu * <span style="font-weight:600;color:#6B7280;text-transform:none;">(mín. 10 letras)</span></label>
        <textarea class="field-input" id="stkNote" rows="3" style="height:auto;padding-top:10px;" placeholder="Ex: frasco caiu da prateleira e quebrou durante a reposição"></textarea>
        <div class="enc-err" id="stkErr"></div>
        <div style="display:flex;gap:8px;"><button type="button" class="btn-black-solid" id="stkCancel" style="flex:1;">Cancelar</button><button type="submit" class="btn-gold-solid" style="flex:1;">Confirmar baixa</button></div>
      </form>
    </div>`;
  const si = document.getElementById('stkSearch');
  si.addEventListener('input', () => { stockSearch = si.value; clearTimeout(si._t); si._t = setTimeout(() => { renderAdmView(); const n = document.getElementById('stkSearch'); n?.focus(); n?.setSelectionRange(n.value.length, n.value.length); }, 350); });
  const qtyOf = (id) => Math.max(1, parseInt(container.querySelector(`[data-stk-qty="${id}"]`)?.value, 10) || 0);
  const log = (p, type, qty, reason, note) => {
    STOCK_LOG.unshift({ at: new Date().toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }), by: opName(), product: p.name, id: p.id, type, qty, after: getProductStock(p), reason, note });
    if (STOCK_LOG.length > 3000) STOCK_LOG.length = 3000;
    try { saveJSON(STOCK_LOG_KEY, STOCK_LOG); } catch (_) {}
  };
  container.querySelectorAll('[data-stk-in]').forEach(b => b.addEventListener('click', () => {
    const p = STORE.products.find(x => x.id === b.dataset.stkIn); if (!p) return;
    const q2 = qtyOf(p.id);
    if (!confirm(`Dar ENTRADA de ${q2} un. em "${p.name}"?`)) return;
    p.stock = getProductStock(p) + q2; saveStore(); log(p, 'Entrada', q2, 'Entrada de mercadoria', '');
    refreshAllViews(); renderAdmView(); showToast(`+${q2} un. — ${p.name}`);
  }));
  let outId = null;
  const modal = document.getElementById('stkModal');
  container.querySelectorAll('[data-stk-out]').forEach(b => b.addEventListener('click', () => {
    const p = STORE.products.find(x => x.id === b.dataset.stkOut); if (!p) return;
    outId = p.id;
    document.getElementById('stkOutTitle').textContent = `Baixa de ${qtyOf(p.id)} un. — ${p.name}`;
    document.getElementById('stkNote').value = ''; document.getElementById('stkErr').textContent = '';
    modal.hidden = false;
  }));
  document.getElementById('stkCancel').addEventListener('click', () => { modal.hidden = true; });
  document.getElementById('stkOutForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const p = STORE.products.find(x => x.id === outId); if (!p) return;
    const q2 = qtyOf(p.id), st = getProductStock(p);
    const note = document.getElementById('stkNote').value.trim();
    const err = document.getElementById('stkErr');
    if (q2 > st) { err.textContent = `Estoque atual é ${st} un. Não dá para baixar ${q2}.`; return; }
    if (note.length < 10) { err.textContent = 'Explique o motivo da baixa (mínimo 10 letras).'; return; }
    p.stock = st - q2; saveStore(); log(p, 'Baixa', q2, document.getElementById('stkReason').value, note);
    modal.hidden = true; refreshAllViews(); renderAdmView(); showToast(`−${q2} un. — ${p.name}`);
  });
  document.getElementById('stkCsv')?.addEventListener('click', () => accDownloadCSV(`importuai-movimentacao-estoque-${ymd(new Date())}.csv`,
    ['Quando', 'Quem', 'Produto', 'Tipo', 'Qtd', 'Saldo após', 'Motivo', 'Explicação'], STOCK_LOG.map(l => [l.at, l.by, l.product, l.type, l.qty, l.after, l.reason, l.note || ''])));
}

/* ---------- Editor do Site (textos + ordem das seções) ---------- */
const HOME_SECTIONS = [
  ['hero', 'Banners (carrossel)'], ['catalogo', 'Catálogo com abas'], ['destaques', 'Faixa de destaques'], ['mais-vendidos', 'Mais vendidos'],
  ['novidades', 'Novidades'], ['linha-arabes', 'Linha Árabes'], ['comparador', 'Comparador Árabes (Qual parece?)'], ['categorias', 'Categorias'], ['statement', 'Frase institucional'],
  ['trust', 'Garantias da loja'], ['brands', 'Marcas + Comunidade VIP'], ['como-funciona', 'Como funciona'], ['final-cta', 'Chamada final']
];
function getLayout() {
  const saved = Array.isArray(STORE.settings.homeLayout) ? STORE.settings.homeLayout : [];
  const keys = HOME_SECTIONS.map(s => s[0]);
  const out = saved.filter(s => keys.includes(s.key));
  keys.forEach(k => { if (!out.some(s => s.key === k)) out.push({ key: k, visible: true }); });
  return out;
}
const SITE_TEXT_FIELDS = [
  ['announcement', 'Faixa do topo (aviso)', 'Pode usar <strong>negrito</strong>.'],
  ['motto', 'Frase ao lado do topo', ''],
  ['statementText', 'Frase institucional (faixa escura)', ''],
  ['communityDesc', 'Texto da Comunidade VIP', ''],
  ['tagline', 'Frase do rodapé', ''],
  ['hours', 'Horário de retirada', '']
];
const SITE_TEXT_DEFAULTS = {
  motto: 'Confiança que atravessa fronteiras.',
  statementText: 'Uma nova referência em perfumaria, skincare e cuidados capilares no Paraguay.',
  communityDesc: 'Receba em primeira mão reposições, ofertas exclusivas e cupons de desconto VIP.'
};
function siteText(k) { const v = STORE.settings[k]; return (v == null || v === '') ? (SITE_TEXT_DEFAULTS[k] ?? DEFAULT_SETTINGS[k] ?? '') : v; }
function applySiteCustomizations() {
  const s = STORE.settings;
  const motto = document.querySelector('.utility-left--motto'); if (motto && s.motto) motto.textContent = s.motto;
  const st = document.querySelector('.statement-headline'); if (st && s.statementText) st.textContent = s.statementText;
  const cd = document.querySelector('.community-desc'); if (cd && s.communityDesc) cd.textContent = s.communityDesc;
  const home = document.getElementById('homeView'); if (!home) return;
  const layout = getLayout();
  layout.forEach(item => {
    const el = home.querySelector(`[data-sec="${item.key}"]`);
    if (!el) return;
    el.style.display = item.visible === false ? 'none' : '';
    home.appendChild(el);
  });
}
function renderSiteEditorTab(container) {
  updateAdmOperatorBadge();
  const layout = getLayout();
  const lblOf = (k) => (HOME_SECTIONS.find(s => s[0] === k) || [k, k])[1];
  container.innerHTML = `
    <div class="adm-header"><div>
      <h2 class="adm-title">🎨 Editor do Site</h2>
      <p class="adm-sub">Mude os textos da tela principal e a <strong>ordem das seções</strong> (▲▼) — sem precisar de programação. Fotos dos banners ficam na aba <strong>Banners Hero</strong>.</p>
    </div></div>
    <form class="adm-panel" id="siteTextForm">
      <h3 class="acc-h3">Textos da tela principal</h3>
      ${SITE_TEXT_FIELDS.map(([k, l, h]) => `<label class="field-label">${l}${h ? ` <span style="font-weight:600;color:#6B7280;text-transform:none;">${h}</span>` : ''}</label><input class="field-input" data-site-text="${k}" value="${accEsc(siteText(k))}" maxlength="220" />`).join('')}
      <button type="submit" class="btn-gold-solid" style="margin-top:12px;">Salvar textos</button>
    </form>
    <div class="adm-panel">
      <h3 class="acc-h3">Ordem e visibilidade das seções <span>(de cima para baixo)</span></h3>
      <div class="sec-list">${layout.map((it, i) => `
        <div class="sec-row ${it.visible === false ? 'sec-off' : ''}">
          <span class="sec-num">${i + 1}</span>
          <strong class="sec-name">${lblOf(it.key)}</strong>
          <button type="button" class="adm-action-btn" data-sec-up="${i}" ${i === 0 ? 'disabled' : ''} aria-label="Subir">▲</button>
          <button type="button" class="adm-action-btn" data-sec-down="${i}" ${i === layout.length - 1 ? 'disabled' : ''} aria-label="Descer">▼</button>
          <button type="button" class="adm-action-btn ${it.visible === false ? '' : 'sec-vis-on'}" data-sec-vis="${i}">${it.visible === false ? '🙈 Oculta' : '👁️ Visível'}</button>
        </div>`).join('')}</div>
      <button type="button" class="adm-action-btn" id="secReset" style="margin-top:10px;">↺ Voltar à ordem original</button>
    </div>`;
  const saveLayout = (l) => { STORE.settings.homeLayout = l; saveStore(); applySiteCustomizations(); renderAdmView(); };
  container.querySelectorAll('[data-sec-up]').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.secUp; const l = getLayout(); [l[i - 1], l[i]] = [l[i], l[i - 1]]; saveLayout(l); }));
  container.querySelectorAll('[data-sec-down]').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.secDown; const l = getLayout(); [l[i + 1], l[i]] = [l[i], l[i + 1]]; saveLayout(l); }));
  container.querySelectorAll('[data-sec-vis]').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.secVis; const l = getLayout(); l[i].visible = l[i].visible === false; saveLayout(l); }));
  document.getElementById('secReset').addEventListener('click', () => { if (confirm('Voltar à ordem original?')) saveLayout(HOME_SECTIONS.map(s => ({ key: s[0], visible: true }))); });
  document.getElementById('siteTextForm').addEventListener('submit', (e) => {
    e.preventDefault();
    container.querySelectorAll('[data-site-text]').forEach(inp => { STORE.settings[inp.dataset.siteText] = inp.value.trim(); });
    saveStore(); applySettingsToDOM(); applySiteCustomizations(); showToast('Textos salvos!');
  });
}

/* ---------- Publicar no site (GitHub) ---------- */
const GH_TOKEN_KEY = 'importuai_gh_token';
const GH_REPO = 'IMPORTUAI/importuai.github.io';
function canPublish() { return ['admin', 'adm_geral', 'marketing', 'repositor'].includes(curProfile()); }
function injectPublishBar(container) {
  if (container.querySelector('.publish-bar')) return;
  const has = !!localStorage.getItem(GH_TOKEN_KEY);
  const bar = document.createElement('div');
  bar.className = 'publish-bar';
  bar.innerHTML = `
    <div><strong>🚀 Publicar alterações para os clientes</strong><div class="acc-help">Produtos, preços, estoque, banners e textos que você mudou ficam só neste aparelho até clicar em Publicar.${STORE.settings.publishedAt ? ` Última publicação: ${new Date(STORE.settings.publishedAt).toLocaleString('pt-BR')}.` : ''}</div></div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;">
      <button type="button" class="btn-gold-solid" id="pubBtn" style="height:40px;padding:0 16px;">Publicar no site</button>
      ${isCreatorProfile() ? `<button type="button" class="adm-action-btn" id="pubKeyBtn">${has ? '🔑 Chave OK' : '🔑 Configurar chave'}</button>` : ''}
    </div>`;
  container.prepend(bar);
  document.getElementById('pubKeyBtn')?.addEventListener('click', () => {
    const t = prompt('Cole a chave de publicação do GitHub (token fine-grained com permissão "Contents: Read and write" só no repositório importuai.github.io). Ela fica salva somente neste aparelho:', '');
    if (t === null) return;
    if (t.trim()) localStorage.setItem(GH_TOKEN_KEY, t.trim()); else localStorage.removeItem(GH_TOKEN_KEY);
    showToast(t.trim() ? 'Chave salva neste aparelho.' : 'Chave removida.'); renderAdmView();
  });
  document.getElementById('pubBtn').addEventListener('click', publishStore);
}
async function publishStore() {
  const token = localStorage.getItem(GH_TOKEN_KEY);
  if (!token) return showToast(isAdmProfile() ? 'Configure a chave de publicação primeiro (🔑).' : 'Peça ao ADM para configurar a chave de publicação neste aparelho.');
  if (!confirm('Publicar agora? Em 1–2 minutos todos os clientes verão a versão atual da loja.')) return;
  const btn = document.getElementById('pubBtn'); if (btn) { btn.disabled = true; btn.textContent = 'Publicando...'; }
  try {
    const { team, adminPass, ...pubSettings } = STORE.settings;
    const publishedAt = new Date().toISOString();
    const payload = { publishedAt, publishedBy: opName(), settings: { ...pubSettings, publishedAt }, banners: STORE.banners, products: STORE.products };
    const api = `https://api.github.com/repos/${GH_REPO}/contents/store.json`;
    const headers = { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json' };
    let sha;
    const cur = await fetch(api, { headers });
    if (cur.ok) sha = (await cur.json()).sha;
    const json = JSON.stringify(payload, null, 1);
    const b64 = btoa(unescape(encodeURIComponent(json)));
    const res = await fetch(api, { method: 'PUT', headers, body: JSON.stringify({ message: `Publicação pelo ADM (${opName()})`, content: b64, sha }) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    STORE.settings.publishedAt = publishedAt; saveStore();
    showToast('Publicado! Os clientes verão em 1–2 minutos.');
  } catch (e) {
    showToast(`Não foi possível publicar (${e.message}). Verifique a chave.`);
  }
  renderAdmView();
}
async function loadPublishedStore() {
  try {
    const r = await fetch(`store.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!r.ok) return;
    const pub = await r.json();
    if (!pub || !pub.publishedAt) return;
    const localAt = STORE.settings.publishedAt ? Date.parse(STORE.settings.publishedAt) : 0;
    if (Date.parse(pub.publishedAt) <= localAt) return;
    const keep = { team: STORE.settings.team, adminPass: STORE.settings.adminPass, usdRate: STORE.settings.usdRate };
    STORE.settings = { ...DEFAULT_SETTINGS, ...pub.settings, ...Object.fromEntries(Object.entries(keep).filter(([, v]) => v != null)), publishedAt: pub.publishedAt };
    if (Array.isArray(pub.banners) && pub.banners.length) STORE.banners = pub.banners;
    if (Array.isArray(pub.products) && pub.products.length) STORE.products = pub.products;
    saveStore();
    refreshAllViews();
    applySiteCustomizations();
    if (typeof applySiteDesign === 'function') applySiteDesign();
  } catch (_) {}
}
document.addEventListener('DOMContentLoaded', () => { applySiteCustomizations(); loadPublishedStore(); });

/* ============================================
   v33 — IA OLFATIVA AUTOMÁTICA + PERMISSÕES POR ABA
   ============================================ */
const PERFUME_DB = [
  ['sauvage', 'fresco', ['Bergamota da Calábria', 'Pimenta de Sichuan', 'Ambroxan', 'Lavanda']],
  ['bleu de chanel', 'amadeirado', ['Toranja', 'Incenso', 'Gengibre', 'Sândalo', 'Cedro']],
  ['chanel n 5', 'floral', ['Aldeídos', 'Ylang-Ylang', 'Jasmim', 'Rosa de Maio', 'Sândalo']],
  ['coco mademoiselle', 'floral', ['Laranja', 'Rosa Turca', 'Jasmim', 'Patchouli', 'Baunilha']],
  ['jadore', 'floral', ['Pera', 'Ylang-Ylang', 'Rosa Damascena', 'Jasmim Sambac']],
  ['miss dior', 'floral', ['Peônia', 'Rosa Centifolia', 'Íris', 'Baunilha', 'Almíscar']],
  ['dior homme', 'amadeirado', ['Íris', 'Lavanda', 'Cedro', 'Vetiver', 'Âmbar']],
  ['fahrenheit', 'amadeirado', ['Folha de Violeta', 'Couro', 'Noz-Moscada', 'Cedro']],
  ['la vie est belle', 'floral', ['Íris', 'Pralinê', 'Baunilha', 'Patchouli', 'Pera']],
  ['idole', 'floral', ['Pera', 'Bergamota', 'Rosa', 'Jasmim', 'Almíscar Branco']],
  ['tresor', 'floral', ['Pêssego', 'Rosa', 'Íris', 'Baunilha', 'Âmbar']],
  ['good girl', 'floral', ['Amêndoa', 'Café', 'Jasmim Sambac', 'Tuberosa', 'Fava Tonka', 'Cacau']],
  ['very good girl', 'floral', ['Lichia', 'Groselha Vermelha', 'Rosa', 'Baunilha', 'Vetiver']],
  ['212 vip', 'oriental', ['Maracujá', 'Rum', 'Gardênia', 'Baunilha', 'Fava Tonka']],
  ['212 men', 'fresco', ['Notas Verdes', 'Toranja', 'Gengibre', 'Sândalo', 'Almíscar']],
  ['212 sexy', 'floral', ['Pimenta Rosa', 'Algodão-Doce', 'Baunilha', 'Sândalo']],
  ['bad boy', 'oriental', ['Pimenta Preta', 'Bergamota', 'Sálvia', 'Cacau', 'Fava Tonka']],
  ['1 million', 'oriental', ['Tangerina', 'Canela', 'Rosa', 'Couro', 'Âmbar']],
  ['lady million', 'floral', ['Framboesa', 'Flor de Laranjeira', 'Jasmim', 'Mel', 'Patchouli']],
  ['invictus', 'fresco', ['Notas Marinhas', 'Toranja', 'Folha de Louro', 'Madeira Guaiac', 'Âmbar Cinzento']],
  ['olympea', 'oriental', ['Baunilha Salgada', 'Jasmim Aquático', 'Tangerina Verde', 'Âmbar Cinzento']],
  ['phantom', 'amadeirado', ['Lavanda', 'Limão', 'Baunilha', 'Vetiver', 'Patchouli']],
  ['fame', 'floral', ['Manga', 'Bergamota', 'Jasmim', 'Incenso', 'Baunilha', 'Sândalo']],
  ['scandal', 'floral', ['Mel', 'Gardênia', 'Laranja Sanguínea', 'Patchouli', 'Caramelo']],
  ['le male', 'oriental', ['Lavanda', 'Hortelã', 'Baunilha', 'Canela', 'Fava Tonka']],
  ['le beau', 'amadeirado', ['Coco', 'Bergamota', 'Fava Tonka', 'Madeira']],
  ['la belle', 'floral', ['Pera', 'Baunilha', 'Vetiver', 'Âmbar']],
  ['baccarat rouge', 'oriental', ['Açafrão', 'Jasmim', 'Madeira de Âmbar', 'Âmbar Cinzento', 'Cedro']],
  ['oud wood', 'oriental', ['Oud', 'Pau-Rosa', 'Cardamomo', 'Sândalo', 'Vetiver', 'Baunilha']],
  ['tobacco vanille', 'oriental', ['Folha de Tabaco', 'Baunilha', 'Cacau', 'Fava Tonka', 'Especiarias']],
  ['black orchid', 'oriental', ['Trufa Negra', 'Orquídea Negra', 'Chocolate Amargo', 'Patchouli', 'Baunilha']],
  ['lost cherry', 'floral', ['Cereja Preta', 'Amêndoa Amarga', 'Licor', 'Rosa Turca', 'Fava Tonka']],
  ['ombre leather', 'amadeirado', ['Cardamomo', 'Couro', 'Jasmim Sambac', 'Âmbar', 'Patchouli']],
  ['aventus', 'fresco', ['Abacaxi', 'Bergamota', 'Vidoeiro', 'Patchouli', 'Almíscar', 'Musgo de Carvalho']],
  ['club de nuit', 'fresco', ['Limão', 'Abacaxi', 'Groselha Preta', 'Vidoeiro', 'Almíscar', 'Âmbar']],
  ['khamrah', 'oriental', ['Canela', 'Noz-Moscada', 'Tâmara', 'Pralinê', 'Baunilha', 'Fava Tonka', 'Mirra']],
  ['asad', 'oriental', ['Pimenta Preta', 'Tabaco', 'Abacaxi', 'Café', 'Baunilha', 'Âmbar']],
  ['yara', 'floral', ['Orquídea', 'Heliotrópio', 'Frutas Tropicais', 'Baunilha', 'Almíscar', 'Sândalo']],
  ['fakhar', 'fresco', ['Maçã', 'Bergamota', 'Lavanda', 'Sálvia', 'Fava Tonka', 'Cedro']],
  ['badee al oud', 'oriental', ['Açafrão', 'Noz-Moscada', 'Oud', 'Patchouli', 'Almíscar']],
  ['oud for glory', 'oriental', ['Açafrão', 'Noz-Moscada', 'Oud', 'Patchouli', 'Almíscar']],
  ['nebras', 'floral', ['Frutas Vermelhas', 'Cacau', 'Baunilha', 'Açúcar', 'Fava Tonka']],
  ['eclaire', 'floral', ['Caramelo', 'Leite', 'Açúcar', 'Mel', 'Baunilha', 'Pralinê']],
  ['qaed al fursan', 'oriental', ['Abacaxi', 'Açafrão', 'Jasmim', 'Oud', 'Cedro', 'Âmbar']],
  ['raghba', 'oriental', ['Baunilha', 'Oud', 'Açúcar', 'Incenso', 'Sândalo']],
  ['ameer al oud', 'oriental', ['Oud', 'Baunilha', 'Açúcar', 'Sândalo', 'Notas Amadeiradas']],
  ['9pm', 'oriental', ['Maçã', 'Canela', 'Lavanda', 'Baunilha', 'Fava Tonka', 'Âmbar']],
  ['hawas', 'fresco', ['Maçã', 'Bergamota', 'Canela', 'Notas Aquáticas', 'Âmbar Cinzento', 'Almíscar']],
  ['amber oud', 'oriental', ['Bergamota', 'Melão', 'Abacaxi', 'Âmbar', 'Baunilha', 'Almíscar']],
  ['erba pura', 'fresco', ['Laranja Siciliana', 'Bergamota', 'Frutas Mediterrâneas', 'Almíscar Branco', 'Baunilha', 'Âmbar']],
  ['naxos', 'oriental', ['Lavanda', 'Bergamota', 'Mel', 'Canela', 'Folha de Tabaco', 'Baunilha']],
  ['delina', 'floral', ['Lichia', 'Ruibarbo', 'Rosa Turca', 'Peônia', 'Baunilha', 'Almíscar']],
  ['layton', 'oriental', ['Maçã', 'Lavanda', 'Cardamomo', 'Baunilha', 'Pimenta', 'Sândalo']],
  ['pegasus', 'oriental', ['Amêndoa Amarga', 'Heliotrópio', 'Lavanda', 'Baunilha', 'Sândalo']],
  ['libre', 'floral', ['Lavanda', 'Flor de Laranjeira', 'Tangerina', 'Baunilha de Madagascar', 'Almíscar']],
  ['black opium', 'oriental', ['Café', 'Baunilha', 'Pera', 'Flor de Laranjeira', 'Jasmim', 'Patchouli']],
  ['y edp', 'fresco', ['Maçã', 'Gengibre', 'Bergamota', 'Sálvia', 'Madeira de Âmbar', 'Fava Tonka']],
  ['acqua di gio', 'fresco', ['Notas Marinhas', 'Bergamota', 'Limão', 'Jasmim', 'Cedro', 'Almíscar']],
  ['stronger with you', 'oriental', ['Cardamomo', 'Pimenta Rosa', 'Castanha', 'Baunilha', 'Sálvia']],
  ['si armani', 'floral', ['Cassis', 'Rosa de Maio', 'Frésia', 'Baunilha', 'Patchouli']],
  ['my way', 'floral', ['Flor de Laranjeira', 'Bergamota', 'Tuberosa', 'Jasmim', 'Baunilha']],
  ['eros', 'fresco', ['Hortelã', 'Maçã Verde', 'Limão', 'Fava Tonka', 'Baunilha', 'Cedro']],
  ['dylan blue', 'fresco', ['Bergamota', 'Toranja', 'Notas Aquáticas', 'Ambroxan', 'Incenso', 'Almíscar']],
  ['bright crystal', 'floral', ['Yuzu', 'Romã', 'Peônia', 'Magnólia', 'Lótus', 'Almíscar']],
  ['light blue', 'fresco', ['Limão Siciliano', 'Maçã Verde', 'Bambu', 'Jasmim', 'Cedro', 'Almíscar']],
  ['the one', 'oriental', ['Toranja', 'Coentro', 'Gengibre', 'Âmbar', 'Tabaco', 'Cedro']],
  ['devotion', 'floral', ['Limão Cristalizado', 'Flor de Laranjeira', 'Baunilha', 'Rum']],
  ['angel', 'oriental', ['Algodão-Doce', 'Chocolate', 'Caramelo', 'Patchouli', 'Baunilha', 'Mel']],
  ['alien', 'floral', ['Jasmim Sambac', 'Madeira de Cashmere', 'Âmbar Branco']],
  ['flowerbomb', 'floral', ['Chá', 'Bergamota', 'Jasmim', 'Orquídea', 'Rosa', 'Patchouli']],
  ['spicebomb', 'oriental', ['Canela', 'Açafrão', 'Pimenta', 'Tabaco', 'Couro', 'Vetiver']],
  ['paradoxe', 'floral', ['Pera', 'Tangerina', 'Flor de Laranjeira', 'Jasmim', 'Âmbar', 'Baunilha']],
  ['born in roma', 'floral', ['Groselha Preta', 'Jasmim', 'Baunilha Bourbon', 'Madeira Guaiac']],
  ['terre dhermes', 'amadeirado', ['Laranja', 'Toranja', 'Pimenta', 'Vetiver', 'Cedro']],
  ['chloe', 'floral', ['Peônia', 'Lichia', 'Rosa', 'Magnólia', 'Cedro', 'Âmbar']],
  ['burberry her', 'floral', ['Morango', 'Framboesa', 'Amora', 'Jasmim', 'Baunilha', 'Almíscar']],
  ['goddess', 'oriental', ['Infusão de Baunilha', 'Lavanda', 'Cacau', 'Gengibre']],
  ['ck one', 'fresco', ['Limão', 'Notas Verdes', 'Bergamota', 'Jasmim', 'Almíscar', 'Cedro']],
  ['euphoria', 'oriental', ['Romã', 'Orquídea Negra', 'Lótus', 'Âmbar', 'Mogno']],
  ['angel share', 'oriental', ['Conhaque', 'Canela', 'Fava Tonka', 'Carvalho', 'Pralinê', 'Baunilha']],
  ['bianco latte', 'floral', ['Caramelo', 'Mel', 'Cumarina', 'Baunilha', 'Almíscar Branco']],
  ['cloud ariana', 'floral', ['Lavanda', 'Pera', 'Creme de Coco', 'Pralinê', 'Baunilha', 'Almíscar']],
  ['sol de janeiro', 'floral', ['Pistache', 'Amêndoa', 'Caramelo Salgado', 'Baunilha', 'Sândalo']],
  ['cheriosa', 'floral', ['Pistache', 'Caramelo Salgado', 'Baunilha', 'Jasmim', 'Sândalo']],
  ['cheirosa', 'floral', ['Pistache', 'Caramelo Salgado', 'Baunilha', 'Jasmim', 'Sândalo']]
];

function normStr(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

function detectPerfumeOlfactory(name, brand = '', desc = '') {
  const hay = normStr(`${name} ${brand}`);
  if (!hay) return null;
  for (const [key, family, notes] of PERFUME_DB) {
    if (hay.includes(key)) return { family, notes: [...notes], matched: true };
  }
  const full = normStr(`${name} ${brand} ${desc}`);
  const notes = [];
  let family = 'floral';
  const rules = [
    [/oud|oudh|arabe|arab|lattafa|al haramain|armaf|afnan|oriental|incenso|mirra|açafr|acafrao|ambar|amber/, 'oriental', ['Oud', 'Âmbar', 'Especiarias', 'Baunilha']],
    [/vanil|baunilha|caramel|doce|sweet|gourmand|praline|chocolat|cacau|mel|honey|cereja|cherry|coco|coconut/, 'floral', ['Baunilha', 'Caramelo', 'Fava Tonka', 'Almíscar']],
    [/wood|madeira|cedro|sandalo|vetiver|couro|leather|tabaco|tobacco|homme|intense|noir|black|elixir/, 'amadeirado', ['Cedro', 'Sândalo', 'Vetiver', 'Âmbar']],
    [/aqua|acqua|fresh|fresco|blue|bleu|sport|citric|limao|bergamota|marine|ocean|verao|summer|green|verde/, 'fresco', ['Bergamota', 'Limão Siciliano', 'Notas Aquáticas', 'Almíscar']],
    [/rose|rosa|floral|flor|jasmim|jasmin|peonia|orquidea|bloom|fleur|femme|woman|girl|lady/, 'floral', ['Rosa', 'Jasmim', 'Peônia', 'Almíscar Branco']]
  ];
  for (const [rx, fam, ns] of rules) {
    if (rx.test(full)) { family = fam; ns.forEach(n => { if (!notes.includes(n)) notes.push(n); }); break; }
  }
  if (!notes.length) return { family: 'floral', notes: ['Bergamota', 'Jasmim', 'Baunilha', 'Âmbar'], matched: false };
  return { family, notes: notes.slice(0, 5), matched: false };
}

function bindSmartOlfactoryForm(container) {
  const form = container.querySelector('#admProdForm');
  if (!form) return;
  const fName = form.querySelector('#fName');
  const fBrand = form.querySelector('#fBrand');
  const fFamily = form.querySelector('#fFamily');
  const fNotes = form.querySelector('#fNotes');
  if (!fName || !fNotes || !fFamily) return;

  let manualNotes = Boolean(fNotes.value.trim());
  fNotes.addEventListener('input', () => { manualNotes = Boolean(fNotes.value.trim()); });

  const lbl = fNotes.previousElementSibling;
  const bar = document.createElement('div');
  bar.className = 'smart-olf-bar';
  bar.innerHTML = `<button type="button" class="smart-olf-btn" id="btnSmartOlf">✨ Detectar notas e família automaticamente</button><span class="smart-olf-status" id="smartOlfStatus"></span>`;
  if (lbl) lbl.after(bar); else fNotes.before(bar);

  const runDetect = (force = false) => {
    const res = detectPerfumeOlfactory(fName.value, fBrand?.value || '', form.querySelector('#fDesc')?.value || '');
    const st = document.getElementById('smartOlfStatus');
    if (!res) { if (st && force) st.textContent = 'Digite o nome do perfume primeiro.'; return; }
    if (force || !manualNotes) {
      fFamily.value = res.family;
      fNotes.value = res.notes.join(', ');
      if (st) st.textContent = res.matched ? '✨ Perfume reconhecido! Notas e família preenchidas.' : '✨ Sugestão preenchida pelo estilo do perfume (pode editar).';
    }
  };

  document.getElementById('btnSmartOlf').addEventListener('click', () => { manualNotes = false; runDetect(true); });
  fName.addEventListener('blur', () => runDetect(false));
  fBrand?.addEventListener('blur', () => runDetect(false));
  form.addEventListener('submit', () => { if (!fNotes.value.trim()) runDetect(true); }, true);
}

/* ---------- Permissões individuais por aba ---------- */
const ADM_TABS_META = [
  ['dashboard', '📊 Visão Geral'],
  ['analytics', '📈 Visitas & Insights'],
  ['orders', '📦 Pedidos & Fluxo'],
  ['customers', '👤 Clientes & Senhas'],
  ['accounting', '📒 Contabilidade'],
  ['encomendas', '📝 Encomendas'],
  ['stock', '📥 Entrada / Baixa'],
  ['products', '🧴 Produtos'],
  ['siteeditor', '🎨 Editor do Site'],
  ['team', '👥 Equipe & Senhas'],
  ['settings', '⚙️ Loja & Pagamentos'],
  ['backup', '💾 Backup JSON']
];

function tabsOfMember(m) {
  if (!m) return PROFILES.admin.tabs;
  if (m.id === 'admin') return PROFILES.admin.tabs;
  if (Array.isArray(m.customTabs) && m.customTabs.length) return m.customTabs;
  return PROFILES[profileOf(m)].tabs;
}

function enhanceTeamGranular(container) {
  const team = getTeamList();
  // Protect ADM Criador from being edited/removed by ADM Geral
  if (!isCreatorProfile()) {
    const adminRow = container.querySelectorAll('.adm-team-row')[team.findIndex(x => x.id === 'admin')];
    if (adminRow) {
      adminRow.querySelectorAll('button, select').forEach(el => el.remove());
      const lock = document.createElement('span');
      lock.style.cssText = 'font-size:11.5px;font-weight:800;color:#7a5512;background:rgba(200,155,60,0.16);padding:4px 10px;border-radius:999px;';
      lock.textContent = '🔒 Protegido (ADM Criador)';
      adminRow.appendChild(lock);
    }
  }
  const CREATOR_ONLY_TABS = ['customers', 'siteeditor', 'settings', 'backup'];
  // 1. Per-member expandable tab checkboxes
  container.querySelectorAll('.adm-team-row').forEach((row, i) => {
    const m = team[i];
    if (!m || m.id === 'admin') return;
    const allowed = tabsOfMember(m);
    const wrap = document.createElement('details');
    wrap.className = 'perm-tabs-box';
    wrap.innerHTML = `
      <summary>⚙️ Liberar / travar abas (<strong>${allowed.length}/${ADM_TABS_META.length}</strong> liberadas)</summary>
      <div class="perm-tabs-grid">
        ${ADM_TABS_META.filter(([k]) => isCreatorProfile() || !CREATOR_ONLY_TABS.includes(k)).map(([k, lbl]) => `
          <label class="perm-tab-chk ${allowed.includes(k) ? 'on' : ''}">
            <input type="checkbox" data-m-idx="${i}" data-m-tab="${k}" ${allowed.includes(k) ? 'checked' : ''} />
            <span>${lbl}</span>
          </label>`).join('')}
      </div>`;
    row.style.flexWrap = 'wrap';
    row.appendChild(wrap);
  });

  container.querySelectorAll('[data-m-tab]').forEach(cb => cb.addEventListener('change', () => {
    const idx = Number(cb.dataset.mIdx);
    const m = team[idx];
    if (!m) return;
    const checked = Array.from(container.querySelectorAll(`[data-m-idx="${idx}"]:checked`)).map(x => x.dataset.mTab);
    if (!checked.length) { cb.checked = true; return showToast('Deixe pelo menos 1 aba liberada.'); }
    m.customTabs = checked;
    saveStore();
    cb.closest('.perm-tab-chk')?.classList.toggle('on', cb.checked);
    const sum = cb.closest('details')?.querySelector('summary strong');
    if (sum) sum.textContent = `${checked.length}/${ADM_TABS_META.length}`;
    showToast(`Permissões de ${m.name} salvas (${checked.length} aba(s))!`);
  }));

  // Reset customTabs when profile dropdown changes so preset applies cleanly
  container.querySelectorAll('.team-prof-sel').forEach((sel, i) => {
    sel.addEventListener('change', () => {
      const m = team[i];
      if (m) { m.customTabs = [...PROFILES[sel.value].tabs]; saveStore(); }
    }, true);
  });

  // 2. Add-member form: tab checkboxes pre-filled from selected profile
  const form = container.querySelector('#addTeamForm');
  const roleSel = form?.querySelector('#tmRole');
  if (form && roleSel) {
    const box = document.createElement('div');
    box.className = 'perm-new-box';
    box.innerHTML = `
      <label class="field-label" style="margin-top:8px;">Quais abas esta pessoa pode acessar? <span style="font-weight:600;color:#6B7280;text-transform:none;">(marque para liberar, desmarque para travar)</span></label>
      <div class="perm-tabs-grid" id="newMemberTabs">
        ${ADM_TABS_META.filter(([k]) => isCreatorProfile() || !CREATOR_ONLY_TABS.includes(k)).map(([k, lbl]) => `
          <label class="perm-tab-chk">
            <input type="checkbox" name="newTab" value="${k}" />
            <span>${lbl}</span>
          </label>`).join('')}
      </div>`;
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.before(box);

    const syncPreset = () => {
      const prof = roleSel.selectedOptions?.[0]?.dataset.prof || 'balcao';
      const def = PROFILES[prof]?.tabs || [];
      box.querySelectorAll('input[name="newTab"]').forEach(cb => {
        cb.checked = def.includes(cb.value);
        cb.closest('.perm-tab-chk')?.classList.toggle('on', cb.checked);
      });
    };
    box.querySelectorAll('input[name="newTab"]').forEach(cb => cb.addEventListener('change', () => {
      cb.closest('.perm-tab-chk')?.classList.toggle('on', cb.checked);
    }));
    roleSel.addEventListener('change', syncPreset);
    syncPreset();

    form.addEventListener('submit', () => {
      const chosen = Array.from(box.querySelectorAll('input[name="newTab"]:checked')).map(x => x.value);
      setTimeout(() => {
        const last = team[team.length - 1];
        if (last && chosen.length) { last.customTabs = chosen; saveStore(); renderAdmView(); }
      }, 0);
    }, true);
  }
}

/* ============================================
   v34 — TABELA OLFATIVA ESTILO FRAGRANTICA (PDP + ADM)
   ============================================ */
const ACCORD_COLORS = {
  'doce': ['#E11D48', '#fff'],
  'baunilha': ['#FDE68A', '#451A03'],
  'âmbar': ['#D97706', '#fff'],
  'especiado quente': ['#B45309', '#fff'],
  'especiado fresco': ['#0D9488', '#fff'],
  'amadeirado': ['#78350F', '#fff'],
  'oud': ['#451A03', '#FDE68A'],
  'cítrico': ['#EAB308', '#1F2937'],
  'floral': ['#EC4899', '#fff'],
  'floral branco': ['#F3F4F6', '#111827'],
  'frutado': ['#F97316', '#fff'],
  'aromático': ['#059669', '#fff'],
  'fresco': ['#0EA5E9', '#fff'],
  'aquático': ['#0284C7', '#fff'],
  'almiscarado': ['#9CA3AF', '#111827'],
  'couro': ['#57321A', '#fff'],
  'tabaco': ['#6B3A1E', '#fff'],
  'atalkado': ['#D8B4FE', '#3B0764'],
  'atalcado': ['#D8B4FE', '#3B0764'],
  'gourmand': ['#9D174D', '#fff'],
  'verde': ['#16A34A', '#fff'],
  'café': ['#3E2723', '#fff'],
  'rosa': ['#F43F5E', '#fff']
};

function accordStyle(name) {
  const k = String(name || '').toLowerCase().trim();
  for (const [key, pair] of Object.entries(ACCORD_COLORS)) {
    if (k.includes(key)) return { bg: pair[0], fg: pair[1] };
  }
  return { bg: '#C89B3C', fg: '#0B0B0D' };
}

function buildFragranticaProfile(p) {
  const det = (!p.notes || !p.notes.length) ? detectPerfumeOlfactory(p.name, p.brand, p.description) : null;
  const rawNotes = (p.notes && p.notes.length) ? p.notes : (det ? det.notes : []);
  const fam = p.family || (det ? det.family : 'floral');

  // Pyramid: use saved p.pyramid or smartly split rawNotes
  let top = [], heart = [], base = [];
  if (p.pyramid && (p.pyramid.top?.length || p.pyramid.heart?.length || p.pyramid.base?.length)) {
    top = p.pyramid.top || [];
    heart = p.pyramid.heart || [];
    base = p.pyramid.base || [];
  } else if (rawNotes.length) {
    const n = rawNotes.length;
    if (n <= 2) { top = rawNotes; }
    else if (n === 3) { top = [rawNotes[0]]; heart = [rawNotes[1]]; base = [rawNotes[2]]; }
    else {
      const c1 = Math.ceil(n / 3);
      const c2 = Math.ceil((n - c1) / 2);
      top = rawNotes.slice(0, c1);
      heart = rawNotes.slice(c1, c1 + c2);
      base = rawNotes.slice(c1 + c2);
    }
  }

  // Accords: use saved p.accords or infer from notes + family
  let accords = Array.isArray(p.accords) && p.accords.length ? p.accords : [];
  if (!accords.length) {
    const hay = normStr([...rawNotes, p.name, p.description].join(' '));
    const inferred = [];
    const add = (lbl) => { if (!inferred.includes(lbl)) inferred.push(lbl); };
    if (/baunilha|vanil/.test(hay)) add('Baunilha');
    if (/caramel|praline|acucar|mel|doce|algodao|cacau|chocolat/.test(hay)) add('Doce');
    if (/ambar|amber|mirra|incenso|tonka/.test(hay)) add('Âmbar');
    if (/oud|oudh/.test(hay)) add('Oud');
    if (/canela|pimenta|cardamomo|noz|acafrao|gengibre|especiar/.test(hay)) add('Especiado Quente');
    if (/cedro|sandalo|vetiver|madeira|patchouli|guaiac|vidoeiro/.test(hay)) add('Amadeirado');
    if (/bergamota|limao|laranja|toranja|tangerina|yuzu|citric/.test(hay)) add('Cítrico');
    if (/rosa|peonia|orquidea|magnolia|fresia|floral/.test(hay)) add('Floral');
    if (/jasmim|tuberosa|gardenia|flor de laranjeira/.test(hay)) add('Floral Branco');
    if (/pera|maca|abacaxi|manga|lichia|framboesa|cereja|morango|pessego|frut/.test(hay)) add('Frutado');
    if (/marinh|aquat|fresco|hortela|bambu/.test(hay)) add('Aquático');
    if (/lavanda|salvia|alecrim/.test(hay)) add('Aromático');
    if (/almiscar|musk/.test(hay)) add('Almiscarado');
    if (/couro|leather/.test(hay)) add('Couro');
    if (/tabaco|tobacco/.test(hay)) add('Tabaco');
    if (/cafe|coffee/.test(hay)) add('Café');
    if (/iris|violeta|heliotropio/.test(hay)) add('Atalcado');
    const famFallback = {
      oriental: ['Âmbar', 'Especiado Quente', 'Baunilha', 'Amadeirado'],
      amadeirado: ['Amadeirado', 'Aromático', 'Especiado Quente', 'Âmbar'],
      fresco: ['Cítrico', 'Fresco', 'Aromático', 'Amadeirado'],
      floral: ['Floral', 'Doce', 'Frutado', 'Almiscarado']
    }[fam] || ['Floral', 'Âmbar', 'Doce'];
    famFallback.forEach(add);
    accords = inferred.slice(0, 6);
  }
  return { accords, top, heart, base };
}

function renderFragranticaCard(p) {
  const { accords, top, heart, base } = buildFragranticaProfile(p);
  if (!accords.length && !top.length) return '';
  const widths = [100, 88, 76, 65, 55, 46];
  const fragUrl = `https://www.fragrantica.com.br/busca/?query=${encodeURIComponent(`${p.brand} ${p.name}`.trim())}`;
  return `
    <div class="frag-card">
      <div class="frag-head">
        <div>
          <div class="frag-eyebrow">✦ Tabela Olfativa</div>
          <h3 class="frag-title">Principais Acordes &amp; Pirâmide</h3>
        </div>
        <a href="${fragUrl}" target="_blank" rel="noopener" class="frag-link">Ver no Fragrantica ↗</a>
      </div>
      <div class="frag-grid">
        <div class="frag-accords">
          <div class="frag-sub">Principais Acordes</div>
          ${accords.map((a, i) => {
            const st = accordStyle(a);
            return `<div class="frag-bar" style="width:${widths[i] || 44}%;background:${st.bg};color:${st.fg};">${accEsc(a)}</div>`;
          }).join('')}
        </div>
        <div class="frag-pyramid">
          ${top.length ? `<div class="frag-tier"><div class="frag-sub">Notas de Topo</div><div class="frag-pills">${top.map(n => `<span>${accEsc(n)}</span>`).join('')}</div></div>` : ''}
          ${heart.length ? `<div class="frag-tier"><div class="frag-sub">Notas de Coração</div><div class="frag-pills">${heart.map(n => `<span>${accEsc(n)}</span>`).join('')}</div></div>` : ''}
          ${base.length ? `<div class="frag-tier"><div class="frag-sub">Notas de Fundo</div><div class="frag-pills">${base.map(n => `<span>${accEsc(n)}</span>`).join('')}</div></div>` : ''}
        </div>
      </div>
    </div>`;
}

function parseFragranticaText(txt) {
  const raw = String(txt || '').replace(/\r/g, '\n');
  const get = (rx) => {
    const m = raw.match(rx);
    if (!m) return [];
    return m[1].split(/[,•|\n;]+|\be\b/i).map(s => s.replace(/^[-–:\s]+|[-–.\s]+$/g, '').trim()).filter(s => s.length > 1 && s.length < 40);
  };
  const top = get(/(?:notas de topo|sa[ií]da|top notes)[^:\n]*[:\n]\s*([^\n]+(?:\n(?!(?:notas de|cora[cç][aã]o|fundo|base|principais|acordes))[^\n]+)*)/i);
  const heart = get(/(?:notas de cora[cç][aã]o|cora[cç][aã]o|heart notes|middle notes)[^:\n]*[:\n]\s*([^\n]+(?:\n(?!(?:notas de|fundo|base|principais|acordes))[^\n]+)*)/i);
  const base = get(/(?:notas de fundo|fundo|base notes)[^:\n]*[:\n]\s*([^\n]+(?:\n(?!(?:principais|acordes))[^\n]+)*)/i);
  const accords = get(/(?:principais acordes|main accords)[^:\n]*[:\n]\s*([^\n]+(?:\n(?!(?:notas de|topo|cora[cç][aã]o|fundo))[^\n]+)*)/i);
  return { top, heart, base, accords: accords.slice(0, 6) };
}

function enhanceFragranticaAdmForm(container) {
  const form = container.querySelector('#admProdForm');
  const bar = container.querySelector('.smart-olf-bar');
  if (!form || !bar) return;
  const fName = form.querySelector('#fName');
  const fBrand = form.querySelector('#fBrand');
  const fNotes = form.querySelector('#fNotes');

  // Add "Consultar no Fragrantica" button next to Smart Detect
  const fragBtn = document.createElement('button');
  fragBtn.type = 'button';
  fragBtn.className = 'frag-adm-btn';
  fragBtn.textContent = '🔍 Consultar no Fragrantica.com.br';
  fragBtn.addEventListener('click', () => {
    const q = `${fBrand?.value || ''} ${fName?.value || ''}`.trim();
    window.open(`https://www.fragrantica.com.br/busca/?query=${encodeURIComponent(q)}`, '_blank', 'noopener');
  });
  bar.insertBefore(fragBtn, bar.querySelector('.smart-olf-status'));

  // Collapsible Fragrantica paste helper
  const p = STORE.products.find(x => x.id === editingProductId) || {};
  const box = document.createElement('details');
  box.className = 'frag-paste-box';
  box.innerHTML = `
    <summary>📋 Colar tabela do Fragrantica (Topo, Coração, Fundo e Acordes)</summary>
    <div class="frag-paste-inner">
      <textarea class="field-input" id="fFragPaste" rows="3" style="height:auto;padding-top:8px;" placeholder="Cole aqui o texto copiado do Fragrantica.com.br (ex: Notas de Topo: ... Notas de Coração: ... Notas de Fundo: ...) e clique em Extrair"></textarea>
      <button type="button" class="adm-action-btn" id="btnFragParse" style="margin:6px 0 10px;">✨ Extrair pirâmide automaticamente</button>
      <div class="adm-form-grid">
        <div><label class="field-label">Notas de Topo</label><input class="field-input" id="fPyrTop" value="${accEsc((p.pyramid?.top || []).join(', '))}" placeholder="Bergamota, Canela" /></div>
        <div><label class="field-label">Notas de Coração</label><input class="field-input" id="fPyrHeart" value="${accEsc((p.pyramid?.heart || []).join(', '))}" placeholder="Tâmara, Pralinê" /></div>
        <div><label class="field-label">Notas de Fundo</label><input class="field-input" id="fPyrBase" value="${accEsc((p.pyramid?.base || []).join(', '))}" placeholder="Baunilha, Âmbar, Mirra" /></div>
        <div><label class="field-label">Principais Acordes</label><input class="field-input" id="fAccords" value="${accEsc((p.accords || []).join(', '))}" placeholder="Doce, Baunilha, Âmbar, Especiado Quente" /></div>
      </div>
    </div>`;
  fNotes.after(box);

  document.getElementById('btnFragParse').addEventListener('click', () => {
    const parsed = parseFragranticaText(document.getElementById('fFragPaste').value);
    if (parsed.top.length) document.getElementById('fPyrTop').value = parsed.top.join(', ');
    if (parsed.heart.length) document.getElementById('fPyrHeart').value = parsed.heart.join(', ');
    if (parsed.base.length) document.getElementById('fPyrBase').value = parsed.base.join(', ');
    if (parsed.accords.length) document.getElementById('fAccords').value = parsed.accords.join(', ');
    const all = [...parsed.top, ...parsed.heart, ...parsed.base];
    if (all.length) fNotes.value = all.join(', ');
    showToast(all.length || parsed.accords.length ? 'Pirâmide e acordes extraídos do Fragrantica!' : 'Cole o texto com "Notas de Topo / Coração / Fundo".');
  });
}

/* ============================================
   v37 — ESTÚDIO VISUAL DE MARKETING (EDITOR PRO)
   ============================================ */
let editorSubTab = 'blocks';
const DESIGN_DEFAULTS = {
  bgColor: '#08080A',
  accentColor: '#C89B3C',
  topBarBg: '#0B0B0D',
  cardBg: '#FFFFFF',
  bgImage: '',
  bgOpacity: 25,
  titleFont: 'Plus Jakarta Sans',
  bodyFont: 'Plus Jakarta Sans',
  fontScale: 100,
  radius: 16,
  logoScale: 100,
  alertEnabled: false,
  alertText: '🔥 Reposição de perfumes árabes hoje! Estoque limitado em Ciudad del Este.',
  alertStyle: 'gold',
  alertLink: '',
  popupEnabled: false,
  popupTitle: 'Novidade na Import Uai ✨',
  popupBody: 'Chegaram novos perfumes importados e árabes lacrados. Garanta o seu para retirada em Ciudad del Este!',
  popupImg: '',
  popupBtnText: 'Ver novidades',
  popupBtnRoute: 'produtos'
};

function getDesign() {
  return { ...DESIGN_DEFAULTS, ...(STORE.settings.design || {}) };
}

function loadGoogleFont(name) {
  if (!name || name === 'Plus Jakarta Sans') return;
  const id = 'gf-' + name.replace(/\s+/g, '-').toLowerCase();
  if (document.getElementById(id)) return;
  const link = document.createElement('link');
  link.id = id;
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(name)}:wght@400;600;700;800&display=swap`;
  document.head.appendChild(link);
}

function applySiteDesign() {
  const d = getDesign();
  loadGoogleFont(d.titleFont);
  loadGoogleFont(d.bodyFont);

  let styleEl = document.getElementById('importuaiDesignVars');
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = 'importuaiDesignVars';
    document.head.appendChild(styleEl);
  }
  const bgLayer = d.bgImage
    ? `body::before{content:'';position:fixed;inset:0;z-index:-1;background:url("${d.bgImage.replace(/"/g, '\\"')}") center/cover no-repeat;opacity:${(Number(d.bgOpacity || 25) / 100).toFixed(2)};pointer-events:none;}`
    : '';
  styleEl.textContent = `
    :root {
      --gold: ${d.accentColor};
      --gold-grad: linear-gradient(135deg, ${d.accentColor}, ${d.accentColor}dd);
    }
    body { background-color: ${d.bgColor} !important; font-family: "${d.bodyFont}", sans-serif !important; font-size: ${(14 * (Number(d.fontScale || 100) / 100)).toFixed(2)}px; }
    h1, h2, h3, .section-title, .hero-title, .statement-headline { font-family: "${d.titleFont}", sans-serif !important; }
    .announcement-bar { background: ${d.topBarBg} !important; }
    .product-card, .how-main-card, .pdp-card, .enc-card { background: ${d.cardBg} !important; border-radius: ${Number(d.radius || 16)}px !important; }
    .brand-logo-img { transform: scale(${(Number(d.logoScale || 100) / 100).toFixed(2)}); transform-origin: left center; }
    ${bgLayer}
  `;

  // Extra Marketing Alert Banner
  let alertBar = document.getElementById('mktAlertBar');
  if (d.alertEnabled && d.alertText) {
    if (!alertBar) {
      alertBar = document.createElement('div');
      alertBar.id = 'mktAlertBar';
      const header = document.getElementById('siteHeader');
      if (header) header.prepend(alertBar);
    }
    const styles = {
      gold: 'background:linear-gradient(90deg,#E5C168,#C89B3C);color:#0B0B0D;',
      red: 'background:#DC2626;color:#FFFFFF;',
      green: 'background:#16A34A;color:#FFFFFF;',
      black: 'background:#0B0B0D;color:#E5C168;border-bottom:1px solid rgba(200,155,60,0.4);'
    };
    alertBar.style.cssText = `padding:7px 14px;text-align:center;font-size:12.5px;font-weight:800;letter-spacing:0.01em;${styles[d.alertStyle] || styles.gold}`;
    alertBar.innerHTML = d.alertLink
      ? `<a href="${accEsc(d.alertLink)}" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline;">${accEsc(d.alertText)}</a>`
      : accEsc(d.alertText);
  } else if (alertBar) {
    alertBar.remove();
  }
}

function showMktPopup(force = false) {
  const d = getDesign();
  if (!force && (!d.popupEnabled || sessionStorage.getItem('iu_popup_seen') || location.search.includes('adm=1'))) return;
  if (!force) sessionStorage.setItem('iu_popup_seen', '1');
  document.getElementById('mktPopupOverlay')?.remove();
  const ov = document.createElement('div');
  ov.id = 'mktPopupOverlay';
  ov.className = 'mkt-popup-overlay';
  ov.innerHTML = `
    <div class="mkt-popup-card" role="dialog" aria-modal="true">
      <button type="button" class="mkt-popup-close" aria-label="Fechar">&times;</button>
      ${d.popupImg ? `<img src="${d.popupImg}" alt="" class="mkt-popup-img" />` : ''}
      <div class="mkt-popup-body">
        <h3>${accEsc(d.popupTitle)}</h3>
        <p>${accEsc(d.popupBody)}</p>
        <button type="button" class="btn-gold-solid mkt-popup-cta">${accEsc(d.popupBtnText || 'Ver ofertas')}</button>
      </div>
    </div>`;
  document.body.appendChild(ov);
  const close = () => ov.remove();
  ov.querySelector('.mkt-popup-close').addEventListener('click', close);
  ov.addEventListener('click', (e) => { if (e.target === ov) close(); });
  ov.querySelector('.mkt-popup-cta').addEventListener('click', () => {
    close();
    if (d.popupBtnRoute && d.popupBtnRoute.startsWith('http')) window.open(d.popupBtnRoute, '_blank', 'noopener');
    else navigateTo(d.popupBtnRoute || 'produtos');
  });
}

function renderSiteEditorTab(container) {
  updateAdmOperatorBadge();
  const d = getDesign();
  const layout = getLayout();
  const lblOf = (k) => (HOME_SECTIONS.find(s => s[0] === k) || [k, k])[1];
  const saveD = (patch, rerender = false) => {
    STORE.settings.design = { ...getDesign(), ...patch };
    saveStore();
    applySiteDesign();
    if (rerender) renderAdmView();
  };

  const subTabs = [
    ['blocks', '🧩 Arrastar Blocos'],
    ['banners', '🖼️ Banners Hero'],
    ['colors', '🎨 Cores & Fundo'],
    ['fonts', '🔤 Fontes & Estilo'],
    ['alerts', '📣 Alertas & Pop-up'],
    ['texts', '✏️ Textos & Logo'],
    ['admmenu', '📋 Menu do ADM']
  ];

  if (editorSubTab === 'banners') {
    const prevTab = admTab;
    admTab = 'banners';
    renderAdmViewCore();
    admTab = prevTab;
    const hdr = container.querySelector('.adm-header');
    const nav = document.createElement('div');
    nav.className = 'ord-stage-tabs';
    nav.innerHTML = subTabs.map(([k, l]) => `<button type="button" class="ord-stage-tab ${editorSubTab === k ? 'active' : ''}" data-ed-sub="${k}">${l}</button>`).join('');
    if (hdr) hdr.after(nav); else container.prepend(nav);
    nav.querySelectorAll('[data-ed-sub]').forEach(b => b.addEventListener('click', () => { editorSubTab = b.dataset.edSub; renderAdmView(); }));
    return;
  }

  let bodyHtml = '';

  if (editorSubTab === 'blocks') {
    bodyHtml = `
      <div class="adm-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
          <div>
            <h3 class="acc-h3" style="margin:0;">Arraste os blocos para mudar de lugar</h3>
            <p style="font-size:12px;color:#6B7280;margin:2px 0 0;">Segure em <strong>⋮⋮</strong> e arraste para cima ou para baixo (ou use ▲ ▼ no celular).</p>
          </div>
          <button type="button" class="adm-action-btn" id="secReset">↺ Ordem original</button>
        </div>
        <div class="sec-list" id="secDragList">
          ${layout.map((it, i) => `
            <div class="sec-row ${it.visible === false ? 'sec-off' : ''}" draggable="true" data-drag-idx="${i}">
              <span class="sec-handle" title="Arrastar">⋮⋮</span>
              <span class="sec-num">${i + 1}</span>
              <strong class="sec-name">${lblOf(it.key)}</strong>
              <button type="button" class="adm-action-btn" data-sec-up="${i}" ${i === 0 ? 'disabled' : ''}>▲</button>
              <button type="button" class="adm-action-btn" data-sec-down="${i}" ${i === layout.length - 1 ? 'disabled' : ''}>▼</button>
              <button type="button" class="adm-action-btn ${it.visible === false ? '' : 'sec-vis-on'}" data-sec-vis="${i}">${it.visible === false ? '🙈 Oculta' : '👁️ Visível'}</button>
            </div>`).join('')}
        </div>
      </div>`;
  } else if (editorSubTab === 'colors') {
    const presets = [
      ['Preto & Dourado (Oficial)', '#08080A', '#C89B3C', '#0B0B0D', '#FFFFFF'],
      ['Preto & Prata Luxo', '#0A0B0E', '#CBD5E1', '#111318', '#FFFFFF'],
      ['Noite Esmeralda', '#06130E', '#10B981', '#042F2E', '#FFFFFF'],
      ['Borgonha & Ouro', '#16070B', '#D4AF37', '#2B0A13', '#FFFFFF']
    ];
    bodyHtml = `
      <div class="adm-panel">
        <h3 class="acc-h3">Temas prontos (1 clique)</h3>
        <div class="ed-preset-grid">
          ${presets.map(([nm, bg, ac, tb, cd], i) => `
            <button type="button" class="ed-preset-btn" data-theme-preset="${i}">
              <span class="ed-swatches"><i style="background:${bg}"></i><i style="background:${ac}"></i><i style="background:${cd}"></i></span>
              <strong>${nm}</strong>
            </button>`).join('')}
        </div>
      </div>
      <div class="adm-panel">
        <h3 class="acc-h3">Cores personalizadas</h3>
        <div class="ed-color-grid">
          <label class="ed-color-item"><span>Fundo do site</span><input type="color" id="edBgColor" value="${d.bgColor}" /><code>${d.bgColor}</code></label>
          <label class="ed-color-item"><span>Cor destaque / botões</span><input type="color" id="edAccentColor" value="${d.accentColor}" /><code>${d.accentColor}</code></label>
          <label class="ed-color-item"><span>Faixa do topo</span><input type="color" id="edTopBarBg" value="${d.topBarBg}" /><code>${d.topBarBg}</code></label>
          <label class="ed-color-item"><span>Fundo dos cards</span><input type="color" id="edCardBg" value="${d.cardBg}" /><code>${d.cardBg}</code></label>
        </div>
      </div>
      <div class="adm-panel">
        <h3 class="acc-h3">Imagem de fundo do site (opcional)</h3>
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:10px;">
          <input type="file" accept="image/*" id="edBgFile" style="font-size:12px;" />
          <input class="field-input" id="edBgUrl" value="${d.bgImage.startsWith('data:') ? '' : accEsc(d.bgImage)}" placeholder="Ou cole URL da imagem..." style="flex:1;min-width:180px;margin:0;" />
          ${d.bgImage ? '<button type="button" class="adm-action-btn adm-action-btn--danger" id="edBgClear">Remover fundo</button>' : ''}
        </div>
        <label class="field-label">Transparência da imagem de fundo: <strong id="edBgOpVal">${d.bgOpacity}%</strong></label>
        <input type="range" min="5" max="80" value="${d.bgOpacity}" id="edBgOp" style="width:100%;accent-color:var(--gold);" />
      </div>`;
  } else if (editorSubTab === 'fonts') {
    const titleFonts = ['Plus Jakarta Sans', 'Playfair Display', 'Cinzel', 'Montserrat', 'Cormorant Garamond', 'Poppins'];
    const bodyFonts = ['Plus Jakarta Sans', 'Inter', 'Montserrat', 'Poppins', 'DM Sans'];
    bodyHtml = `
      <div class="adm-panel">
        <h3 class="acc-h3">Fontes e Tipografia</h3>
        <div class="adm-form-grid">
          <div><label class="field-label">Fonte dos Títulos</label><select class="field-select" id="edTitleFont">${titleFonts.map(f => `<option ${d.titleFont === f ? 'selected' : ''}>${f}</option>`).join('')}</select></div>
          <div><label class="field-label">Fonte dos Textos</label><select class="field-select" id="edBodyFont">${bodyFonts.map(f => `<option ${d.bodyFont === f ? 'selected' : ''}>${f}</option>`).join('')}</select></div>
        </div>
        <label class="field-label">Tamanho das letras: <strong id="edFontScaleVal">${d.fontScale}%</strong></label>
        <input type="range" min="90" max="115" value="${d.fontScale}" id="edFontScale" style="width:100%;accent-color:var(--gold);margin-bottom:14px;" />
        <label class="field-label">Formato dos cantos (cards e blocos): <strong id="edRadiusVal">${d.radius}px</strong></label>
        <input type="range" min="0" max="28" value="${d.radius}" id="edRadius" style="width:100%;accent-color:var(--gold);" />
      </div>`;
  } else if (editorSubTab === 'alerts') {
    bodyHtml = `
      <div class="adm-panel">
        <h3 class="acc-h3">Faixa de Alerta Extra no Topo</h3>
        <label class="perm-tab-chk ${d.alertEnabled ? 'on' : ''}" style="margin-bottom:10px;width:fit-content;">
          <input type="checkbox" id="edAlertOn" ${d.alertEnabled ? 'checked' : ''} /> <span>Ativar faixa de alerta no topo do site</span>
        </label>
        <label class="field-label">Texto do alerta</label>
        <input class="field-input" id="edAlertText" value="${accEsc(d.alertText)}" maxlength="180" />
        <div class="adm-form-grid">
          <div><label class="field-label">Cor da faixa</label><select class="field-select" id="edAlertStyle">
            <option value="gold" ${d.alertStyle === 'gold' ? 'selected' : ''}>Dourado destaque</option>
            <option value="red" ${d.alertStyle === 'red' ? 'selected' : ''}>Vermelho urgência</option>
            <option value="green" ${d.alertStyle === 'green' ? 'selected' : ''}>Verde aviso</option>
            <option value="black" ${d.alertStyle === 'black' ? 'selected' : ''}>Preto com letra dourada</option>
          </select></div>
          <div><label class="field-label">Link ao clicar (opcional)</label><input class="field-input" id="edAlertLink" value="${accEsc(d.alertLink)}" placeholder="https://..." /></div>
        </div>
        <button type="button" class="btn-gold-solid" id="edAlertSave">Salvar alerta</button>
      </div>
      <div class="adm-panel">
        <h3 class="acc-h3">Pop-up Promocional (ao abrir o site)</h3>
        <label class="perm-tab-chk ${d.popupEnabled ? 'on' : ''}" style="margin-bottom:10px;width:fit-content;">
          <input type="checkbox" id="edPopOn" ${d.popupEnabled ? 'checked' : ''} /> <span>Mostrar pop-up para novos visitantes</span>
        </label>
        <label class="field-label">Título do pop-up</label>
        <input class="field-input" id="edPopTitle" value="${accEsc(d.popupTitle)}" maxlength="90" />
        <label class="field-label">Mensagem</label>
        <textarea class="field-input" id="edPopBody" rows="3" style="height:auto;padding-top:8px;">${accEsc(d.popupBody)}</textarea>
        <div class="adm-form-grid">
          <div><label class="field-label">Texto do botão</label><input class="field-input" id="edPopBtn" value="${accEsc(d.popupBtnText)}" /></div>
          <div><label class="field-label">Para onde o botão leva</label><select class="field-select" id="edPopRoute">
            <option value="produtos" ${d.popupBtnRoute === 'produtos' ? 'selected' : ''}>Todos os Produtos</option>
            <option value="encomenda" ${d.popupBtnRoute === 'encomenda' ? 'selected' : ''}>Página de Encomendas</option>
            <option value="como-comprar" ${d.popupBtnRoute === 'como-comprar' ? 'selected' : ''}>Como Comprar</option>
          </select></div>
        </div>
        <label class="field-label">Imagem do pop-up (opcional)</label>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px;">
          <input type="file" accept="image/*" id="edPopFile" style="font-size:12px;" />
          ${d.popupImg ? '<button type="button" class="adm-action-btn adm-action-btn--danger" id="edPopImgClear">Remover imagem</button>' : ''}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn-gold-solid" id="edPopSave">Salvar pop-up</button>
          <button type="button" class="btn-black-solid" id="edPopTest">👁️ Testar pop-up agora</button>
        </div>
      </div>`;
  } else if (editorSubTab === 'admmenu') {
    const ord = getAdmMenuOrder();
    const labels = STORE.settings.admMenuLabels || {};
    bodyHtml = `
      <div class="adm-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
          <div>
            <h3 class="acc-h3" style="margin:0;">Ordem e nomes do Menu Lateral do ADM</h3>
            <p style="font-size:12px;color:#6B7280;margin:2px 0 0;">Arraste em <strong>⋮⋮</strong> (ou use ▲ ▼) para colocar qualquer aba primeiro, e edite o nome se quiser.</p>
          </div>
          <button type="button" class="adm-action-btn" id="admMenuReset">↺ Restaurar padrão</button>
        </div>
        <div class="sec-list" id="admMenuDragList">
          ${ord.map((k, i) => {
            const defLbl = (ADM_TABS_META.find(x => x[0] === k) || [k, k])[1];
            const curLbl = labels[k] || defLbl;
            return `
            <div class="sec-row" draggable="true" data-am-drag="${i}">
              <span class="sec-handle" title="Arrastar">⋮⋮</span>
              <span class="sec-num">${i + 1}</span>
              <input type="text" class="field-input" data-am-lbl="${k}" value="${accEsc(curLbl)}" style="flex:1;height:34px;margin:0;font-size:13px;font-weight:700;" />
              <button type="button" class="adm-action-btn" data-am-up="${i}" ${i === 0 ? 'disabled' : ''}>▲</button>
              <button type="button" class="adm-action-btn" data-am-down="${i}" ${i === ord.length - 1 ? 'disabled' : ''}>▼</button>
            </div>`;
          }).join('')}
        </div>
      </div>
      <div class="adm-panel">
        <h3 class="acc-h3">Nomes dos Perfis de Acesso <span>(renomeie como quiser)</span></h3>
        <div class="adm-form-grid">
          ${Object.keys(PROFILES).map(k => `
            <div>
              <label class="field-label">${PROFILES[k].lbl.split(' (')[0]}</label>
              <input type="text" class="field-input" data-prof-lbl="${k}" value="${accEsc(profileLabel(k))}" />
            </div>`).join('')}
        </div>
      </div>`;
  } else {
    bodyHtml = `
      <form class="adm-panel" id="siteTextForm">
        <h3 class="acc-h3">Textos da tela principal &amp; Logo</h3>
        <label class="field-label">Tamanho da Logo no topo: <strong id="edLogoScaleVal">${d.logoScale}%</strong></label>
        <input type="range" min="80" max="140" value="${d.logoScale}" id="edLogoScale" style="width:100%;accent-color:var(--gold);margin-bottom:14px;" />
        ${SITE_TEXT_FIELDS.map(([k, l, h]) => `<label class="field-label">${l}${h ? ` <span style="font-weight:600;color:#6B7280;text-transform:none;">${h}</span>` : ''}</label><input class="field-input" data-site-text="${k}" value="${accEsc(siteText(k))}" maxlength="220" />`).join('')}
        <button type="submit" class="btn-gold-solid" style="margin-top:12px;">Salvar textos</button>
      </form>`;
  }

  container.innerHTML = `
    <div class="adm-header"><div>
      <h2 class="adm-title">🎨 Estúdio de Marketing</h2>
      <p class="adm-sub">Personalize cores, fundo, fontes, alertas, pop-ups, textos e arraste os blocos do site — tudo visual e sem código.</p>
    </div></div>
    <div class="ord-stage-tabs">
      ${subTabs.map(([k, l]) => `<button type="button" class="ord-stage-tab ${editorSubTab === k ? 'active' : ''}" data-ed-sub="${k}">${l}</button>`).join('')}
    </div>
    ${bodyHtml}
  `;

  container.querySelectorAll('[data-ed-sub]').forEach(b => b.addEventListener('click', () => { editorSubTab = b.dataset.edSub; renderAdmView(); }));

  if (editorSubTab === 'blocks') {
    const saveLayout = (l) => { STORE.settings.homeLayout = l; saveStore(); applySiteCustomizations(); renderAdmView(); };
    container.querySelectorAll('[data-sec-up]').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.secUp; const l = getLayout(); [l[i - 1], l[i]] = [l[i], l[i - 1]]; saveLayout(l); }));
    container.querySelectorAll('[data-sec-down]').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.secDown; const l = getLayout(); [l[i + 1], l[i]] = [l[i], l[i + 1]]; saveLayout(l); }));
    container.querySelectorAll('[data-sec-vis]').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.secVis; const l = getLayout(); l[i].visible = l[i].visible === false; saveLayout(l); }));
    document.getElementById('secReset').addEventListener('click', () => { if (confirm('Voltar à ordem original?')) saveLayout(HOME_SECTIONS.map(s => ({ key: s[0], visible: true }))); });

    let dragFrom = null;
    container.querySelectorAll('[data-drag-idx]').forEach(row => {
      row.addEventListener('dragstart', () => { dragFrom = +row.dataset.dragIdx; row.classList.add('sec-dragging'); });
      row.addEventListener('dragend', () => row.classList.remove('sec-dragging'));
      row.addEventListener('dragover', (e) => { e.preventDefault(); row.classList.add('sec-drag-over'); });
      row.addEventListener('dragleave', () => row.classList.remove('sec-drag-over'));
      row.addEventListener('drop', (e) => {
        e.preventDefault();
        row.classList.remove('sec-drag-over');
        const to = +row.dataset.dragIdx;
        if (dragFrom === null || dragFrom === to) return;
        const l = getLayout();
        const [moved] = l.splice(dragFrom, 1);
        l.splice(to, 0, moved);
        saveLayout(l);
        showToast('Ordem dos blocos atualizada!');
      });
    });
  } else if (editorSubTab === 'colors') {
    const presets = [
      ['#08080A', '#C89B3C', '#0B0B0D', '#FFFFFF'],
      ['#0A0B0E', '#CBD5E1', '#111318', '#FFFFFF'],
      ['#06130E', '#10B981', '#042F2E', '#FFFFFF'],
      ['#16070B', '#D4AF37', '#2B0A13', '#FFFFFF']
    ];
    container.querySelectorAll('[data-theme-preset]').forEach(b => b.addEventListener('click', () => {
      const [bgColor, accentColor, topBarBg, cardBg] = presets[+b.dataset.themePreset];
      saveD({ bgColor, accentColor, topBarBg, cardBg }, true);
      showToast('Tema aplicado!');
    }));
    [['edBgColor', 'bgColor'], ['edAccentColor', 'accentColor'], ['edTopBarBg', 'topBarBg'], ['edCardBg', 'cardBg']].forEach(([id, key]) => {
      document.getElementById(id)?.addEventListener('input', (e) => {
        saveD({ [key]: e.target.value });
        const code = e.target.nextElementSibling; if (code) code.textContent = e.target.value;
      });
    });
    document.getElementById('edBgOp')?.addEventListener('input', (e) => {
      document.getElementById('edBgOpVal').textContent = e.target.value + '%';
      saveD({ bgOpacity: Number(e.target.value) });
    });
    document.getElementById('edBgUrl')?.addEventListener('change', (e) => { saveD({ bgImage: e.target.value.trim() }, true); showToast('Fundo atualizado!'); });
    document.getElementById('edBgClear')?.addEventListener('click', () => { saveD({ bgImage: '' }, true); showToast('Imagem de fundo removida.'); });
    document.getElementById('edBgFile')?.addEventListener('change', (e) => {
      const f = e.target.files?.[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => { saveD({ bgImage: r.result }, true); showToast('Imagem de fundo aplicada!'); };
      r.readAsDataURL(f);
    });
  } else if (editorSubTab === 'fonts') {
    document.getElementById('edTitleFont')?.addEventListener('change', (e) => { saveD({ titleFont: e.target.value }); showToast(`Fonte dos títulos: ${e.target.value}`); });
    document.getElementById('edBodyFont')?.addEventListener('change', (e) => { saveD({ bodyFont: e.target.value }); showToast(`Fonte dos textos: ${e.target.value}`); });
    document.getElementById('edFontScale')?.addEventListener('input', (e) => {
      document.getElementById('edFontScaleVal').textContent = e.target.value + '%';
      saveD({ fontScale: Number(e.target.value) });
    });
    document.getElementById('edRadius')?.addEventListener('input', (e) => {
      document.getElementById('edRadiusVal').textContent = e.target.value + 'px';
      saveD({ radius: Number(e.target.value) });
    });
  } else if (editorSubTab === 'alerts') {
    document.getElementById('edAlertSave')?.addEventListener('click', () => {
      saveD({
        alertEnabled: document.getElementById('edAlertOn').checked,
        alertText: document.getElementById('edAlertText').value.trim(),
        alertStyle: document.getElementById('edAlertStyle').value,
        alertLink: document.getElementById('edAlertLink').value.trim()
      }, true);
      showToast('Alerta do topo salvo!');
    });
    document.getElementById('edPopSave')?.addEventListener('click', () => {
      saveD({
        popupEnabled: document.getElementById('edPopOn').checked,
        popupTitle: document.getElementById('edPopTitle').value.trim(),
        popupBody: document.getElementById('edPopBody').value.trim(),
        popupBtnText: document.getElementById('edPopBtn').value.trim(),
        popupBtnRoute: document.getElementById('edPopRoute').value
      }, true);
      showToast('Pop-up salvo!');
    });
    document.getElementById('edPopTest')?.addEventListener('click', () => showMktPopup(true));
    document.getElementById('edPopImgClear')?.addEventListener('click', () => { saveD({ popupImg: '' }, true); showToast('Imagem removida.'); });
    document.getElementById('edPopFile')?.addEventListener('change', (e) => {
      const f = e.target.files?.[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => { saveD({ popupImg: r.result }, true); showToast('Imagem do pop-up salva!'); };
      r.readAsDataURL(f);
    });
  } else if (editorSubTab === 'admmenu') {
    const saveOrd = (o) => { STORE.settings.admMenuOrder = o; saveStore(); applyAdmMenuOrder(); renderAdmView(); };
    container.querySelectorAll('[data-am-up]').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.amUp; const o = getAdmMenuOrder(); [o[i - 1], o[i]] = [o[i], o[i - 1]]; saveOrd(o); }));
    container.querySelectorAll('[data-am-down]').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.amDown; const o = getAdmMenuOrder(); [o[i + 1], o[i]] = [o[i], o[i + 1]]; saveOrd(o); }));
    container.querySelectorAll('[data-am-lbl]').forEach(inp => inp.addEventListener('change', () => {
      if (!STORE.settings.admMenuLabels) STORE.settings.admMenuLabels = {};
      STORE.settings.admMenuLabels[inp.dataset.amLbl] = inp.value.trim();
      saveStore(); applyAdmMenuOrder(); showToast('Nome da aba atualizado!');
    }));
    container.querySelectorAll('[data-prof-lbl]').forEach(inp => inp.addEventListener('change', () => {
      if (!STORE.settings.profileLabels) STORE.settings.profileLabels = {};
      STORE.settings.profileLabels[inp.dataset.profLbl] = inp.value.trim();
      saveStore(); showToast('Nome do perfil atualizado!');
    }));
    document.getElementById('admMenuReset')?.addEventListener('click', () => {
      if (!confirm('Restaurar ordem e nomes originais do menu do ADM e perfis?')) return;
      delete STORE.settings.admMenuOrder; delete STORE.settings.admMenuLabels; delete STORE.settings.profileLabels;
      saveStore(); applyAdmMenuOrder(); renderAdmView(); showToast('Menu do ADM restaurado!');
    });
    let from = null;
    container.querySelectorAll('[data-am-drag]').forEach(row => {
      row.addEventListener('dragstart', () => { from = +row.dataset.amDrag; row.classList.add('sec-dragging'); });
      row.addEventListener('dragend', () => row.classList.remove('sec-dragging'));
      row.addEventListener('dragover', (e) => { e.preventDefault(); row.classList.add('sec-drag-over'); });
      row.addEventListener('dragleave', () => row.classList.remove('sec-drag-over'));
      row.addEventListener('drop', (e) => {
        e.preventDefault(); row.classList.remove('sec-drag-over');
        const to = +row.dataset.amDrag;
        if (from === null || from === to) return;
        const o = getAdmMenuOrder();
        const [moved] = o.splice(from, 1);
        o.splice(to, 0, moved);
        saveOrd(o);
        showToast('Ordem do menu do ADM atualizada!');
      });
    });
  } else {
    document.getElementById('edLogoScale')?.addEventListener('input', (e) => {
      document.getElementById('edLogoScaleVal').textContent = e.target.value + '%';
      saveD({ logoScale: Number(e.target.value) });
    });
    document.getElementById('siteTextForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      container.querySelectorAll('[data-site-text]').forEach(inp => { STORE.settings[inp.dataset.siteText] = inp.value.trim(); });
      saveStore(); applySettingsToDOM(); applySiteCustomizations(); showToast('Textos salvos!');
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  applySiteDesign();
  setTimeout(() => showMktPopup(false), 1800);
});

/* ============================================
   v38 — COMPARADOR, AVISE-ME, FAVORITOS, QR, ESTOQUE MÍNIMO, CURVA ABC
   ============================================ */

/* ---------- 1. FAVORITOS (❤️) ---------- */
const FAV_KEY = 'importuai_favs_v1';
let FAVS = loadJSON(FAV_KEY, []);
function saveFavs() { try { saveJSON(FAV_KEY, FAVS); } catch (_) {} }
function isFav(id) { return FAVS.includes(id); }
function toggleFav(id) {
  if (isFav(id)) { FAVS = FAVS.filter(x => x !== id); showToast('Removido dos favoritos.'); }
  else { FAVS.unshift(id); if (typeof trackProductEvent === 'function') trackProductEvent(id, 'favs', 1); showToast('❤️ Salvo nos seus favoritos!'); }
  saveFavs();
  document.querySelectorAll(`[data-fav-id="${id}"]`).forEach(b => {
    b.classList.toggle('is-fav', isFav(id));
    b.textContent = isFav(id) ? '♥' : '♡';
  });
  updateFavCounter();
}
function updateFavCounter() {
  const el = document.getElementById('favCountBadge');
  if (el) { el.textContent = FAVS.length; el.style.display = FAVS.length ? '' : 'none'; }
}

function renderFavoritesPage() {
  const spa = document.getElementById('spaView');
  const items = FAVS.map(id => STORE.products.find(p => p.id === id)).filter(Boolean);
  spa.innerHTML = `
    <div class="container" style="padding-bottom:40px;">
      <button type="button" class="spa-back-link" data-route="home">← Voltar para Início</button>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:18px;">
        <div>
          <h1 class="spa-page-title">❤️ Meus Favoritos (${items.length})</h1>
          <p class="spa-page-sub" style="margin:0;">Monte sua listinha antes de atravessar a ponte e finalize tudo de uma vez.</p>
        </div>
        ${items.length ? '<button type="button" class="btn-gold-solid" id="favAddAllBtn" style="padding:0 18px;">🛒 Adicionar todos ao carrinho</button>' : ''}
      </div>
      ${items.length
        ? `<div class="product-grid">${items.map(renderCard).join('')}</div>`
        : `<div class="cart-page-card" style="text-align:center;padding:48px 20px;">
            <h2 style="font-size:20px;font-weight:800;margin-bottom:8px;">Sua lista de favoritos está vazia</h2>
            <p style="font-size:13.5px;color:#6B7280;margin-bottom:16px;">Toque no coração (♡) em qualquer produto para salvar aqui.</p>
            <button type="button" class="btn-gold-solid" style="padding:0 24px;" data-route="produtos">Ver Produtos →</button>
          </div>`}
    </div>`;
  document.getElementById('favAddAllBtn')?.addEventListener('click', () => {
    let added = 0;
    items.forEach(p => { if (getProductStock(p) > 0) { addToCart(p.id, null, 1, false); added++; } });
    showToast(added ? `${added} item(ns) adicionados ao carrinho!` : 'Os itens salvos estão esgotados no momento.');
  });
}

/* ---------- 2. AVISE-ME QUANDO CHEGAR (ESGOTADOS) ---------- */
function openWaitlistModal(prodId) {
  const p = STORE.products.find(x => x.id === prodId);
  if (!p) return;
  document.getElementById('wlModalOverlay')?.remove();
  const ov = document.createElement('div');
  ov.id = 'wlModalOverlay';
  ov.className = 'mkt-popup-overlay';
  ov.innerHTML = `
    <div class="mkt-popup-card" style="max-width:400px;">
      <button type="button" class="mkt-popup-close" aria-label="Fechar">&times;</button>
      <div class="mkt-popup-body" style="text-align:left;">
        <span class="enc-eyebrow">🔔 Avise-me quando chegar</span>
        <h3 style="font-size:18px;margin-bottom:4px;">${accEsc(p.name)}</h3>
        <p style="font-size:12.5px;margin-bottom:12px;">Deixe seu nome e WhatsApp. Assim que chegar reposição em Ciudad del Este, te avisamos!</p>
        <form id="wlForm">
          <label class="field-label">Seu nome *</label>
          <input class="field-input" id="wlName" required placeholder="Nome e sobrenome" />
          <label class="field-label">WhatsApp *</label>
          <input class="field-input" id="wlPhone" type="tel" inputmode="tel" required placeholder="+55 ... ou +595 ..." />
          <button type="submit" class="btn-gold-solid" style="width:100%;height:46px;margin-top:8px;">Avise-me no WhatsApp →</button>
        </form>
      </div>
    </div>`;
  document.body.appendChild(ov);
  const close = () => ov.remove();
  ov.querySelector('.mkt-popup-close').addEventListener('click', close);
  ov.addEventListener('click', (e) => { if (e.target === ov) close(); });
  document.getElementById('wlForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('wlName').value.trim();
    const phone = document.getElementById('wlPhone').value.trim();
    if (name.length < 2 || phone.replace(/\D/g, '').length < 8) return showToast('Preencha seu nome e WhatsApp.');
    ENCOMENDAS.unshift({
      code: genEncCode(),
      createdAt: new Date().toISOString(),
      date: new Date().toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      product: `${p.name} (Reposição)`,
      qty: 1, name, phone,
      status: 'nova',
      source: 'Avise-me (Esgotado)',
      log: [{ at: nowStamp(), by: 'Site', msg: 'Cliente entrou na lista de espera (produto esgotado)' }]
    });
    saveEncomendas();
    close();
    showToast('🔔 Pronto! Vamos te avisar no WhatsApp assim que chegar.');
  });
}

/* ---------- 3. COMPARADOR "QUAL PARECE COM ESSE?" ---------- */
const DUPE_DB = [
  { ref: 'Dior Sauvage Elixir', brand: 'Dior', dupe: 'Lattafa Asad', dupeBrand: 'Lattafa', similarity: '92%', vibe: 'Especiado quente, pimenta preta, baunilha e âmbar', query: 'Asad' },
  { ref: 'Baccarat Rouge 540', brand: 'MFK', dupe: 'Al Haramain Amber Oud Rouge / Lattafa Ana Abiyedh Rouge', dupeBrand: 'Árabes', similarity: '90%', vibe: 'Açafrão, jasmim, âmbar e madeira doce', query: 'Amber Oud' },
  { ref: 'Creed Aventus', brand: 'Creed', dupe: 'Armaf Club de Nuit Intense Man', dupeBrand: 'Armaf', similarity: '93%', vibe: 'Abacaxi, limão, vidoeiro defumado e almíscar', query: 'Club de Nuit' },
  { ref: 'Kilian Angels\' Share', brand: 'Kilian', dupe: 'Lattafa Khamrah', dupeBrand: 'Lattafa', similarity: '91%', vibe: 'Canela, tâmara, pralinê, baunilha e licor quente', query: 'Khamrah' },
  { ref: 'Initio Oud for Greatness', brand: 'Initio', dupe: 'Lattafa Bade\'e Al Oud (Oud for Glory)', dupeBrand: 'Lattafa', similarity: '94%', vibe: 'Açafrão, noz-moscada, oud intenso e patchouli', query: 'Oud' },
  { ref: 'Jean Paul Gaultier Ultra Male', brand: 'JPG', dupe: 'Afnan 9PM', dupeBrand: 'Afnan', similarity: '93%', vibe: 'Maçã, canela, lavanda e baunilha marcante', query: '9PM' },
  { ref: 'YSL Y Eau de Parfum', brand: 'YSL', dupe: 'Lattafa Fakhar Black', dupeBrand: 'Lattafa', similarity: '90%', vibe: 'Maçã fresca, bergamota, sálvia e fava tonka', query: 'Fakhar' },
  { ref: 'Xerjoff Erba Pura', brand: 'Xerjoff', dupe: 'Al Haramain Amber Oud Gold Edition', dupeBrand: 'Al Haramain', similarity: '92%', vibe: 'Frutas tropicais, melão, baunilha e almíscar', query: 'Amber Oud' },
  { ref: 'Bianco Latte', brand: 'Giardini di Toscana', dupe: 'Lattafa Eclaire', dupeBrand: 'Lattafa', similarity: '95%', vibe: 'Caramelo cremoso, leite, mel e baunilha gourmand', query: 'Eclaire' },
  { ref: 'Billie Eilish', brand: 'Eilish', dupe: 'Lattafa Nebras', dupeBrand: 'Lattafa', similarity: '94%', vibe: 'Frutas vermelhas, cacau, baunilha e açúcar', query: 'Nebras' },
  { ref: 'Parfums de Marly Delina', brand: 'PDM', dupe: 'Maison Alhambra Delilah', dupeBrand: 'Maison Alhambra', similarity: '91%', vibe: 'Lichia, ruibarbo, rosa turca e peônia', query: 'Delilah' },
  { ref: 'Invictus Aqua', brand: 'Paco Rabanne', dupe: 'Rasasi Hawas for Him', dupeBrand: 'Rasasi', similarity: '90%', vibe: 'Notas aquáticas, maçã, canela e âmbar cinzento', query: 'Hawas' }
];

function renderComparatorSection() {
  const home = document.getElementById('homeView');
  if (!home || document.getElementById('secComparador')) return;
  const sec = document.createElement('section');
  sec.className = 'section';
  sec.id = 'secComparador';
  sec.setAttribute('data-sec', 'comparador');
  sec.innerHTML = `
    <div class="container">
      <div class="comp-box">
        <div class="comp-head">
          <div>
            <span class="enc-eyebrow">✦ Comparador Inteligente</span>
            <h2 class="comp-title">Qual perfume árabe parece com o seu favorito?</h2>
            <p class="comp-sub">Digite ou escolha um perfume famoso e descubra o equivalente árabe com preço de Ciudad del Este.</p>
          </div>
          <input type="search" id="compSearch" class="field-input comp-input" placeholder="Ex: Sauvage, Baccarat, Aventus, Bianco Latte..." />
        </div>
        <div class="comp-grid" id="compGrid"></div>
      </div>
    </div>`;
  const target = home.querySelector('[data-sec="linha-arabes"]') || home.querySelector('[data-sec="categorias"]');
  if (target) target.after(sec); else home.appendChild(sec);

  const draw = (q = '') => {
    const nq = normStr(q);
    const list = DUPE_DB.filter(x => !nq || normStr(`${x.ref} ${x.brand} ${x.dupe} ${x.vibe}`).includes(nq)).slice(0, 6);
    const grid = document.getElementById('compGrid');
    if (!grid) return;
    grid.innerHTML = list.length ? list.map(x => {
      const match = STORE.products.find(p => normStr(p.name).includes(normStr(x.query)));
      return `
        <div class="comp-card">
          <div class="comp-top">
            <span class="comp-ref">Se você ama: <strong>${accEsc(x.ref)}</strong></span>
            <span class="comp-sim">${x.similarity} similar</span>
          </div>
          <div class="comp-arrow">↓ Experimente o árabe</div>
          <div class="comp-dupe">${accEsc(x.dupe)}</div>
          <p class="comp-vibe">${accEsc(x.vibe)}</p>
          <div class="comp-foot">
            ${match
              ? `<span class="comp-price">${fmtUSD(match.pixPrice)} <small>${fmtBRL(match.pixPrice)}</small></span>
                 <button type="button" class="btn-gold-solid comp-btn" data-open-pdp="${match.id}">Ver perfume →</button>`
              : `<span class="comp-price"><small>Sob consulta / encomenda</small></span>
                 <button type="button" class="btn-black-solid comp-btn" data-enc-prefill="${accEsc(x.dupe)}">Encomendar →</button>`}
          </div>
        </div>`;
    }).join('') : `<div style="grid-column:1/-1;text-align:center;color:#6B7280;padding:18px;">Nenhum resultado para "${accEsc(q)}". <button type="button" class="search-enc-btn" data-enc-prefill="${accEsc(q)}">Pedir encomenda →</button></div>`;
  };
  draw();
  document.getElementById('compSearch').addEventListener('input', (e) => draw(e.target.value));
}

/* ---------- 4. ALERTA DE ESTOQUE MÍNIMO (ADM) ---------- */
function renderLowStockAlert(container) {
  const getMin = (p) => (p.minStock != null ? Number(p.minStock) : 5);
  const low = STORE.products.filter(p => getProductStock(p) <= getMin(p)).sort((a, b) => getProductStock(a) - getProductStock(b));
  if (!low.length) return;
  const box = document.createElement('div');
  box.className = 'low-stock-alert';
  box.innerHTML = `
    <div class="low-stock-head">
      <strong>🚨 Alerta de Estoque Mínimo (${low.length} produto(s) abaixo do mínimo)</strong>
      <span>Reponha antes de zerar na vitrine</span>
    </div>
    <div class="low-stock-list">
      ${low.slice(0, 8).map(p => {
        const st = getProductStock(p);
        return `<div class="low-stock-item">
          <span><strong>${accEsc(p.name)}</strong> <small>(${accEsc(p.brand)})</small></span>
          <span class="stk-badge ${st <= 0 ? 'stk-zero' : 'stk-low'}">${st <= 0 ? 'ZERADO' : `${st} un.`}</span>
        </div>`;
      }).join('')}
    </div>`;
  const hdr = container.querySelector('.adm-header');
  if (hdr) hdr.after(box);
}

/* ---------- 5. CURVA ABC NA CONTABILIDADE ---------- */
function appendAbcCurve(container) {
  const A = computeAccounting();
  const prods = [...A.byProduct].sort((a, b) => b.rev - a.rev);
  const totalRev = prods.reduce((s, p) => s + p.rev, 0);
  let cum = 0;
  const rows = prods.map(p => {
    const share = totalRev > 0 ? (p.rev / totalRev) * 100 : 0;
    cum += share;
    const cls = cum <= 80 || prods.length === 1 ? 'A' : (cum <= 95 ? 'B' : 'C');
    const profit = p.noCost ? null : (p.rev - p.cost);
    return `<tr>
      <td><span class="abc-pill abc-${cls}">Classe ${cls}</span></td>
      <td><strong>${accEsc(p.name)}</strong></td>
      <td class="acc-num">${p.qty}</td>
      <td class="acc-num">${fmtBRL(p.rev)}</td>
      <td class="acc-num">${profit == null ? '<span class="acc-warn">sem custo</span>' : fmtBRL(profit)}</td>
      <td class="acc-num">${share.toFixed(1).replace('.', ',')}%</td>
      <td class="acc-num acc-muted">${cum.toFixed(1).replace('.', ',')}%</td>
    </tr>`;
  }).join('');

  const panel = document.createElement('div');
  panel.className = 'adm-panel';
  panel.innerHTML = `
    <h3 class="acc-h3">9. Curva ABC — Produtos mais vendidos e mais lucrativos <span>(onde investir capital de giro)</span></h3>
    <p style="font-size:12px;color:#6B7280;margin:-6px 0 12px;">
      <strong>Classe A (verde):</strong> top 80% do faturamento — nunca deixe faltar! •
      <strong>Classe B (amarelo):</strong> próximos 15% •
      <strong>Classe C (cinza):</strong> últimos 5%.
    </p>
    <div class="adm-table-wrap"><table class="adm-table acc-table">
      <thead><tr><th>Curva</th><th>Produto</th><th class="acc-num">Qtd.</th><th class="acc-num">Faturamento</th><th class="acc-num">Lucro</th><th class="acc-num">% Vendas</th><th class="acc-num">% Acum.</th></tr></thead>
      <tbody>${rows || '<tr><td colspan="7" class="acc-empty">Sem vendas confirmadas no período para calcular a Curva ABC.</td></tr>'}</tbody>
    </table></div>`;
  container.appendChild(panel);
}

/* ---------- 6. QR CODE + DEEP LINK DE PEDIDO ---------- */
document.addEventListener('DOMContentLoaded', () => {
  renderComparatorSection();
  applySiteCustomizations();
  updateFavCounter();

  // If scanned QR code (?adm=1&pedido=#IU-...), pre-fill search and open Orders tab
  const params = new URLSearchParams(location.search);
  const qrCode = params.get('pedido');
  if (qrCode) {
    ordSearchQuery = qrCode;
    admTab = 'orders';
  }
});

document.addEventListener('click', (e) => {
  const favBtn = e.target.closest('[data-fav-id]');
  if (favBtn) { e.stopPropagation(); toggleFav(favBtn.dataset.favId); return; }
  const wlBtn = e.target.closest('[data-waitlist-id]');
  if (wlBtn) { e.stopPropagation(); openWaitlistModal(wlBtn.dataset.waitlistId); return; }
  const pdpBtn = e.target.closest('[data-open-pdp]');
  if (pdpBtn) { navigateTo('produto', { id: pdpBtn.dataset.openPdp }); return; }
});

/* ============================================
   v39 — PAINEL DE VISITAS & INSIGHTS (ANALYTICS)
   ============================================ */
const ANALYTICS_KEY = 'importuai_analytics_v1';
let ANALYTICS = loadJSON(ANALYTICS_KEY, {
  visits: 0,
  byHour: Array(24).fill(0),
  products: {}, // { [id]: { name, brand, views, cart, favs, bought } }
  searches: {}  // { [term]: count }
});
if (!Array.isArray(ANALYTICS.byHour) || ANALYTICS.byHour.length !== 24) ANALYTICS.byHour = Array(24).fill(0);
if (!ANALYTICS.products) ANALYTICS.products = {};
if (!ANALYTICS.searches) ANALYTICS.searches = {};

function saveAnalytics() {
  try { saveJSON(ANALYTICS_KEY, ANALYTICS); } catch (_) {}
}

function trackVisit() {
  if (location.search.includes('adm=1')) return;
  if (sessionStorage.getItem('iu_visit_counted')) return;
  sessionStorage.setItem('iu_visit_counted', '1');
  ANALYTICS.visits = (ANALYTICS.visits || 0) + 1;
  const h = new Date().getHours();
  ANALYTICS.byHour[h] = (ANALYTICS.byHour[h] || 0) + 1;
  saveAnalytics();
}

function trackProductEvent(id, field, qty = 1) {
  const p = STORE.products.find(x => x.id === id);
  if (!p) return;
  if (!ANALYTICS.products[id]) ANALYTICS.products[id] = { name: p.name, brand: p.brand, views: 0, cart: 0, favs: 0, bought: 0 };
  ANALYTICS.products[id].name = p.name;
  ANALYTICS.products[id].brand = p.brand;
  ANALYTICS.products[id][field] = (ANALYTICS.products[id][field] || 0) + qty;
  saveAnalytics();
}

function trackSearchTerm(term) {
  const q = String(term || '').trim().toLowerCase();
  if (q.length < 3) return;
  ANALYTICS.searches[q] = (ANALYTICS.searches[q] || 0) + 1;
  saveAnalytics();
}

function renderAnalyticsTab(container) {
  updateAdmOperatorBadge();
  const prods = Object.entries(ANALYTICS.products).map(([id, d]) => {
    const conv = d.views > 0 ? (d.bought / d.views) * 100 : 0;
    return { id, ...d, conv };
  });
  const totViews = prods.reduce((s, p) => s + (p.views || 0), 0);
  const totCart = prods.reduce((s, p) => s + (p.cart || 0), 0);
  const totFavs = prods.reduce((s, p) => s + (p.favs || 0), 0);
  const totBought = prods.reduce((s, p) => s + (p.bought || 0), 0);
  const convRate = ANALYTICS.visits > 0 ? ((ORDERS.length / ANALYTICS.visits) * 100).toFixed(1).replace('.', ',') : '0,0';

  // Vistos e não comprados (oportunidades)
  const missed = prods.filter(p => (p.views || 0) > 0 && (p.bought || 0) === 0).sort((a, b) => (b.views + b.cart * 2) - (a.views + a.cart * 2)).slice(0, 10);
  const topViewed = [...prods].sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 10);
  const topFavs = [...prods].filter(p => (p.favs || 0) > 0).sort((a, b) => b.favs - a.favs).slice(0, 10);
  const topSearches = Object.entries(ANALYTICS.searches).sort((a, b) => b[1] - a[1]).slice(0, 12);

  const maxH = Math.max(1, ...ANALYTICS.byHour);
  const peakHour = ANALYTICS.byHour.indexOf(Math.max(...ANALYTICS.byHour));

  container.innerHTML = `
    <div class="adm-header">
      <div>
        <h2 class="adm-title">📈 Visitas &amp; Insights</h2>
        <p class="adm-sub">Veja o que os clientes mais visitam, favoritam, buscam e o que eles veem mas ainda não compraram.</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="acc-exp-btn acc-exp-btn--gold" id="anExportCsv">📊 Baixar Excel</button>
        ${isAdmProfile() ? '<button type="button" class="adm-action-btn adm-action-btn--danger" id="anResetBtn">🗑️ Zerar dados</button>' : ''}
      </div>
    </div>

    <div class="acc-alert acc-alert--info">
      ℹ️ <strong>Como funciona:</strong> hoje os cliques e visitas são registrados neste navegador. Quando ligarmos o <strong>Supabase (gratuito)</strong>, este painel passa a somar em tempo real os acessos de <strong>todos os celulares dos seus clientes</strong>.
    </div>

    <div class="acc-summary-grid">
      <div class="acc-stat acc-stat--dark"><div class="acc-stat-lbl">Visitas no site</div><div class="acc-stat-val">${ANALYTICS.visits || 0}</div><div class="acc-stat-sub">Pico às ${String(peakHour).padStart(2, '0')}h</div></div>
      <div class="acc-stat"><div class="acc-stat-lbl">Produtos vistos</div><div class="acc-stat-val">${totViews}</div><div class="acc-stat-sub">${totCart} no carrinho</div></div>
      <div class="acc-stat"><div class="acc-stat-lbl">Favoritados (❤️)</div><div class="acc-stat-val">${totFavs}</div><div class="acc-stat-sub">${topFavs.length} produto(s)</div></div>
      <div class="acc-stat"><div class="acc-stat-lbl">Pedidos / Conversão</div><div class="acc-stat-val">${ORDERS.length}</div><div class="acc-stat-sub">${convRate}% das visitas</div></div>
    </div>

    <div class="adm-panel">
      <h3 class="acc-h3">🔥 Vistos mas NÃO comprados <span>(oportunidades — ajuste preço, foto ou faça promoção)</span></h3>
      <div class="adm-table-wrap"><table class="adm-table acc-table">
        <thead><tr><th>Produto</th><th class="acc-num">Visualizações</th><th class="acc-num">No carrinho</th><th class="acc-num">Favoritos ❤️</th><th class="acc-num">Vendas</th></tr></thead>
        <tbody>${missed.length ? missed.map(p => `<tr><td><strong>${accEsc(p.name)}</strong><div class="acc-help">${accEsc(p.brand)}</div></td><td class="acc-num"><strong>${p.views}</strong></td><td class="acc-num">${p.cart || 0}</td><td class="acc-num">${p.favs || 0}</td><td class="acc-num acc-out">0</td></tr>`).join('') : '<tr><td colspan="5" class="acc-empty">Ainda sem produtos vistos sem compra.</td></tr>'}</tbody>
      </table></div>
    </div>

    <div class="adm-panel">
      <h3 class="acc-h3">⏰ Horários mais visitados <span>(00h às 23h — melhor hora para postar ofertas)</span></h3>
      <div class="an-hours-chart">
        ${ANALYTICS.byHour.map((v, h) => `
          <div class="an-hour-col" title="${String(h).padStart(2, '0')}h: ${v} visita(s)">
            <span class="an-hour-val">${v || ''}</span>
            <div class="an-hour-bar-wrap"><div class="an-hour-bar ${v === maxH && v > 0 ? 'peak' : ''}" style="height:${Math.round((v / maxH) * 100)}%;"></div></div>
            <span class="an-hour-lbl">${String(h).padStart(2, '0')}h</span>
          </div>`).join('')}
      </div>
    </div>

    <div class="adm-form-grid" style="gap:16px;align-items:start;">
      <div class="adm-panel">
        <h3 class="acc-h3">👀 Mais visitados</h3>
        <div class="adm-table-wrap"><table class="adm-table acc-table">
          <thead><tr><th>Produto</th><th class="acc-num">Vistos</th><th class="acc-num">Vendas</th></tr></thead>
          <tbody>${topViewed.length ? topViewed.map(p => `<tr><td><strong>${accEsc(p.name)}</strong></td><td class="acc-num">${p.views}</td><td class="acc-num">${p.bought || 0}</td></tr>`).join('') : '<tr><td colspan="3" class="acc-empty">Sem dados ainda.</td></tr>'}</tbody>
        </table></div>
      </div>
      <div class="adm-panel">
        <h3 class="acc-h3">❤️ Mais favoritados</h3>
        <div class="adm-table-wrap"><table class="adm-table acc-table">
          <thead><tr><th>Produto</th><th class="acc-num">Favoritos</th><th class="acc-num">Vistos</th></tr></thead>
          <tbody>${topFavs.length ? topFavs.map(p => `<tr><td><strong>${accEsc(p.name)}</strong></td><td class="acc-num"><strong>${p.favs}</strong></td><td class="acc-num">${p.views || 0}</td></tr>`).join('') : '<tr><td colspan="3" class="acc-empty">Nenhum produto favoritado ainda.</td></tr>'}</tbody>
        </table></div>
      </div>
    </div>

    <div class="adm-panel">
      <h3 class="acc-h3">🔍 O que os clientes mais buscaram na lupa</h3>
      ${topSearches.length
        ? `<div class="frag-pills">${topSearches.map(([term, cnt]) => `<span>"${accEsc(term)}" <strong>(${cnt}×)</strong></span>`).join('')}</div>`
        : '<div class="acc-empty">Nenhuma busca registrada ainda.</div>'}
    </div>
  `;

  document.getElementById('anExportCsv')?.addEventListener('click', () => {
    accDownloadCSV(`importuai-insights-${ymd(new Date())}.csv`,
      ['Produto', 'Marca', 'Visualizações', 'Adicionados ao carrinho', 'Favoritos', 'Vendas', 'Conversão (%)'],
      prods.map(p => [p.name, p.brand, p.views || 0, p.cart || 0, p.favs || 0, p.bought || 0, p.conv.toFixed(1).replace('.', ',')]));
  });
  document.getElementById('anResetBtn')?.addEventListener('click', () => {
    if (!confirm('Zerar os contadores de visitas e insights?')) return;
    ANALYTICS = { visits: 0, byHour: Array(24).fill(0), products: {}, searches: {} };
    saveAnalytics();
    renderAdmView();
    showToast('Dados de visitas zerados.');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  trackVisit();
  const sInp = document.getElementById('searchInput');
  if (sInp) {
    let st;
    sInp.addEventListener('input', () => { clearTimeout(st); st = setTimeout(() => trackSearchTerm(sInp.value), 900); });
  }
});

/* ---------- v41: Gerenciador de Cupons (Todos ou Produtos Selecionados) ---------- */
function renderCouponsManager(container) {
  const list = getCouponsList();
  const panel = document.createElement('div');
  panel.className = 'adm-panel';
  panel.innerHTML = `
    <h3 class="acc-h3">🎟️ Cupons de Desconto <span>(para todos ou produtos específicos)</span></h3>
    <form id="admCouponForm" style="margin-bottom:14px;">
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
        <input class="field-input" id="cpCode" placeholder="Código (ex: VIP10)" style="flex:1;min-width:140px;margin:0;text-transform:uppercase;" required />
        <input class="field-input" id="cpPct" type="number" min="1" max="90" placeholder="% OFF (ex: 10)" style="width:120px;margin:0;" required />
        <select class="field-select" id="cpScope" style="width:200px;margin:0;">
          <option value="all">Todos os produtos</option>
          <option value="selected">Produtos selecionados</option>
        </select>
        <button type="submit" class="btn-gold-solid" style="height:42px;padding:0 16px;">+ Criar cupom</button>
      </div>
      <div id="cpProdsBox" hidden style="background:#F9FAFB;border:1px solid #E5E7EB;border-radius:12px;padding:10px;max-height:190px;overflow-y:auto;">
        <div style="font-size:11.5px;font-weight:700;color:#4B5563;margin-bottom:6px;">Selecione os produtos que aceitam este cupom:</div>
        <div class="perm-tabs-grid">
          ${STORE.products.map(p => `<label class="perm-tab-chk"><input type="checkbox" name="cpProd" value="${p.id}" /><span>${accEsc(p.name)}</span></label>`).join('')}
        </div>
      </div>
    </form>
    <div class="sec-list">
      ${list.length ? list.map((c, i) => {
        const scopeLbl = (Array.isArray(c.productIds) && c.productIds.length)
          ? `${c.productIds.length} produto(s) selecionado(s)`
          : 'Todos os produtos';
        return `
        <div class="sec-row ${c.active === false ? 'sec-off' : ''}">
          <div class="sec-name"><strong>🎟️ ${accEsc(c.code)} — ${c.pct}% OFF</strong><div class="acc-help">${scopeLbl}</div></div>
          <button type="button" class="adm-action-btn ${c.active === false ? '' : 'sec-vis-on'}" data-cp-tog="${i}">${c.active === false ? 'Desativado' : 'Ativo ✓'}</button>
          <button type="button" class="adm-action-btn adm-action-btn--danger" data-cp-del="${i}">Excluir</button>
        </div>`;
      }).join('') : '<div class="acc-empty">Nenhum cupom cadastrado.</div>'}
    </div>`;
  container.appendChild(panel);

  const scopeSel = document.getElementById('cpScope');
  const prodsBox = document.getElementById('cpProdsBox');
  scopeSel.addEventListener('change', () => { prodsBox.hidden = scopeSel.value !== 'selected'; });
  prodsBox.querySelectorAll('input[name="cpProd"]').forEach(cb => cb.addEventListener('change', () => {
    cb.closest('.perm-tab-chk')?.classList.toggle('on', cb.checked);
  }));

  document.getElementById('admCouponForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const code = document.getElementById('cpCode').value.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
    const pct = Math.max(1, Math.min(90, parseInt(document.getElementById('cpPct').value, 10) || 0));
    const productIds = scopeSel.value === 'selected'
      ? Array.from(prodsBox.querySelectorAll('input[name="cpProd"]:checked')).map(x => x.value)
      : [];
    if (!code || !pct) return showToast('Informe código e % de desconto.');
    if (scopeSel.value === 'selected' && !productIds.length) return showToast('Selecione pelo menos 1 produto para o cupom.');
    const cur = getCouponsList();
    const ex = cur.find(x => x.code === code);
    if (ex) { ex.pct = pct; ex.active = true; ex.productIds = productIds; }
    else cur.unshift({ code, pct, active: true, productIds });
    saveStore(); showToast(`Cupom ${code} (${pct}% OFF) salvo!`); renderAdmView();
  });
  panel.querySelectorAll('[data-cp-tog]').forEach(b => b.addEventListener('click', () => {
    const c = getCouponsList()[+b.dataset.cpTog];
    if (c) { c.active = c.active === false; saveStore(); renderAdmView(); }
  }));
  panel.querySelectorAll('[data-cp-del]').forEach(b => b.addEventListener('click', () => {
    const cur = getCouponsList();
    cur.splice(+b.dataset.cpDel, 1);
    saveStore(); renderAdmView(); showToast('Cupom excluído.');
  }));
}

/* ---------- v44: Galeria visual de 5 slots abertos no ADM ---------- */
function bindMultiPhotosAdm(container) {
  const form = container.querySelector('#admProdForm');
  const uploadRow = form?.querySelector('.adm-upload-row');
  if (!form || !uploadRow) return;
  const p = STORE.products.find(x => x.id === editingProductId) || {};
  const slots = [null, null, null, null]; // Fotos 2, 3, 4, 5 (Foto 1 = capa acima)
  if (Array.isArray(p.images)) {
    p.images.slice(1, 5).forEach((src, i) => { if (src) slots[i] = src; });
  }

  const compressImg = (file, cb) => {
    const r = new FileReader();
    r.onload = () => {
      const img = new Image();
      img.onload = () => {
        const max = 900;
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * scale);
        c.height = Math.round(img.height * scale);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        cb(c.toDataURL('image/jpeg', 0.8));
      };
      img.src = r.result;
    };
    r.readAsDataURL(file);
  };

  const box = document.createElement('div');
  box.className = 'adm-gallery-box';

  const drawSlots = () => {
    const filled = slots.filter(Boolean).length;
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
        <label class="field-label" style="margin:0;">Galeria do Produto — 5 fotos (Foto 1 acima + 4 fotos abaixo • ${filled + 1}/5)</label>
        <label class="btn-gold-solid" style="height:32px;padding:0 12px;font-size:11.5px;cursor:pointer;display:inline-flex;align-items:center;">+ Enviar várias fotos<input type="file" accept="image/*" multiple id="fMultiBatch" hidden /></label>
      </div>
      <div class="adm-5slots-grid">
        ${slots.map((src, i) => src
          ? `<div class="adm-slot-card adm-slot-filled">
               <img src="${src}" alt="Foto ${i + 2}" />
               <span class="adm-slot-num">Foto ${i + 2}</span>
               <button type="button" class="adm-slot-del" data-slot-del="${i}" aria-label="Remover">&times;</button>
             </div>`
          : `<label class="adm-slot-card adm-slot-empty">
               <span class="adm-slot-plus">+</span>
               <span class="adm-slot-lbl">Foto ${i + 2}</span>
               <input type="file" accept="image/*" data-slot-file="${i}" hidden />
             </label>`
        ).join('')}
      </div>
      <input type="hidden" id="fExtraImagesJson" value="${accEsc(JSON.stringify(slots.filter(Boolean)))}" />`;

    box.querySelector('#fMultiBatch')?.addEventListener('change', (e) => {
      const files = Array.from(e.target.files || []);
      let fi = 0;
      for (let i = 0; i < slots.length && fi < files.length; i++) {
        if (!slots[i]) {
          const idxSlot = i;
          compressImg(files[fi++], (url) => { slots[idxSlot] = url; drawSlots(); });
        }
      }
    });

    box.querySelectorAll('[data-slot-file]').forEach(inp => inp.addEventListener('change', () => {
      const file = inp.files?.[0];
      if (!file) return;
      const idxSlot = Number(inp.dataset.slotFile);
      compressImg(file, (url) => { slots[idxSlot] = url; drawSlots(); });
    }));

    box.querySelectorAll('[data-slot-del]').forEach(b => b.addEventListener('click', () => {
      slots[Number(b.dataset.slotDel)] = null;
      drawSlots();
    }));
  };

  uploadRow.after(box);
  drawSlots();
}

/* ---------- v46: Sincronia US$ <-> R$ e Margem no cadastro de produto ---------- */
function bindProdPriceSync(container) {
  const rate = Number(STORE.settings.usdRate || 5.70);
  const sUsd = container.querySelector('#fSaleUsd');
  const sBrl = container.querySelector('#fPix');
  const cUsd = container.querySelector('#fCostUsd');
  const cBrl = container.querySelector('#fCost');
  const lUsd = container.querySelector('#fLastCostUsd');
  const mBox = container.querySelector('#fMarginPreview');
  if (!sUsd || !sBrl) return;

  const updateMargin = () => {
    if (!mBox) return;
    const sv = parseFloat(sUsd.value) || 0;
    const cv = parseFloat(cUsd?.value) || 0;
    const lv = parseFloat(lUsd?.value) || 0;
    const diff = sv - cv;
    const pct = sv > 0 && cv > 0 ? ((diff / sv) * 100).toFixed(0) : null;
    const lastDiff = (lv > 0 && cv > 0) ? (cv - lv) : null;
    const lastTxt = lastDiff == null ? '' : ` • vs última compra: ${lastDiff > 0 ? `+US$ ${lastDiff.toFixed(2)} (subiu)` : lastDiff < 0 ? `-US$ ${Math.abs(lastDiff).toFixed(2)} (baixou)` : 'igual'}`;
    mBox.innerHTML = cv > 0
      ? `Lucro est.: <strong>US$ ${diff.toFixed(2)}</strong> (${fmtBRL(diff * rate)})${pct ? ` • <strong>${pct}%</strong>` : ''}${lastTxt}`
      : `Cotação base: <strong>US$ 1 = ${fmtBRL(rate)}</strong>. Preencha o valor de compra para ver o lucro.`;
  };

  sUsd.addEventListener('input', () => { sBrl.value = ((parseFloat(sUsd.value) || 0) * rate).toFixed(2); updateMargin(); });
  sBrl.addEventListener('input', () => { sUsd.value = ((parseFloat(sBrl.value) || 0) / rate).toFixed(2); updateMargin(); });
  cUsd?.addEventListener('input', () => { if (cBrl) cBrl.value = ((parseFloat(cUsd.value) || 0) * rate).toFixed(2); updateMargin(); });
  cBrl?.addEventListener('input', () => { if (cUsd) cUsd.value = ((parseFloat(cBrl.value) || 0) / rate).toFixed(2); updateMargin(); });
  lUsd?.addEventListener('input', updateMargin);
  updateMargin();
}

/* v54: restaura banners originais 1x */
if (!localStorage.getItem('iu_v54_restore_orig')) {
  STORE.banners = structuredClone(DEFAULT_BANNERS);
  saveStore();
  localStorage.setItem('iu_v54_restore_orig', '1');
}

/* ============================================
   v55 — CADASTRO OBRIGATÓRIO (NOME, DOC, SENHA) + CLIENTES & RECOMPRA (ADM CRIADOR)
   ============================================ */
let pendingCheckoutAfterAuth = false;
let custSearchQuery = '';

function normDoc(s) {
  return String(s || '').replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
}

function getCurrentUserV55() {
  if (!CURRENT_USER_EMAIL) return null;
  const key = String(CURRENT_USER_EMAIL).trim().toLowerCase();
  const nk = normDoc(key);
  return USERS.find(u =>
    (u.doc && normDoc(u.doc) === nk && nk.length >= 4) ||
    (u.email && u.email.toLowerCase() === key)
  ) || null;
}

function renderCustomersTab(container) {
  updateAdmOperatorBadge();
  if (!isCreatorProfile()) {
    container.innerHTML = `<div class="adm-panel" style="text-align:center;color:#991B1B;font-weight:700;">🔒 Acesso exclusivo do ADM Criador.</div>`;
    return;
  }

  // Also backfill customers from past orders if any exist without USERS entry
  let changed = false;
  ORDERS.forEach(o => {
    const nd = normDoc(o.doc);
    const em = (o.email || '').toLowerCase();
    const exists = USERS.find(u => (nd && u.doc && normDoc(u.doc) === nd) || (em && u.email && u.email.toLowerCase() === em));
    if (!exists && (o.customer || o.doc)) {
      USERS.push({
        name: o.customer || 'Cliente',
        doc: o.doc || '',
        phone: o.phone || '',
        email: o.email || '',
        pass: '1234',
        createdAt: o.date || nowStamp()
      });
      changed = true;
    }
  });
  if (changed) saveJSON(USERS_KEY, USERS);

  const q = custSearchQuery.trim().toLowerCase();
  const nq = normDoc(q);

  const enriched = USERS.map((u, idx) => {
    const uDoc = normDoc(u.doc);
    const uEm = (u.email || '').toLowerCase();
    const uOrders = ORDERS.filter(o =>
      (uDoc && o.doc && normDoc(o.doc) === uDoc) ||
      (uEm && o.email && o.email.toLowerCase() === uEm) ||
      (uEm && o.userId && String(o.userId).toLowerCase() === uEm) ||
      (u.doc && o.userId && normDoc(o.userId) === uDoc)
    );
    const totalSpent = uOrders.reduce((s, o) => s + Number(o.total || 0), 0);
    const lastOrder = uOrders[0] || null;
    return { u, idx, uOrders, totalSpent, lastOrder };
  }).filter(({ u }) => {
    if (!q) return true;
    return [u.name, u.doc, u.phone, u.email].some(v => String(v || '').toLowerCase().includes(q)) ||
      (nq && normDoc(u.doc).includes(nq));
  });

  container.innerHTML = `
    <div class="adm-header">
      <div>
        <h2 class="adm-title">👤 Clientes &amp; Senhas (${USERS.length})</h2>
        <p class="adm-sub">Exclusivo <strong>ADM Criador</strong>: veja Nome, Documento, WhatsApp, <strong>Senha</strong> e todo o histórico do que cada cliente levou na sacola para oferecer o mesmo pedido no futuro.</p>
      </div>
      <button type="button" class="acc-exp-btn acc-exp-btn--gold" id="custExportCsv">📊 Baixar Clientes (Excel)</button>
    </div>

    <div class="ord-toolbar">
      <input class="field-input ord-search" id="custSearchInp" value="${accEsc(custSearchQuery)}" placeholder="Buscar cliente por nome, CPF/CI/RUC, WhatsApp ou e-mail..." />
    </div>

    ${enriched.length ? enriched.map(({ u, idx, uOrders, totalSpent, lastOrder }) => {
      const cleanPhone = String(u.phone || '').replace(/\D/g, '');
      const lastItemsTxt = lastOrder ? (lastOrder.items || []).map(i => `${i.qty}x ${i.name} (${i.size})`).join(', ') : '';
      const offerMsg = lastOrder
        ? `Olá ${u.name.split(' ')[0]}! Tudo bem? Aqui é da *${STORE.settings.storeName}* (Ciudad del Este). Vi que na sua última compra (${lastOrder.code}) você levou: *${lastItemsTxt}*. Chegou reposição fresquinha! Quer que eu já deixe o mesmo pedido separado pra você retirar?`
        : `Olá ${u.name.split(' ')[0]}! Tudo bem? Aqui é da *${STORE.settings.storeName}* (Ciudad del Este). Temos novidades e ofertas exclusivas hoje!`;
      const passMsg = `Olá ${u.name.split(' ')[0]}! Aqui estão seus dados de acesso no site da *${STORE.settings.storeName}*:\n• Login (Documento): *${u.doc || u.email}*\n• Senha: *${u.pass}*\nAcesse em: https://importuai.github.io/`;

      return `
      <div class="adm-panel" style="margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:10px;">
          <div>
            <strong style="font-size:16px;color:#0B0B0D;">${accEsc(u.name)}</strong>
            <div style="font-size:12px;color:#4B5563;margin-top:3px;">
              🪪 <strong>Documento:</strong> ${accEsc(u.doc || 'Não informado')} &nbsp;•&nbsp;
              📱 <strong>WhatsApp:</strong> ${accEsc(u.phone || 'Não informado')}
              ${u.email ? ` &nbsp;•&nbsp; ✉️ ${accEsc(u.email)}` : ''}
            </div>
            <div style="font-size:12.5px;margin-top:6px;">
              🔑 <strong>Senha do cliente:</strong>
              <code style="background:#FEF3C7;color:#78350F;font-weight:800;padding:3px 9px;border-radius:6px;border:1px solid #F59E0B;font-size:13px;">${accEsc(u.pass || '')}</code>
            </div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:11px;font-weight:800;color:#6B7280;text-transform:uppercase;">Total comprado (${uOrders.length} ped.)</div>
            <div style="font-size:17px;font-weight:900;color:#0B0B0D;">${fmtUSD(totalSpent)}</div>
            <div style="font-size:11.5px;color:#6B7280;">${fmtBRL(totalSpent)}</div>
          </div>
        </div>

        ${uOrders.length ? `
          <div style="background:#F9FAFB;border:1px solid #E5E7EB;border-radius:12px;padding:10px 12px;margin-bottom:10px;">
            <div style="font-size:11px;font-weight:800;color:#6B7280;text-transform:uppercase;margin-bottom:6px;">🛍️ Tudo que já levou na sacola (${uOrders.length} pedido${uOrders.length > 1 ? 's' : ''})</div>
            ${uOrders.slice(0, 5).map(o => `
              <div style="font-size:12px;padding:5px 0;border-bottom:1px dashed #E5E7EB;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                <span><strong>${accEsc(o.code)}</strong> (${accEsc(o.date)}) — ${accEsc((o.items || []).map(i => `${i.qty}× ${i.name} (${i.size})`).join(', '))}</span>
                <strong>${fmtUSD(o.total)} <small style="color:#6B7280;">(${fmtBRL(o.total)})</small></strong>
              </div>`).join('')}
          </div>` : '<div style="font-size:12px;color:#9CA3AF;margin-bottom:10px;">Ainda sem pedidos finalizados.</div>'}

        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${cleanPhone && lastOrder ? `<a class="adm-action-btn enc-wa-btn" href="https://wa.me/${cleanPhone}?text=${encodeURIComponent(offerMsg)}" target="_blank" rel="noopener">🔄 Oferecer mesmo pedido no WhatsApp</a>` : ''}
          ${cleanPhone ? `<a class="adm-action-btn" style="text-decoration:none;" href="https://wa.me/${cleanPhone}?text=${encodeURIComponent(passMsg)}" target="_blank" rel="noopener">🔑 Enviar login/senha no Zap</a>` : ''}
          <button type="button" class="adm-action-btn" data-cust-pass="${idx}">✏️ Alterar senha</button>
          <button type="button" class="adm-action-btn" data-cust-edit="${idx}">🪪 Editar dados</button>
          <button type="button" class="adm-action-btn adm-action-btn--danger" data-cust-del="${idx}">🗑️ Excluir</button>
        </div>
      </div>`;
    }).join('') : '<div class="adm-panel acc-empty">Nenhum cliente cadastrado ainda.</div>'}
  `;

  const si = document.getElementById('custSearchInp');
  si?.addEventListener('input', () => {
    custSearchQuery = si.value;
    clearTimeout(si._t);
    si._t = setTimeout(() => {
      renderAdmView();
      const n = document.getElementById('custSearchInp');
      n?.focus(); n?.setSelectionRange(n.value.length, n.value.length);
    }, 300);
  });

  container.querySelectorAll('[data-cust-pass]').forEach(b => b.addEventListener('click', () => {
    const u = USERS[+b.dataset.custPass];
    if (!u) return;
    const np = prompt(`Nova senha para ${u.name} (Doc: ${u.doc || '-'}):`, u.pass || '');
    if (np === null || !np.trim()) return;
    u.pass = np.trim();
    saveJSON(USERS_KEY, USERS);
    showToast(`Senha de ${u.name} atualizada para "${u.pass}"!`);
    renderAdmView();
  }));

  container.querySelectorAll('[data-cust-edit]').forEach(b => b.addEventListener('click', () => {
    const u = USERS[+b.dataset.custEdit];
    if (!u) return;
    const nn = prompt('Nome completo:', u.name || '');
    if (nn === null) return;
    const nd = prompt('Documento (CPF / CI / RUC):', u.doc || '');
    if (nd === null) return;
    const np = prompt('WhatsApp:', u.phone || '');
    if (np === null) return;
    u.name = nn.trim() || u.name;
    u.doc = nd.trim();
    u.phone = np.trim();
    saveJSON(USERS_KEY, USERS);
    showToast('Dados do cliente atualizados!');
    renderAdmView();
  }));

  container.querySelectorAll('[data-cust-del]').forEach(b => b.addEventListener('click', () => {
    const u = USERS[+b.dataset.custDel];
    if (!u || !confirm(`Excluir o cadastro de ${u.name}?`)) return;
    USERS.splice(+b.dataset.custDel, 1);
    saveJSON(USERS_KEY, USERS);
    renderAdmView();
    showToast('Cliente excluído.');
  }));

  document.getElementById('custExportCsv')?.addEventListener('click', () => {
    accDownloadCSV(`importuai-clientes-${ymd(new Date())}.csv`,
      ['Nome', 'Documento', 'WhatsApp', 'E-mail', 'Senha', 'Qtd Pedidos', 'Total Gasto (R$)', 'Último Pedido (Itens)'],
      enriched.map(({ u, uOrders, totalSpent, lastOrder }) => [
        u.name, u.doc || '', u.phone || '', u.email || '', u.pass || '',
        uOrders.length, num2(totalSpent),
        lastOrder ? (lastOrder.items || []).map(i => `${i.qty}x ${i.name} (${i.size})`).join(' | ') : ''
      ]));
  });
}
