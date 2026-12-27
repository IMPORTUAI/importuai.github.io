/* ====================================================
   IMPORT UAI — Instant Client-Side i18n (PT / ES / EN)
   Preserves original PT text via WeakMap; translates
   static HTML + dynamic SPA/modal renders automatically.
   ==================================================== */
(function () {
  const LANG_KEY = 'importuai_lang';
  const SUPPORTED = ['pt', 'es', 'en'];
  const LANG_LABELS = { pt: 'Português', es: 'Español', en: 'English' };

  const DICT = {
    es: {
      "Em reais": "En reales",
      // v31: encomendas + varejo/atacado
      "Encomendas": "Encargos",
      "Fazer Encomenda": "Hacer Encargo",
      "📝 Fazer Encomenda": "📝 Hacer Encargo",
      "✦ Encomendas": "✦ Encargos",
      "Não achou o que procura?": "¿No encontraste lo que buscas?",
      "Faça sua encomenda. Nossa equipe procura o produto e te chama no WhatsApp com disponibilidade e preço.": "Haz tu encargo. Nuestro equipo busca el producto y te escribe por WhatsApp con disponibilidad y precio.",
      "Nome do produto *": "Nombre del producto *",
      "Quantidade *": "Cantidad *",
      "Seu nome *": "Tu nombre *",
      "Enviar encomenda →": "Enviar encargo →",
      "Encomenda registrada!": "¡Encargo registrado!",
      "Enviar no WhatsApp →": "Enviar por WhatsApp →",
      "Fazer outra encomenda": "Hacer otro encargo",
      "Produto": "Producto",
      "Quantidade": "Cantidad",
      "Nome": "Nombre",
      "Não achou? Faça uma encomenda →": "¿No lo encontraste? Haz un encargo →",
      "Preço": "Precio",
      "Preço por unidade": "Precio por unidad",
      "A partir de 12 peças": "Desde 12 piezas",
      "Preço a consultar": "Precio a consultar",
      "Chamar no WhatsApp →": "Escribir por WhatsApp →",
      "1 a 11 peças": "1 a 11 piezas",
      "12+ peças": "12+ piezas",
      "Preço do site": "Precio del sitio",
      "Consultar no WhatsApp →": "Consultar por WhatsApp →",
      "Consultar →": "Consultar →",
      "Desconto": "Descuento",
      "← Voltar para Início": "← Volver al Inicio",
      // Header, Announcement & Motto
      'Retirada em': 'Retiro en',
      'Seg – Sáb:': 'Lun – Sáb:',
      'Confiança que atravessa fronteiras.': 'Confianza que atraviesa fronteras.',
      'Como comprar': 'Cómo comprar',
      'Guia Olfativo': 'Guía Olfativa',
      'Câmera Ponte da Amizade': 'Cámaras Puente de la Amistad',
      'Início': 'Inicio',
      'Produtos': 'Productos',
      'Conta': 'Cuenta',
      'Carrinho': 'Carrito',
      'Categorias': 'Categorías',
      'Todos os produtos': 'Todos los productos',
      'Kits & Combos': 'Kits y Combos',
      'Perfumaria': 'Perfumería',
      'Feminino': 'Femenino',
      'Masculino': 'Masculino',
      'Árabes': 'Árabes',
      'Nicho & Unissex': 'Nicho y Unisex',
      'Miniaturas': 'Miniaturas',
      'Beleza & Cuidados': 'Belleza y Cuidado',
      'Skincare': 'Skincare',
      'Cabelos': 'Cabello',
      'Promoções': 'Promociones',
      'Kits': 'Kits',
      'Nicho': 'Nicho',
      'Buscar perfumes, marcas, skincare...': 'Buscar perfumes, marcas, skincare...',
      'Abrir menu': 'Abrir menú',

      // Mobile Bottom Nav & Drawer
      'Câmeras': 'Cámaras',
      'Todos os Produtos': 'Todos los Productos',
      'Meu Carrinho': 'Mi Carrito',
      'Políticas da Loja': 'Políticas de la Tienda',
      'Comunidade VIP WhatsApp': 'Comunidad VIP WhatsApp',
      'Atendimento WhatsApp': 'Atención WhatsApp',
      'Comunidade VIP': 'Comunidad VIP',
      'Atalhos rápidos': 'Accesos rápidos',

      // Hero Banners
      'CIUDAD DEL ESTE • ORIGINAIS LACRADOS': 'CIUDAD DEL ESTE • ORIGINALES SELLADOS',
      'Perfumes de ': 'Perfumes de ',
      'alta perfumaria': 'alta perfumería',
      ' no Paraguai.': ' en Paraguay.',
      'Fragrâncias importadas originais com preço em dólar e PIX. Reserve online e retire pessoalmente em Ciudad del Este, PY.': 'Fragancias importadas originales con precio en dólar y PIX. Reserva online y retira en Ciudad del Este, PY.',
      'Explorar Perfumes →': 'Explorar Perfumes →',
      'Descobrir meu perfume': 'Descubrir mi perfume',
      'Originais & Lacrados': 'Originales y Sellados',
      'Preços em Dólar & PIX': 'Precios en Dólar y PIX',
      'Retirada em CDE, PY': 'Retiro en CDE, PY',

      // Hero Slide 2: COMO COMPRAR
      'COMO': 'CÓMO',
      'COMPRAR': 'COMPRAR',
      'Simples, rápido e seguro.': 'Simple, rápido y seguro.',
      'Compra segura': 'Compra segura',
      'Retirada em Ciudad del Este': 'Retiro en Ciudad del Este',
      'PIX & Dólar USDT': 'PIX y Dólar USDT',
      'Escolha seus produtos': 'Elige tus productos',
      'Adicione ao carrinho.': 'Añade al carrito.',
      'Ver catálogo →': 'Ver catálogo →',
      'Preencha seus dados': 'Completa tus datos',
      'Nome, contato e doc.': 'Nombre, contacto y doc.',
      '1 Dados do Comprador': '1 Datos del Comprador',
      'Faça o pagamento': 'Realiza el pago',
      'PIX ou Dólar USDT.': 'PIX o Dólar USDT.',
      '2 Forma de Pagamento': '2 Forma de Pago',
      'Total a pagar:': 'Total a pagar:',
      '✓ Finalizar pedido': '✓ Finalizar pedido',
      'Anexe e ENVIE o comprovante': 'Adjunta y ENVÍA el comprobante',
      'Confirma seu pedido.': 'Confirma tu pedido.',
      'Copiar Código PIX': 'Copiar Código PIX',
      'Clique para anexar': 'Haz clic para adjuntar',
      'foto ou PDF': 'foto o PDF',
      'Enviar e Confirmar': 'Enviar y Confirmar',
      'Adicione perfumes e cosméticos ao carrinho.': 'Añade perfumes y cosméticos al carrito.',
      'Catálogo completo': 'Catálogo completo',
      'Seus dados': 'Tus datos',
      'Nome, WhatsApp e documento (RUC/CI/CPF).': 'Nombre, WhatsApp y documento (RUC/CI/CPF).',
      'Rápido e fácil': 'Rápido y fácil',
      'Pagamento': 'Pago',
      'Escolha PIX (Reais) ou Dólar USDT.': 'Elige PIX (Reales) o Dólar USDT.',
      'Comprovante': 'Comprobante',
      'Envie o comprovante e retire com seu nº único.': 'Envía el comprobante y retira con tu nº único.',

      // Hero Slides 3 & 4
      'SKINCARE & DERMOCOSMÉTICOS': 'SKINCARE Y DERMOCOSMÉTICOS',
      'Sua rotina de ': 'Tu rutina de ',
      'beleza elevada.': 'belleza elevada.',
      'Séruns concentrados, ácido hialurônico, vitamina C e hidratação profunda com valores de importação direta no Paraguay.': 'Sérums concentrados, ácido hialurónico, vitamina C e hidratación profunda con precios de importación directa en Paraguay.',
      'Ver Skincare →': 'Ver Skincare →',
      'Ver Promoções': 'Ver Promociones',
      'PERFUMARIA ÁRABE': 'PERFUMERÍA ÁRABE',
      'Intensidade ': 'Intensidad ',
      'marcante': 'intensa',
      ' o dia inteiro.': ' todo el día.',
      'As fragrâncias árabes mais desejadas do momento com notas de oud, baunilha, especiarias nobres e fixação extraordinária.': 'Las fragancias árabes más deseadas del momento con notas de oud, vainilla, especias nobles y fijación extraordinaria.',
      'Explorar Árabes →': 'Explorar Árabes →',
      'Ver Kits & Combos': 'Ver Kits y Combos',

      // Catalog & Cards
      'Curadoria Exclusiva': 'Curaduría Exclusiva',
      'Descubra nosso catálogo': 'Descubre nuestro catálogo',
      'Novidades': 'Novedades',
      'Limpar filtro': 'Limpiar filtro',
      'Ver todas as promoções →': 'Ver todas las promociones →',
      'Ver todos →': 'Ver todos →',
      'Ver novidades →': 'Ver novedades →',
      'Ver todos em Árabes →': 'Ver todos en Árabes →',
      'Adicionar': 'Añadir',
      'Ver': 'Ver',
      'Ver →': 'Ver →',
      '• Retirada CDE': '• Retiro CDE',
      'Promoção': 'Promoción',
      'Novidade': 'Novedad',
      'Novo': 'Nuevo',
      'De': 'Antes',

      // Community VIP
      'WhatsApp • Comunidade VIP Ciudad del Este': 'WhatsApp • Comunidad VIP Ciudad del Este',
      'Faça parte da nossa ': 'Forma parte de nuestra ',
      'comunidade': 'comunidad',
      ' VIP': ' VIP',
      'Receba em primeira mão reposições e ofertas exclusivas.': 'Recibe en primicia reposiciones y ofertas exclusivas.',
      'Reposições em primeira mão': 'Reposiciones en primicia',
      'Estoque real de CDE': 'Stock real de CDE',
      'Ofertas especiais VIP': 'Ofertas especiales VIP',
      'Convite Aberto': 'Invitación Abierta',
      'Comunidade VIP Import Uai': 'Comunidad VIP Import Uai',
      'Acompanhe novidades, reposições e ofertas direto na nossa comunidade oficial no WhatsApp.': 'Sigue novedades, reposiciones y ofertas directo en nuestra comunidad oficial en WhatsApp.',
      'Entrar na nossa comunidade': 'Entrar a nuestra comunidad',
      'Copiar link da comunidade': 'Copiar enlace de la comunidad',

      // Sections, Brands, Trust, Dark Statement, Steps & Footer
      'Destaques': 'Destacados',
      'Mais vendidos': 'Más vendidos',
      'Lançamentos': 'Lanzamientos',
      'Linha Exclusiva': 'Línea Exclusiva',
      'Perfumes Árabes & Nicho': 'Perfumes Árabes y Nicho',
      'Explore': 'Explora',
      'Ver catálogo completo': 'Ver catálogo completo',
      'As casas mais desejadas do mundo': 'Las casas más deseadas del mundo',
      'Trabalhamos com curadoria original e importação direta.': 'Trabajamos con curaduría original e importación directa.',
      'Produtos Originais': 'Productos Originales',
      '100% lacrados e conferidos': '100% sellados y verificados',
      'Distribuição Própria': 'Distribución Propia',
      'Estoque real em Ciudad del Este': 'Stock real en Ciudad del Este',
      'Pague em Reais ou TRC-20': 'Paga en Reales o TRC-20',
      'Atendimento WhatsApp': 'Atención WhatsApp',
      'Suporte direto no balcão PY': 'Soporte directo en tienda PY',
      'Uma nova ': 'Una nueva ',
      'referência': 'referencia',
      ' em perfumaria, skincare e cuidados capilares no Paraguay.': ' en perfumería, skincare y cuidado capilar en Paraguay.',
      'Explorar Catálogo →': 'Explorar Catálogo →',
      'Compre de qualquer lugar do mundo': 'Compra desde cualquier lugar del mundo',
      'Faça seu pedido online e retire em Ciudad del Este, Paraguai.': 'Haz tu pedido online y retíralo en Ciudad del Este, Paraguay.',
      'Escolha': 'Elige',
      'Navegue pelo catálogo e monte seu carrinho.': 'Navega por el catálogo y arma tu carrito.',
      'Pague Online': 'Paga Online',
      'PIX ou Dólar USDT (TRC-20), rápido e seguro.': 'PIX o Dólar USDT (TRC-20), rápido y seguro.',
      'Preparamos': 'Preparamos',
      'Separamos seu pedido com número único.': 'Preparamos tu pedido con número único.',
      'Retire': 'Retira',
      'Apresente seu código em Ciudad del Este.': 'Presenta tu código en Ciudad del Este.',
      'Receba novidades e reposições': 'Recibe novedades y reposiciones',
      'Cadastre seu e-mail para receber alertas de reposição em Ciudad del Este.': 'Registra tu correo para recibir alertas de reposición en Ciudad del Este.',
      'Seu melhor e-mail': 'Tu mejor correo',
      'Quero receber': 'Quiero recibir',
      'Navegação': 'Navegación',
      'Perfumes': 'Perfumes',
      'Perfumes Árabes': 'Perfumes Árabes',
      'Contato & Retirada': 'Contacto y Retiro',
      'Somente retirada na loja física • Não enviamos ao Brasil.': 'Solo retiro en tienda física • No enviamos a Brasil.',

      // Cart Drawer & Full Cart Page
      'Seu Carrinho': 'Tu Carrito',
      'Seu carrinho está vazio': 'Tu carrito está vacío',
      'Reserve seus perfumes e retire em Ciudad del Este.': 'Reserva tus perfumes y retira en Ciudad del Este.',
      'Somente retirada em Ciudad del Este, PY.': 'Solo retiro en Ciudad del Este, PY.',
      'Taxa de retirada: Grátis. Não enviamos ao Brasil.': 'Retiro sin costo. No enviamos a Brasil.',
      'Subtotal': 'Subtotal',
      'Desconto Atacado': 'Descuento Mayorista',
      'Modalidade': 'Modalidad',
      'Retirada em CDE (Grátis)': 'Retiro en CDE (Gratis)',
      'Total no PIX': 'Total en PIX',
      'Equivalente aprox.': 'Equivalente aprox.',
      'Finalizar Pedido →': 'Finalizar Pedido →',
      'Ver Carrinho Completo': 'Ver Carrito Completo',
      '← Continuar comprando': '← Seguir comprando',
      'Revise os itens antes de finalizar.': 'Revisa los artículos antes de finalizar.',
      'Limpar': 'Vaciar',
      'Resumo': 'Resumen',
      'Retirada CDE': 'Retiro CDE',
      'Grátis': 'Gratis',
      'Em Dólares': 'En Dólares',
      'TOTAL': 'TOTAL',

      // Checkout 2-Column
      'Passo 1 de 2 • Seus dados': 'Paso 1 de 2 • Tus datos',
      'Passo 2 de 2 • Pagamento': 'Paso 2 de 2 • Pago',
      'Finalizar Pedido': 'Finalizar Pedido',
      'Simples e rápido. Preencha seus dados e escolha como prefere pagar.': 'Simple y rápido. Completa tus datos y elige cómo prefieres pagar.',
      'Nome *': 'Nombre *',
      'Sobrenome *': 'Apellido *',
      'E-mail *': 'Correo *',
      'WhatsApp *': 'WhatsApp *',
      'Documento (RUC / CI / CPF) *': 'Documento (RUC / CI / CPF) *',
      'Forma de pagamento': 'Forma de pago',
      'PIX (Reais)': 'PIX (Reales)',
      'Dólar USDT (TRC-20)': 'Dólar USDT (TRC-20)',
      'Continuar para Pagamento →': 'Continuar al Pago →',
      'Resumo do Pedido': 'Resumen del Pedido',
      'Remover': 'Quitar',
      'Levar 5': 'Llevar 5',
      'Levar 20': 'Llevar 20',
      'Aproveite e leve junto': 'Aprovecha y lleva junto',
      '+ Adicionar': '+ Añadir',
      'Total': 'Total',
      'Pague e envie o comprovante': 'Paga y envía el comprobante',
      'Escaneie o QR Code ou copie o código para concluir.': 'Escanea el código QR o copia el código para finalizar.',
      'OBRIGATÓRIO': 'OBLIGATORIO',
      '← Voltar': '← Volver',
      'Confirmar Pedido →': 'Confirmar Pedido →',
      'COMPROVANTE DE COMPRA': 'COMPROBANTE DE COMPRA',
      'Copiar': 'Copiar',
      'Comprovante enviado': 'Comprobante enviado',
      'Enviar aviso no WhatsApp (opcional) →': 'Enviar aviso por WhatsApp (opcional) →',
      'Ver em Meus Pedidos': 'Ver en Mis Pedidos',

      // PDP
      '← Voltar para Produtos': '← Volver a Productos',
      'Original & Importado': 'Original e Importado',
      '● Em estoque': '● En stock',
      'Volume / Versão': 'Volumen / Versión',
      'Tabela de preços': 'Tabla de precios',
      'Varejo': 'Minorista',
      'Atacado (-5%)': 'Mayorista (-5%)',
      'Atacado+ (-10%)': 'Mayorista+ (-10%)',
      'Atacado': 'Mayorista',
      'Adicionar ao Carrinho': 'Añadir al Carrito',
      'Comprar Agora': 'Comprar Ahora',
      '+ Carrinho': '+ Carrito',
      'Compartilhar no WhatsApp →': 'Compartir en WhatsApp →',
      'Original e lacrado': 'Original y sellado',
      'Ver políticas da loja →': 'Ver políticas de la tienda →',
      'Não enviamos ao Brasil': 'No enviamos a Brasil',
      'Operamos exclusivamente no Paraguay': 'Operamos exclusivamente en Paraguay',
      'Você também pode gostar': 'También te puede gustar',

      // Account, Guide, Cameras, Policies
      'Entrar': 'Iniciar sesión',
      'Criar Conta': 'Crear Cuenta',
      'Meus pedidos': 'Mis pedidos',
      'Minhas recompensas': 'Mis recompensas',
      '↻ Pedir novamente': '↻ Pedir de nuevo',
      'Sair': 'Salir',
      'AO VIVO': 'EN VIVO',
      'Câmeras ao Vivo da Ponte da Amizade': 'Cámaras en Vivo del Puente de la Amistad',
      'Foz do Iguaçu, Brasil ⟷ Ciudad del Este, Paraguai': 'Foz de Iguazú, Brasil ⟷ Ciudad del Este, Paraguay',
      'Leia com atenção antes de finalizar sua compra.': 'Lee con atención antes de finalizar tu compra.',
      'Trocas e devoluções': 'Cambios y devoluciones',
      'Retirada': 'Retiro',
      'Imagens': 'Imágenes',
      'Estoque': 'Stock',
      'Filtros': 'Filtros',
      'Apenas Promoções': 'Solo Promociones',
      'Apenas Kits & Combos': 'Solo Kits y Combos',
      'Suporte ao Site': 'Soporte del Sitio',
      'Ciudad del Este • Originais Lacrados': 'Ciudad del Este • Originales Sellados',
      '100% Originais': '100% Originales',
      'e Lacrados': 'y Sellados',
      'Retirada em': 'Retiro en',
      'PIX ou': 'PIX o',
      'Dólar USDT': 'Dólar USDT',
      'Sem envio': 'Sin envío',
      'ao Brasil': 'a Brasil',
      'Dermocosméticos & Skincare': 'Dermocosméticos y Skincare',
      'Pele iluminada com ': 'Piel luminosa con ',
      'ativos de clínica': 'activos clínicos',
      'Séruns de Vitamina C, ácido hialurônico e hidratantes importados prontos para retirada na nossa loja em CDE.': 'Sérums de Vitamina C, ácido hialurónico e hidratantes importados listos para retiro en nuestra tienda en CDE.',
      'Ver Kits': 'Ver Kits',
      'Hidratação': 'Hidratación',
      'Profunda': 'Profunda',
      'Testado': 'Testado',
      'Dermatologicamente': 'Dermatológicamente',
      'Retirada Rápida': 'Retiro Rápido',
      'em CDE': 'en CDE',
      'Destaque da Semana • Dubai': 'Destacado de la Semana • Dubai',
      'O universo da ': 'El universo de la ',
      'perfumaria árabe': 'perfumería árabe',
      'Fixação de longa duração, projeção marcante e frascos colecionáveis com notas de oud, âmbar e especiarias nobres.': 'Fijación duradera, proyección intensa y frascos coleccionables con notas de oud, ámbar y especias nobles.',
      'Ver Perfumes Árabes →': 'Ver Perfumes Árabes →',
      'Ofertas até 30% OFF': 'Ofertas hasta 30% OFF',
      'Fixação de': 'Fijación de',
      '12h a 24h': '12h a 24h',
      'Importação': 'Importación',
      'Direta PY': 'Directa PY',
      'Até 30% OFF': 'Hasta 30% OFF',
      'no PIX': 'en PIX',
      'Lançamento': 'Lanzamiento',
      'A partir de': 'Desde',
      'Preço na loja': 'Precio en tienda',
      'Maquiagem': 'Maquillaje',
      'Câmeras Ponte': 'Cámaras Puente',
      'Falar no WhatsApp': 'Hablar por WhatsApp',
      'Seg – Sáb:': 'Lun – Sáb:',
      'Seg – Sáb': 'Lun – Sáb',
      'Esgotado': 'Agotado',
      '● Esgotado': '● Agotado',
      'Dólar Hoje:': 'Dólar Hoy:',
      'Converter →': 'Convertir →',
      '💱 Cotação Dólar / Real': '💱 Cotización Dólar / Real',
      'Cotação Dólar & Real': 'Cotización Dólar y Real',
      'Todos os preços da loja são convertidos automaticamente pela cotação atual do Paraguai.': 'Todos los precios se convierten automáticamente según la cotización actual de Paraguay.',
      'US$ 1,00 equivale a': 'US$ 1,00 equivale a',
      'Conversor Instantâneo': 'Conversor Instantáneo',
      'Valor em Dólar (US$)': 'Valor en Dólar (US$)',
      'Valor em Real (R$)': 'Valor en Real (R$)',
      'Câmbio em Tempo Real • CDE': 'Cambio en Tiempo Real • CDE',
    },

    en: {
      "Em reais": "In BRL",
      // v31: encomendas + varejo/atacado
      "Encomendas": "Special Orders",
      "Fazer Encomenda": "Special Order",
      "📝 Fazer Encomenda": "📝 Special Order",
      "✦ Encomendas": "✦ Special Orders",
      "Não achou o que procura?": "Can't find what you're looking for?",
      "Faça sua encomenda. Nossa equipe procura o produto e te chama no WhatsApp com disponibilidade e preço.": "Place a special order. Our team will source the product and message you on WhatsApp with availability and price.",
      "Nome do produto *": "Product name *",
      "Quantidade *": "Quantity *",
      "Seu nome *": "Your name *",
      "Enviar encomenda →": "Send order →",
      "Encomenda registrada!": "Order registered!",
      "Enviar no WhatsApp →": "Send on WhatsApp →",
      "Fazer outra encomenda": "Place another order",
      "Produto": "Product",
      "Quantidade": "Quantity",
      "Nome": "Name",
      "Não achou? Faça uma encomenda →": "Can't find it? Place a special order →",
      "Preço": "Price",
      "Preço por unidade": "Price per unit",
      "A partir de 12 peças": "From 12 pieces",
      "Preço a consultar": "Price on request",
      "Chamar no WhatsApp →": "Message on WhatsApp →",
      "1 a 11 peças": "1 to 11 pieces",
      "12+ peças": "12+ pieces",
      "Preço do site": "Website price",
      "Consultar no WhatsApp →": "Ask on WhatsApp →",
      "Consultar →": "Ask →",
      "Desconto": "Discount",
      "← Voltar para Início": "← Back to Home",
      // Header, Announcement & Motto
      'Retirada em': 'Pickup in',
      'Seg – Sáb:': 'Mon – Sat:',
      'Confiança que atravessa fronteiras.': 'Trust that crosses borders.',
      'Como comprar': 'How to buy',
      'Guia Olfativo': 'Scent Guide',
      'Câmera Ponte da Amizade': 'Friendship Bridge Cams',
      'Início': 'Home',
      'Produtos': 'Products',
      'Conta': 'Account',
      'Carrinho': 'Cart',
      'Categorias': 'Categories',
      'Todos os produtos': 'All products',
      'Kits & Combos': 'Kits & Sets',
      'Perfumaria': 'Fragrances',
      'Feminino': 'Women',
      'Masculino': 'Men',
      'Árabes': 'Arabic',
      'Nicho & Unissex': 'Niche & Unisex',
      'Miniaturas': 'Miniatures',
      'Beleza & Cuidados': 'Beauty & Care',
      'Skincare': 'Skincare',
      'Cabelos': 'Hair Care',
      'Promoções': 'Deals',
      'Kits': 'Kits',
      'Nicho': 'Niche',
      'Buscar perfumes, marcas, skincare...': 'Search perfumes, brands, skincare...',
      'Abrir menu': 'Open menu',

      // Mobile Bottom Nav & Drawer
      'Câmeras': 'Live Cams',
      'Todos os Produtos': 'All Products',
      'Meu Carrinho': 'My Cart',
      'Políticas da Loja': 'Store Policies',
      'Comunidade VIP WhatsApp': 'VIP WhatsApp Community',
      'Atendimento WhatsApp': 'WhatsApp Support',
      'Comunidade VIP': 'VIP Community',
      'Atalhos rápidos': 'Quick shortcuts',

      // Hero Banners
      'CIUDAD DEL ESTE • ORIGINAIS LACRADOS': 'CIUDAD DEL ESTE • SEALED ORIGINALS',
      'Perfumes de ': 'Luxury ',
      'alta perfumaria': 'fine fragrances',
      ' no Paraguai.': ' in Paraguay.',
      'Fragrâncias importadas originais com preço em dólar e PIX. Reserve online e retire pessoalmente em Ciudad del Este, PY.': 'Authentic imported fragrances at USD & PIX prices. Reserve online and pick up in person in Ciudad del Este, PY.',
      'Explorar Perfumes →': 'Explore Perfumes →',
      'Descobrir meu perfume': 'Find my scent',
      'Originais & Lacrados': 'Original & Sealed',
      'Preços em Dólar & PIX': 'USD & PIX Prices',
      'Retirada em CDE, PY': 'Pickup in CDE, PY',

      // Hero Slide 2: COMO COMPRAR
      'COMO': 'HOW TO',
      'COMPRAR': 'BUY',
      'Simples, rápido e seguro.': 'Simple, fast and secure.',
      'Compra segura': 'Secure purchase',
      'Retirada em Ciudad del Este': 'Pickup in Ciudad del Este',
      'PIX & Dólar USDT': 'PIX & USD USDT',
      'Escolha seus produtos': 'Choose your products',
      'Adicione ao carrinho.': 'Add to cart.',
      'Ver catálogo →': 'View catalog →',
      'Preencha seus dados': 'Fill in your details',
      'Nome, contato e doc.': 'Name, contact & ID.',
      '1 Dados do Comprador': '1 Buyer Details',
      'Faça o pagamento': 'Complete payment',
      'PIX ou Dólar USDT.': 'PIX or USD USDT.',
      '2 Forma de Pagamento': '2 Payment Method',
      'Total a pagar:': 'Total due:',
      '✓ Finalizar pedido': '✓ Place order',
      'Anexe e ENVIE o comprovante': 'Attach & SEND receipt',
      'Confirma seu pedido.': 'Confirms your order.',
      'Copiar Código PIX': 'Copy PIX Code',
      'Clique para anexar': 'Tap to attach',
      'foto ou PDF': 'photo or PDF',
      'Enviar e Confirmar': 'Send & Confirm',
      'Adicione perfumes e cosméticos ao carrinho.': 'Add perfumes & cosmetics to your cart.',
      'Catálogo completo': 'Full catalog',
      'Seus dados': 'Your details',
      'Nome, WhatsApp e documento (RUC/CI/CPF).': 'Name, WhatsApp & ID (RUC/CI/CPF).',
      'Rápido e fácil': 'Quick & easy',
      'Pagamento': 'Payment',
      'Escolha PIX (Reais) ou Dólar USDT.': 'Choose PIX (BRL) or USD USDT.',
      'Comprovante': 'Receipt',
      'Envie o comprovante e retire com seu nº único.': 'Send receipt & pick up with your order ID.',

      // Hero Slides 3 & 4
      'SKINCARE & DERMOCOSMÉTICOS': 'SKINCARE & DERMOCOSMETICS',
      'Sua rotina de ': 'Your beauty ',
      'beleza elevada.': 'routine elevated.',
      'Séruns concentrados, ácido hialurônico, vitamina C e hidratação profunda com valores de importação direta no Paraguay.': 'Concentrated serums, hyaluronic acid, vitamin C & deep hydration with direct import prices in Paraguay.',
      'Ver Skincare →': 'Shop Skincare →',
      'Ver Promoções': 'View Deals',
      'PERFUMARIA ÁRABE': 'ARABIC FRAGRANCES',
      'Intensidade ': 'Bold intensity ',
      'marcante': 'all day',
      ' o dia inteiro.': ' long.',
      'As fragrâncias árabes mais desejadas do momento com notas de oud, baunilha, especiarias nobres e fixação extraordinária.': 'The most sought-after Arabic fragrances featuring oud, vanilla, noble spices and remarkable longevity.',
      'Explorar Árabes →': 'Explore Arabic →',
      'Ver Kits & Combos': 'View Kits & Sets',

      // Catalog & Cards
      'Curadoria Exclusiva': 'Exclusive Curation',
      'Descubra nosso catálogo': 'Discover our catalog',
      'Novidades': 'New Arrivals',
      'Limpar filtro': 'Clear filter',
      'Ver todas as promoções →': 'See all deals →',
      'Ver todos →': 'View all →',
      'Ver novidades →': 'See new arrivals →',
      'Ver todos em Árabes →': 'See all Arabic →',
      'Adicionar': 'Add',
      'Ver': 'View',
      'Ver →': 'View →',
      '• Retirada CDE': '• CDE Pickup',
      'Promoção': 'Sale',
      'Novidade': 'New',
      'Novo': 'New',
      'De': 'Was',

      // Community VIP
      'WhatsApp • Comunidade VIP Ciudad del Este': 'WhatsApp • VIP Community Ciudad del Este',
      'Faça parte da nossa ': 'Join our ',
      'comunidade': 'VIP ',
      ' VIP': 'community',
      'Receba em primeira mão reposições e ofertas exclusivas.': 'Get early access to restocks and exclusive offers.',
      'Reposições em primeira mão': 'First-hand restocks',
      'Estoque real de CDE': 'Real CDE inventory',
      'Ofertas especiais VIP': 'Exclusive VIP offers',
      'Convite Aberto': 'Open Invite',
      'Comunidade VIP Import Uai': 'Import Uai VIP Community',
      'Acompanhe novidades, reposições e ofertas direto na nossa comunidade oficial no WhatsApp.': 'Follow new arrivals, restocks and exclusive deals directly in our official WhatsApp community.',
      'Entrar na nossa comunidade': 'Join our community',
      'Copiar link da comunidade': 'Copy community link',

      // Sections, Brands, Trust, Dark Statement, Steps & Footer
      'Destaques': 'Featured',
      'Mais vendidos': 'Best sellers',
      'Lançamentos': 'Releases',
      'Linha Exclusiva': 'Exclusive Line',
      'Perfumes Árabes & Nicho': 'Arabic & Niche Perfumes',
      'Explore': 'Explore',
      'Ver catálogo completo': 'Browse full catalog',
      'As casas mais desejadas do mundo': 'The world’s most coveted houses',
      'Trabalhamos com curadoria original e importação direta.': 'We carry 100% authentic direct imports.',
      'Produtos Originais': 'Authentic Products',
      '100% lacrados e conferidos': '100% sealed & verified',
      'Distribuição Própria': 'Own Distribution',
      'Estoque real em Ciudad del Este': 'Real stock in Ciudad del Este',
      'Pague em Reais ou TRC-20': 'Pay in BRL or TRC-20',
      'Atendimento WhatsApp': 'WhatsApp Support',
      'Suporte direto no balcão PY': 'Direct PY counter support',
      'Uma nova ': 'A new ',
      'referência': 'benchmark',
      ' em perfumaria, skincare e cuidados capilares no Paraguay.': ' in perfumery, skincare and hair care in Paraguay.',
      'Explorar Catálogo →': 'Explore Catalog →',
      'Compre de qualquer lugar do mundo': 'Shop from anywhere in the world',
      'Faça seu pedido online e retire em Ciudad del Este, Paraguai.': 'Order online and pick up in Ciudad del Este, Paraguay.',
      'Escolha': 'Choose',
      'Navegue pelo catálogo e monte seu carrinho.': 'Browse the catalog and build your cart.',
      'Pague Online': 'Pay Online',
      'PIX ou Dólar USDT (TRC-20), rápido e seguro.': 'PIX or USD USDT (TRC-20), fast & secure.',
      'Preparamos': 'We prepare',
      'Separamos seu pedido com número único.': 'We pack your order with a unique ID.',
      'Retire': 'Pick up',
      'Apresente seu código em Ciudad del Este.': 'Show your code in Ciudad del Este.',
      'Receba novidades e reposições': 'Get news & restock alerts',
      'Cadastre seu e-mail para receber alertas de reposição em Ciudad del Este.': 'Sign up for restock alerts in Ciudad del Este.',
      'Seu melhor e-mail': 'Your best email',
      'Quero receber': 'Subscribe',
      'Navegação': 'Navigation',
      'Perfumes': 'Perfumes',
      'Perfumes Árabes': 'Arabic Perfumes',
      'Contato & Retirada': 'Contact & Pickup',
      'Somente retirada na loja física • Não enviamos ao Brasil.': 'In-store pickup only • We do not ship to Brazil.',

      // Cart Drawer & Full Cart Page
      'Seu Carrinho': 'Your Cart',
      'Seu carrinho está vazio': 'Your cart is empty',
      'Reserve seus perfumes e retire em Ciudad del Este.': 'Reserve your scents and pick up in Ciudad del Este.',
      'Somente retirada em Ciudad del Este, PY.': 'Pickup only in Ciudad del Este, PY.',
      'Taxa de retirada: Grátis. Não enviamos ao Brasil.': 'Pickup fee: Free. No shipping to Brazil.',
      'Subtotal': 'Subtotal',
      'Desconto Atacado': 'Wholesale Discount',
      'Modalidade': 'Option',
      'Retirada em CDE (Grátis)': 'CDE Pickup (Free)',
      'Total no PIX': 'Total (PIX)',
      'Equivalente aprox.': 'Approx. USD',
      'Finalizar Pedido →': 'Checkout →',
      'Ver Carrinho Completo': 'View Full Cart',
      '← Continuar comprando': '← Continue shopping',
      'Revise os itens antes de finalizar.': 'Review your items before checkout.',
      'Limpar': 'Clear',
      'Resumo': 'Summary',
      'Retirada CDE': 'CDE Pickup',
      'Grátis': 'Free',
      'Em Dólares': 'In USD',
      'TOTAL': 'TOTAL',

      // Checkout 2-Column
      'Passo 1 de 2 • Seus dados': 'Step 1 of 2 • Your details',
      'Passo 2 de 2 • Pagamento': 'Step 2 of 2 • Payment',
      'Finalizar Pedido': 'Complete Order',
      'Simples e rápido. Preencha seus dados e escolha como prefere pagar.': 'Simple & fast. Enter your details and choose how to pay.',
      'Nome *': 'First name *',
      'Sobrenome *': 'Last name *',
      'E-mail *': 'Email *',
      'WhatsApp *': 'WhatsApp *',
      'Documento (RUC / CI / CPF) *': 'ID Document (RUC / CI / CPF) *',
      'Forma de pagamento': 'Payment method',
      'PIX (Reais)': 'PIX (BRL)',
      'Dólar USDT (TRC-20)': 'USD USDT (TRC-20)',
      'Continuar para Pagamento →': 'Continue to Payment →',
      'Resumo do Pedido': 'Order Summary',
      'Remover': 'Remove',
      'Levar 5': 'Take 5',
      'Levar 20': 'Take 20',
      'Aproveite e leve junto': 'Frequently bought together',
      '+ Adicionar': '+ Add',
      'Total': 'Total',
      'Pague e envie o comprovante': 'Pay & upload receipt',
      'Escaneie o QR Code ou copie o código para concluir.': 'Scan the QR Code or copy the code to finish.',
      'OBRIGATÓRIO': 'REQUIRED',
      '← Voltar': '← Back',
      'Confirmar Pedido →': 'Confirm Order →',
      'COMPROVANTE DE COMPRA': 'ORDER RECEIPT',
      'Copiar': 'Copy',
      'Comprovante enviado': 'Receipt uploaded',
      'Enviar aviso no WhatsApp (opcional) →': 'Notify via WhatsApp (optional) →',
      'Ver em Meus Pedidos': 'View in My Orders',

      // PDP
      '← Voltar para Produtos': '← Back to Products',
      'Original & Importado': 'Original & Imported',
      '● Em estoque': '● In stock',
      'Volume / Versão': 'Size / Version',
      'Tabela de preços': 'Pricing tiers',
      'Varejo': 'Retail',
      'Atacado (-5%)': 'Wholesale (-5%)',
      'Atacado+ (-10%)': 'Wholesale+ (-10%)',
      'Atacado': 'Wholesale',
      'Adicionar ao Carrinho': 'Add to Cart',
      'Comprar Agora': 'Buy Now',
      '+ Carrinho': '+ Cart',
      'Compartilhar no WhatsApp →': 'Share on WhatsApp →',
      'Original e lacrado': 'Original & sealed',
      'Ver políticas da loja →': 'View store policies →',
      'Não enviamos ao Brasil': 'No shipping to Brazil',
      'Operamos exclusivamente no Paraguay': 'We operate exclusively in Paraguay',
      'Você também pode gostar': 'You may also like',

      // Account, Guide, Cameras, Policies
      'Entrar': 'Sign in',
      'Criar Conta': 'Create Account',
      'Meus pedidos': 'My orders',
      'Minhas recompensas': 'My rewards',
      '↻ Pedir novamente': '↻ Reorder',
      'Sair': 'Sign out',
      'AO VIVO': 'LIVE',
      'Câmeras ao Vivo da Ponte da Amizade': 'Live Friendship Bridge Cameras',
      'Foz do Iguaçu, Brasil ⟷ Ciudad del Este, Paraguai': 'Foz do Iguaçu, Brazil ⟷ Ciudad del Este, Paraguay',
      'Leia com atenção antes de finalizar sua compra.': 'Please read carefully before completing your order.',
      'Trocas e devoluções': 'Returns & exchanges',
      'Retirada': 'Pickup',
      'Imagens': 'Images',
      'Estoque': 'Stock',
      'Filtros': 'Filters',
      'Apenas Promoções': 'Deals only',
      'Apenas Kits & Combos': 'Kits & Sets only',
      'Suporte ao Site': 'Store Support',
      'Ciudad del Este • Originais Lacrados': 'Ciudad del Este • Sealed Originals',
      '100% Originais': '100% Authentic',
      'e Lacrados': '& Sealed',
      'PIX ou': 'PIX or',
      'Dólar USDT': 'USD USDT',
      'Sem envio': 'No shipping',
      'ao Brasil': 'to Brazil',
      'Dermocosméticos & Skincare': 'Dermocosmetics & Skincare',
      'Pele iluminada com ': 'Radiant skin with ',
      'ativos de clínica': 'clinical actives',
      'Séruns de Vitamina C, ácido hialurônico e hidratantes importados prontos para retirada na nossa loja em CDE.': 'Vitamin C serums, hyaluronic acid & imported moisturizers ready for pickup in our CDE store.',
      'Ver Kits': 'View Kits',
      'Hidratação': 'Deep',
      'Profunda': 'Hydration',
      'Testado': 'Dermatologist',
      'Dermatologicamente': 'Tested',
      'Retirada Rápida': 'Fast Pickup',
      'em CDE': 'in CDE',
      'Destaque da Semana • Dubai': 'Weekly Pick • Dubai',
      'O universo da ': 'The world of ',
      'perfumaria árabe': 'Arabic perfumery',
      'Fixação de longa duração, projeção marcante e frascos colecionáveis com notas de oud, âmbar e especiarias nobres.': 'Long-lasting scent, bold projection & collectible bottles with oud, amber and noble spices.',
      'Ver Perfumes Árabes →': 'Shop Arabic Perfumes →',
      'Ofertas até 30% OFF': 'Deals up to 30% OFF',
      'Fixação de': 'Lasts',
      '12h a 24h': '12h to 24h',
      'Importação': 'Direct',
      'Direta PY': 'PY Import',
      'Até 30% OFF': 'Up to 30% OFF',
      'no PIX': 'via PIX',
      'Lançamento': 'New Launch',
      'A partir de': 'From',
      'Preço na loja': 'In-store price',
      'Maquiagem': 'Makeup',
      'Câmeras Ponte': 'Bridge Cams',
      'Falar no WhatsApp': 'Chat on WhatsApp',
      'Seg – Sáb:': 'Mon – Sat:',
      'Seg – Sáb': 'Mon – Sat',
      'Esgotado': 'Sold out',
      '● Esgotado': '● Sold out',
      'Dólar Hoje:': 'USD Today:',
      'Converter →': 'Convert →',
      '💱 Cotação Dólar / Real': '💱 USD / BRL Rate',
      'Cotação Dólar & Real': 'USD & BRL Exchange Rate',
      'Todos os preços da loja são convertidos automaticamente pela cotação atual do Paraguai.': 'All store prices convert automatically using today’s Paraguay exchange rate.',
      'US$ 1,00 equivale a': 'US$ 1.00 equals',
      'Conversor Instantâneo': 'Instant Converter',
      'Valor em Dólar (US$)': 'Amount in USD ($)',
      'Valor em Real (R$)': 'Amount in BRL (R$)',
      'Câmbio em Tempo Real • CDE': 'Live Exchange Rate • CDE',
    }
  };

  function transformDynamic(orig, lang) {
    if (lang === 'pt') return orig;
    let s = orig;
    if (lang === 'es') {
      s = s.replace(/^Até (\d+% OFF)$/i, 'Hasta $1');
      s = s.replace(/^(\d+) un\.$/, '$1 u.');
      s = s.replace(/^(\d+) itens$/, '$1 artículos');
      s = s.replace(/^(\d+) produtos$/, '$1 productos');
      s = s.replace(/^(\d+) un × /, '$1 u × ');
      s = s.replace(/^Total \((\d+) un\. • (.+)\)$/, 'Total ($1 u • $2)');
      s = s.replace(/^Leve (\d+) un\. e pague$/, 'Lleva $1 u y paga');
      s = s.replace(/^Você economiza (.+) vs varejo$/, 'Ahorras $1 vs minorista');
      s = s.replace(/^Adicione mais (.+) para garantir preço de/, 'Añade $1 más para precio de');
      s = s.replace(/^Olá, /, 'Hola, ');
      s = s.replace(/Filtrando por:/, 'Filtrando por:');
      s = s.replace(/Exibindo catálogo completo/, 'Mostrando catálogo completo');
      s = s.replace(/Seg\s*[–-]\s*Sáb/g, 'Lun – Sáb');
      s = s.replace(/^(\d+) produto(s?)$/, '$1 producto$2');
      s = s.replace(/05:00 às 15:00/, '05:00 a 15:00');
      s = s.replace(/Copiar Código PIX/, 'Copiar Código PIX');
      s = s.replace(/Copiar Endereço USDT/, 'Copiar Dirección USDT');
      s = s.replace(/Toque para anexar foto ou PDF/, 'Toca para adjuntar foto o PDF');
      s = s.replace(/JPEG, PNG ou PDF legível/, 'JPEG, PNG o PDF legible');
      s = s.replace(/Retirada em Ciudad del Este, PY/, 'Retiro en Ciudad del Este, PY');
    } else if (lang === 'en') {
      s = s.replace(/^Até (\d+% OFF)$/i, 'Up to $1');
      s = s.replace(/^(\d+) un\.$/, '$1 pcs');
      s = s.replace(/^(\d+) itens$/, '$1 items');
      s = s.replace(/^(\d+) produtos$/, '$1 products');
      s = s.replace(/^(\d+) un × /, '$1 pcs × ');
      s = s.replace(/^Total \((\d+) un\. • (.+)\)$/, 'Total ($1 pcs • $2)');
      s = s.replace(/^Leve (\d+) un\. e pague$/, 'Buy $1 & pay');
      s = s.replace(/^Você economiza (.+) vs varejo$/, 'You save $1 vs retail');
      s = s.replace(/^Adicione mais (.+) para garantir preço de/, 'Add $1 more for');
      s = s.replace(/^Olá, /, 'Hi, ');
      s = s.replace(/Filtrando por:/, 'Filtering by:');
      s = s.replace(/Exibindo catálogo completo/, 'Showing full catalog');
      s = s.replace(/Seg\s*[–-]\s*Sáb/g, 'Mon – Sat');
      s = s.replace(/^(\d+) produto(s?)$/, '$1 product$2');
      s = s.replace(/05:00 às 15:00/, '05:00 to 15:00');
      s = s.replace(/Copiar Código PIX/, 'Copy PIX Code');
      s = s.replace(/Copiar Endereço USDT/, 'Copy USDT Address');
      s = s.replace(/Toque para anexar foto ou PDF/, 'Tap to attach photo or PDF');
      s = s.replace(/JPEG, PNG ou PDF legível/, 'Readable JPEG, PNG or PDF');
      s = s.replace(/Retirada em Ciudad del Este, PY/, 'Pickup in Ciudad del Este, PY');
    }
    return s;
  }

  const ORIG_TEXT = new WeakMap();
  const ORIG_ATTR = new WeakMap();
  let currentLang = localStorage.getItem(LANG_KEY) || 'pt';
  if (!SUPPORTED.includes(currentLang)) currentLang = 'pt';
  let observer = null;
  let applying = false;

  function translateTextNode(node, lang) {
    if (!node.parentElement) return;
    const p = node.parentElement;
    if (p.closest('#admModal, #admLoginModal, .lang-switch, .mob-lang-row, .btn-mob-lang, script, style')) return;

    if (!ORIG_TEXT.has(node)) {
      ORIG_TEXT.set(node, node.nodeValue);
    }
    const orig = ORIG_TEXT.get(node);
    const trimmed = orig.trim();
    if (!trimmed) return;

    if (lang === 'pt') {
      if (node.nodeValue !== orig) node.nodeValue = orig;
      return;
    }

    const dict = DICT[lang];
    let out = null;
    if (Object.prototype.hasOwnProperty.call(dict, trimmed)) {
      out = dict[trimmed];
    } else if (Object.prototype.hasOwnProperty.call(dict, orig)) {
      out = dict[orig];
    } else {
      const dyn = transformDynamic(trimmed, lang);
      if (dyn !== trimmed) out = dyn;
    }

    if (out !== null) {
      const lead = orig.match(/^\s*/)[0];
      const trail = orig.match(/\s*$/)[0];
      const finalVal = Object.prototype.hasOwnProperty.call(dict, orig) ? out : (lead + out + trail);
      if (node.nodeValue !== finalVal) node.nodeValue = finalVal;
    }
  }

  function translateAttrs(el, lang) {
    if (el.closest('#admModal, #admLoginModal, .lang-switch, .mob-lang-row, .btn-mob-lang')) return;
    ['placeholder', 'aria-label'].forEach(attr => {
      if (!el.hasAttribute(attr)) return;
      let map = ORIG_ATTR.get(el);
      if (!map) { map = {}; ORIG_ATTR.set(el, map); }
      if (!(attr in map)) map[attr] = el.getAttribute(attr);
      const orig = map[attr];
      if (lang === 'pt') {
        if (el.getAttribute(attr) !== orig) el.setAttribute(attr, orig);
        return;
      }
      const tr = DICT[lang][orig];
      if (tr && el.getAttribute(attr) !== tr) el.setAttribute(attr, tr);
    });
  }

  function syncSwitcherUI(lang) {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
    document.querySelectorAll('[data-set-lang]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.setLang === lang);
    });
    const mobBtn = document.getElementById('btnMobLang');
    if (mobBtn) mobBtn.textContent = lang.toUpperCase();
  }

  function applyLang(lang, save = true) {
    if (!SUPPORTED.includes(lang)) lang = 'pt';
    currentLang = lang;
    window.I18N_LANG = lang;
    if (save) {
      try { localStorage.setItem(LANG_KEY, lang); } catch (_) {}
    }
    syncSwitcherUI(lang);
    if (applying) return;
    applying = true;
    if (observer) observer.disconnect();
    try {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
      let n;
      while ((n = walker.nextNode())) translateTextNode(n, lang);
      document.querySelectorAll('[placeholder],[aria-label]').forEach(el => translateAttrs(el, lang));
    } finally {
      applying = false;
      if (observer) observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    }
  }

  let rafPending = false;
  function scheduleApply() {
    if (currentLang === 'pt' || rafPending || applying) return;
    rafPending = true;
    requestAnimationFrame(() => {
      rafPending = false;
      applyLang(currentLang, false);
    });
  }

  function init() {
    observer = new MutationObserver(scheduleApply);
    document.querySelectorAll('[data-set-lang]').forEach(btn => {
      btn.addEventListener('click', () => {
        applyLang(btn.dataset.setLang, true);
        if (typeof showToast === 'function') {
          document.getElementById('toastContainer')?.replaceChildren(); showToast(LANG_LABELS[btn.dataset.setLang]);
        }
      });
    });
    const mobBtn = document.getElementById('btnMobLang');
    if (mobBtn) {
      mobBtn.addEventListener('click', () => {
        const next = SUPPORTED[(SUPPORTED.indexOf(currentLang) + 1) % SUPPORTED.length];
        applyLang(next, true);
        if (typeof showToast === 'function') document.getElementById('toastContainer')?.replaceChildren(); showToast(LANG_LABELS[next]);
      });
    }
    applyLang(currentLang, false);
  }

  window.setStoreLang = (lang) => applyLang(lang, true);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
