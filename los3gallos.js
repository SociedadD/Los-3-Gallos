<!-- LÓGICA JAVASCRIPT COMPLETA -->
  <script>
    /**
     * Catálogo de productos inspirado fielmente en el feed de @ra_los_tresgallos
     */
    const PRODUCTS = [
      {
        id: 'camisa-vino-crema',
        name: 'Camisa Clásica Cuadros Vino & Crema',
        category: 'Camisas Clásicas',
        badge: 'Más Vendida',
        price: 1150,
        patternClass: 'plaid-vino',
        garmentType: 'shirt',
        description: 'Corte vaquero moderno en cuadros vino y crema. Monograma RA Tres Gallos bordado en hilo dorado metálico en pecho y manga derecha.',
        sizes: ['S', 'M', 'L', 'XL']
      },
      {
        id: 'camisa-azul-cielo',
        name: 'Camisa Clásica Cuadros Azul Cielo',
        category: 'Camisas Clásicas',
        badge: 'Frescura',
        price: 1100,
        patternClass: 'plaid-azul-cielo',
        garmentType: 'shirt',
        description: 'Tela ligera y transpirable ideal para jornadas al aire libre o eventos de día. Detalle bordado RA en oro sobre bolsillo frontal y manga.',
        sizes: ['S', 'M', 'L', 'XL']
      },
      {
        id: 'camisa-morado-lila',
        name: 'Camisa Clásica Cuadros Morado / Lila',
        category: 'Camisas Clásicas',
        badge: 'Estilo Charro',
        price: 1100,
        patternClass: 'plaid-morado',
        garmentType: 'shirt',
        description: 'Estilo charro-vaquero contemporáneo con botonadura refinada, cuello estructurado y emblema dorado RA Tres Gallos.',
        sizes: ['S', 'M', 'L', 'XL']
      },
      {
        id: 'camisa-azul-marino',
        name: 'Camisa Clásica Cuadros Azul Marino',
        category: 'Camisas Clásicas',
        badge: 'Caja Regalo RA®',
        price: 1150,
        patternClass: 'plaid-marino',
        garmentType: 'shirt',
        description: 'Elegancia versátil para oficina o salida nocturna. Incluye presentación especial en caja blanca sellada con el emblema RA Tres Gallos.',
        sizes: ['S', 'M', 'L', 'XL']
      },
      {
        id: 'playera-negra-especial',
        name: 'Playera Negra Edición Especial',
        category: 'Playeras & Casual',
        badge: 'Esencial',
        price: 650,
        patternClass: 'cotton-charcoal',
        garmentType: 'tee',
        description: 'Algodón peinado premium de tacto suave en tono carbón/negro con monograma RA Tres Gallos bordado en dorado al pecho.',
        sizes: ['S', 'M', 'L', 'XL']
      },
      {
        id: 'camisa-negra-lanzamiento',
        name: 'Camisa Negra Cuadros Finos "Lanzamiento"',
        category: 'Edición Limitada',
        badge: 'Edición Limitada',
        price: 1290,
        patternClass: 'plaid-negro-fino',
        garmentType: 'shirt',
        description: 'Pieza de colección con microcuadros oscuros, bordado dorado de alto relieve en pecho y manga, y etiqueta tejida en bastilla.',
        sizes: ['S', 'M', 'L', 'XL']
      }
    ];

    // Estado de la aplicación
    let activeCategory = 'todos';
    let selectedSizes = {}; // { productId: 'M' }
    let cart = []; // [{ id, name, size, price, qty, patternClass, garmentType }]

    // Inicializar talla M por defecto en cada producto
    PRODUCTS.forEach(p => {
      selectedSizes[p.id] = 'M';
    });

    // Referencias DOM
    const productsGrid = document.getElementById('products-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const cartBadge = document.getElementById('cart-badge');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartSubtotalEl = document.getElementById('cart-subtotal');
    const cartTotalEl = document.getElementById('cart-total');
    const checkoutWhatsappBtn = document.getElementById('checkout-whatsapp-btn');

    /**
     * Genera la ilustración visual de la prenda (Camisa Vaquera o Playera) con el bordado dorado RA
     */
    function getGarmentVisualHTML(product) {
      if (product.garmentType === 'tee') {
        return `
          <div class="relative w-full h-72 ${product.patternClass} flex items-center justify-center overflow-hidden p-6">
            <div class="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20"></div>
            <!-- Silueta Vectorial de Playera con Bordado Dorado -->
            <svg viewBox="0 0 240 220" class="w-48 h-48 drop-shadow-2xl transform group-hover:scale-105 transition-transform duration-500">
              <path d="M72 28 L96 18 C108 28 132 28 144 18 L168 28 L212 62 L190 92 L166 74 L166 198 L74 198 L74 74 L50 92 L28 62 Z" fill="#1D1B1A" stroke="#3A3633" stroke-width="2"/>
              <path d="M96 18 C108 32 132 32 144 18" fill="none" stroke="#C59B43" stroke-width="1.5" stroke-opacity="0.6"/>
              <!-- Bordado Monograma RA en el pecho -->
              <g transform="translate(132, 64) scale(0.24)">
                <path d="M35 24 H72 C62 24 55 29 52 35 M58 34 C40 31 28 45 31 63 C33 75 44 82 54 78 M62 58 C75 48 92 54 91 69" stroke="#C59B43" stroke-width="6" stroke-linecap="round" fill="none"/>
                <path d="M43 39 V90 M37 39 H56 C67 39 72 45 72 53 C72 61 66 66 56 66 H43 M55 66 L73 90 M63 90 L79 39 L95 90" stroke="#FBF9F6" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
              </g>
            </svg>
            <span class="absolute bottom-3 right-3 text-[10px] uppercase tracking-widest text-dorado-300/90 bg-cafe-950/70 backdrop-blur-xs px-2.5 py-1 rounded-full border border-dorado-500/30">
              Bordado Oro Pecho
            </span>
          </div>
        `;
      }

      // Ilustración editorial de Camisa Vaquera de Cuadros con cuello, botones y doble bordado
      return `
        <div class="relative w-full h-72 ${product.patternClass} flex items-center justify-center overflow-hidden p-6">
          <div class="absolute inset-0 bg-gradient-to-t from-cafe-950/60 via-transparent to-cafe-950/25"></div>
          <!-- Silueta Vectorial de Camisa Vaquera -->
          <svg viewBox="0 0 240 230" class="w-52 h-52 drop-shadow-2xl transform group-hover:scale-105 transition-transform duration-500">
            <!-- Cuerpo y mangas con textura de fondo semi-translúcida para conservar el patrón de cuadros -->
            <path d="M84 24 L120 34 L156 24 L198 48 L216 175 L192 180 L174 86 L174 206 L66 206 L66 86 L48 180 L24 175 L42 48 Z" fill="rgba(18, 15, 14, 0.35)" stroke="#FBF9F6" stroke-opacity="0.35" stroke-width="1.8"/>
            <!-- Cuello vaquero -->
            <path d="M84 24 L105 52 L120 36 L135 52 L156 24" fill="rgba(28, 25, 23, 0.75)" stroke="#C59B43" stroke-width="1.8" stroke-linejoin="round"/>
            <!-- Tapeta central y botones nacarados -->
            <line x1="120" y1="36" x2="120" y2="206" stroke="#FBF9F6" stroke-opacity="0.45" stroke-width="2"/>
            <circle cx="120" cy="64" r="2.3" fill="#FBF9F6"/>
            <circle cx="120" cy="92" r="2.3" fill="#FBF9F6"/>
            <circle cx="120" cy="120" r="2.3" fill="#FBF9F6"/>
            <circle cx="120" cy="148" r="2.3" fill="#FBF9F6"/>
            <circle cx="120" cy="176" r="2.3" fill="#FBF9F6"/>
            <!-- Bordado Monograma RA en el pecho izquierdo (lado derecho visual) -->
            <g transform="translate(133, 66) scale(0.24)">
              <path d="M35 24 H72 C62 24 55 29 52 35 M58 34 C40 31 28 45 31 63 C33 75 44 82 54 78 M62 58 C75 48 92 54 91 69" stroke="#C59B43" stroke-width="6.5" stroke-linecap="round" fill="none"/>
              <path d="M43 39 V90 M37 39 H56 C67 39 72 45 72 53 C72 61 66 66 56 66 H43 M55 66 L73 90 M63 90 L79 39 L95 90" stroke="#E5C675" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            </g>
            <!-- Bordado en manga -->
            <g transform="translate(36, 95) rotate(10) scale(0.16)">
              <circle cx="60" cy="60" r="46" stroke="#C59B43" stroke-width="7" fill="none"/>
              <path d="M43 39 V90 M37 39 H56 C67 39 72 45 72 53 M63 90 L79 39 L95 90" stroke="#E5C675" stroke-width="8" fill="none"/>
            </g>
            <!-- Etiqueta inferior RA -->
            <rect x="108" y="195" width="10" height="11" rx="1.5" fill="#1C1917" stroke="#C59B43" stroke-width="1"/>
          </svg>
          <span class="absolute bottom-3 right-3 text-[10px] uppercase tracking-widest text-dorado-300 bg-cafe-950/75 backdrop-blur-xs px-2.5 py-1 rounded-full border border-dorado-500/35">
            Pecho + Manga Bordados
          </span>
        </div>
      `;
    }

    /**
     * Renderiza las tarjetas de productos filtradas
     */
    function renderProducts() {
      const filtered = activeCategory === 'todos'
        ? PRODUCTS
        : PRODUCTS.filter(p => p.category === activeCategory);

      productsGrid.innerHTML = filtered.map(product => {
        const currentSize = selectedSizes[product.id] || 'M';
        return `
          <article class="group bg-crema-50 rounded-3xl overflow-hidden border border-crema-300/90 shadow-editorial hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col">
            <!-- Imagen / Ilustración de Prenda -->
            <div class="relative">
              ${getGarmentVisualHTML(product)}
              <span class="absolute top-4 left-4 bg-cafe-950/85 backdrop-blur-xs text-dorado-300 text-[11px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full border border-dorado-500/30">
                ${product.badge}
              </span>
            </div>

            <!-- Contenido de la Tarjeta -->
            <div class="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
              <div>
                <div class="flex items-center justify-between text-xs text-terracota-600 font-semibold uppercase tracking-wider mb-1.5">
                  <span>${product.category}</span>
                  <span>RA® Original</span>
                </div>
                <h3 class="font-serif text-2xl font-bold text-cafe-900 leading-snug group-hover:text-dorado-700 transition-colors">
                  ${product.name}
                </h3>
                <p class="text-sm text-cafe-700 mt-2.5 leading-relaxed">
                  ${product.description}
                </p>
              </div>

              <!-- Selector de Talla + Precio + Botón -->
              <div class="space-y-4 pt-4 border-t border-crema-200">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-semibold uppercase tracking-wider text-cafe-800">Talla:</span>
                  <div class="flex items-center gap-1.5">
                    ${product.sizes.map(size => `
                      <button
                        type="button"
                        onclick="selectProductSize('${product.id}', '${size}')"
                        class="w-8 h-8 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          currentSize === size
                            ? 'bg-cafe-900 text-dorado-300 shadow-sm ring-1 ring-dorado-500'
                            : 'bg-crema-100 text-cafe-800 border border-crema-300 hover:border-dorado-500'
                        }"
                      >
                        ${size}
                      </button>
                    `).join('')}
                  </div>
                </div>

                <div class="flex items-center justify-between gap-3 pt-1">
                  <div>
                    <span class="text-[11px] text-cafe-700 block">Precio</span>
                    <span class="font-serif text-2xl font-bold text-cafe-900">$${product.price.toLocaleString('es-MX')} <span class="text-xs font-sans font-normal text-cafe-700">MXN</span></span>
                  </div>

                  <button
                    type="button"
                    onclick="addToCart('${product.id}')"
                    class="inline-flex items-center gap-2 bg-cafe-900 hover:bg-dorado-600 text-crema-50 hover:text-cafe-950 font-semibold text-sm px-5 py-3 rounded-full shadow-sm transition-all duration-200 cursor-pointer"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                    </svg>
                    <span>Agregar</span>
                  </button>
                </div>
              </div>
            </div>
          </article>
        `;
      }).join('');
    }

    /**
     * Cambia la talla seleccionada en la tarjeta de producto
     */
    window.selectProductSize = function(productId, size) {
      selectedSizes[productId] = size;
      renderProducts();
    };

    /**
     * Agrega un producto al carrito
     */
    window.addToCart = function(productId) {
      const product = PRODUCTS.find(p => p.id === productId);
      if (!product) return;

      const size = selectedSizes[productId] || 'M';
      const existingIndex = cart.findIndex(item => item.id === productId && item.size === size);

      if (existingIndex > -1) {
        cart[existingIndex].qty += 1;
      } else {
        cart.push({
          id: product.id,
          name: product.name,
          size: size,
          price: product.price,
          qty: 1,
          patternClass: product.patternClass
        });
      }

      updateCartUI();
      showToast(`Agregado: ${product.name} (Talla ${size})`);
    };

    /**
     * Modifica cantidad en el carrito
     */
    window.updateItemQty = function(index, delta) {
      if (!cart[index]) return;
      cart[index].qty += delta;
      if (cart[index].qty <= 0) {
        cart.splice(index, 1);
      }
      updateCartUI();
    };

    /**
     * Elimina un artículo del carrito
     */
    window.removeCartItem = function(index) {
      cart.splice(index, 1);
      updateCartUI();
    };

    /**
     * Actualiza contador, totales y vista del carrito lateral
     */
    function updateCartUI() {
      const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
      const totalAmount = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

      cartBadge.textContent = totalItems;
      cartBadge.classList.add('scale-125');
      setTimeout(() => cartBadge.classList.remove('scale-125'), 200);

      cartSubtotalEl.textContent = `$${totalAmount.toLocaleString('es-MX')} MXN`;
      cartTotalEl.textContent = `$${totalAmount.toLocaleString('es-MX')} MXN`;

      if (cart.length === 0) {
        checkoutWhatsappBtn.disabled = true;
        cartItemsContainer.innerHTML = `
          <div class="h-full flex flex-col items-center justify-center text-center py-12 px-4">
            <div class="w-16 h-16 rounded-full bg-crema-200 flex items-center justify-center text-cafe-700 mb-4">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <h4 class="font-serif text-2xl font-bold text-cafe-900">Tu carrito está vacío</h4>
            <p class="text-sm text-cafe-700 mt-1.5 max-w-xs">
              Explora nuestras camisas clásicas de cuadros y playeras bordadas para armar tu pedido.
            </p>
            <button type="button" onclick="closeCart()" class="mt-6 px-6 py-2.5 rounded-full bg-cafe-900 text-crema-50 text-xs font-semibold uppercase tracking-wider cursor-pointer">
              Ver Catálogo
            </button>
          </div>
        `;
        return;
      }

      checkoutWhatsappBtn.disabled = false;
      cartItemsContainer.innerHTML = cart.map((item, idx) => `
        <div class="flex items-center gap-4 bg-crema-100 p-4 rounded-2xl border border-crema-300">
          <div class="w-16 h-20 rounded-xl ${item.patternClass} shrink-0 border border-cafe-900/15 flex items-center justify-center shadow-inner">
            <span class="font-serif font-bold text-dorado-300 text-xs bg-cafe-950/75 px-1.5 py-0.5 rounded">RA®</span>
          </div>
          <div class="flex-1 min-w-0">
            <h4 class="font-serif text-lg font-bold text-cafe-900 truncate">${item.name}</h4>
            <p class="text-xs text-cafe-700 mt-0.5">Talla: <strong class="text-cafe-900">${item.size}</strong> • $${item.price.toLocaleString('es-MX')} c/u</p>
            <div class="flex items-center justify-between mt-3">
              <div class="inline-flex items-center bg-crema-50 border border-crema-300 rounded-full">
                <button type="button" onclick="updateItemQty(${idx}, -1)" class="w-7 h-7 flex items-center justify-center text-cafe-900 hover:text-dorado-600 font-bold cursor-pointer">-</button>
                <span class="px-2.5 text-xs font-bold text-cafe-900">${item.qty}</span>
                <button type="button" onclick="updateItemQty(${idx}, 1)" class="w-7 h-7 flex items-center justify-center text-cafe-900 hover:text-dorado-600 font-bold cursor-pointer">+</button>
              </div>
              <button type="button" onclick="removeCartItem(${idx})" class="text-xs text-terracota-600 hover:underline font-medium cursor-pointer">
                Eliminar
              </button>
            </div>
          </div>
        </div>
      `).join('');
    }

    /**
     * Genera mensaje estructurado y abre WhatsApp del negocio (+52 418 158 2620)
     */
    checkoutWhatsappBtn.addEventListener('click', () => {
      if (cart.length === 0) return;

      let total = 0;
      let lines = [
        '¡Hola *RA Tres Gallos®*! Me gustaría realizar el siguiente pedido:',
        ''
      ];

      cart.forEach((item, i) => {
        const subtotal = item.price * item.qty;
        total += subtotal;
        lines.push(`${i + 1}. *${item.name}*`);
        lines.push(`   • Talla: ${item.size} | Cantidad: ${item.qty} | Subtotal: $${subtotal.toLocaleString('es-MX')} MXN`);
      });

      lines.push('');
      lines.push(`*Total Estimado: $${total.toLocaleString('es-MX')} MXN*`);
      lines.push('Quedo atento para confirmar disponibilidad y envío. ¡Gracias!');

      const encodedText = encodeURIComponent(lines.join('\n'));
      const whatsappUrl = `https://wa.me/524181582620?text=${encodedText}`;
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });

    /**
     * Control de apertura/cierre del carrito lateral
     */
    function openCart() {
      cartOverlay.classList.remove('hidden');
      requestAnimationFrame(() => {
        cartOverlay.classList.remove('opacity-0');
        cartDrawer.classList.remove('translate-x-full');
      });
    }

    window.closeCart = function() {
      cartOverlay.classList.add('opacity-0');
      cartDrawer.classList.add('translate-x-full');
      setTimeout(() => {
        cartOverlay.classList.add('hidden');
      }, 300);
    };

    document.getElementById('open-cart-btn').addEventListener('click', openCart);
    document.getElementById('close-cart-btn').addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);

    /**
     * Filtros de categorías
     */
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.category;
        filterButtons.forEach(b => {
          b.classList.remove('bg-cafe-900', 'text-crema-50', 'shadow-md');
          b.classList.add('bg-crema-50', 'text-cafe-800', 'border', 'border-crema-300');
        });
        btn.classList.remove('bg-crema-50', 'text-cafe-800', 'border', 'border-crema-300');
        btn.classList.add('bg-cafe-900', 'text-crema-50', 'shadow-md');
        renderProducts();
      });
    });

    /**
     * Menú móvil hamburguesa
     */
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIconOpen = document.getElementById('menu-icon-open');
    const menuIconClose = document.getElementById('menu-icon-close');

    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.toggle('hidden');
      menuIconOpen.classList.toggle('hidden', !isHidden);
      menuIconClose.classList.toggle('hidden', isHidden);
    });

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuIconOpen.classList.remove('hidden');
        menuIconClose.classList.add('hidden');
      });
    });

    /**
     * Validación y envío del formulario de contacto
     */
    const contactForm = document.getElementById('contact-form');
    const contactFeedback = document.getElementById('contact-feedback');

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name').value.trim();
      const phone = document.getElementById('contact-phone').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const message = document.getElementById('contact-message').value.trim();

      if (!name || !phone || !email || !message) {
        contactFeedback.className = 'p-4 rounded-xl text-sm font-medium bg-terracota-500/15 text-terracota-700 border border-terracota-500/30';
        contactFeedback.textContent = 'Por favor completa todos los campos marcados con *.';
        contactFeedback.classList.remove('hidden');
        return;
      }

      contactFeedback.className = 'p-4 rounded-xl text-sm font-medium bg-emerald-600/15 text-emerald-900 border border-emerald-600/30';
      contactFeedback.innerHTML = `¡Gracias, <strong>${name}</strong>! Hemos recibido tu mensaje. Nuestro equipo de <strong>RA Tres Gallos®</strong> se pondrá en contacto contigo al ${phone} muy pronto.`;
      contactFeedback.classList.remove('hidden');
      contactForm.reset();
    });

    /**
     * Notificación Toast discreta
     */
    let toastTimeout;
    function showToast(msg) {
      const toast = document.getElementById('toast-notification');
      const toastMsg = document.getElementById('toast-message');
      toastMsg.textContent = msg;
      toast.classList.remove('opacity-0', 'translate-y-4');
      clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-4');
      }, 2600);
    }

    // Inicialización
    renderProducts();
    updateCartUI();