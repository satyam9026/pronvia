      tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        display: ['Plus Jakarta Sans', 'sans-serif'],
                    },
                    colors: {
                        misaeBlue: '#0B4F6C',
                        misaeDarkBlue: '#083D56',
                        misaeTeal: '#0D9488',
                        misaeCyan: '#14B8A6',
                        misaeFooter: '#06283D',
                        misaeAmber: '#F97316',
                        misaeAmberLight: '#FB923C',
                        misaeIce: '#F4F9F9',
                    },
                    boxShadow: {
                        card: '0 18px 40px -8px rgba(11, 79, 108, 0.12)',
                        cardHover: '0 28px 55px -12px rgba(11, 79, 108, 0.24)',
                    }
                }
            }
        };

    // <!-- ==================== VANILLA JAVASCRIPT INTERACTIVITY ==================== -->
        document.addEventListener('DOMContentLoaded', () => {
            /* ---------------- 1. MOBILE MENU DRAWER ---------------- */
            const mobileMenuBtn = document.getElementById('mobile-menu-btn');
            const mobileMenu = document.getElementById('mobile-menu');
            const hamburgerIcon = document.getElementById('hamburger-icon');
            const closeIcon = document.getElementById('close-icon');

            mobileMenuBtn.addEventListener('click', () => {
                const isOpen = !mobileMenu.classList.contains('hidden');
                mobileMenu.classList.toggle('hidden');
                hamburgerIcon.classList.toggle('hidden', !isOpen);
                closeIcon.classList.toggle('hidden', isOpen);
                mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
            });

            document.querySelectorAll('.mobile-nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    mobileMenu.classList.add('hidden');
                    hamburgerIcon.classList.remove('hidden');
                    closeIcon.classList.add('hidden');
                });
            });

            /* ---------------- 2. HERO CAROUSEL (AUTOPLAY + TOUCH + BUTTONS) ---------------- */
            const slides = document.querySelectorAll('.hero-slide');
            const dots = document.querySelectorAll('.hero-dot');
            const heroSection = document.getElementById('home');
            let currentSlide = 0;
            let heroInterval = null;

            function showSlide(index) {
                currentSlide = (index + slides.length) % slides.length;
                slides.forEach((slide, i) => {
                    slide.classList.toggle('active', i === currentSlide);
                });
                dots.forEach((dot, i) => {
                    if (i === currentSlide) {
                        dot.classList.remove('w-2.5', 'bg-white/60');
                        dot.classList.add('w-8', 'bg-misaeAmber');
                    } else {
                        dot.classList.remove('w-8', 'bg-misaeAmber');
                        dot.classList.add('w-2.5', 'bg-white/60');
                    }
                });
            }

            function startHeroAutoplay() {
                stopHeroAutoplay();
                heroInterval = setInterval(() => showSlide(currentSlide + 1), 5000);
            }
            function stopHeroAutoplay() {
                if (heroInterval) clearInterval(heroInterval);
            }

            document.getElementById('hero-prev').addEventListener('click', () => {
                showSlide(currentSlide - 1);
                startHeroAutoplay();
            });
            document.getElementById('hero-next').addEventListener('click', () => {
                showSlide(currentSlide + 1);
                startHeroAutoplay();
            });
            dots.forEach(dot => {
                dot.addEventListener('click', () => {
                    showSlide(Number(dot.dataset.index));
                    startHeroAutoplay();
                });
            });

            heroSection.addEventListener('mouseenter', stopHeroAutoplay);
            heroSection.addEventListener('mouseleave', startHeroAutoplay);

            // Touch swipe support for Hero Slider
            let touchStartX = 0;
            heroSection.addEventListener('touchstart', e => {
                touchStartX = e.changedTouches[0].screenX;
            }, { passive: true });
            heroSection.addEventListener('touchend', e => {
                const diff = touchStartX - e.changedTouches[0].screenX;
                if (Math.abs(diff) > 45) {
                    showSlide(diff > 0 ? currentSlide + 1 : currentSlide - 1);
                    startHeroAutoplay();
                }
            }, { passive: true });

            startHeroAutoplay();

            /* ---------------- 3. SCROLL REVEAL & STICKY NAVBAR + SCROLL TOP ---------------- */
            const navbar = document.getElementById('navbar');
            const scrollTopBtn = document.getElementById('scroll-top-btn');

            window.addEventListener('scroll', () => {
                if (window.scrollY > 30) {
                    navbar.classList.add('shadow-md');
                } else {
                    navbar.classList.remove('shadow-md');
                }

                if (window.scrollY > 350) {
                    scrollTopBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-3');
                } else {
                    scrollTopBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-3');
                }
            }, { passive: true });

            scrollTopBtn.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });

            const revealObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        revealObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.14 });

            document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

            /* ---------------- 4. ANIMATED SCROLL-TRIGGERED COUNTERS ---------------- */
            const countersSection = document.getElementById('counters-section');
            const counterEls = document.querySelectorAll('.counter-value');
            let countersAnimated = false;

            function animateCounters() {
                counterEls.forEach(el => {
                    const target = Number(el.dataset.target);
                    const suffix = el.dataset.suffix || '';
                    const duration = 2000;
                    const startTime = performance.now();

                    function update(now) {
                        const elapsed = now - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        // Smooth easeOutQuart curve
                        const ease = 1 - Math.pow(1 - progress, 4);
                        const current = Math.floor(ease * target);
                        el.textContent = current + suffix;
                        if (progress < 1) {
                            requestAnimationFrame(update);
                        } else {
                            el.textContent = target + suffix;
                        }
                    }
                    requestAnimationFrame(update);
                });
            }

            const counterObserver = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting && !countersAnimated) {
                    countersAnimated = true;
                    animateCounters();
                }
            }, { threshold: 0.3 });
            counterObserver.observe(countersSection);

            /* ---------------- 5. THERAPY HORIZONTAL CAROUSEL ---------------- */
            const therapies = [
                {
                    num: '07',
                    title: 'Nutraceuticals',
                    icon: `<svg class="w-12 h-12 text-misaeAmber" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="11" y="16" width="26" height="12" rx="6" transform="rotate(-35 24 22)"/>
                  <line x1="20" y1="17" x2="28" y2="27"/>
                  <path d="M18 36c6 3 14 2 20-3" stroke-linecap="round"/>
                </svg>`
                },
                {
                    num: '08',
                    title: 'Pain Management',
                    icon: `<svg class="w-12 h-12 text-misaeAmber" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 8c-2 6-2 12 0 18s2 12 0 16" stroke-linecap="round"/>
                  <circle cx="22" cy="24" r="5" stroke-dasharray="3 2"/>
                  <path d="M31 19l4-3M32 24h5M31 29l4 3" stroke-linecap="round"/>
                </svg>`
                },
                {
                    num: '09',
                    title: 'Menopause',
                    icon: `<svg class="w-12 h-12 text-misaeAmber" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M16 14c-4 0-7 3-7 7s3 6 6 6m17-13c4 0 7 3 7 7s-3 6-6 6" stroke-linecap="round"/>
                  <path d="M17 15h14l-3 14c-.6 3-2.2 5-4 5s-3.4-2-4-5l-3-14z" stroke-linejoin="round"/>
                </svg>`
                },
                {
                    num: '01',
                    title: 'Antibiotics',
                    icon: `<svg class="w-12 h-12 text-misaeAmber" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="8" y="14" width="20" height="9" rx="4.5" transform="rotate(-35 18 18.5)"/>
                  <line x1="15" y1="15" x2="21" y2="22"/>
                  <rect x="20" y="25" width="20" height="9" rx="4.5" transform="rotate(-35 30 29.5)"/>
                  <line x1="27" y1="26" x2="33" y2="33"/>
                </svg>`
                },
                {
                    num: '02',
                    title: 'Antispasmodics',
                    icon: `<svg class="w-12 h-12 text-misaeAmber" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2">
                  <polygon points="24,14 33,19 33,29 24,34 15,29 15,19"/>
                  <line x1="24" y1="14" x2="24" y2="8"/>
                  <line x1="33" y1="19" x2="39" y2="15"/>
                  <line x1="15" y1="29" x2="9" y2="33"/>
                  <circle cx="24" cy="24" r="3"/>
                </svg>`
                },
                {
                    num: '03',
                    title: 'Gastroenterology',
                    icon: `<svg class="w-12 h-12 text-misaeAmber" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 10v6c0 3-8 4-8 12 0 6 5 10 12 10 6 0 11-4 11-11 0-5-4-9-9-9-3 0-4 2-6 2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>`
                }
            ];

            const therapyTrack = document.getElementById('therapy-track');
            // Render doubled list for smooth stepping
            const therapyList = [...therapies, ...therapies];
            therapyTrack.innerHTML = therapyList.map(item => `
        <div class="w-full sm:w-1/2 lg:w-1/4 flex-shrink-0 px-3">
          <div class="group relative bg-white rounded-2xl p-7 h-52 flex flex-col justify-between shadow-lg hover:-translate-y-2 transition-all duration-300 overflow-hidden border-b-4 border-b-transparent hover:border-b-misaeAmber">
            <!-- Subtle Dotted Matrix in Bottom-Right -->
            <div class="dot-matrix w-24 h-24 absolute right-3 bottom-3 opacity-80 pointer-events-none"></div>
            <div class="flex items-start justify-between">
              <div class="w-14 h-14 rounded-2xl bg-orange-50/80 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                ${item.icon}
              </div>
              <span class="font-display font-black text-4xl text-teal-100 select-none leading-none">${item.num}</span>
            </div>
            <h3 class="relative z-10 font-display font-bold text-lg text-slate-900 group-hover:text-misaeTeal transition-colors">
              ${item.title}
            </h3>
          </div>
        </div>
      `).join('');

            let therapyIndex = 0;
            let therapyTimer = null;

            function getTherapyVisibleCount() {
                if (window.innerWidth >= 1024) return 4;
                if (window.innerWidth >= 640) return 2;
                return 1;
            }

            function updateTherapyPosition(animate = true) {
                const visible = getTherapyVisibleCount();
                const stepPercent = 100 / visible;
                therapyTrack.style.transition = animate ? 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)' : 'none';
                therapyTrack.style.transform = `translateX(-${therapyIndex * stepPercent}%)`;
            }

            function nextTherapy() {
                therapyIndex++;
                updateTherapyPosition(true);
                if (therapyIndex >= therapies.length) {
                    setTimeout(() => {
                        therapyIndex = 0;
                        updateTherapyPosition(false);
                    }, 560);
                }
            }

            function prevTherapy() {
                if (therapyIndex <= 0) {
                    therapyIndex = therapies.length;
                    updateTherapyPosition(false);
                }
                requestAnimationFrame(() => {
                    therapyIndex--;
                    updateTherapyPosition(true);
                });
            }

            function startTherapyAuto() {
                clearInterval(therapyTimer);
                therapyTimer = setInterval(nextTherapy, 3500);
            }

            document.getElementById('therapy-next').addEventListener('click', () => { nextTherapy(); startTherapyAuto(); });
            document.getElementById('therapy-prev').addEventListener('click', () => { prevTherapy(); startTherapyAuto(); });
            window.addEventListener('resize', () => updateTherapyPosition(false));
            startTherapyAuto();

