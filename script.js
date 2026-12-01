(() => {
  const HERO_DISHES = [
    {
      id: 'brasa-smash',
      cat: 'hamburgueres',
      eyebrow: 'HAMBÚRGUER NA BRASA',
      line1: 'SINTA A',
      line2: 'DIFERENÇA',
      name: 'Hambúrguer Artesanal Duplo',
      short: 'Hambúrguer',
      price: 42.90,
      desc: 'Blend bovino 180g na brasa, cheddar cremoso derretido, bacon crocante e brioche tostado.',
      image: './assets/dish-burger.png'
    },
    {
      id: 'pizza-pedra',
      cat: 'pizzas',
      eyebrow: 'FORNO A LENHA ARTESANAL',
      line1: 'MASSA NA',
      line2: 'PERFEIÇÃO',
      name: 'Pizza Artesanal na Pedra',
      short: 'Pizza',
      price: 64.90,
      desc: 'Fermentação natural 48h, molho italiano pelati, muçarela fresca e folhas de manjericão.',
      image: './assets/dish-pizza.png'
    },
    {
      id: 'frango-crocante',
      cat: 'frangos',
      eyebrow: 'CROCANTE & SUCULENTO',
      line1: 'EXPLOSÃO',
      line2: 'DE SABOR',
      name: 'Frango Crocante da Casa',
      short: 'Frango',
      price: 38.90,
      desc: 'Tiras e asinhas marinadas por 12h, empanamento dourado extra crocante e molho especial.',
      image: './assets/dish-chicken.png'
    },
    {
      id: 'bruschetta-italiana',
      cat: 'bruschettas',
      eyebrow: 'ENTRADA ITALIANA FRESCA',
      line1: 'FRESCOR EM',
      line2: 'CADA FATIA',
      name: 'Bruschetta Italiana Clássica',
      short: 'Bruschetta',
      price: 32.90,
      desc: 'Pão italiano na brasa, tomates selecionados, muçarela fresca, manjericão e redução balsâmica.',
      image: './assets/dish-bruschetta.png'
    },
    {
      id: 'quesadilla-chapa',
      cat: 'quesadillas',
      eyebrow: 'CHAPA QUENTE MEXICANA',
      line1: 'RECHEIO QUE',
      line2: 'DERRETE',
      name: 'Quesadilla Grelhada na Chapa',
      short: 'Quesadilla',
      price: 39.90,
      desc: 'Tortilha dourada na chapa, frango desfiado temperado, mix de queijos derretidos e pimentões.',
      image: './assets/dish-quesadilla.png'
    }
  ];

  const MENU_ITEMS = [
    { id: 'brasa-smash', name: 'Brasa Classic Smash', cat: 'hamburgueres', price: 42.90, image: './assets/dish-burger.png', desc: 'Dois blends de 90g, cheddar derretido, bacon crocante, cebola roxa e molho da casa.' },
    { id: 'truffle-burger', name: 'Truffle Bacon Burger', cat: 'hamburgueres', price: 49.90, image: './assets/story-burger-splash.jpg', desc: 'Hambúrguer 180g na parrilla, queijo prato, maionese trufada e brioche amanteigado.' },
    { id: 'pizza-pedra', name: 'Pizza Margherita Bufalina', cat: 'pizzas', price: 64.90, image: './assets/dish-pizza.png', desc: 'Massa artesanal 48h, tomates San Marzano, muçarela fresca e manjericão colhido no dia.' },
    { id: 'pizza-suprema', name: 'Pizza Pepperoni Suprema', cat: 'pizzas', price: 68.90, image: './assets/pizza-slice-offer.png', desc: 'Pepperoni crocante, champignons frescos, azeitonas pretas e dupla camada de muçarela.' },
    { id: 'frango-crocante', name: 'Frango Crocante da Casa', cat: 'frangos', price: 38.90, image: './assets/dish-chicken.png', desc: 'Tiras super crocantes com páprica defumada acompanhadas de molho mostarda e mel.' },
    { id: 'frango-especial', name: 'Frango Especial na Panela', cat: 'frangos', price: 44.90, image: './assets/dish-spl-chicken.png', desc: 'Cubos de frango grelhados no molho cremoso de ervas e especiarias suaves na chapa.' },
    { id: 'bruschetta-italiana', name: 'Bruschetta Italiana Trio', cat: 'bruschettas', price: 32.90, image: './assets/dish-bruschetta.png', desc: 'Três fatias de fermentação natural tostadas com tomate confit, alho assado e azeite.' },
    { id: 'bruschetta-parma', name: 'Bruschetta Parma & Mel', cat: 'bruschettas', price: 36.90, image: './assets/dish-bruschetta.png', desc: 'Pão rústico crocante, queijo brie cremoso, presunto parma e fio de mel silvestre.' },
    { id: 'quesadilla-chapa', name: 'Quesadilla Frango & Cheddar', cat: 'quesadillas', price: 39.90, image: './assets/dish-quesadilla.png', desc: 'Tortilha grelhada, peito de frango desfiado, cheddar cremoso, pimentões e coentro.' },
    { id: 'quesadilla-carne', name: 'Quesadilla Costela Desfiada', cat: 'quesadillas', price: 44.90, image: './assets/dish-quesadilla.png', desc: 'Costela bovina assada lentamente, queijo derretido e pimenta suave na chapa.' }
  ];

  const TESTIMONIALS = [
    {
      initials: 'RC',
      name: 'Rafael Camargo',
      role: 'Cliente Frequente • São Paulo',
      text: '“O melhor combo da região! Enquanto eu peço o Smash Duplo na brasa, minha esposa vai de Pizza Margherita e nunca sobra nem uma migalha. Chegou super quentinho!”'
    },
    {
      initials: 'JM',
      name: 'Juliana Martins',
      role: 'Amante de Pizzas Artesanais',
      text: '“A massa da pizza tem borda aerada incrível e o frango crocante é viciante! O atendimento é impecável e a entrega própria sempre chega antes do prazo.”'
    },
    {
      initials: 'LF',
      name: 'Lucas Ferreira',
      role: 'Anfitrião de Sexta em Casa',
      text: '“Pedimos bruschettas, quesadillas e hambúrgueres para reunir os amigos. Tudo veio perfeitamente embalado e com sabor de restaurante recém-saído da cozinha.”'
    },
    {
      initials: 'AP',
      name: 'Amanda Peixoto',
      role: 'Avaliação 5 Estrelas',
      text: '“Dá para sentir que os ingredientes são frescos de verdade. A quesadilla derretendo com o molho especial virou meu prato favorito da semana!”'
    }
  ];

  let currentHeroIndex = 0;
  let activeMenuCategory = 'all';
  let cart = [];
  let couponApplied = false;
  let autoPlayTimer = null;

  const formatBRL = (val) => val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  const heroStage = document.getElementById('heroStage');
  const heroEyebrow = document.getElementById('heroEyebrow');
  const heroHeadline = document.getElementById('heroHeadline');
  const heroLine1 = document.getElementById('heroLine1');
  const heroLine2 = document.getElementById('heroLine2');
  const flavorOrbit = document.getElementById('flavorOrbit');
  const dockDishName = document.getElementById('dockDishName');
  const dockDishPrice = document.getElementById('dockDishPrice');
  const dockDishDesc = document.getElementById('dockDishDesc');
  const heroDots = document.getElementById('heroDots');
  const dockOrderBtn = document.getElementById('dockOrderBtn');
  const menuItemsGrid = document.getElementById('menuItemsGrid');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartBackdrop = document.getElementById('cartBackdrop');
  const cartBody = document.getElementById('cartBody');
  const navCartCount = document.getElementById('navCartCount');
  const cartCountLabel = document.getElementById('cartCountLabel');
  const cartSubtotal = document.getElementById('cartSubtotal');
  const cartDelivery = document.getElementById('cartDelivery');
  const cartDiscountRow = document.getElementById('cartDiscountRow');
  const cartDiscount = document.getElementById('cartDiscount');
  const cartTotal = document.getElementById('cartTotal');
  const toastStack = document.getElementById('toastStack');

  function showToast(msg) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    toastStack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 3000);
  }

  // ========================
  // CARROSSEL ORBITAL DO HERO
  // ========================
  const slideNodes = HERO_DISHES.map((dish, idx) => {
    const el = document.createElement('div');
    el.className = 'hero-slide';
    el.dataset.index = idx;
    el.innerHTML = `
      <img src="${dish.image}" alt="${dish.name}" draggable="false" />
      <span class="peek-label">${dish.name}</span>
    `;
    el.addEventListener('click', () => {
      const pos = el.dataset.pos;
      if (pos === 'left') goToHeroSlide(currentHeroIndex - 1);
      else if (pos === 'right') goToHeroSlide(currentHeroIndex + 1);
    });
    heroStage.appendChild(el);
    return el;
  });

  heroDots.innerHTML = HERO_DISHES.map((d, i) => `
    <button type="button" class="dock-dot-btn ${i === 0 ? 'active' : ''}" data-dot-idx="${i}" role="tab" aria-selected="${i === 0}">${d.short}</button>
  `).join('');

  function getSlotPos(index, centerIdx, total) {
    const diff = ((index - centerIdx) % total + total) % total;
    if (diff === 0) return 'center';
    if (diff === 1) return 'right';
    if (diff === total - 1) return 'left';
    if (diff === 2) return 'far-right';
    return 'far-left';
  }

  function applyHeroPositions(initial = false) {
    const total = HERO_DISHES.length;
    slideNodes.forEach((node, idx) => {
      const nextPos = getSlotPos(idx, currentHeroIndex, total);
      const prevPos = node.dataset.pos;
      // Evita cruzamento brusco de far-left <-> far-right durante rotação circular
      if (!initial && ((prevPos === 'far-left' && nextPos === 'far-right') || (prevPos === 'far-right' && nextPos === 'far-left'))) {
        node.classList.add('no-anim');
        node.dataset.pos = nextPos;
        void node.offsetWidth;
        node.classList.remove('no-anim');
      } else {
        node.dataset.pos = nextPos;
      }

      const label = node.querySelector('.peek-label');
      if (nextPos === 'left') label.textContent = `← ${HERO_DISHES[idx].short}`;
      else if (nextPos === 'right') label.textContent = `${HERO_DISHES[idx].short} →`;
    });

    const activeDish = HERO_DISHES[currentHeroIndex];
    heroEyebrow.textContent = activeDish.eyebrow;

    if (!initial) {
      heroHeadline.classList.add('switching');
      setTimeout(() => {
        heroLine1.textContent = activeDish.line1;
        heroLine2.textContent = activeDish.line2;
        heroHeadline.classList.remove('switching');
      }, 170);

      flavorOrbit.classList.remove('burst');
      void flavorOrbit.offsetWidth;
      flavorOrbit.classList.add('burst');
    } else {
      heroLine1.textContent = activeDish.line1;
      heroLine2.textContent = activeDish.line2;
    }

    dockDishName.textContent = activeDish.name;
    dockDishPrice.textContent = formatBRL(activeDish.price);
    dockDishDesc.textContent = activeDish.desc;

    heroDots.querySelectorAll('.dock-dot-btn').forEach((btn, i) => {
      const isAct = i === currentHeroIndex;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', String(isAct));
    });
  }

  function goToHeroSlide(targetIndex, restartTimer = true) {
    const total = HERO_DISHES.length;
    currentHeroIndex = ((targetIndex % total) + total) % total;
    applyHeroPositions(false);
    if (restartTimer) resetAutoPlay();
  }

  function resetAutoPlay() {
    clearInterval(autoPlayTimer);
    autoPlayTimer = setInterval(() => {
      goToHeroSlide(currentHeroIndex + 1, false);
    }, 6200);
  }

  document.getElementById('heroPrevBtn').addEventListener('click', () => goToHeroSlide(currentHeroIndex - 1));
  document.getElementById('heroNextBtn').addEventListener('click', () => goToHeroSlide(currentHeroIndex + 1));

  heroDots.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-dot-idx]');
    if (btn) goToHeroSlide(Number(btn.dataset.dotIdx));
  });

  // Pause auto-play ao passar o mouse no palco ou dock
  const heroSection = document.getElementById('inicio');
  heroSection.addEventListener('mouseenter', () => clearInterval(autoPlayTimer));
  heroSection.addEventListener('mouseleave', resetAutoPlay);

  // Parallax 3D com o movimento do mouse
  heroSection.addEventListener('mousemove', (e) => {
    if (window.innerWidth < 860) return;
    const rect = heroSection.getBoundingClientRect();
    const rx = ((e.clientX - rect.left) / rect.width - 0.5) * 26;
    const ry = ((e.clientY - rect.top) / rect.height - 0.5) * 18;
    heroStage.style.setProperty('--mx', `${rx.toFixed(1)}px`);
    heroStage.style.setProperty('--my', `${ry.toFixed(1)}px`);
  });

  // Arrastar / Swipe no palco
  let dragStartX = null;
  heroStage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.stage-arrow')) return;
    dragStartX = e.clientX;
  });
  window.addEventListener('pointerup', (e) => {
    if (dragStartX === null) return;
    const dx = e.clientX - dragStartX;
    dragStartX = null;
    if (Math.abs(dx) > 48) {
      goToHeroSlide(dx < 0 ? currentHeroIndex + 1 : currentHeroIndex - 1);
    }
  });

  // Navegação por teclado
  window.addEventListener('keydown', (e) => {
    if (document.activeElement && ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    if (e.key === 'ArrowRight') goToHeroSlide(currentHeroIndex + 1);
    else if (e.key === 'ArrowLeft') goToHeroSlide(currentHeroIndex - 1);
  });

  dockOrderBtn.addEventListener('click', () => {
    const dish = HERO_DISHES[currentHeroIndex];
    addItemToCart(dish);
  });

  // ========================
  // FAIXA DE 6 CATEGORIAS + MENU
  // ========================
  function renderMenu() {
    const filtered = activeMenuCategory === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((m) => m.cat === activeMenuCategory);

    menuItemsGrid.innerHTML = filtered.map((item) => `
      <div class="menu-row">
        <img src="${item.image}" alt="${item.name}" class="menu-thumb" />
        <div>
          <div class="menu-row-head">
            <h3>${item.name}</h3>
            <span class="menu-dots"></span>
            <span class="menu-price">${formatBRL(item.price)}</span>
          </div>
          <p class="menu-desc">${item.desc}</p>
        </div>
        <button type="button" class="menu-add-btn" data-menu-add="${item.id}" aria-label="Adicionar ${item.name}">+</button>
      </div>
    `).join('');
  }

  document.getElementById('categoryStrip').addEventListener('click', (e) => {
    const col = e.target.closest('.cat-col');
    if (!col) return;
    document.querySelectorAll('.cat-col').forEach((c) => c.classList.remove('active'));
    col.classList.add('active');

    const heroIdx = Number(col.dataset.heroIndex);
    if (!Number.isNaN(heroIdx)) goToHeroSlide(heroIdx);

    const catMap = {
      'frango-especial': 'frangos',
      'frango-crocante': 'frangos',
      pizzas: 'pizzas',
      bruschettas: 'bruschettas',
      hamburgueres: 'hamburgueres',
      quesadillas: 'quesadillas'
    };
    activeMenuCategory = catMap[col.dataset.cat] || 'all';
    document.querySelectorAll('.filter-pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.menuCat === activeMenuCategory);
    });
    renderMenu();
  });

  document.getElementById('menuFilterPills').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-pill');
    if (!btn) return;
    activeMenuCategory = btn.dataset.menuCat;
    document.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    renderMenu();
  });

  menuItemsGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-menu-add]');
    if (!btn) return;
    const item = MENU_ITEMS.find((m) => m.id === btn.dataset.menuAdd);
    if (item) addItemToCart(item);
  });

  // ========================
  // CARRINHO LATERAL
  // ========================
  function addItemToCart(item) {
    const existing = cart.find((c) => c.id === item.id);
    if (existing) existing.qty += 1;
    else cart.push({ id: item.id, name: item.name, price: item.price, image: item.image, qty: 1 });
    updateCartUI(true);
    showToast(`${item.name} adicionado ao seu pedido!`);
  }

  function updateCartUI(bounce = false) {
    const totalCount = cart.reduce((s, i) => s + i.qty, 0);
    navCartCount.textContent = totalCount;
    cartCountLabel.textContent = `${totalCount} ${totalCount === 1 ? 'item' : 'itens'}`;
    if (bounce) {
      navCartCount.classList.remove('bump');
      void navCartCount.offsetWidth;
      navCartCount.classList.add('bump');
    }

    const subtotal = Math.round(cart.reduce((s, i) => s + i.price * i.qty, 0) * 100) / 100;
    const delivery = subtotal > 0 ? 8.00 : 0;
    const discount = couponApplied ? Math.round(subtotal * 0.15 * 100) / 100 : 0;
    const total = Math.max(0, Math.round((subtotal - discount + delivery) * 100) / 100);

    cartSubtotal.textContent = formatBRL(subtotal);
    cartDelivery.textContent = formatBRL(delivery);
    if (couponApplied && subtotal > 0) {
      cartDiscountRow.hidden = false;
      cartDiscount.textContent = `- ${formatBRL(discount)}`;
    } else {
      cartDiscountRow.hidden = true;
    }
    cartTotal.textContent = formatBRL(total);

    if (!cart.length) {
      cartBody.innerHTML = `<div style="text-align:center;padding:42px 16px;color:#6e5a50;"><p style="font-weight:700;margin:0 0 6px;">Seu carrinho está vazio.</p><p style="font-size:0.86rem;margin:0;">Explore nossos hambúrgueres, pizzas e pratos na brasa!</p></div>`;
      return;
    }

    cartBody.innerHTML = cart.map((item, idx) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div>
          <h4>${item.name}</h4>
          <div class="cart-item-price">${formatBRL(item.price)}</div>
          <div class="qty-controls">
            <button type="button" class="qty-btn" data-qty="${idx}" data-d="-1">-</button>
            <span style="font-size:0.84rem;font-weight:700;">${item.qty}</span>
            <button type="button" class="qty-btn" data-qty="${idx}" data-d="1">+</button>
          </div>
        </div>
        <button type="button" class="remove-item" data-remove="${idx}" aria-label="Remover">&times;</button>
      </div>
    `).join('');
  }

  function openCart() {
    cartDrawer.classList.add('open');
    cartDrawer.setAttribute('aria-hidden', 'false');
    cartBackdrop.hidden = false;
  }
  function closeCart() {
    cartDrawer.classList.remove('open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    cartBackdrop.hidden = true;
  }

  document.getElementById('openCartBtn').addEventListener('click', openCart);
  document.getElementById('closeCartBtn').addEventListener('click', closeCart);
  cartBackdrop.addEventListener('click', closeCart);

  cartBody.addEventListener('click', (e) => {
    const q = e.target.closest('[data-qty]');
    if (q) {
      const idx = Number(q.dataset.qty);
      cart[idx].qty += Number(q.dataset.d);
      if (cart[idx].qty <= 0) cart.splice(idx, 1);
      updateCartUI();
      return;
    }
    const r = e.target.closest('[data-remove]');
    if (r) {
      cart.splice(Number(r.dataset.remove), 1);
      updateCartUI();
    }
  });

  document.getElementById('applyCouponBtn').addEventListener('click', () => {
    const code = document.getElementById('couponInput').value.trim().toUpperCase();
    if (code === 'BRASA15') {
      couponApplied = true;
      updateCartUI();
      showToast('Cupom BRASA15 aplicado! 15% de desconto.');
    } else {
      showToast('Digite BRASA15 para ganhar 15% OFF no seu pedido.');
    }
  });

  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (!cart.length) {
      showToast('Adicione pelo menos um prato antes de finalizar!');
      return;
    }
    const num = Math.floor(1000 + Math.random() * 9000);
    cart = [];
    couponApplied = false;
    document.getElementById('couponInput').value = '';
    updateCartUI();
    closeCart();
    showToast(`Pedido #${num} enviado para a cozinha! Previsão: 35 min.`);
  });

  // ========================
  // DEPOIMENTOS INTERATIVOS
  // ========================
  const testimonialText = document.getElementById('testimonialText');
  const testimonialAuthor = document.getElementById('testimonialAuthor');
  const testimonialRole = document.getElementById('testimonialRole');
  const testimonialAvatars = document.getElementById('testimonialAvatars');

  testimonialAvatars.innerHTML = TESTIMONIALS.map((t, i) => `
    <button type="button" class="avatar-btn ${i === 0 ? 'active' : ''}" data-t-idx="${i}">${t.initials}</button>
  `).join('');

  function showTestimonial(idx) {
    const t = TESTIMONIALS[idx];
    testimonialText.textContent = t.text;
    testimonialAuthor.textContent = t.name;
    testimonialRole.textContent = t.role;
    testimonialAvatars.querySelectorAll('.avatar-btn').forEach((b, i) => b.classList.toggle('active', i === idx));
  }
  testimonialAvatars.addEventListener('click', (e) => {
    const b = e.target.closest('[data-t-idx]');
    if (b) showTestimonial(Number(b.dataset.tIdx));
  });
  showTestimonial(0);

  // ========================
  // OFERTA + PARALLAX + STATS + REVEAL
  // ========================
  document.getElementById('offerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = document.getElementById('offerEmail');
    if (!inp.value.includes('@')) {
      showToast('Por favor, digite um e-mail válido.');
      return;
    }
    inp.value = '';
    couponApplied = true;
    document.getElementById('couponInput').value = 'BRASA15';
    updateCartUI();
    showToast('Cupom BRASA15 (15% OFF) liberado e aplicado ao seu carrinho!');
  });

  document.querySelectorAll('[data-toast]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      showToast(el.dataset.toast);
    });
  });

  const mobileToggle = document.getElementById('mobileToggle');
  const mobileNavDrawer = document.getElementById('mobileNavDrawer');
  mobileToggle.addEventListener('click', () => {
    mobileNavDrawer.hidden = !mobileNavDrawer.hidden;
  });
  mobileNavDrawer.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => (mobileNavDrawer.hidden = true));
  });

  // Sticky nav + Scroll Parallax
  const topNavShell = document.getElementById('topNavShell');
  window.addEventListener('scroll', () => {
    topNavShell.classList.toggle('scrolled', window.scrollY > 120);
    const y = window.scrollY;
    document.querySelectorAll('[data-parallax]').forEach((el) => {
      const speed = Number(el.dataset.parallax);
      const rect = el.getBoundingClientRect();
      const offset = (rect.top - window.innerHeight * 0.5) * speed;
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    });
  }, { passive: true });

  // Count-up nas estatísticas
  const statsBar = document.getElementById('statsBar');
  let statsAnimated = false;
  const statsObs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !statsAnimated) {
      statsAnimated = true;
      statsBar.querySelectorAll('.stat-num').forEach((el) => {
        const target = Number(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        const start = performance.now();
        const dur = 1100;
        const step = (now) => {
          const p = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = `${Math.round(target * eased)}${suffix}`;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }
  }, { threshold: 0.35 });
  statsObs.observe(statsBar);

  // Reveal
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el) => revealObs.observe(el));

  // Init
  applyHeroPositions(true);
  renderMenu();
  updateCartUI();
  resetAutoPlay();
})();
