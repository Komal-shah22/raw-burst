/*
========================================================================
   RAW BURST | INTERACTIVE CINEMATIC ENGINE (app.js)
========================================================================
*/

// ==========================================
// 1. FLAVOR DATA STORE & DYNAMIC MODELS
// ==========================================
const FLAVOR_DATABASE = {
  mango: {
    primaryColor: '#FF9500',
    secondaryColor: '#E07000',
    accentColor: '#FFD700',
    dropShadow: 'rgba(255, 149, 0, 0.38)',
    bgGradient: 'radial-gradient(ellipse at 60% 50%, rgba(255,149,0,0.12) 0%, transparent 70%), radial-gradient(ellipse at 20% 80%, rgba(255,80,0,0.08) 0%, transparent 50%), #0A0A08',
    splashColors: ['#FFD700', '#FFA500', '#FF8C00', '#FFB800', 'rgba(255,200,50,0.9)'],
    bgWord: 'MANGO',
    eyebrow: 'Cold Pressed · Pakistan',
    title: 'Alphonso<br><em>Mango.</em><br>Pure Gold.',
    desc: 'Sun-kissed Alphonso mangoes, cold pressed within hours of harvest. No sugar, no preservatives — just liquid sunshine in a bottle.',
    price: 350,
    tags: ['Cold Pressed', 'No Sugar Added', 'No Preservatives', '100% Real Fruit'],
    nutriSugar: '0g',
    nutriFruit: '100%',
    nutriEnergy: '140 kcal',
    nutriVitC: '80%',
    
    // Label details
    labelBrand1: 'ALPHONSO',
    labelBrand2: 'MANGO',
    labelSub: 'FRUIT DRINK',
    
    // Pakistani Flag
    flagSVG: `
      <rect x="122" y="196" width="13" height="9" rx="1" fill="#157a44"/>
      <rect x="122" y="196" width="3.5" height="9" fill="white"/>
      <circle cx="129" cy="200.5" r="2.2" fill="white"/>
      <circle cx="129.8" cy="199.7" r="2.2" fill="#157a44"/>
      <polygon points="129.5,199 128.8,200.2 130.1,199.5 128.9,199.5 130.2,200.2" fill="white"/>
    `,
    
    // Mango Illustration
    illustrationSVG: `
      <ellipse cx="110" cy="280" rx="18" ry="20" fill="#FFA500"/>
      <ellipse cx="108" cy="278" rx="15" ry="17" fill="#FFB800"/>
      <path d="M110 264 Q104 270 106 278 Q109 285 110 283 Q111 285 114 278 Q116 270 110 264Z" fill="#5A8A20"/>
      <ellipse cx="105" cy="278" rx="5" ry="8" fill="rgba(180,80,0,0.25)"/>
    `
  },
  pomegranate: {
    primaryColor: '#C0392B',
    secondaryColor: '#8B0000',
    accentColor: '#FF5A5A',
    dropShadow: 'rgba(192, 57, 43, 0.45)',
    bgGradient: 'radial-gradient(ellipse at 60% 50%, rgba(192,57,43,0.15) 0%, transparent 70%), radial-gradient(ellipse at 20% 80%, rgba(139,0,0,0.1) 0%, transparent 50%), #0A0A08',
    splashColors: ['#C0392B', '#E74C3C', '#962D22', '#CD6155', 'rgba(231,76,60,0.9)'],
    bgWord: 'POM',
    eyebrow: 'Cold Pressed · Turkey',
    title: 'Ruby<br><em>Pomegranate.</em><br>Crimson Nectar.',
    desc: 'Deep crimson Mediterranean pomegranates, slow crushed to retain every polyphenol. An antioxidant-packed burst of pure tart sweetness.',
    price: 380,
    tags: ['Superfood', 'Antioxidant Rich', 'Heart Health', 'Pure Squeezed'],
    nutriSugar: '0g',
    nutriFruit: '100%',
    nutriEnergy: '160 kcal',
    nutriVitC: '45%',
    
    // Label details
    labelBrand1: 'RUBY',
    labelBrand2: 'POM',
    labelSub: 'NECTAR DRINK',
    
    // Turkish Flag
    flagSVG: `
      <rect x="122" y="196" width="13" height="9" rx="1" fill="#e30a17"/>
      <circle cx="127.5" cy="200.5" r="2.2" fill="white"/>
      <circle cx="128.2" cy="200.5" r="1.8" fill="#e30a17"/>
      <polygon points="130,200.5 131,201.2 130.6,200 131.5,199.3 130.4,199.3" fill="white"/>
    `,
    
    // Pomegranate Illustration
    illustrationSVG: `
      <circle cx="110" cy="281" r="18" fill="#C0392B"/>
      <circle cx="108" cy="279" r="15" fill="#E74C3C"/>
      <!-- Crown/calyx -->
      <polygon points="107,263 110,259 113,263 111,265 109,265" fill="#962D22"/>
      <!-- Slice detail (cutaway showing seeds) -->
      <path d="M106 270 Q112 268 118 274 Q122 282 114 288 Z" fill="#FADBD8" opacity="0.95"/>
      <!-- Little arils/seeds -->
      <circle cx="110" cy="274" r="1.8" fill="#8B0000"/>
      <circle cx="114" cy="278" r="1.5" fill="#900C3F"/>
      <circle cx="111" cy="281" r="1.8" fill="#8B0000"/>
      <circle cx="115" cy="283" r="1.6" fill="#C0392B"/>
    `
  },
  chocolate: {
    primaryColor: '#855845',
    secondaryColor: '#3D1A00',
    accentColor: '#D2B48C',
    dropShadow: 'rgba(133, 88, 69, 0.4)',
    bgGradient: 'radial-gradient(ellipse at 60% 50%, rgba(133,88,69,0.14) 0%, transparent 70%), radial-gradient(ellipse at 20% 80%, rgba(61,26,0,0.12) 0%, transparent 50%), #0A0A08',
    splashColors: ['#6E473B', '#53352B', '#3D1A00', '#A06E5C', 'rgba(210,180,140,0.85)'],
    bgWord: 'COCOA',
    eyebrow: 'Cold Pressed · Netherlands',
    title: 'Dutch<br><em>Chocolate.</em><br>Liquid Velvet.',
    desc: 'Decadent Dutch cocoa blended with raw almond milk and a touch of dates. High mineral content, protein-rich, and incredibly creamy.',
    price: 420,
    tags: ['Plant Protein', 'Cocoa Bean Blend', 'Dairy Free', 'Super Creamy'],
    nutriSugar: '0g',
    nutriFruit: 'N/A',
    nutriEnergy: '220 kcal',
    nutriVitC: '15%',
    
    // Label details
    labelBrand1: 'DUTCH',
    labelBrand2: 'CHOCO',
    labelSub: 'VELVET DRINK',
    
    // Netherlands Flag
    flagSVG: `
      <rect x="122" y="196" width="13" height="9" rx="1" fill="white"/>
      <rect x="122" y="196" width="13" height="3" rx="1" fill="#ae1c28"/>
      <rect x="122" y="202" width="13" height="3" rx="1" fill="#21468b"/>
    `,
    
    // Cocoa Bean Illustration
    illustrationSVG: `
      <!-- Cocoa Pod -->
      <path d="M100 278 Q110 262 120 278 Q110 294 100 278 Z" fill="#5E3A2B" transform="rotate(-15, 110, 278)"/>
      <path d="M102 278 Q110 265 118 278 Q110 291 102 278 Z" fill="#855845" transform="rotate(-15, 110, 278)"/>
      <!-- Rib lines on pod -->
      <path d="M102 278 Q110 271 118 278" stroke="#3D1A00" stroke-width="0.8" fill="none" transform="rotate(-15, 110, 278)"/>
      <path d="M102 278 Q110 285 118 278" stroke="#3D1A00" stroke-width="0.8" fill="none" transform="rotate(-15, 110, 278)"/>
      <!-- Decorative cocoa leaves -->
      <path d="M102 264 Q94 266 98 274 Q106 270 102 264 Z" fill="#4B6F32"/>
      <path d="M118 288 Q126 286 122 278 Q114 282 118 288 Z" fill="#3E5C28"/>
    `
  },
  apple: {
    primaryColor: '#4CAF50',
    secondaryColor: '#2E7D32',
    accentColor: '#81C784',
    dropShadow: 'rgba(76, 175, 80, 0.38)',
    bgGradient: 'radial-gradient(ellipse at 60% 50%, rgba(76,175,80,0.12) 0%, transparent 70%), radial-gradient(ellipse at 20% 80%, rgba(46,125,50,0.08) 0%, transparent 50%), #0A0A08',
    splashColors: ['#66BB6A', '#4CAF50', '#2E7D32', '#81C784', 'rgba(129,199,132,0.9)'],
    bgWord: 'APPLE',
    eyebrow: 'Cold Pressed · Italy',
    title: 'Green<br><em>Apple.</em><br>Crisp Bite.',
    desc: 'Crisp, tart Granny Smith apples pressed skin-on to preserve every drop of malic acid and pectin. Highly refreshing with a vibrant tang.',
    price: 360,
    tags: ['Granny Smith', 'Digestive Aid', 'Vibrant Tang', 'Skin Pressed'],
    nutriSugar: '0g',
    nutriFruit: '100%',
    nutriEnergy: '120 kcal',
    nutriVitC: '65%',
    
    // Label details
    labelBrand1: 'GREEN',
    labelBrand2: 'APPLE',
    labelSub: 'CRISP DRINK',
    
    // Italian Flag
    flagSVG: `
      <rect x="122" y="196" width="13" height="9" rx="1" fill="white"/>
      <rect x="122" y="196" width="4.5" height="9" rx="1" fill="#009246"/>
      <rect x="130.5" y="196" width="4.5" height="9" rx="1" fill="#ce2b37"/>
    `,
    
    // Green Apple Illustration
    illustrationSVG: `
      <circle cx="110" cy="281" r="17" fill="#2E7D32"/>
      <circle cx="109" cy="279" r="14.5" fill="#4CAF50"/>
      <!-- Double dimple curve -->
      <path d="M103 267 C107 266, 113 266, 117 267 Q110 268, 103 267 Z" fill="#2E7D32"/>
      <!-- Stem -->
      <path d="M110 266 Q113 259, 116 257" stroke="#5D4037" stroke-width="1.8" fill="none"/>
      <!-- Small Leaf -->
      <path d="M113 258 Q122 257, 120 263 Q112 264, 113 258 Z" fill="#81C784"/>
      <!-- White highlight -->
      <ellipse cx="102" cy="276" rx="2.5" ry="4.5" fill="rgba(255,255,255,0.22)" transform="rotate(-15, 102, 276)"/>
    `
  }
};