/* ---------------- 6. "OUR PRODUCTS" IMAGE SLIDER ---------------- */
const products = [
    {
        brand: 'PONFER',
        composition: 'Ferrous Bisglycinate, Folic Acid, Zinc Bisglycinate & Cyanocobalamin Tablets',
        pack: '10 x 15 Tablets',
        image: 'p1.jpeg'
    },
    {
        brand: 'JEOMEN',
        composition: 'L-Arginine, Taurine, Pinorox & Testofen Tablets',
        pack: '10 x 1 x 10 Tablets',
        image: 'p2.jpeg'
    },
    {
        brand: 'Poncal',
        composition: 'Calcium Aspartate & Vitamin D3 Tablets',
        pack: '10 x 10 Tablets',
        image: 'p3.jpeg'
    },
    {
        brand: 'Folyful',
        composition: 'L-Methylfolate Tablets',
        pack: '10 x 10 Tablets',
        image: 'p4.jpeg'
    },
];

const productTrack = document.getElementById('product-track');
const productList = [...products, ...products];

productTrack.innerHTML = productList.map((p, idx) => `
    <div class="w-full sm:w-1/2 lg:w-1/3 flex-shrink-0 px-3">
        <div data-prod-idx="${idx % products.length}" class="product-card group bg-misaeIce hover:bg-white rounded-2xl p-6 sm:p-7 border border-teal-100 hover:border-misaeTeal/40 shadow-sm hover:shadow-cardHover transition-all duration-300 cursor-pointer h-full flex flex-col justify-between">
            <!-- Product Image -->
            <div class="w-full h-56 rounded-xl bg-white p-4 flex items-center justify-center overflow-hidden mb-4 border border-teal-50">
                <img src="${p.image}"
                    onerror="this.onerror=null;this.src='https://placehold.co/400x260/e6f7f5/0B4F6C?text=${encodeURIComponent(p.brand)}';"
                    alt="${p.brand}"
                    class="max-h-full w-auto object-contain group-hover:scale-105 transition-transform duration-500" />
            </div>

            <!-- Product Caption -->
            <div class="text-center pt-1">
                <span class="inline-block text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-teal-50 border border-teal-100 text-misaeTeal mb-2">${p.brand}</span>
                <h3 class="text-sm font-semibold text-slate-800 line-clamp-2 leading-snug group-hover:text-misaeBlue transition-colors">
                    ${p.composition}
                </h3>
            </div>
        </div>
    </div>
`).join('');

