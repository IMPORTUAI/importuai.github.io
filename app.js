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
  return CURRENT_USER_EMAIL ? USERS.find(u => u.email.toLowerCase() === CURRENT_USER_EMAIL.toLowerCase()) || null : null;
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
    const myOrders = ORDERS.filter(o => (o.email && o.email.toLowerCase() === u.email.toLowerCase()) || (o.userId && o.userId === u.email));
    const totalSpent = myOrders.reduce((acc, o) => acc + Number(o.total || 0), 0);
    const cashback = totalSpent * 0.03;
    box.innerHTML = `
      <span class="eyebrow eyebrow--pill">Minha Conta</span>
      <h2 class="simple-modal-title">${u.name}</h2>
      <div class="account-profile-box">
        <div style="font-size:12.5px;color:var(--text-secondary);">
          <div><strong>E-mail:</strong> ${u.email}</div>
          <div><strong>WhatsApp:</strong> ${u.phone || 'Não informado'}</div>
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
    <span class="eyebrow eyebrow--pill">Área do Cliente</span>
    <h2 class="simple-modal-title">${authMode === 'login' ? 'Acesse sua conta' : 'Criar conta grátis'}</h2>
    <p class="simple-modal-sub">${authMode === 'login' ? 'Veja tudo que você comprou antes e peça novamente em 1 clique.' : 'Crie sua conta para salvar seus pedidos e repetir compras facilmente.'}</p>
    <div class="auth-tabs">
      <button type="button" class="auth-tab ${authMode === 'login' ? 'active' : ''}" data-auth-tab="login">Entrar</button>
      <button type="button" class="auth-tab ${authMode === 'signup' ? 'active' : ''}" data-auth-tab="signup">Criar Conta</button>
    </div>
    ${authMode === 'login' ? `
      <form id="customerLoginForm">
        <label class="field-label" for="lEmail">E-mail</label>
        <input type="email" id="lEmail" class="field-input" placeholder="voce@email.com" required />
        <label class="field-label" for="lPass">Senha</label>
        <input type="password" id="lPass" class="field-input" placeholder="Sua senha" required />
        <button type="submit" class="btn-gold-solid" style="width:100%;">Entrar na Conta</button>
      </form>
    ` : `
      <form id="customerSignupForm">
        <label class="field-label" for="sName">Nome completo *</label>
        <input type="text" id="sName" class="field-input" placeholder="Ex: Maria Silva" required />
        <label class="field-label" for="sPhone">WhatsApp *</label>
        <input type="tel" id="sPhone" class="field-input" placeholder="+55 81 99999-9999" required />
        <label class="field-label" for="sEmail">E-mail *</label>
        <input type="email" id="sEmail" class="field-input" placeholder="voce@email.com" required />
        <label class="field-label" for="sPass">Criar senha *</label>
        <input type="password" id="sPass" class="field-input" placeholder="Mínimo 4 caracteres" minlength="4" required />
        <button type="submit" class="btn-gold-solid" style="width:100%;">Criar Minha Conta →</button>
      </form>
    `}
  `;
  box.querySelectorAll('[data-auth-tab]').forEach(t => t.addEventListener('click', () => { authMode = t.dataset.authTab; renderAccountModal(); }));
  const lf = document.getElementById('customerLoginForm');
  if (lf) lf.addEventListener('submit', (e) => {
    e.preventDefault();
    const em = document.getElementById('lEmail').value.trim().toLowerCase();
    const pw = document.getElementById('lPass').value;
    const found = USERS.find(x => x.email.toLowerCase() === em && x.pass === pw);
    if (!found) { showToast('E-mail ou senha incorretos. Clique em Criar Conta!'); return; }
    CURRENT_USER_EMAIL = found.email; saveJSON(SESSION_KEY, CURRENT_USER_EMAIL);
    updateAccountBtn(); renderAccountModal(); showToast(`Bem-vindo(a), ${found.name.split(' ')[0]}!`);
  });
  const sf = document.getElementById('customerSignupForm');
  if (sf) sf.addEventListener('submit', (e) => {
    e.preventDefault();
    const em = document.getElementById('sEmail').value.trim().toLowerCase();
    if (USERS.some(x => x.email.toLowerCase() === em)) { showToast('Este e-mail já está cadastrado. Clique em Entrar.'); authMode = 'login'; renderAccountModal(); return; }
    const newUser = { name: document.getElementById('sName').value.trim(), phone: document.getElementById('sPhone').value.trim(), email: em, pass: document.getElementById('sPass').value };
    USERS.push(newUser); saveJSON(USERS_KEY, USERS);
    CURRENT_USER_EMAIL = newUser.email; saveJSON(SESSION_KEY, CURRENT_USER_EMAIL);
    updateAccountBtn(); renderAccountModal(); showToast('Conta criada com sucesso!');
  });
}

