/* ====================================================
   IMPORT UAI — Storefront + Full Persistent ADM (CMS)
   Somente Retirada em Ciudad del Este, PY
   ==================================================== */

const STORAGE_KEY = 'importuai_store_v1';

const DEFAULT_SETTINGS = {
  storeName: 'Import Uai',
  whatsapp: '5581997906832',
  whatsappDisplay: '+55 81 99790-6832',
  instagram: 'https://www.instagram.com/import.uai.paraguay/',
  instagramHandle: '@import.uai.paraguay',
  locationShort: 'Ciudad del Este, PY',
  address: 'Ciudad del Este, Paraguai (Somente retirada)',
  hours: 'Seg – Sáb: 05:00 às 15:00 (PY)',
  announcement: 'Somente retirada em <strong>Ciudad del Este, PY</strong> • Não realizamos envio ao Brasil • Cupom: <strong>UAI10</strong>',
  tagline: 'Perfumes importados, perfumaria árabe e cosméticos originais em Ciudad del Este, Paraguai. Somente retirada na loja.',
  usdRate: 5.65,
  pixKey: '00020126360014br.gov.bcb.pix0114+55819979068325204000053039865802BR5910IMPORT UAI6014CIUDAD DEL ESTE62070503***6304ABCD',
  usdtWallet: 'TYImportUaiTRC20WalletExampleX9kL2pQ8rV',
  adminPass: 'uai2026',
  coupons: [
    { code: 'UAI10', pct: 10 },
    { code: 'VIP15', pct: 15 },
    { code: 'BEMVINDO', pct: 8 }
  ]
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
    perks: ['100% Originais<br>e Lacrados', 'Retirada em<br>Ciudad del Este', 'PIX, USDT<br>e Dólar PY', 'Sem envio<br>ao Brasil']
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
    categories: ['promocoes', 'arabes', 'nicho', 'destaques'],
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
    categories: ['promocoes', 'perfumes', 'destaques'],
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
    categories: ['promocoes', 'perfumes', 'masculinos', 'destaques'],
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
    categories: ['promocoes', 'perfumes', 'masculinos', 'destaques'],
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
    categories: ['novidades', 'perfumes', 'maquiagem'],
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
    categories: ['promocoes', 'arabes', 'perfumes', 'maquiagem'],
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
    categories: ['perfumes', 'masculinos', 'nicho', 'destaques'],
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
    categories: ['kits', 'arabes', 'promocoes', 'novidades'],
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
    categories: ['kits', 'marca-propria', 'perfumes', 'nicho', 'masculinos'],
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
if (!STORE.settings.hours || STORE.settings.hours.includes('7:30')) {
  STORE.settings.hours = 'Seg – Sáb: 05:00 às 15:00 (PY)';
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
function renderAccountModal() {
  const box = document.getElementById('accountModalBody');
  const u = getCurrentUser();
  if (u) {
    const myOrders = ORDERS.filter(o => (o.email && o.email.toLowerCase() === u.email.toLowerCase()) || (o.userId && o.userId === u.email));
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
      <div class="field-label" style="margin-bottom:8px;">Meus Pedidos (${myOrders.length})</div>
      <div style="max-height:260px;overflow-y:auto;margin-bottom:14px;">
        ${myOrders.length ? myOrders.map(o => `
          <div class="order-history-card">
            <div class="order-history-top">
              <span class="order-code-pill">${o.code}</span>
              <span class="order-status-badge order-status-badge--${statusClass(o.status)}">${o.status}</span>
            </div>
            <div style="font-size:11.5px;color:var(--text-muted);margin-bottom:4px;">${o.date} • ${o.payment}</div>
            <div style="font-size:12px;color:var(--text-secondary);margin-bottom:6px;">${o.items.map(i => `${i.qty}x ${i.name} (${i.size})`).join(', ')}</div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong style="font-size:13.5px;">${fmtBRL(o.total)} <span style="font-weight:500;color:var(--text-muted);font-size:11.5px;">(${fmtUSD(o.total)})</span></strong>
              <a href="${waUrl(`Olá, Import Uai! Quero consultar meu pedido *${o.code}* (${fmtBRL(o.total)}).`)}" target="_blank" rel="noopener" style="font-size:11.5px;font-weight:800;color:var(--gold-deep);">WhatsApp →</a>
            </div>
          </div>
        `).join('') : '<div style="font-size:13px;color:var(--text-muted);padding:14px;background:var(--bg-page);border-radius:12px;text-align:center;">Você ainda não fez nenhum pedido.</div>'}
      </div>
      <button type="button" class="btn-black-solid" style="width:100%;" id="accountOpenAdmBtn2">🔒 Acessar Painel ADM</button>
    `;
    document.getElementById('btnLogoutCustomer').addEventListener('click', () => {
      CURRENT_USER_EMAIL = null; saveJSON(SESSION_KEY, null); updateAccountBtn(); renderAccountModal();
      showToast('Você saiu da sua conta.');
    });
    document.getElementById('accountOpenAdmBtn2').addEventListener('click', () => { closeModal('accountModal'); openAdm(); });
    return;
  }

  box.innerHTML = `
    <span class="eyebrow eyebrow--pill">Área do Cliente</span>
    <h2 class="simple-modal-title">${authMode === 'login' ? 'Acesse sua conta' : 'Criar conta grátis'}</h2>
    <p class="simple-modal-sub">${authMode === 'login' ? 'Entre para acompanhar seus pedidos e números de retirada.' : 'Crie sua conta para salvar seus dados e ver seu histórico de compras.'}</p>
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
        <button type="submit" class="btn-gold-solid" style="width:100%;margin-bottom:10px;">Entrar na Conta</button>
        <button type="button" class="btn-black-solid" style="width:100%;" id="accountOpenAdmBtn">🔒 Acessar Painel ADM</button>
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
  box.querySelectorAll('[data-auth-tab]').forEach(t => t.addEventListener('click', () => {
    authMode = t.dataset.authTab; renderAccountModal();
  }));
  const lf = document.getElementById('customerLoginForm');
  if (lf) lf.addEventListener('submit', (e) => {
    e.preventDefault();
    const em = document.getElementById('lEmail').value.trim().toLowerCase();
    const pw = document.getElementById('lPass').value;
    const found = USERS.find(x => x.email.toLowerCase() === em && x.pass === pw);
    if (!found) { showToast('E-mail ou senha incorretos. Crie sua conta na aba ao lado!'); return; }
    CURRENT_USER_EMAIL = found.email; saveJSON(SESSION_KEY, CURRENT_USER_EMAIL);
    updateAccountBtn(); renderAccountModal(); showToast(`Bem-vindo(a), ${found.name.split(' ')[0]}!`);
  });
  const admBtn = document.getElementById('accountOpenAdmBtn');
  if (admBtn) admBtn.addEventListener('click', () => { closeModal('accountModal'); openAdm(); });

  const sf = document.getElementById('customerSignupForm');
  if (sf) sf.addEventListener('submit', (e) => {
    e.preventDefault();
    const em = document.getElementById('sEmail').value.trim().toLowerCase();
    if (USERS.some(x => x.email.toLowerCase() === em)) {
      showToast('Este e-mail já está cadastrado. Clique em Entrar.'); authMode = 'login'; renderAccountModal(); return;
    }
    const newUser = {
      name: document.getElementById('sName').value.trim(),
      phone: document.getElementById('sPhone').value.trim(),
      email: em,
      pass: document.getElementById('sPass').value
    };
    USERS.push(newUser); saveJSON(USERS_KEY, USERS);
    CURRENT_USER_EMAIL = newUser.email; saveJSON(SESSION_KEY, CURRENT_USER_EMAIL);
    updateAccountBtn(); renderAccountModal(); showToast('Conta criada com sucesso! 🎉');
  });
}

function openCheckoutModal() {
  if (!cart.length) return;
  closeCart();
  const u = getCurrentUser();
  const { subtotal, tierDiscount, couponDiscount, total } = getCartTotals();
  const parts = (u && u.name ? u.name.trim().split(' ') : ['']);
  const firstName = parts[0] || '';
  const lastName = parts.slice(1).join(' ') || '';

  let payMethod = 'PIX';
  let buyerData = {
    firstName, lastName,
    email: u ? u.email : '',
    phone: u ? (u.phone || '') : '',
    doc: '',
    notes: ''
  };
  let receiptDataUrl = null;
  let receiptFileName = '';
  const box = document.getElementById('checkoutModalBody');

  function renderStep1() {
    box.innerHTML = `
      <span class="eyebrow eyebrow--pill">Passo 1 de 2 • Dados</span>
      <h2 class="simple-modal-title">Preencha seus dados</h2>
      <p class="simple-modal-sub">Escolha <strong>PIX</strong> ou <strong>USDT (rede TRC-20)</strong> e toque em Finalizar pedido.</p>
      <form id="ckStep1Form">
        <div class="adm-form-grid">
          <div><label class="field-label">Nome *</label><input class="field-input" id="ckFirst" value="${buyerData.firstName.replace(/"/g,'&quot;')}" placeholder="Maria" required /></div>
          <div><label class="field-label">Sobrenome *</label><input class="field-input" id="ckLast" value="${buyerData.lastName.replace(/"/g,'&quot;')}" placeholder="Silva" required /></div>
          <div><label class="field-label">E-mail *</label><input class="field-input" type="email" id="ckEmail" value="${buyerData.email}" placeholder="maria@email.com" required /></div>
          <div><label class="field-label">Telefone / WhatsApp *</label><input class="field-input" id="ckPhone" value="${buyerData.phone}" placeholder="+595 0981 000000" required /></div>
        </div>
        <label class="field-label">Documento (RUC / CI / CPF) *</label>
        <input class="field-input" id="ckDoc" value="${buyerData.doc}" placeholder="Ex: 1234567 ou 000.000.000-00" required />
        <label class="field-label">Forma de pagamento</label>
        <div class="pay-methods" style="grid-template-columns:1fr 1fr;">
          <button type="button" class="pay-opt ${payMethod === 'PIX' ? 'active' : ''}" data-pay="PIX">PIX (em Reais)</button>
          <button type="button" class="pay-opt ${payMethod === 'USDT (TRC-20)' ? 'active' : ''}" data-pay="USDT (TRC-20)">USDT (TRC-20)</button>
        </div>
        <div class="receipt-summary">
          <div style="display:flex;justify-content:space-between;font-size:12.5px;"><span>Subtotal (${cart.reduce((a,i)=>a+i.qty,0)} un.)</span><strong>${fmtBRL(subtotal)}</strong></div>
          ${tierDiscount > 0 ? `<div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--gold-deep);font-weight:700;"><span>Desconto Atacado</span><span>-${fmtBRL(tierDiscount)}</span></div>` : ''}
          ${couponDiscount > 0 ? `<div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--gold-deep);font-weight:700;"><span>Cupom ${appliedCoupon}</span><span>-${fmtBRL(couponDiscount)}</span></div>` : ''}
          <div style="display:flex;justify-content:space-between;border-top:1px solid var(--border);margin-top:8px;padding-top:8px;font-size:15px;font-weight:800;">
            <span>Total a pagar:</span><span>${fmtBRL(total)} <span style="font-size:12px;color:var(--text-muted);font-weight:600;">(${fmtUSD(total)})</span></span>
          </div>
        </div>
        <button type="submit" class="btn-gold-solid" style="width:100%;">Finalizar pedido →</button>
      </form>
    `;
    box.querySelectorAll('[data-pay]').forEach(b => b.addEventListener('click', () => {
      box.querySelectorAll('[data-pay]').forEach(x => x.classList.remove('active'));
      b.classList.add('active'); payMethod = b.dataset.pay;
    }));
    document.getElementById('ckStep1Form').addEventListener('submit', (e) => {
      e.preventDefault();
      buyerData = {
        firstName: document.getElementById('ckFirst').value.trim(),
        lastName: document.getElementById('ckLast').value.trim(),
        email: document.getElementById('ckEmail').value.trim().toLowerCase(),
        phone: document.getElementById('ckPhone').value.trim(),
        doc: document.getElementById('ckDoc').value.trim()
      };
      renderStep2();
    });
  }

  function renderStep2() {
    const isPix = payMethod === 'PIX';
    const copyCode = isPix ? (STORE.settings.pixKey || DEFAULT_SETTINGS.pixKey) : (STORE.settings.usdtWallet || DEFAULT_SETTINGS.usdtWallet);
    box.innerHTML = `
      <span class="eyebrow eyebrow--pill">Passo 2 de 2 • Pagamento</span>
      <h2 class="simple-modal-title">Pague e envie o comprovante</h2>
      <div class="pix-copy-box">
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:800;">
          <span>1. Pagar com ${isPix ? 'PIX (Copia e Cola)' : 'USDT (Rede TRC-20)'}</span>
          <span style="color:var(--gold-bright);">${isPix ? fmtBRL(total) : fmtUSD(total)}</span>
        </div>
        <div class="pix-copy-key">${copyCode}</div>
        <button type="button" class="btn-gold-solid" style="width:100%;height:38px;font-size:12.5px;" id="copyPayKeyBtn">Copiar ${isPix ? 'Código PIX (Copia e Cola)' : 'Endereço USDT TRC-20'}</button>
      </div>
      <div class="field-label">2. Anexar Comprovante <span class="required-pill">OBRIGATÓRIO</span></div>
      <label class="upload-dropzone" for="ckReceiptInput">
        <div style="font-size:13px;font-weight:700;color:#0B0B0D;" id="ckReceiptText">${receiptFileName ? `✓ ${receiptFileName}` : '📎 Toque para anexar foto ou PDF do comprovante'}</div>
        <div style="font-size:11px;color:var(--text-muted);margin-top:3px;">JPEG, PNG ou PDF aparecendo todas as informações</div>
        <input type="file" id="ckReceiptInput" accept="image/*,.pdf" hidden />
      </label>
      <div class="how-callout" style="margin:0 0 14px;">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
        <div><strong>Sem comprovante enviado, o pedido não é criado.</strong> Conferimos em até 1 hora (Seg – Sáb, 05:00 às 15:00).</div>
      </div>
      <div style="display:flex;gap:8px;">
        <button type="button" class="btn-black-solid" id="ckBack1">← Voltar</button>
        <button type="button" class="btn-gold-solid" id="ckConfirmFinal">Confirmar e Enviar Comprovante</button>
      </div>
    `;
    document.getElementById('copyPayKeyBtn').addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(copyCode); } catch {}
      showToast(`${isPix ? 'Código PIX' : 'Endereço USDT'} copiado!`);
    });
    document.getElementById('ckBack1').addEventListener('click', renderStep1);
    document.getElementById('ckReceiptInput').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      receiptFileName = file.name;
      document.getElementById('ckReceiptText').textContent = `✓ ${receiptFileName}`;
      readFileAsDataUrl(file, (url) => { receiptDataUrl = url; });
    });
    document.getElementById('ckConfirmFinal').addEventListener('click', () => {
      if (!receiptFileName) { showToast('Anexe o comprovante para criar seu pedido!'); return; }
      const code = generateOrderCode();
      const fullName = `${buyerData.firstName} ${buyerData.lastName}`.trim();
      const order = {
        code,
        date: new Date().toLocaleString('pt-BR', { day:'2-digit', month:'2-digit', year:'numeric', hour:'2-digit', minute:'2-digit' }),
        customer: fullName,
        phone: buyerData.phone,
        email: buyerData.email,
        doc: buyerData.doc,
        userId: u ? u.email : null,
        payment: payMethod,
        receiptName: receiptFileName,
        receiptData: receiptDataUrl && receiptDataUrl.length < 400000 ? receiptDataUrl : null,
        coupon: couponDiscount > 0 ? appliedCoupon : null,
        discount: tierDiscount + couponDiscount,
        subtotal,
        total,
        status: 'Aguardando',
        items: structuredClone(cart)
      };
      ORDERS.unshift(order);
      saveJSON(ORDERS_KEY, ORDERS);
      cart = []; appliedCoupon = null;
      updateCartUI();

      const waText = [
        `Olá, *${STORE.settings.storeName}*! Fiz o pedido *${order.code}* pelo site:`,
        `• Cliente: ${order.customer} | Doc: ${order.doc}`,
        `• WhatsApp: ${order.phone} | Pagamento: ${order.payment}`,
        ...order.items.map(i => `• ${i.qty}x ${i.name} (${i.size}) — ${fmtBRL(i.price * i.qty)}`),
        `*Total: ${fmtBRL(order.total)} (${fmtUSD(order.total)})*`,
        `Comprovante anexado: ${order.receiptName}`,
        'Retirada: Ciudad del Este, PY (Seg – Sáb: 05:00 às 15:00)'
      ].join('\n');

      box.innerHTML = `
        <div class="receipt-box">
          <div class="receipt-official-head"><span>IMPORT UAI</span><span>COMPROVANTE DE COMPRA</span></div>
          <div style="border:1px solid var(--border);border-top:none;border-radius:0 0 14px 14px;padding:18px;margin-bottom:14px;">
            <div class="receipt-code-card" style="margin:0 0 12px;">
              <span class="receipt-code">${order.code}</span>
              <button type="button" class="receipt-copy" id="copyOrderCodeBtn">Copiar</button>
            </div>
            <p style="font-size:12.5px;color:var(--text-secondary);margin-bottom:12px;"><strong>Tire um print desta tela</strong> para retirar seu pedido quando o pagamento for confirmado.</p>
            <div class="receipt-summary" style="margin-bottom:10px;">
              <div><strong>Cliente:</strong> ${order.customer} (${order.doc})</div>
              <div><strong>Itens:</strong> ${order.items.map(i => `${i.qty}× ${i.name} (${i.size})`).join(', ')}</div>
              <div><strong>Total (USD):</strong> ${fmtUSD(order.total)} | <strong>Valor pago (BRL):</strong> ${fmtBRL(order.total)}</div>
              <div><strong>Retirada:</strong> Ciudad del Este, PY • ${STORE.settings.hours}</div>
              <div><strong>Comprovante:</strong> ${order.receiptName} <span class="order-status-badge order-status-badge--pronto">Enviado</span></div>
            </div>
            <div class="how-callout" style="text-align:left;margin-top:8px;">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
              <div><strong>Não precisa pedir nota no WhatsApp.</strong> O print com o número do pedido já basta para retirar.</div>
            </div>
          </div>
          <a href="${waUrl(waText)}" target="_blank" rel="noopener" class="btn-gold-solid" style="width:100%;margin-bottom:8px;">Enviar aviso no WhatsApp (opcional) →</a>
          <button type="button" class="btn-black-solid" style="width:100%;" id="viewMyOrdersBtn">Ver em Meus Pedidos</button>
        </div>
      `;
      document.getElementById('copyOrderCodeBtn').addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(order.code); } catch {}
        showToast(`Número ${order.code} copiado!`);
      });
      document.getElementById('viewMyOrdersBtn').addEventListener('click', () => {
        closeModal('checkoutModal'); renderAccountModal(); openModal('accountModal');
      });
      showToast(`Pedido ${order.code} enviado com comprovante!`);
    });
  }

  renderStep1();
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
let editingProductId = null;

// Formatters & Toast
const fmtBRL = (val) => Number(val || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const fmtUSD = (brl) => `US$ ${(Number(brl || 0) / Number(STORE.settings.usdRate || 5.65)).toFixed(2).replace('.', ',')}`;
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

  track.innerHTML = STORE.banners.map((b, idx) => `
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
    </div>
  `).join('');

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
  let badgeHtml = '';
  if (p.badgeType === 'kit' && discount > 0) {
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
    <article class="product-card" data-product-id="${p.id}">
      ${badgeHtml}
      <button type="button" class="product-img-btn" data-open-product="${p.id}" aria-label="Ver ${p.name}">
        <img src="${p.img}" alt="${p.name}" />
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
        <div class="price-usd">${fmtUSD(p.pixPrice)} • Retirada CDE</div>
      </div>
      <div class="product-actions">
        <button type="button" class="btn-card-add" data-add-cart="${p.id}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          Adicionar
        </button>
        <button type="button" class="btn-card-view" data-open-product="${p.id}">Ver →</button>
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
    all: 'Todos os produtos', promocoes: 'Promoções', kits: 'Kits & Combos', 'marca-propria': 'Marca Própria Import Uai',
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

  grid.innerHTML = items.slice(0, 8).map(renderCard).join('');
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
function addToCart(productId, sizeLabel = null, qty = 1) {
  const p = STORE.products.find(x => x.id === productId);
  if (!p) return;
  const sizes = (p.sizes && p.sizes.length) ? p.sizes : [{ label: 'Único', mult: 1 }];
  const chosenSize = sizeLabel || sizes[Math.max(0, sizes.findIndex(s => s.mult === 1))].label;
  const sizeObj = sizes.find(s => s.label === chosenSize) || sizes[0];
  const unitPrice = p.pixPrice * sizeObj.mult;
  const key = `${p.id}::${chosenSize}`;

  const existing = cart.find(i => i.key === key);
  if (existing) existing.qty += qty;
  else cart.push({ key, id: p.id, name: p.name, brand: p.brand, img: p.img, size: chosenSize, price: unitPrice, qty });
  updateCartUI(true);
  showToast(`${p.brand} — adicionado ao carrinho!`);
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
function getCouponRate(code) {
  if (!code) return 0;
  const found = (STORE.settings.coupons || []).find(c => c.code.toUpperCase() === code.toUpperCase());
  return found ? (found.pct / 100) : 0;
}

function updateCartUI(bump = false) {
  const totalQty = cart.reduce((acc, i) => acc + i.qty, 0);
  const badge = document.getElementById('cartBadge');
  badge.textContent = totalQty;
  badge.classList.toggle('empty', totalQty === 0);
  if (bump) { badge.classList.remove('bump'); void badge.offsetWidth; badge.classList.add('bump'); }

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
        <div class="cart-item-meta">${item.brand} • ${item.size} <span class="tier-pill-bar">${getTierInfo(item.qty).label}</span></div>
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
  document.getElementById('cartDiscount').textContent = `- ${fmtBRL(totalDisc)}${tierDiscount > 0 ? ' (Atacado)' : ''}${couponDiscount > 0 ? ` (${appliedCoupon})` : ''}`;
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
    openModal('admLoginModal');
  }
}

function readFileAsDataUrl(file, cb) {
  const reader = new FileReader();
  reader.onload = () => cb(reader.result);
  reader.readAsDataURL(file);
}

function renderAdmView() {
  document.querySelectorAll('.adm-nav-btn[data-adm-tab]').forEach(b => b.classList.toggle('active', b.dataset.admTab === admTab));
  const container = document.getElementById('admMainContent');

  if (admTab === 'orders') {
    const statuses = ['Aguardando', 'Em separação', 'Pronto p/ retirada', 'Retirado', 'Cancelado'];
    container.innerHTML = `
      <div class="adm-header">
        <div><h2 class="adm-title">Pedidos (${ORDERS.length})</h2><p class="adm-sub">Cada compra finalizada no site gera um número único #IU-... para separação em loja.</p></div>
      </div>
      <div class="adm-panel adm-table-wrap">
        ${ORDERS.length ? `
          <table class="adm-table">
            <thead><tr><th>Código</th><th>Cliente</th><th>Itens</th><th>Total</th><th>Status</th></tr></thead>
            <tbody>
              ${ORDERS.map((o, idx) => `
                <tr>
                  <td><span class="order-code-pill">${o.code}</span><div style="font-size:10.5px;color:var(--text-muted);margin-top:3px;">${o.date}</div></td>
                  <td><strong>${o.customer}</strong><div style="font-size:11px;color:var(--text-muted);">${o.phone} • ${o.payment}${o.receiptName ? ` • 📎 ${o.receiptName}` : ""}</div></td>
                  <td style="font-size:11.5px;max-width:220px;">${o.items.map(i => `${i.qty}x ${i.name} (${i.size})`).join('<br>')}</td>
                  <td><strong>${fmtBRL(o.total)}</strong><div style="font-size:11px;color:var(--text-muted);">${fmtUSD(o.total)}</div></td>
                  <td>
                    <select class="field-select" data-order-status="${idx}" style="margin:0;padding:6px 8px;font-size:12px;">
                      ${statuses.map(st => `<option value="${st}" ${o.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                    </select>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        ` : '<p style="font-size:13.5px;color:var(--text-muted);text-align:center;padding:24px;">Nenhum pedido finalizado ainda.</p>'}
      </div>
    `;
    container.querySelectorAll('[data-order-status]').forEach(sel => sel.addEventListener('change', () => {
      ORDERS[Number(sel.dataset.orderStatus)].status = sel.value;
      saveJSON(ORDERS_KEY, ORDERS);
      showToast(`Status atualizado para "${sel.value}"!`);
    }));
    return;
  }

  if (admTab === 'dashboard') {
    const promos = STORE.products.filter(p => p.categories.includes('promocoes')).length;
    const kits = STORE.products.filter(p => p.categories.includes('kits')).length;
    container.innerHTML = `
      <div class="adm-header">
        <div><h2 class="adm-title">Visão Geral</h2><p class="adm-sub">Todas as alterações salvam automaticamente e aparecem na loja em tempo real.</p></div>
        <button type="button" class="btn-gold-solid" id="dashNewProd">+ Novo Produto</button>
      </div>
      <div class="adm-stats">
        <div class="adm-stat-card"><div class="adm-stat-label">Produtos</div><div class="adm-stat-val">${STORE.products.length}</div></div>
        <div class="adm-stat-card"><div class="adm-stat-label">Em Promoção</div><div class="adm-stat-val">${promos}</div></div>
        <div class="adm-stat-card"><div class="adm-stat-label">Pedidos no Site</div><div class="adm-stat-val">${ORDERS.length}</div></div>
        <div class="adm-stat-card"><div class="adm-stat-label">Dólar Base</div><div class="adm-stat-val">R$ ${Number(STORE.settings.usdRate).toFixed(2)}</div></div>
      </div>
      <div class="adm-panel">
        <h3 style="font-size:15px;font-weight:800;margin-bottom:8px;">Como funciona o salvamento</h3>
        <p style="font-size:13px;color:var(--text-secondary);line-height:1.55;">
          Tudo que você editar aqui (novos produtos, fotos enviadas do celular/PC, preços, banners, cupons e WhatsApp) fica salvo imediatamente no navegador (<code>localStorage</code>). Use a aba <strong>Backup JSON</strong> para baixar uma cópia de segurança e importar em outro dispositivo.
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
        description: '', notes: ['Original Lacrado'], sizes: [{ label: '100ml', mult: 1 }]
      } : structuredClone(STORE.products.find(x => x.id === editingProductId));

      const allCats = ['promocoes', 'kits', 'novidades', 'marca-propria', 'perfumes', 'masculinos', 'arabes', 'nicho', 'skincare', 'maquiagem', 'cabelos'];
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
          <thead><tr><th>Foto</th><th>Produto</th><th>Marca</th><th>PIX (R$)</th><th>Ações</th></tr></thead>
          <tbody>
            ${STORE.products.map(p => `
              <tr>
                <td><img src="${p.img}" class="adm-thumb" alt="${p.name}" /></td>
                <td><strong>${p.name}</strong><div style="font-size:11px;color:var(--text-muted);">${p.categories.join(', ')}</div></td>
                <td>${p.brand}</td>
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
      <div class="adm-header"><div><h2 class="adm-title">Loja, Contatos &amp; Cupons</h2><p class="adm-sub">Configure WhatsApp, Instagram, cotação do dólar, aviso superior e senha.</p></div></div>
      <form class="adm-panel" id="admSettingsForm">
        <div class="adm-form-grid">
          <div><label class="field-label">Nome da Loja</label><input class="field-input" id="sName" value="${s.storeName}" /></div>
          <div><label class="field-label">WhatsApp (somente números c/ DDI)</label><input class="field-input" id="sWa" value="${s.whatsapp}" /></div>
          <div><label class="field-label">WhatsApp (exibição)</label><input class="field-input" id="sWaDisp" value="${s.whatsappDisplay}" /></div>
          <div><label class="field-label">Instagram (@)</label><input class="field-input" id="sIgHandle" value="${s.instagramHandle}" /></div>
          <div><label class="field-label">Link do Instagram</label><input class="field-input" id="sIgUrl" value="${s.instagram}" /></div>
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
      <div class="adm-panel">
        <h3 style="font-size:15px;font-weight:800;margin-bottom:10px;">Cupons de Desconto</h3>
        <div id="admCouponList">
          ${(s.coupons || []).map((c, i) => `
            <div class="adm-coupon-row">
              <span><strong>${c.code}</strong> — ${c.pct}% OFF</span>
              <button type="button" class="adm-action-btn adm-action-btn--danger" data-del-coupon="${i}">Remover</button>
            </div>
          `).join('')}
        </div>
        <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;">
          <input class="field-input" id="newCupCode" placeholder="Código (ex: PROMO20)" style="width:180px;margin:0;text-transform:uppercase;" />
          <input class="field-input" type="number" id="newCupPct" placeholder="% OFF" style="width:100px;margin:0;" />
          <button type="button" class="btn-black-solid" id="addCupBtn">+ Adicionar Cupom</button>
        </div>
      </div>
    `;
    document.getElementById('admSettingsForm').addEventListener('submit', (e) => {
      e.preventDefault();
      STORE.settings.storeName = document.getElementById('sName').value.trim();
      STORE.settings.whatsapp = document.getElementById('sWa').value.replace(/\D/g, '');
      STORE.settings.whatsappDisplay = document.getElementById('sWaDisp').value.trim();
      STORE.settings.instagramHandle = document.getElementById('sIgHandle').value.trim();
      STORE.settings.instagram = document.getElementById('sIgUrl').value.trim();
      STORE.settings.usdRate = parseFloat(document.getElementById('sUsd').value) || 5.65;
      STORE.settings.address = document.getElementById('sAddr').value.trim();
      STORE.settings.hours = document.getElementById('sHours').value.trim();
      STORE.settings.pixKey = document.getElementById('sPix').value.trim();
      STORE.settings.usdtWallet = document.getElementById('sUsdt').value.trim();
      STORE.settings.announcement = document.getElementById('sAnn').value;
      STORE.settings.adminPass = document.getElementById('sPass').value.trim() || 'uai2026';
      saveStore(); refreshAllViews(); showToast('Configurações atualizadas na loja!');
    });
    container.querySelectorAll('[data-del-coupon]').forEach(b => b.addEventListener('click', () => {
      STORE.settings.coupons.splice(Number(b.dataset.delCoupon), 1);
      saveStore(); renderAdmView(); showToast('Cupom removido.');
    }));
    document.getElementById('addCupBtn').addEventListener('click', () => {
      const code = document.getElementById('newCupCode').value.trim().toUpperCase();
      const pct = parseFloat(document.getElementById('newCupPct').value);
      if (!code || !pct) return showToast('Informe código e porcentagem.');
      STORE.settings.coupons.push({ code, pct });
      saveStore(); renderAdmView(); showToast(`Cupom ${code} adicionado!`);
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
    const sf = e.target.closest('[data-filter], [data-scroll-filter]');
    if (sf) { applyFilterAndScroll(sf.dataset.filter || sf.dataset.scrollFilter); return; }
    if (e.target.closest('[data-open-guide]')) { openModal('guideModal'); return; }
    const addBtn = e.target.closest('[data-add-cart]');
    if (addBtn) {
      addToCart(addBtn.dataset.addCart);
      addBtn.classList.add('added'); const prev = addBtn.innerHTML; addBtn.textContent = '✓ Adicionado';
      setTimeout(() => { addBtn.classList.remove('added'); addBtn.innerHTML = prev; }, 1100);
      return;
    }
    const openBtn = e.target.closest('[data-open-product]');
    if (openBtn) { openProductModal(openBtn.dataset.openProduct); return; }
    const dec = e.target.closest('[data-cart-dec]');
    if (dec) { const it = cart.find(i => i.key === dec.dataset.cartDec); if (it) { it.qty > 1 ? it.qty-- : (cart = cart.filter(x => x.key !== it.key)); updateCartUI(); } return; }
    const inc = e.target.closest('[data-cart-inc]');
    if (inc) { const it = cart.find(i => i.key === inc.dataset.cartInc); if (it) { it.qty++; updateCartUI(); } return; }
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
      ['productModal', 'guideModal', 'howModal', 'accountModal', 'checkoutModal', 'camerasModal', 'admLoginModal', 'admModal'].forEach(closeModal); clearInterval(camClockTimer);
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
  ['productModal', 'guideModal', 'howModal', 'accountModal', 'checkoutModal', 'camerasModal', 'admLoginModal', 'admModal'].forEach(id => {
    document.getElementById(id).addEventListener('click', (e) => { if (e.target.id === id) closeModal(id); });
  });

  // Cart actions
  document.getElementById('btnOpenCart').addEventListener('click', openCart);
  document.getElementById('footCartBtn').addEventListener('click', openCart);
  document.getElementById('btnCloseCart').addEventListener('click', closeCart);
  document.getElementById('cartOverlay').addEventListener('click', (e) => { if (e.target.id === 'cartOverlay') closeCart(); });

  document.getElementById('applyCouponBtn').addEventListener('click', () => {
    const code = document.getElementById('couponInput').value.trim().toUpperCase();
    const rate = getCouponRate(code);
    if (rate > 0) { appliedCoupon = code; updateCartUI(); showToast(`Cupom ${code} aplicado (${Math.round(rate * 100)}% OFF)!`); }
    else showToast('Cupom inválido. Tente UAI10 ou VIP15.');
  });

  document.getElementById('checkoutBtn').addEventListener('click', openCheckoutModal);

  // Utility modals
  document.getElementById('btnHowToBuy').addEventListener('click', () => { const hh = document.getElementById('howHoursText'); if (hh) hh.textContent = STORE.settings.hours; openModal('howModal'); });
  document.getElementById('howGoCatalogBtn').addEventListener('click', () => { closeModal('howModal'); applyFilterAndScroll('all'); });
  document.getElementById('howSideCatalogBtn').addEventListener('click', () => { closeModal('howModal'); applyFilterAndScroll('all'); });
  document.getElementById('footHowBtn').addEventListener('click', () => openModal('howModal'));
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
  document.getElementById('btnOpenAdm').addEventListener('click', openAdm);
  document.getElementById('footAdmBtn').addEventListener('click', openAdm);
  document.getElementById('admLoginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const val = document.getElementById('admPassInput').value.trim();
    if (val === STORE.settings.adminPass) {
      admUnlocked = true; closeModal('admLoginModal'); renderAdmView(); openModal('admModal');
    } else showToast('Senha incorreta!');
  });
  document.querySelectorAll('.adm-nav-btn[data-adm-tab]').forEach(btn => btn.addEventListener('click', () => {
    admTab = btn.dataset.admTab; editingProductId = null; renderAdmView();
  }));
  document.getElementById('admViewSiteBtn').addEventListener('click', () => closeModal('admModal'));
  document.getElementById('admLogoutBtn').addEventListener('click', () => { admUnlocked = false; closeModal('admModal'); showToast('Você saiu do Painel ADM.'); });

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

  // Community & Newsletter
  document.getElementById('btnJoinCommunity').addEventListener('click', () => {
    window.open(waUrl(`Olá! Quero entrar no Clube VIP da ${STORE.settings.storeName} (Ciudad del Este, PY)!`), '_blank', 'noopener');
    showToast('Abrindo WhatsApp da Import Uai...');
  });
  document.getElementById('btnCopyLink').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText('https://importuai.github.io/'); } catch (_) {}
    showToast('Link da loja copiado para compartilhar!');
  });
  document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault(); document.getElementById('newsletterEmail').value = '';
    showToast('E-mail cadastrado para receber reposições de CDE!');
  });
});
