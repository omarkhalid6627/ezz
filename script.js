/* =========================================================
   أيادي مصرية – Egyptian Hands
   Main JavaScript v1.0
   ========================================================= */

'use strict';

// ============================================================
// PRODUCTS DATABASE (20+ items)
// ============================================================
const products = [
  {
    id: 1,
    name: 'إبريق فخار قنا',
    price: 350,
    category: 'فخار',
    emoji: '🏺',
    color: '#C4875A',
    origin: 'قنا، صعيد مصر',
    description: 'إبريق فخار أصيل مصنوع يدوياً من طين النيل في قنا، محروق بالحطب وملوّن بألوان طبيعية.',
    story: 'في مدينة قنا العريقة، ورث الحرفي أبو الفرج هذه الصنعة عن جده وجد جده. كل إبريق يأخذ ثلاثة أيام من الحفر والتشكيل والحرق، ليخرج بصوت "الطرطقة" الذي يدل على الجودة الحقيقية.'
  },
  {
    id: 2,
    name: 'سجادة نوبية ملونة',
    price: 980,
    category: 'سجاجيد',
    emoji: '🎨',
    color: '#7B3F8C',
    origin: 'أسوان، النوبة',
    description: 'سجادة نوبية مصنوعة يدوياً بألوان النوبة الزاهية من أصفر وأحمر وأزرق وأسود.',
    story: 'النساء النوبيات في أسوان يبدأن النسج وهن صغيرات، ويُعلّمن بناتهن كما عُلّمن. كل خيط في هذه السجادة يحكي قصة حب مع النيل والصحراء والنخل والألوان.'
  },
  {
    id: 3,
    name: 'تطريز سيناوي يدوي',
    price: 650,
    category: 'تطريز',
    emoji: '🧵',
    color: '#2E4A7A',
    origin: 'سيناء الجنوبية',
    description: 'قطعة تطريز سيناوي خالص بخيوط حرير ملونة على قماش أسود، نقش هندسي أصيل.',
    story: 'المرأة السيناوية تُطرز حياتها: تطرز ملابسها وملابس أولادها وتطرز الهدايا للعرسان. كل نقشة في التطريز السيناوي لها معنى: المثلث يعني الجبل، والنجمة تعني الهداية في الصحراء.'
  },
  {
    id: 4,
    name: 'جلابية صعيدي فلاحي',
    price: 420,
    category: 'جلاليب',
    emoji: '👘',
    color: '#6B8C42',
    origin: 'سوهاج، الصعيد',
    description: 'جلابية صعيدية من قماش القطن الطبيعي مع تطريز يدوي على الصدر والأكمام.',
    story: 'الجلابية الصعيدية ليست مجرد ملبس، بل هي هوية. الحرفية أم محمد في سوهاج تخيط كل جلابية بيدها خيطاً خيطاً، وتضع في كل غرزة دعوة لمن يرتديها.'
  },
  {
    id: 5,
    name: 'صينية نحاس مشغولة',
    price: 780,
    category: 'نحاس',
    emoji: '🔱',
    color: '#B87333',
    origin: 'القاهرة الفاطمية',
    description: 'صينية نحاس خالص مشغولة يدوياً بالأزميل، نقش إسلامي هندسي دقيق.',
    story: 'في أحياء القاهرة الفاطمية العتيقة، يُسمع صوت الطرق على النحاس منذ الفجر. الأستاذ عبد الرحمن ورث هذه الحرفة عن أبيه، وكل صينية تأخذ منه أسبوعاً كاملاً من العمل الدقيق.'
  },
  {
    id: 6,
    name: 'خيامية زخرفية كبيرة',
    price: 1200,
    category: 'خيامية',
    emoji: '🪡',
    color: '#8B4513',
    origin: 'شارع الخيامية، القاهرة',
    description: 'لوحة خيامية ملونة بزخارف فرعونية وإسلامية، مشغولة يدوياً بتقنية التطبيق.',
    story: 'الخيامية فن مصري عمره أكثر من ألف سنة، بدأ في خيام الحجاج والأمراء. اليوم في شارع الخيامية، يجلس الحرفيون ويخيطون نفس النقوش التي خيطها أجدادهم، كأن الزمن لم يمر.'
  },
  {
    id: 7,
    name: 'حقيبة جلد بدوي',
    price: 550,
    category: 'جلود',
    emoji: '👜',
    color: '#8B6347',
    origin: 'سيناء الشمالية',
    description: 'حقيبة من الجلد الطبيعي مع تطريز بدوي أصيل وحلقات نحاس.',
    story: 'الجلد في سيناء يُدبغ بالطرق التقليدية القديمة باستخدام قشر الرمان والعفص. الحرفي أبو سليمان يصنع كل حقيبة بالإبرة والخيط، ويتركها تجف في هواء الصحراء.'
  },
  {
    id: 8,
    name: 'سلة خوص نوبية',
    price: 280,
    category: 'سلال',
    emoji: '🧺',
    color: '#DAA520',
    origin: 'أسوان، النوبة',
    description: 'سلة من سعف النخل مصبوغ بألوان طبيعية، نسج نوبي تقليدي للحفظ والزينة.',
    story: 'نخل النوبة يُعطي كل شيء: التمر للأكل، والسعف للنسج. النساء يجلسن في البيوت النوبية الملونة وينسجن السلال والمراوح والحصائر، وكل قطعة فيها قصة وفيها ألوان فرح.'
  },
  {
    id: 9,
    name: 'يافطة بمثل شعبي',
    price: 180,
    category: 'يافطات',
    emoji: '🪧',
    color: '#C2856A',
    origin: 'الفيوم',
    description: 'يافطة خشبية مرسومة ومكتوب عليها مثل شعبي مصري أصيل بالخط العربي.',
    story: 'الأمثال الشعبية المصرية هي حكمة الأجداد مختصرة في جملة. الحرفي عم سعيد في الفيوم يرسم كل يافطة بيده، يختار المثل ويكتبه بالخط الديواني ويزينه بزخارف شعبية.'
  },
  {
    id: 10,
    name: 'كليم يدوي فلاحي',
    price: 1500,
    category: 'سجاجيد',
    emoji: '🎨',
    color: '#8B2500',
    origin: 'الفيوم، مصر',
    description: 'كليم يدوي منسوج على نول تقليدي بخيوط صوف مصبوغة بأصباغ طبيعية.',
    story: 'الكليم المصري يختلف عن أي كليم آخر في العالم برسوماته التي تحكي قصص الريف: النيل والبقرة والزرع والنخل. كل بيت ريفي كان فيه نول، وكل بنت كانت تنسج كليمها قبل الجواز.'
  },
  {
    id: 11,
    name: 'تمثال فخار نوبي',
    price: 320,
    category: 'فخار',
    emoji: '🗿',
    color: '#CD853F',
    origin: 'أسوان',
    description: 'تمثال فخاري يمثل امرأة نوبية بالأزياء التقليدية، مصنوع ومحروق يدوياً.',
    story: 'المرأة النوبية كانت وستظل رمز القوة والجمال. الحرفي في أسوان يُجسّدها في الفخار بتفاصيل دقيقة: الذهب في الأذنين، والثوب الملون، والابتسامة الأبدية.'
  },
  {
    id: 12,
    name: 'جلابية بدوية سيناوية',
    price: 480,
    category: 'جلاليب',
    emoji: '👘',
    color: '#1B4D6B',
    origin: 'سيناء',
    description: 'جلابية بدوية من الكتان الطبيعي مع تطريز سيناوي أصيل بالأزرق والذهبي.',
    story: 'البدوي في سيناء يفتخر بملبسه. الجلابية البدوية ليست مجرد ثوب، بل هي درع من الشمس ودفء من البرد ورمز للكرامة والأصالة في صحراء سيناء الشاسعة.'
  },
  {
    id: 13,
    name: 'طقم قهوة نحاس',
    price: 950,
    category: 'نحاس',
    emoji: '☕',
    color: '#A0522D',
    origin: 'القاهرة',
    description: 'طقم قهوة من النحاس الأصفر يتضمن دلة وثلاث فناجين مع صينية مشغولة.',
    story: 'القهوة في مصر ليست مشروباً فقط، بل هي طقس للضيافة والحكي. طقم النحاس الأصيل يجعل كل فنجان قهوة حفلاً، وكل ضيف يشعر بأنه زار قصراً من زمن المماليك.'
  },
  {
    id: 14,
    name: 'مفرش خيامية صغير',
    price: 380,
    category: 'خيامية',
    emoji: '🪡',
    color: '#8B0000',
    origin: 'القاهرة',
    description: 'مفرش خيامية لطاولة القهوة، مشغول يدوياً بزخارف نجمية ملونة.',
    story: 'الخيامية كانت تُزيّن خيام الأفراح والمآتم والاحتفالات في مصر القديمة. اليوم تدخل البيوت الحديثة لتُعيد الروح المصرية الأصيلة إلى كل ركن وزاوية.'
  },
  {
    id: 15,
    name: 'ثعلب محنط ديكوري',
    price: 850,
    category: 'حيوانات محنطة',
    emoji: '🦊',
    color: '#B5651D',
    origin: 'مصر',
    description: 'ثعلب محنط بطريقة تقليدية ومعروض في وضعية طبيعية جميلة، قطعة ديكور فريدة.',
    story: 'التحنيط في مصر حضارة تمتد لآلاف السنين. حرفيو التحنيط يتعاملون مع كل حيوان باحترام وحرفية عالية، ليبقى في أجمل صورة طبيعية ويُزين البيوت والمكاتب.'
  },
  {
    id: 16,
    name: 'نسر محنط ملكي',
    price: 1200,
    category: 'حيوانات محنطة',
    emoji: '🦅',
    color: '#4A3728',
    origin: 'مصر',
    description: 'نسر محنط بجناحين مفرودين في وضعية الطيران، رمز للحرية والقوة.',
    story: 'النسر كان رمز الملوك في مصر القديمة. امتلاك نسر محنط في بيتك يجلب روح الأجداد الفراعنة وحكمتهم. كل ريشة في مكانها الطبيعي تحكي عن إتقان الحرفي المصري.'
  },
  {
    id: 17,
    name: 'يافطة "العين بصيرة"',
    price: 220,
    category: 'يافطات',
    emoji: '👁',
    color: '#4682B4',
    origin: 'القاهرة',
    description: 'يافطة خشبية مع نص "العين بصيرة واليد قصيرة" مع رسم عين الحسد التقليدي.',
    story: 'عين الحسد في التراث المصري الشعبي لها قصة طويلة من الحماية والبركة. هذه اليافطة مزيج بين الحكمة الشعبية والفن الأصيل، مناسبة للبيت والمكتب والهدايا.'
  },
  {
    id: 18,
    name: 'طبق فخار ملوّن',
    price: 260,
    category: 'فخار',
    emoji: '🍽',
    color: '#E07030',
    origin: 'الفيوم',
    description: 'طبق فخار مصنوع يدوياً ومُزخرف بأنماط هندسية ملونة بأصباغ طبيعية.',
    story: 'في الفيوم القديمة اشتهر صنع الفخار منذ عهد الفراعنة. الحرفيات يأخذن الطين من ضفاف بحيرة قارون ويشكّلن منه تحفاً تنقل ذكرى هذه الأرض المباركة.'
  },
  {
    id: 19,
    name: 'حزام جلد مزخرف',
    price: 290,
    category: 'جلود',
    emoji: '⚜️',
    color: '#6B3E1E',
    origin: 'سيناء',
    description: 'حزام من الجلد الطبيعي مع نقوش محفورة وأبزيم نحاسي مصنوع يدوياً.',
    story: 'الجلد السيناوي الأصيل يُعرف بصلابته ومتانته الطبيعية. الحرفي يحفر النقوش بالإزميل على الجلد الطري، ثم يُصلبه بالطريقة البدوية التقليدية ليدوم لسنوات طويلة.'
  },
  {
    id: 20,
    name: 'مبخرة فخار نوبي',
    price: 195,
    category: 'فخار',
    emoji: '🕯',
    color: '#8B4513',
    origin: 'أسوان',
    description: 'مبخرة فخار نوبية أصيلة للبخور والعود، مزخرفة بالألوان النوبية الزاهية.',
    story: 'البخور في النوبة له روح خاصة. المبخرة النوبية صغيرة الحجم وكبيرة الأثر، تملأ البيت بعطر العود والبخور وتذكرك بليالي النيل الدافئة وأصوات الطبول النوبية.'
  },
  {
    id: 21,
    name: 'سجادة كليم سيناوية',
    price: 1350,
    category: 'سجاجيد',
    emoji: '🎨',
    color: '#C25E2A',
    origin: 'سيناء',
    description: 'سجادة كليم منسوجة يدوياً بخيوط صوف طبيعي مع نقوش بدوية أصيلة.',
    story: 'البدويات في سيناء ينسجن الكليم على نفس النول الخشبي الذي استخدمته أمهاتهن. كل نقش فيه رمز: هلال وأحجار كريمة وخطوط الصحراء والقوافل المسافرة.'
  },
  {
    id: 22,
    name: 'ذئب محنط ديكوري',
    price: 950,
    category: 'حيوانات محنطة',
    emoji: '🐺',
    color: '#708090',
    origin: 'مصر',
    description: 'ذئب محنط في وضعية تأمل هادئة، قطعة استثنائية للمكاتب والمكتبات.',
    story: 'الذئب في الموروث المصري والعربي يرمز للذكاء والحكمة والشجاعة. حرفيو التحنيط المصريون يحفظون جمال هذا الحيوان بشكل يُبهر الناظر ويُروّع العارف.'
  }
];