let activeFlavor = 'mango';

// ==========================================
// 2. TRUE DYNAMIC FLAVOR SWITCHING ENGINE
// ==========================================
function switchFlavor(flavorKey) {
  if (flavorKey === activeFlavor) return;
  
  const flavor = FLAVOR_DATABASE[flavorKey];
  if (!flavor) return;
  
  activeFlavor = flavorKey;
  
  // Transition CSS variables on root
  document.documentElement.style.setProperty('--theme-primary', flavor.primaryColor);
  document.documentElement.style.setProperty('--theme-secondary', flavor.secondaryColor);
  document.documentElement.style.setProperty('--theme-accent', flavor.accentColor);
  document.documentElement.style.setProperty('--theme-bg-gradient', flavor.bgGradient);
  document.documentElement.style.setProperty('--drop-shadow-color', flavor.dropShadow);

  // Smoothly swap background text
  const bgWord = document.getElementById('heroBgWord');
  bgWord.style.opacity = 0;
  bgWord.style.transform = 'translate(-50%, -50%) scale(0.9)';
  
  // Crossfade main texts
  const eyebrow = document.getElementById('heroEyebrow');
  const title = document.getElementById('heroTitle');
  const desc = document.getElementById('heroDesc');
  const heroPrice = document.querySelector('#hero .dyn-price');
  
  const prodTitle = document.getElementById('productTitle');
  const prodPrice = document.getElementById('productPrice');
  const prodDesc = document.getElementById('productDesc');
  const prodTags = document.getElementById('productTags');
  const prodCartPrice = document.querySelector('#addToCartBtn .dyn-price');
  
  eyebrow.style.opacity = 0;
  title.style.opacity = 0;
  title.style.transform = 'translateY(15px)';
  desc.style.opacity = 0;
  
  prodTitle.style.opacity = 0;
  prodPrice.style.opacity = 0;
  prodDesc.style.opacity = 0;
  prodTags.style.opacity = 0;

  setTimeout(() => {
    // Inject brand values
    bgWord.textContent = flavor.bgWord;
    bgWord.style.opacity = 1;
    bgWord.style.transform = 'translate(-50%, -50%) scale(1)';

    eyebrow.textContent = flavor.eyebrow;
    eyebrow.style.opacity = 1;

    title.innerHTML = flavor.title;
    title.style.opacity = 1;
    title.style.transform = 'translateY(0)';

    desc.textContent = flavor.desc;
    desc.style.opacity = 1;

    heroPrice.textContent = `Rs. ${flavor.price}`;
    prodCartPrice.textContent = `Rs. ${flavor.price}`;

    prodTitle.innerHTML = flavor.title.replace('<br>Pure Gold.', '').replace('<br>Crimson Nectar.', '').replace('<br>Liquid Velvet.', '').replace('<br>Crisp Bite.', '') + ' Juice';
    prodPrice.innerHTML = `Rs. ${flavor.price} <span class="price-size">/ 300ml</span>`;
    prodDesc.textContent = flavor.desc;

    // Tags
    prodTags.innerHTML = flavor.tags.map(t => `<span class="tag">${t}</span>`).join('');
    
    // Nutritional Details
    document.getElementById('nutriValSugar').textContent = flavor.nutriSugar;
    document.getElementById('nutriValFruit').textContent = flavor.nutriFruit;
    document.getElementById('nutriValEnergy').textContent = flavor.nutriEnergy;
    document.getElementById('nutriValVitC').textContent = flavor.nutriVitC;

    // DYNAMIC VECTOR REDRAWS FOR SVG BOTTLES
    updateSVGBottles(flavor);

    // Fade-in product details
    prodTitle.style.opacity = 1;
    prodPrice.style.opacity = 1;
    prodDesc.style.opacity = 1;
    prodTags.style.opacity = 1;
    
  }, 400);

  // Update pills classes
  document.querySelectorAll('.flavor-pill').forEach(pill => {
    if (pill.dataset.flavor === flavorKey) {
      pill.classList.add('active');
    } else {
      pill.classList.remove('active');
    }
  });
}