function openCheckoutModal() {
  if (!cart.length) return;
  closeCart();
  const u = getCurrentUser();
  const parts = (u && u.name ? u.name.trim().split(' ') : ['']);
  const firstName = parts[0] || '';
  const lastName = parts.slice(1).join(' ') || '';

  let step = 1;
  let payMethod = 'PIX';
  let buyerData = {
    firstName, lastName,
    email: u ? u.email : '',
    phone: u ? (u.phone || '') : '',
    doc: ''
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
    const { subtotal, tierDiscount, total } = getCartTotals();
    const totalUnits = cart.reduce((a, i) => a + i.qty, 0);
    const inCartIds = new Set(cart.map(i => i.id));
    const upsellPool = [
      ...STORE.products.filter(p => !inCartIds.has(p.id) && getProductStock(p) > 0 && (p.oldPrice > p.pixPrice || (p.categories || []).includes('promocoes'))),
      ...STORE.products.filter(p => !inCartIds.has(p.id) && getProductStock(p) > 0 && !(p.oldPrice > p.pixPrice || (p.categories || []).includes('promocoes')))
    ].slice(0, 3);

    const itemsHtml = cart.map(item => {
      const unitTier = getTierInfo(item.qty);
      const effUnit = item.price * (1 - unitTier.pct);
      let nudgeHtml = '';
      if (item.qty < 5) {
        nudgeHtml = `
          <div class="ck-nudge">
            <div class="ck-nudge-txt">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>
              <span>Leve <strong>5 un.</strong> e pague <strong>${fmtBRL(item.price * 0.95)}</strong>/un (-5%)</span>
            </div>
            <button type="button" class="ck-nudge-btn" data-ck-tier-key="${item.key}" data-ck-tier-qty="5">Levar 5</button>
          </div>`;
      } else if (item.qty < 20) {
        nudgeHtml = `
          <div class="ck-nudge">
            <div class="ck-nudge-txt">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>
              <span>Leve <strong>20 un.</strong> e pague <strong>${fmtBRL(item.price * 0.90)}</strong>/un (-10%)</span>
            </div>
            <button type="button" class="ck-nudge-btn" data-ck-tier-key="${item.key}" data-ck-tier-qty="20">Levar 20</button>
          </div>`;
      }
      return `
        <div class="ck-item-wrap">
          <div class="ck-item-row">
            <img src="${item.img}" alt="${item.name}" class="ck-item-thumb" />
            <div>
              <div class="ck-item-name">${item.name}</div>
              <div class="ck-item-sub">${item.qty} un × ${fmtBRL(effUnit)}${unitTier.pct > 0 ? ` <span style="color:var(--gold-deep);font-weight:700;">(${unitTier.label})</span>` : ''}</div>
            </div>
            <div class="ck-item-right">
              <div class="ck-item-price">${fmtBRL(effUnit * item.qty)}</div>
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
                  ${p.oldPrice > p.pixPrice ? `<span class="ck-upsell-old">${fmtBRL(p.oldPrice)}</span>` : ''}
                  <span class="ck-upsell-now">${fmtBRL(p.pixPrice)}</span>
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
        ${upsellHtml}
        <div class="ck-totals">
          <div class="ck-total-line"><span>Subtotal</span><span>${fmtBRL(subtotal)}</span></div>
          ${tierDiscount > 0 ? `<div class="ck-total-line" style="color:var(--gold-deep);font-weight:700;"><span>Desconto Atacado</span><span>-${fmtBRL(tierDiscount)}</span></div>` : ''}
          <div class="ck-total-line"><span>Retirada em CDE, PY</span><span style="font-weight:700;color:#0B0B0D;">Grátis</span></div>
          <div class="ck-total-final">
            <span>Total</span>
            <div style="text-align:right;">
              <strong>${fmtBRL(total)}</strong>
              <div style="font-size:11.5px;color:#6B7280;font-weight:600;">${fmtUSD(total)}</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function finishOrder(receiptLabel, receiptDataVal) {
    const { subtotal, tierDiscount, total } = getCartTotals();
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
      userId: u ? u.email : null,
      payment: payMethod,
      receiptName: receiptLabel,
      receiptData: receiptDataVal && receiptDataVal.length < 2200000 ? receiptDataVal : null,
      discount: tierDiscount,
      subtotal,
      total,
      status: 'Aguardando',
      stage: 'financeiro',
      stockDeducted: true,
      checkedItems: [],
      log: [{ at: nowStamp(), by: 'Site', msg: `Pedido criado (${payMethod}) — estoque reservado` }],
      items: structuredClone(cart)
    };
    // Deduct ordered quantities from live product stock
    cart.forEach(item => {
      const prod = STORE.products.find(x => x.id === item.id);
      if (prod) prod.stock = Math.max(0, getProductStock(prod) - item.qty);
    });
    saveStore();
    if (receiptDataVal) {
      saveReceiptToIDB(order.code, receiptDataVal);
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
        showToast(`Atualizado para ${q} un. (Atacado -${q >= 20 ? 10 : 5}%)!`);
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
let cart = [];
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
      { id: 'admin', name: 'Admin', role: 'Geral', pass: STORE.settings.adminPass || 'uai2026' },
      { id: 'fin', name: 'Financeiro', role: 'Financeiro', pass: 'fin2026' },
      { id: 'est', name: 'Estoque', role: 'Estoque', pass: 'est2026' },
      { id: 'bal', name: 'Balcão', role: 'Entrega', pass: 'bal2026' }
    ];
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
    ? `<div class="price-from"><span>A partir de</span><span class="price-old">${fmtBRL(p.oldPrice)}</span></div>`
    : `<div class="price-from"><span>Preço na loja</span></div>`;

  return `
    <article class="product-card ${stock <= 0 ? 'product-card--out' : ''}" data-product-id="${p.id}">
      ${badgeHtml}
      <button type="button" class="product-img-btn" data-open-product="${p.id}" aria-label="Ver ${p.name}">
        <img src="${p.img}" alt="${p.name}" decoding="async" />
      </button>
      <span class="product-brand-pill">${p.brand}</span>
      <h3 class="product-title">${p.name}</h3>
      <div class="product-divider"></div>
      <div class="product-pricing">
        ${fromLine}
        <div class="price-pix-row">
          <span class="price-pix">${fmtBRL(p.pixPrice)}</span>
          <span class="pix-badge">PIX</span>
        </div>
        <div class="price-usd">${fmtUSD(p.pixPrice)}<span class="hide-xs"> • Retirada CDE</span></div>
      </div>
      <div class="product-actions">
        <button type="button" class="btn-card-add" data-add-cart="${p.id}" ${stock <= 0 ? 'disabled' : ''}>
          ${stock <= 0 ? 'Esgotado' : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg> Adicionar`}
        </button>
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
  updateCartUI(true);
  if (notify) showToast(`${p.brand} — adicionado ao carrinho!`);
}

function getTierInfo(qty) {
  if (qty >= 20) return { label: 'Atacado+', pct: 0.10 };
  if (qty >= 5) return { label: 'Atacado', pct: 0.05 };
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
  const couponDiscount = afterTier * getCouponRate(appliedCoupon);
  const total = Math.max(0, afterTier - couponDiscount);
  return { subtotal, tierDiscount, couponDiscount, total };
}
function getCouponRate(code) { return 0; }


function updateCartUI(bump = false) {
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
        <div class="cart-item-meta">${item.brand} • ${item.size} <span class="tier-pill-bar">${getTierInfo(item.qty).label}</span>${item.qty < 5 ? `<button type="button" class="levar5-btn" data-levar5="${item.key}">Levar 5 (-5%)</button>` : ""}</div>
        <div class="cart-item-price">${fmtBRL(item.price * item.qty)}</div>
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
  document.getElementById('cartTotal').textContent = fmtBRL(total);
  document.getElementById('cartTotalUsd').textContent = fmtUSD(total);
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

function renderAdmView() {
  document.querySelectorAll('.adm-nav-btn[data-adm-tab]').forEach(b => b.classList.toggle('active', b.dataset.admTab === admTab));
  const container = document.getElementById('admMainContent');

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
      const role = document.getElementById('tmRole').value.trim() || 'Equipe';
      const pass = document.getElementById('tmPass').value.trim();
      if (!name || !pass) return;
      team.push({ id: 'u-' + Date.now(), name, role, pass });
      saveStore(); showToast(`${name} adicionado(a) à equipe!`); renderAdmView();
    });
    return;
  }

  if (admTab === 'dashboard') {
    const promos = STORE.products.filter(p => p.categories.includes('promocoes')).length;
    const lowStock = STORE.products.filter(p => getProductStock(p) <= 3).length;
    container.innerHTML = `
      <div class="adm-header">
        <div><h2 class="adm-title">Visão Geral</h2><p class="adm-sub">Todas as alterações salvam automaticamente e aparecem na loja em tempo real.</p></div>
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
            <div><label class="field-label">Preço PIX (R$) *</label><input class="field-input" type="number" step="0.01" id="fPix" value="${p.pixPrice}" required /></div>
            <div><label class="field-label">Preço Anterior / De (R$, 0 = sem desconto)</label><input class="field-input" type="number" step="0.01" id="fOld" value="${p.oldPrice || 0}" /></div>
            <div><label class="field-label">Quantidade em Estoque * <span style="font-weight:600;color:#6B7280;text-transform:none;">(0 = Esgotado)</span></label><input class="field-input" type="number" min="0" step="1" id="fStock" value="${getProductStock(p)}" required style="border-color:var(--gold);" /></div>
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
          badgeType: document.getElementById('fBadge').value,
          family: document.getElementById('fFamily').value,
          categories: cats.length ? cats : ['perfumes'],
          img: currentImg,
          notes: document.getElementById('fNotes').value.split(',').map(x => x.trim()).filter(Boolean),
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
    const rt = e.target.closest('[data-route]');
    if (rt) { navigateTo(rt.dataset.route, { reset: rt.dataset.route === 'produtos' }); return; }
    const br = e.target.closest('[data-brand-filter]');
    if (br) { navigateTo('produtos', { reset: true, brand: br.dataset.brandFilter }); return; }
    const l5 = e.target.closest('[data-levar5]');
    if (l5) { const it = cart.find(i => i.key === l5.dataset.levar5); if (it) { const av = getProductStockById(it.id); if (av < 5) { showToast(`Estoque disponível: apenas ${av} un.`); return; } it.qty = 5; updateCartUI(true); if (currentRoute === 'carrinho') renderFullCartPage(); showToast('Quantidade atualizada para 5 un. (Atacado -5%)!'); } return; }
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
        <span class="search-result-price">${fmtBRL(p.pixPrice)}</span>
      </button>
    `).join('') : `<div class="search-empty">Nenhum produto encontrado para "<strong>${q}</strong>".</div>`;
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
      admCurrentUser = { id: member.id, name: member.name, role: member.role };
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
          ${pageItems.length ? `<div class="product-grid" style="grid-template-columns:repeat(3,minmax(0,1fr));">${pageItems.map(renderCard).join('')}</div>` : `<div class="cart-page-card" style="text-align:center;padding:40px;"><strong>Nenhum produto encontrado.</strong><p style="font-size:13px;color:#6B7280;margin:6px 0 14px;">Tente limpar os filtros para ver todo o catálogo.</p><button type="button" class="btn-black-solid" id="emptyResetFilters">Ver todos</button></div>`}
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
  const related = STORE.products.filter(x => x.id !== p.id).slice(0, 8);
  const spa = document.getElementById('spaView');

  const draw = () => {
    const sz = sizes[szIdx];
    const base = p.pixPrice * sz.mult;
    const t5 = base * 0.95;
    const t20 = base * 0.90;
    const activeTier = getTierInfo(qty);
    const unitFinal = base * (1 - activeTier.pct);
    const totalVal = unitFinal * qty;
    const savings = (base - unitFinal) * qty;
    const nudge = qty < 5
      ? `Adicione mais <strong>${5 - qty} un.</strong> para garantir preço de <strong>Atacado (${fmtBRL(t5)} /un)</strong>!`
      : qty < 20
        ? `Adicione mais <strong>${20 - qty} un.</strong> para garantir preço de <strong>Atacado+ (${fmtBRL(t20)} /un)</strong>!`
        : `Você desbloqueou o melhor preço: <strong>Atacado+ (-10% automático)</strong>!`;

    spa.innerHTML = `
      <div class="container">
        <button type="button" class="spa-back-link" data-route="produtos">← Voltar para Produtos</button>
        <div class="pdp-card">
          <div class="pdp-img-box">
            <span class="pdp-orig-badge">Original &amp; Importado</span>
            <img src="${p.img}" alt="${p.name}" />
          </div>
          <div>
            <div class="pdp-meta-row">
              <span class="pdm-brand" style="margin:0;">${p.brand}</span>
              ${(() => {
  const st = getProductStock(p);
  if (st <= 0) return '<span class="pdp-stock-pill pdp-stock-pill--zero">● Esgotado</span>';
  if (st <= 4) return `<span class="pdp-stock-pill pdp-stock-pill--low">● Restam ${st} un.</span>`;
  return `<span class="pdp-stock-pill">● Em estoque (${st} un.)</span>`;
})()}
              <span style="font-size:12px;color:#6B7280;font-weight:700;">★ ${(p.rating || 4.9).toFixed(1)}</span>
            </div>
            <h1 class="pdm-title" style="font-size:26px;">${p.name}</h1>
            <p class="pdm-desc">${p.description || ''}</p>
            ${sizes.length > 1 ? `<div class="pdm-notes-label">Volume / Versão</div><div class="pdm-sizes">${sizes.map((s, i) => `<button type="button" class="size-btn ${i === szIdx ? 'active' : ''}" data-pdp-sz="${i}">${s.label}</button>`).join('')}</div>` : ''}
            <div class="pdm-notes-label">Tabela de preços</div>
            <div class="pdp-tier-grid">
              <div class="pdp-tier-card ${qty < 5 ? 'active' : ''}">
                <div class="pdp-tier-name">Varejo</div><div class="pdp-tier-range">1 a 4 un.</div>
                <div class="pdp-tier-brl">${fmtBRL(base)}</div><div class="pdp-tier-usd">${fmtUSD(base)}</div>
              </div>
              <div class="pdp-tier-card ${qty >= 5 && qty < 20 ? 'active' : ''}">
                <div class="pdp-tier-name">Atacado (-5%)</div><div class="pdp-tier-range">5 a 19 un.</div>
                <div class="pdp-tier-brl">${fmtBRL(t5)}</div><div class="pdp-tier-usd">${fmtUSD(t5)}</div>
              </div>
              <div class="pdp-tier-card ${qty >= 20 ? 'active' : ''}">
                <div class="pdp-tier-name">Atacado+ (-10%)</div><div class="pdp-tier-range">20+ un.</div>
                <div class="pdp-tier-brl">${fmtBRL(t20)}</div><div class="pdp-tier-usd">${fmtUSD(t20)}</div>
              </div>
            </div>
            <div class="pdp-nudge">${nudge}</div>
            <div class="pdp-total-line">
              <div><div style="font-size:11px;font-weight:700;color:#6B7280;text-transform:uppercase;">Total (${qty} un. • ${activeTier.label})</div>${savings > 0 ? `<div style="font-size:11.5px;font-weight:800;color:#166534;">Você economiza ${fmtBRL(savings)} vs varejo</div>` : ''}</div>
              <div style="text-align:right;"><div style="font-size:23px;font-weight:800;">${fmtBRL(totalVal)}</div><div style="font-size:12px;color:#6B7280;font-weight:600;">${fmtUSD(totalVal)}</div></div>
            </div>
            <div class="pdm-qty-row" style="margin-bottom:10px;flex-wrap:wrap;">
              <div class="qty-control"><button type="button" class="qty-btn" id="pdpDec">−</button><span class="qty-val">${qty}</span><button type="button" class="qty-btn" id="pdpInc">+</button></div>
              <button type="button" class="btn-black-solid" style="flex:1;height:44px;" id="pdpAddOnly" ${getProductStock(p) <= 0 ? 'disabled' : ''}>${getProductStock(p) <= 0 ? 'Esgotado' : 'Adicionar ao Carrinho'}</button>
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
        <div class="section-header"><div><span class="eyebrow">Sugestões</span><h2 class="section-title">Você também pode gostar</h2></div></div>
        <div class="product-grid">${related.map(renderCard).join('')}</div>
      </div>
      <div class="pdp-sticky-bar" aria-label="Compra rápida">
        <div class="pdp-sticky-price">
          <strong>${fmtBRL(totalVal)}</strong>
          <span>${fmtUSD(totalVal)}</span>
        </div>
        <button type="button" class="btn-black-solid" id="pdpStickyAdd" ${getProductStock(p) <= 0 ? 'disabled' : ''}>${getProductStock(p) <= 0 ? 'Esgotado' : '+ Carrinho'}</button>
        <button type="button" class="btn-gold-solid" id="pdpStickyBuy" ${getProductStock(p) <= 0 ? 'disabled' : ''}>Comprar Agora</button>
      </div>
    `;
    spa.querySelectorAll('[data-pdp-sz]').forEach(b => b.addEventListener('click', () => { szIdx = Number(b.dataset.pdpSz); draw(); }));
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
                  <div class="cart-item-meta">${item.brand} • ${item.size} <span class="tier-pill-bar">${getTierInfo(item.qty).label}</span>${item.qty < 5 ? `<button type="button" class="levar5-btn" data-levar5="${item.key}">Levar 5 (-5%)</button>` : ''}</div>
                  <div class="cart-item-price">${fmtBRL(item.price * item.qty)} <span style="font-size:11.5px;color:#6B7280;font-weight:600;">(${fmtUSD(item.price * item.qty)})</span></div>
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
          ${tierDiscount > 0 ? `<div class="cart-summary-line" style="color:var(--gold-deep);font-weight:700;"><span>Desconto Atacado</span><span>-${fmtBRL(tierDiscount)}</span></div>` : ''}
          <div class="cart-summary-line"><span>Retirada CDE</span><span style="font-weight:700;">Grátis</span></div>
          <div class="cart-summary-total"><span>TOTAL</span><span>${fmtBRL(total)}</span></div>
          <div class="cart-summary-line" style="margin-top:-8px;margin-bottom:14px;"><span>Em Dólares</span><span>${fmtUSD(total)}</span></div>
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
            <p class="how-step-text">Quanto mais unidades do mesmo produto, menor o preço. O desconto entra sozinho:</p>
            <div class="how-tiers">
              <div class="how-tier-card"><strong>Varejo</strong><span>1 a 4 un.</span><em>Preço normal</em></div>
              <div class="how-tier-card"><strong>Atacado</strong><span>5 a 19 un.</span><em>-5% automático</em></div>
              <div class="how-tier-card"><strong>Atacado+</strong><span>20+ un.</span><em>-10% automático</em></div>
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