// ============================================================
// CART SYSTEM
// ============================================================

/** Get cart from LocalStorage */
function getCart() {
  try {
    return JSON.parse(localStorage.getItem('ayadi_cart')) || [];
  } catch {
    return [];
  }
}

/** Save cart to LocalStorage */
function saveCart(cart) {
  localStorage.setItem('ayadi_cart', JSON.stringify(cart));
}

/** Add product to cart */
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  let cart = getCart();
  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      category: product.category,
      emoji: product.emoji,
      color: product.color,
      qty: 1
    });
  }

  saveCart(cart);
  updateCartCount();
  showCartToast(product.name);
  animateCartIcon();
}

/** Update cart item count badge */
function updateCartCount() {
  const cart = getCart();
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('#cartCount').forEach(el => {
    el.textContent = total;
    el.style.display = total === 0 ? 'none' : '';
  });
}

/** Animate cart icon bump */
function animateCartIcon() {
  const icons = document.querySelectorAll('.cart-icon');
  icons.forEach(icon => {
    icon.classList.remove('bump');
    void icon.offsetWidth; // reflow
    icon.classList.add('bump');
    setTimeout(() => icon.classList.remove('bump'), 500);
  });
}

/** Toast notification */
function showCartToast(name) {
  // Remove existing toast
  const existing = document.getElementById('cartToast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'cartToast';
  toast.innerHTML = `<span>✅</span> <span>أُضيف "${name}" للسلة</span>`;
  toast.style.cssText = `
    position: fixed; bottom: 2rem; inset-inline-end: 2rem; z-index: 9999;
    background: var(--brown-dark); color: var(--sand);
    padding: .85rem 1.5rem; border-radius: 999px;
    box-shadow: 0 8px 24px rgba(0,0,0,.25);
    display: flex; align-items: center; gap: .6rem;
    font-family: var(--font-body); font-size: .92rem; font-weight: 500;
    animation: slideInToast .4s ease forwards;
  `;

  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideInToast {
      from { transform: translateY(2rem); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    @keyframes slideOutToast {
      from { transform: translateY(0); opacity: 1; }
      to { transform: translateY(2rem); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'slideOutToast .4s ease forwards';
    setTimeout(() => toast.remove(), 400);
  }, 2500);
}

// ============================================================
// SCROLL ANIMATIONS
// ============================================================
function initScrollAnimations() {
  const els = document.querySelectorAll('[data-scroll]');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
}

// ============================================================
// NAVBAR SCROLL EFFECT
// ============================================================
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });
}