function updateSVGBottles(flavor) {
  const ids = ['heroBottleSVG', 'productBottleSVG'];
  
  ids.forEach(svgId => {
    const svg = document.getElementById(svgId);
    if (!svg) return;
    
    // 1. Redraw illustrations
    const illustrationG = svg.querySelector('#bottle-illustration');
    if (illustrationG) {
      illustrationG.innerHTML = flavor.illustrationSVG;
    }
    
    // 2. Redraw flags
    const flagG = svg.querySelector(svgId === 'heroBottleSVG' ? '#flag-badge' : '#flag-badge-product');
    if (flagG) {
      flagG.innerHTML = flavor.flagSVG;
    }
    
    // 3. Update texts
    const textBrand1 = svg.querySelector(svgId === 'heroBottleSVG' ? '#labelTextBrand1' : '#labelTextBrand1Prod');
    const textBrand2 = svg.querySelector(svgId === 'heroBottleSVG' ? '#labelTextBrand2' : '#labelTextBrand2Prod');
    const textSub = svg.querySelector(svgId === 'heroBottleSVG' ? '#labelTextSub' : '#labelTextSubProd');
    
    if (textBrand1) textBrand1.textContent = flavor.labelBrand1;
    if (textBrand2) textBrand2.textContent = flavor.labelBrand2;
    if (textSub) textSub.textContent = flavor.labelSub;

    // 4. Update core gradient stops (smooth SVG color transitions)
    const stops = svg.querySelectorAll('#bG stop');
    if (stops.length >= 6) {
      // Formulate 6 harmonious gradient tones based on primary and secondary HSL
      const primaryHex = flavor.primaryColor;
      const secondaryHex = flavor.secondaryColor;
      
      stops[0].setAttribute('stop-color', secondaryHex);
      stops[1].setAttribute('stop-color', primaryHex);
      stops[2].setAttribute('stop-color', flavor.accentColor);
      stops[3].setAttribute('stop-color', primaryHex);
      stops[4].setAttribute('stop-color', secondaryHex);
      stops[5].setAttribute('stop-color', darkenColor(secondaryHex, -20));
    }
  });
}