let prodIndex = 0;
let prodTimer = null;

function getProdVisibleCount() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
}

function updateProdPosition(animate = true) {
    const visible = getProdVisibleCount();
    const stepPercent = 100 / visible;
    productTrack.style.transition = animate ? 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)' : 'none';
    productTrack.style.transform = `translateX(-${prodIndex * stepPercent}%)`;
}

function nextProd() {
    prodIndex++;
    updateProdPosition(true);
    if (prodIndex >= products.length) {
        setTimeout(() => {
            prodIndex = 0;
            updateProdPosition(false);
        }, 560);
    }
}

function prevProd() {
    if (prodIndex <= 0) {
        prodIndex = products.length;
        updateProdPosition(false);
    }
    requestAnimationFrame(() => {
        prodIndex--;
        updateProdPosition(true);
    });
}

function startProdAuto() {
    clearInterval(prodTimer);
    prodTimer = setInterval(nextProd, 4000);
}

document.getElementById('prod-next').addEventListener('click', () => { nextProd(); startProdAuto(); });
document.getElementById('prod-prev').addEventListener('click', () => { prevProd(); startProdAuto(); });
window.addEventListener('resize', () => updateProdPosition(false));
startProdAuto();

// Modal interaction for Product Cards & "More Products" button
const productModal = document.getElementById('product-modal');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');