// ============================================================
// HAMBURGER MENU
// ============================================================
function initHamburger() {
  const btn = document.getElementById('hamburger');
  const links = document.getElementById('navLinks');
  if (!btn || !links) return;

  btn.addEventListener('click', () => {
    btn.classList.toggle('open');
    links.classList.toggle('open');
  });

  // Close on link click
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      btn.classList.remove('open');
      links.classList.remove('open');
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!btn.contains(e.target) && !links.contains(e.target)) {
      btn.classList.remove('open');
      links.classList.remove('open');
    }
  });
}

// ============================================================
// DARK MODE
// ============================================================
function initDarkMode() {
  const toggle = document.getElementById('darkModeToggle');
  if (!toggle) return;

  const saved = localStorage.getItem('ayadi_dark');
  if (saved === 'true') {
    document.body.classList.add('dark');
    toggle.textContent = '☀️';
  }

  toggle.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark');
    toggle.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('ayadi_dark', isDark);
  });
}

// ============================================================
// LOADER
// ============================================================
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;

  function hideLoader() {
    loader.classList.add('hidden');
    // Make sure body is scrollable after loader hides
    document.body.style.overflow = '';
  }

  // Strategy 1: hide 2s after DOMContentLoaded (already fired by now)
  setTimeout(hideLoader, 2000);

  // Strategy 2: also hide on window load (whichever comes last wins – safe)
  window.addEventListener('load', () => {
    setTimeout(hideLoader, 500);
  });

  // Strategy 3: hard fallback – never stay stuck beyond 3.5s
  setTimeout(hideLoader, 3500);
}


// ============================================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ============================================================
// INITIALISE ON DOM READY
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initNavbar();
  initHamburger();
  initDarkMode();
  initScrollAnimations();
  initSmoothScroll();
  updateCartCount();

  // Add margin-top to body for fixed navbar
  document.body.style.paddingTop = '65px';
});