// Utility to slightly darken/brighten hex colors for gradients
function darkenColor(hex, percent) {
  let num = parseInt(hex.replace("#",""),16),
      amt = Math.round(2.55 * percent),
      R = (num >> 16) + amt,
      G = (num >> 8 & 0x00FF) + amt,
      B = (num & 0x0000FF) + amt;
  return "#" + (0x1000000 + (R<255?R<0?0:R:255)*0x10000 + (G<255?G<0?0:G:255)*0x100 + (B<255?B<0?0:B:255)).toString(16).slice(1);
}

// Attach Flavor Selectors
document.querySelectorAll('.flavor-pill').forEach(pill => {
  pill.addEventListener('click', () => {
    switchFlavor(pill.dataset.flavor);
  });
});

// ==========================================
// 3. ELASTIC LERP-DRIVEN 3D TILT ENGINE
// ==========================================
const bottleScene = document.getElementById('bottleScene');
const hoverZone = bottleScene.closest('.hero-bottle-zone');

let isBottleAnimating = false;
let targetX = 0, targetY = 0;   // Where the mouse wants to rotate
let currentX = 0, currentY = 0; // Where the bottle currently is (smoothed)
let isMouseInside = false;

hoverZone.addEventListener('mousemove', e => {
  if (isBottleAnimating) return;
  isMouseInside = true;
  document.body.classList.add('hovering-bottle');
  
  const rect = hoverZone.getBoundingClientRect();
  // Map coordinates to -1 to 1 range
  targetX = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
  targetY = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
});

hoverZone.addEventListener('mouseleave', () => {
  isMouseInside = false;
  document.body.classList.remove('hovering-bottle');
  targetX = 0;
  targetY = 0;
});

// LERP (Linear Interpolation) loop inside RequestAnimationFrame
function animateBottleTilt() {
  if (!isBottleAnimating) {
    // Smoothen approach
    currentX += (targetX - currentX) * 0.1;
    currentY += (targetY - currentY) * 0.1;
    
    if (isMouseInside || Math.abs(currentX) > 0.01 || Math.abs(currentY) > 0.01) {
      bottleScene.style.transform = `rotateY(${currentX * 18}deg) rotateX(${-currentY * 12}deg)`;
      
      // Dynamic 3D Glass Specular Shimmer Horizontal Shift (moves reflection opposite to tilt)
      const shimmerX = currentX * -65;
      const shimmer = document.getElementById('glassShimmerPath');
      if (shimmer) {
        shimmer.style.transform = `translateX(${shimmerX}px)`;
      }
    } else {
      bottleScene.style.transform = '';
      const shimmer = document.getElementById('glassShimmerPath');
      if (shimmer) shimmer.style.transform = '';
    }
  }
  requestAnimationFrame(animateBottleTilt);
}
requestAnimationFrame(animateBottleTilt);

// Automated slow breathing specular shimmer for the product detail bottle (cinematic studio effect)
let prodShimmerTime = 0;
function animateProductShimmer() {
  prodShimmerTime += 0.012;
  const prodShimmerX = Math.sin(prodShimmerTime) * 35;
  const prodShimmer = document.getElementById('productGlassShimmerPath');
  if (prodShimmer) {
    prodShimmer.style.transform = `translateX(${prodShimmerX}px)`;
  }
  requestAnimationFrame(animateProductShimmer);
}
requestAnimationFrame(animateProductShimmer);