document.getElementById('more-products-btn').addEventListener('click', (e) => {
    e.preventDefault();
    modalTitle.textContent = 'Complete Pharmaceutical Portfolio (50+ Formulations)';
    modalDesc.textContent = 'Pronvia Healthcare / Misae Life Sciences offers over 50+ high-efficacy formulations including BEP-20 L, 40joy, AB9, Mobiral, Hueso, SAFheal, and Nitbest manufactured in state-of-the-art WHO-GMP certified facilities.';
    productModal.classList.remove('hidden');
    productModal.classList.add('flex');
});

document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', () => {
        const item = products[Number(card.dataset.prodIdx)];
        modalTitle.textContent = `${item.brand} — ${item.pack}`;
        modalDesc.textContent = `${item.composition}. Formulated by Pronvia Healthcare Pvt. Ltd. adhering to strict quality, safety, and efficacy standards.`;
        productModal.classList.remove('hidden');
        productModal.classList.add('flex');
    });
});

document.getElementById('close-modal-btn').addEventListener('click', () => {
    productModal.classList.add('hidden');
    productModal.classList.remove('flex');
});
document.getElementById('modal-enquire-btn').addEventListener('click', () => {
    productModal.classList.add('hidden');
    productModal.classList.remove('flex');
});
productModal.addEventListener('click', (e) => {
    if (e.target === productModal) {
        productModal.classList.add('hidden');
        productModal.classList.remove('flex');
    }
});

            /* ---------------- 7. TESTIMONIALS INTERACTIVE SWITCHER ---------------- */
            const testimonialsData = [
                {
                    quote: 'Misae offers the most effective, valued medicines at the best price.',
                    author: 'Kevin',
                    role: 'DISTRIBUTOR',
                    img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=85'
                },
                {
                    quote: 'Their commitment to elderly care awareness and consistent product quality makes Misae Life Sciences a trusted partner for our clinics.',
                    author: 'Dr. Rajesh Sharma',
                    role: 'SENIOR PHYSICIAN',
                    img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=85'
                },
                {
                    quote: 'Timely supply chain, transparent ethical practices, and strong therapeutic outcomes across Nutraceuticals and Pain Management.',
                    author: 'Anil Mehta',
                    role: 'STOCKIST PARTNER',
                    img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=85'
                }
            ];

            const testiQuote = document.getElementById('testi-quote');
            const testiAuthor = document.getElementById('testi-author');
            const testiRole = document.getElementById('testi-role');
            const testiMainImg = document.getElementById('testi-main-img');
            const testiDots = document.querySelectorAll('.testi-dot');

            function setTestimonial(index) {
                const data = testimonialsData[index];
                testiQuote.style.opacity = '0';
                testiMainImg.style.opacity = '0.35';

                setTimeout(() => {
                    testiQuote.textContent = data.quote;
                    testiAuthor.textContent = data.author;
                    testiRole.textContent = data.role;
                    testiMainImg.src = data.img;
                    testiQuote.style.opacity = '1';
                    testiMainImg.style.opacity = '1';
                }, 180);

                testiDots.forEach((dot, i) => {
                    dot.classList.toggle('bg-misaeTeal', i === index);
                    dot.classList.toggle('scale-125', i === index);
                    dot.classList.toggle('bg-slate-300', i !== index);
                });
            }

            testiDots.forEach(dot => {
                dot.addEventListener('click', () => setTestimonial(Number(dot.dataset.index)));
            });
            document.querySelectorAll('.testi-avatar').forEach(btn => {
                btn.addEventListener('click', () => setTestimonial(Number(btn.dataset.testi)));
            });
        });