// ==========================================
// 4. PHYSICS PARTICLES SPLASH & SHAKE PHYSICS
// ==========================================
hoverZone.addEventListener('click', () => {
  if (isBottleAnimating) return;
  triggerShakeAndSplash();
});

function triggerShakeAndSplash() {
  isBottleAnimating = true;
  document.getElementById('hoverHint').style.opacity = 0;
  
  // Remove floating class temporarily
  bottleScene.classList.remove('bottle-float');
  bottleScene.style.transform = '';
  
  // Trigger drop animation
  bottleScene.classList.add('falling');

  // Generate customized color splash particles!
  const container = document.getElementById('splashParticles');
  container.innerHTML = '';
  
  const colors = FLAVOR_DATABASE[activeFlavor].splashColors;
  const totalParticles = 36;
  
  for (let i = 0; i < totalParticles; i++) {
    const el = document.createElement('div');
    el.className = 'sp';
    
    const angle = (i / totalParticles) * 360 + (Math.random() - 0.5) * 30;
    const distance = 90 + Math.random() * 180;
    const rad = angle * Math.PI / 180;
    
    const tx = Math.cos(rad) * distance;
    const ty = Math.sin(rad) * distance * 0.5 - 25; // elliptical squashing
    
    const sz = 6 + Math.random() * 18;
    const dur = (0.5 + Math.random() * 0.65).toFixed(2);
    const delay = (0.5 + Math.random() * 0.25).toFixed(2);
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    el.style.cssText = `
      width: ${sz}px;
      height: ${sz * 1.35}px;
      left: calc(50% - ${sz / 2}px);
      top: calc(52% - ${sz / 2}px);
      background: ${color};
      --dur: ${dur}s;
      --delay: ${delay}s;
      --end-pos: translate(${tx}px, ${ty}px) scale(0.05) rotate(${angle * 1.5}deg);
    `;
    container.appendChild(el);
  }

  // Restore idle float state after drop timeline (1350ms)
  setTimeout(() => {
    bottleScene.classList.remove('falling');
    container.innerHTML = '';
    bottleScene.classList.add('bottle-float');
    document.getElementById('hoverHint').style.opacity = 1;
    isBottleAnimating = false;
    currentX = 0;
    currentY = 0;
  }, 1360);
}


// ==========================================
// 5. GLASSMORPHIC CART DRAWER & PERSISTENCE
// ==========================================
let cart = [];

function loadCart() {
  const saved = localStorage.getItem('raw_burst_cart');
  if (saved) {
    try {
      cart = JSON.parse(saved);
      updateCartUI();
    } catch(e) {
      cart = [];
    }
  }
}

function saveCart() {
  localStorage.setItem('raw_burst_cart', JSON.stringify(cart));
  updateCartUI();
}

function updateCartUI() {
  const listContainer = document.getElementById('cartItemsList');
  const countBadge = document.getElementById('cartCountBadge');
  const subtotalLabel = document.getElementById('cartSubtotal');
  const checkoutBtn = document.getElementById('cartCheckout');
  const deliveryLabel = document.getElementById('cartDelivery');
  const deliveryMsg = document.getElementById('deliveryMsg');
  
  // Total quantity count
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  countBadge.textContent = totalItems;
  
  if (totalItems > 0) {
    countBadge.style.transform = 'scale(1.2)';
    setTimeout(() => countBadge.style.transform = 'scale(1)', 200);
  }

  if (cart.length === 0) {
    listContainer.innerHTML = '<div class="cart-empty-message">Your cart is empty. Add a cold pressed burst!</div>';
    subtotalLabel.textContent = 'Rs. 0';
    checkoutBtn.disabled = true;
    deliveryLabel.textContent = 'Free';
    deliveryMsg.style.display = 'none';
    return;
  }

  checkoutBtn.disabled = false;
  
  // Populates elements
  listContainer.innerHTML = '';
  let subtotal = 0;
  
  cart.forEach(item => {
    const flavor = FLAVOR_DATABASE[item.flavor];
    const itemTotal = flavor.price * item.quantity;
    subtotal += itemTotal;
    
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.innerHTML = `
      <div class="cart-item-visual">
        <svg width="35" height="70" viewBox="0 0 220 520">
          <rect x="82" y="5" width="56" height="22" rx="6" fill="#222"/>
          <path d="M58 100 L162 100 L162 430 Q162 455 110 457 Q58 455 58 430 Z" fill="${flavor.primaryColor}"/>
          <circle cx="110" cy="210" r="46" fill="#111"/>
          <text x="110" y="210" text-anchor="middle" font-family="'Arial Black'" font-size="20" fill="white" font-weight="900">RAW</text>
        </svg>
      </div>
      <div class="cart-item-details">
        <div class="cart-item-name">${flavor.labelBrand1} ${flavor.labelBrand2}</div>
        <div class="cart-item-price">Rs. ${flavor.price}</div>
        <div class="cart-item-qty-selector">
          <button class="qty-btn minus" data-flavor="${item.flavor}">-</button>
          <span class="qty-val">${item.quantity}</span>
          <button class="qty-btn plus" data-flavor="${item.flavor}">+</button>
        </div>
      </div>
      <button class="cart-item-remove-btn" data-flavor="${item.flavor}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
      </button>
    `;
    listContainer.appendChild(cartItem);
  });

  subtotalLabel.textContent = `Rs. ${subtotal.toLocaleString()}`;

  // Shipping logic
  if (subtotal >= 1000) {
    deliveryLabel.textContent = 'FREE';
    deliveryMsg.textContent = '🎉 Congratulations! You qualify for FREE delivery!';
    deliveryMsg.style.borderColor = 'rgba(76, 175, 80, 0.3)';
    deliveryMsg.style.backgroundColor = 'rgba(76, 175, 80, 0.05)';
    deliveryMsg.style.color = '#81C784';
  } else {
    const diff = 1000 - subtotal;
    deliveryLabel.textContent = 'Rs. 150';
    deliveryMsg.textContent = `Add Rs. ${diff} more for FREE delivery!`;
    deliveryMsg.style.borderColor = 'rgba(255, 149, 0, 0.15)';
    deliveryMsg.style.backgroundColor = 'rgba(255, 149, 0, 0.05)';
    deliveryMsg.style.color = 'var(--theme-primary)';
  }
  deliveryMsg.style.display = 'block';

  // Attach dynamic quantity event listeners
  listContainer.querySelectorAll('.qty-btn.plus').forEach(btn => {
    btn.addEventListener('click', () => {
      adjustQuantity(btn.dataset.flavor, 1);
    });
  });

  listContainer.querySelectorAll('.qty-btn.minus').forEach(btn => {
    btn.addEventListener('click', () => {
      adjustQuantity(btn.dataset.flavor, -1);
    });
  });

  listContainer.querySelectorAll('.cart-item-remove-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      removeFromCart(btn.dataset.flavor);
    });
  });
}

function addToCart(flavorKey) {
  const existing = cart.find(item => item.flavor === flavorKey);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ flavor: flavorKey, quantity: 1 });
  }
  
  saveCart();
  showToast(`Added ${FLAVOR_DATABASE[flavorKey].labelBrand1} to cart!`);
  openCartDrawer();
}

function adjustQuantity(flavorKey, amount) {
  const item = cart.find(item => item.flavor === flavorKey);
  if (!item) return;
  
  item.quantity += amount;
  if (item.quantity <= 0) {
    removeFromCart(flavorKey);
  } else {
    saveCart();
  }
}

function removeFromCart(flavorKey) {
  cart = cart.filter(item => item.flavor !== flavorKey);
  saveCart();
  showToast('Item removed from cart.');
}

// Side-drawer slide toggles
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');

function openCartDrawer() {
  cartDrawer.classList.add('active');
  cartOverlay.classList.add('active');
}

function closeCartDrawer() {
  cartDrawer.classList.remove('active');
  cartOverlay.classList.remove('active');
}

document.getElementById('cartToggleBtn').addEventListener('click', openCartDrawer);
document.getElementById('cartClose').addEventListener('click', closeCartDrawer);
cartOverlay.addEventListener('click', closeCartDrawer);

// Shop add to cart triggers
document.getElementById('addToCartBtn').addEventListener('click', () => {
  addToCart(activeFlavor);
});
document.getElementById('heroOrderBtn').addEventListener('click', () => {
  addToCart(activeFlavor);
});


// ==========================================
// 6. CHECKOUT MODAL FORM & CONFETTI CELEBRATIONS
// ==========================================
const checkoutOverlay = document.getElementById('checkoutOverlay');
const checkoutClose = document.getElementById('checkoutClose');
const cartCheckout = document.getElementById('cartCheckout');
const checkoutTotalPayable = document.getElementById('checkoutTotalPayable');
const cMethod = document.getElementById('cMethod');
const cardDetailsForm = document.getElementById('cardDetailsForm');
const placeOrderBtn = document.getElementById('placeOrderBtn');

cartCheckout.addEventListener('click', () => {
  closeCartDrawer();
  
  // Calculate total payable
  let subtotal = cart.reduce((sum, item) => sum + (FLAVOR_DATABASE[item.flavor].price * item.quantity), 0);
  let total = subtotal >= 1000 ? subtotal : subtotal + 150;
  
  checkoutTotalPayable.textContent = `Rs. ${total.toLocaleString()}`;
  
  checkoutOverlay.classList.add('active');
});

checkoutClose.addEventListener('click', () => {
  checkoutOverlay.classList.remove('active');
});

// Toggle credit card input fields smoothly based on payment type
cMethod.addEventListener('change', (e) => {
  if (e.target.value === 'card') {
    cardDetailsForm.classList.add('visible');
    cardDetailsForm.querySelectorAll('input').forEach(i => i.required = true);
  } else {
    cardDetailsForm.classList.remove('visible');
    cardDetailsForm.querySelectorAll('input').forEach(i => i.required = false);
  }
});

// Confetti burst particles
function triggerConfettiBurst() {
  const body = document.body;
  const colors = ['#FFD700', '#FF9500', '#C0392B', '#4CAF50', '#00BCD4', '#E91E63', '#FFFFFF'];
  
  for (let i = 0; i < 100; i++) {
    const el = document.createElement('div');
    el.className = 'confetti';
    
    const left = Math.random() * 100;
    const size = 5 + Math.random() * 12;
    const dur = 1.8 + Math.random() * 2.2;
    const delay = Math.random() * 0.5;
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    el.style.cssText = `
      position: fixed;
      top: -20px;
      left: ${left}vw;
      width: ${size}px;
      height: ${size * 0.75}px;
      background: ${color};
      border-radius: 2px;
      z-index: 10000000;
      opacity: 0.95;
      transform: rotate(${Math.random() * 360}deg);
      pointer-events: none;
      animation: fallConfetti ${dur}s cubic-bezier(0.1, 0.8, 0.3, 1) ${delay}s forwards;
    `;
    
    body.appendChild(el);
    
    // Remove node after completion
    setTimeout(() => {
      el.remove();
    }, (dur + delay) * 1000);
  }
}

// Add CSS keyframe rule dynamically for falling confetti
const styleSheet = document.createElement("style");
styleSheet.innerText = `
  @keyframes fallConfetti {
    0% { transform: translateY(0) rotate(0deg); opacity: 1; }
    30% { transform: translateY(25vh) translateX(${(Math.random() - 0.5) * 80}px) rotate(180deg); }
    70% { opacity: 0.8; }
    100% { transform: translateY(105vh) translateX(${(Math.random() - 0.5) * 150}px) rotate(720deg); opacity: 0; }
  }
`;
document.head.appendChild(styleSheet);

// Form submission trigger
document.getElementById('checkoutForm').addEventListener('submit', (e) => {
  e.preventDefault();
  
  // Simulated processing state
  placeOrderBtn.disabled = true;
  placeOrderBtn.textContent = 'Processing fresh order...';
  
  setTimeout(() => {
    // Hide form, reset state, show success modal
    checkoutOverlay.classList.remove('active');
    document.getElementById('successOverlay').classList.add('active');
    
    // Trigger celebrations!
    triggerConfettiBurst();
    
    // Reset forms & cart
    document.getElementById('checkoutForm').reset();
    placeOrderBtn.disabled = false;
    placeOrderBtn.textContent = 'Confirm Purchase';
    cardDetailsForm.classList.remove('visible');
    
    cart = [];
    saveCart();
  }, 1600);
});

// Success close
document.getElementById('successDoneBtn').addEventListener('click', () => {
  document.getElementById('successOverlay').classList.remove('active');
});


// ==========================================
// 7. TOAST NOTIFICATION UTILITIES
// ==========================================
function showToast(message) {
  const container = document.getElementById('toast-container');
  
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <span class="toast-msg">${message}</span>
    <button class="toast-close">&times;</button>
  `;
  
  container.appendChild(toast);
  
  // Trigger animation next frame
  requestAnimationFrame(() => {
    toast.classList.add('show');
  });
  
  // Close handler
  toast.querySelector('.toast-close').addEventListener('click', () => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 500);
  });
  
  // Auto dismiss after 3.5 seconds
  setTimeout(() => {
    if (toast.parentNode) {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 500);
    }
  }, 3500);
}


// ==========================================
// 8. INTERACTIVE SCIENTIFIC PROCESS HOTSPOTS
// ==========================================
const hotspots = document.querySelectorAll('.schematic-hotspot');
const stepCards = document.querySelectorAll('.science-step-card');

function selectScienceStep(stepNum) {
  // Update Hotspots
  hotspots.forEach(spot => {
    if (spot.dataset.step == stepNum) {
      spot.classList.add('active');
    } else {
      spot.classList.remove('active');
    }
  });

  // Update Description Cards
  stepCards.forEach(card => {
    if (card.id === `scienceStep${stepNum}`) {
      card.classList.add('active');
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
      card.classList.remove('active');
    }
  });
}

hotspots.forEach(spot => {
  spot.addEventListener('click', () => {
    selectScienceStep(spot.dataset.step);
  });
});

stepCards.forEach((card, index) => {
  card.addEventListener('click', () => {
    selectScienceStep(index + 1);
  });
});


// ==========================================
// 9. CLIENT REVIEWS INTERACTIVE CAROUSEL
// ==========================================
const track = document.getElementById('reviewsTrack');
const prevBtn = document.getElementById('reviewPrev');
const nextBtn = document.getElementById('reviewNext');
let reviewIndex = 0;

function updateReviewSlider() {
  const cards = track.querySelectorAll('.review-card');
  const cardWidth = cards[0].getBoundingClientRect().width;
  const gap = parseInt(window.getComputedStyle(track).gap) || 40;
  
  // Move track
  const offset = reviewIndex * (cardWidth + gap);
  track.style.transform = `translateX(-${offset}px)`;
  
  // Disable navigation buttons on boundaries
  const showCount = window.innerWidth > 1100 ? 2 : 1;
  prevBtn.disabled = reviewIndex === 0;
  nextBtn.disabled = reviewIndex >= cards.length - showCount;
}

prevBtn.addEventListener('click', () => {
  if (reviewIndex > 0) {
    reviewIndex--;
    updateReviewSlider();
  }
});

nextBtn.addEventListener('click', () => {
  const showCount = window.innerWidth > 1100 ? 2 : 1;
  if (reviewIndex < track.querySelectorAll('.review-card').length - showCount) {
    reviewIndex++;
    updateReviewSlider();
  }
});

// Update slider bounds on resize
window.addEventListener('resize', () => {
  reviewIndex = 0;
  updateReviewSlider();
});


// ==========================================
// 10. SCROLL REVEAL & SYSTEM INITIALIZERS
// ==========================================

// Studio Ambient Bokeh Generator (Creates luxury advertisement light flares)
function generateStudioBokeh() {
  const container = document.getElementById('heroBokehContainer');
  if (!container) return;
  
  container.innerHTML = '';
  const totalBokeh = 10;
  
  for (let i = 0; i < totalBokeh; i++) {
    const el = document.createElement('div');
    el.className = 'bokeh-element';
    
    const sz = 120 + Math.random() * 150;
    const left = -10 + Math.random() * 120;
    const top = -10 + Math.random() * 120;
    const dur = 14 + Math.random() * 12;
    const delay = (Math.random() * -10).toFixed(2); // Negative delay to start mid-animation
    
    el.style.cssText = `
      width: ${sz}px;
      height: ${sz}px;
      left: ${left}%;
      top: ${top}%;
      animation-duration: ${dur}s;
      animation-delay: ${delay}s;
    `;
    container.appendChild(el);
  }
}

// Setup dripping condensation droplets sliding down the bottle
function setupDrippingDrops() {
  const heroDrops = document.querySelectorAll('#heroBottleSVG ellipse');
  if (heroDrops.length >= 7) {
    heroDrops[2].classList.add('dripping-drop');
    heroDrops[6].classList.add('dripping-drop-2');
  }
  const prodDrops = document.querySelectorAll('#productBottleSVG ellipse');
  if (prodDrops.length >= 7) {
    prodDrops[2].classList.add('dripping-drop');
    prodDrops[6].classList.add('dripping-drop-2');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Cart
  loadCart();

  // ==========================================
  // 11. HAMBURGER MOBILE NAVIGATION
  // ==========================================
  const menuToggle = document.getElementById('menuToggle');
  const mobileNavMenu = document.getElementById('mobileNavMenu');
  const mobileNavClose = document.getElementById('mobileNavClose');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link, .mobile-nav-cta');

  function openMobileNav() {
    mobileNavMenu.classList.add('active');
    menuToggle.classList.add('active');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden'; // Prevent background scroll
  }

  function closeMobileNav() {
    mobileNavMenu.classList.remove('active');
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileNavMenu.classList.contains('active');
      if (isOpen) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });
  }

  if (mobileNavClose) {
    mobileNavClose.addEventListener('click', closeMobileNav);
  }

  // Auto-close nav when any mobile link is clicked
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeMobileNav);
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNavMenu.classList.contains('active')) {
      closeMobileNav();
    }
  });
  
  // Custom Cinematic Cursor Movement
  const cursor = document.getElementById('cursor');
  const cursorRing = document.getElementById('cursor-ring');
  
  let cx = 0, cy = 0;
  let rx = 0, ry = 0;
  
  document.addEventListener('mousemove', e => {
    cx = e.clientX;
    cy = e.clientY;
    
    cursor.style.left = `${cx}px`;
    cursor.style.top = `${cy}px`;
  });
  
  // Smoothly lerp cursor ring (creates lag follow effect)
  function animateCursorRing() {
    rx += (cx - rx) * 0.15;
    ry += (cy - ry) * 0.15;
    
    cursorRing.style.left = `${rx}px`;
    cursorRing.style.top = `${ry}px`;
    
    requestAnimationFrame(animateCursorRing);
  }
  requestAnimationFrame(animateCursorRing);

  // General Hover Classes for interactive elements
  const interactives = 'a, button, .flavor-pill, .feat-card, .schematic-hotspot, .science-step-card, .review-card';
  document.querySelectorAll(interactives).forEach(item => {
    item.addEventListener('mouseenter', () => {
      document.body.classList.add('hovering-interactive');
    });
    item.addEventListener('mouseleave', () => {
      document.body.classList.remove('hovering-interactive');
    });
  });

  // Scroll Reveal Observer
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });
  
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // Initialize review navigation buttons state
  updateReviewSlider();
  
  // Generate high-end bokeh light container flares
  generateStudioBokeh();

  // Setup dripping drops animation
  setupDrippingDrops();

  // Pre-load SVG details for initial Mango flavor
  updateSVGBottles(FLAVOR_DATABASE.mango);
});
