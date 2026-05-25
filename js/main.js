// --- CART LOGIC ---
let cart = JSON.parse(localStorage.getItem('lumiere_cart')) || [];

function saveCart() {
    localStorage.setItem('lumiere_cart', JSON.stringify(cart));
    updateCartUI();
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if(product) {
        cart.push(product);
        saveCart();
        if(!document.getElementById('cart-drawer').classList.contains('active')) {
            toggleCart();
        }
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
}

function updateCartUI() {
    const countEl = document.getElementById('cart-count');
    if (countEl) countEl.innerText = cart.length;
    
    const cartItemsEl = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');
    
    if (!cartItemsEl) return;

    if (cart.length === 0) {
        cartItemsEl.innerHTML = `
            <div style="height: 100%; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; opacity: 0.5;">
                <i data-lucide="shopping-bag" style="width: 48px; height: 48px; margin-bottom: 1rem;"></i>
                <p class="uppercase-track-sm">Your cart is empty.</p>
                <button class="btn-secondary" style="margin-top: 1rem; padding: 0.75rem 1.5rem;" onclick="toggleCart(); window.location.href='shop.html';">Shop Now</button>
            </div>`;
        if (totalEl) totalEl.innerText = '$0.00';
    } else {
        let html = '';
        let total = 0;
        cart.forEach((item, index) => {
            total += item.price;
            html += `
                <div class="cart-item-row">
                    <img src="${item.img1}" class="cart-item-img">
                    <div class="cart-item-details">
                        <div>
                            <div class="cart-item-header">
                                <h4 class="font-serif">${item.name}</h4>
                                <button onclick="removeFromCart(${index})" style="color: var(--c-text-light);"><i data-lucide="trash-2" style="width: 16px; height: 16px;"></i></button>
                            </div>
                            <p class="uppercase-track-sm text-light" style="font-size: 10px; margin-top: 4px;">${item.category}</p>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <div class="qty-controls">
                                <button>-</button>
                                <span>1</span>
                                <button>+</button>
                            </div>
                            <span style="font-weight: 300;">$${item.price.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            `;
        });
        cartItemsEl.innerHTML = html;
        if (totalEl) totalEl.innerText = `$${total.toFixed(2)}`;
    }
    lucide.createIcons();
}

// --- UI TOGGLES ---
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const overlay = document.getElementById('overlay');
    menu.classList.toggle('active');
    
    if(menu.classList.contains('active')) {
        overlay.classList.add('active');
    } else if (!document.getElementById('cart-drawer').classList.contains('active') && !document.getElementById('search-drawer').classList.contains('active')) {
        overlay.classList.remove('active');
    }
}

function toggleSearch() {
    const drawer = document.getElementById('search-drawer');
    const overlay = document.getElementById('overlay');
    drawer.classList.toggle('active');
    
    if(drawer.classList.contains('active')) {
        overlay.classList.add('active');
        setTimeout(() => document.getElementById('search-input').focus(), 500);
    } else if (!document.getElementById('mobile-menu').classList.contains('active') && !document.getElementById('cart-drawer').classList.contains('active')) {
        overlay.classList.remove('active');
    }
}

function toggleCart() {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('overlay');
    drawer.classList.toggle('active');
    
    if(drawer.classList.contains('active')) {
        overlay.classList.add('active');
    } else if (!document.getElementById('mobile-menu').classList.contains('active') && !document.getElementById('search-drawer').classList.contains('active') && !document.getElementById('filter-drawer')?.classList.contains('active')) {
        overlay.classList.remove('active');
    }
}

function toggleFilters() {
    const drawer = document.getElementById('filter-drawer');
    const overlay = document.getElementById('overlay');
    if (!drawer) return;
    drawer.classList.toggle('active');
    
    if(drawer.classList.contains('active')) {
        overlay.classList.add('active');
    } else if (!document.getElementById('mobile-menu').classList.contains('active') && !document.getElementById('cart-drawer').classList.contains('active') && !document.getElementById('search-drawer').classList.contains('active')) {
        overlay.classList.remove('active');
    }
}

function closeAllDrawers() {
    document.getElementById('mobile-menu').classList.remove('active');
    document.getElementById('cart-drawer').classList.remove('active');
    document.getElementById('search-drawer').classList.remove('active');
    const filterDrawer = document.getElementById('filter-drawer');
    if (filterDrawer) filterDrawer.classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
}

function toggleAccordion(el) {
    el.classList.toggle('active');
    const plus = el.querySelector('.plus-icon');
    const minus = el.querySelector('.minus-icon');
    if (!plus || !minus) return;
    
    if(el.classList.contains('active')) {
        plus.style.display = 'none';
        minus.style.display = 'block';
    } else {
        plus.style.display = 'block';
        minus.style.display = 'none';
    }
}

function handleSearch(query) {
    const resultsEl = document.getElementById('search-results');
    if (!query) {
        resultsEl.innerHTML = '<p class="uppercase-track-sm" style="padding: 1.5rem; opacity: 0.5; text-align: center;">Start typing to search...</p>';
        return;
    }
    const filtered = products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || p.category.toLowerCase().includes(query.toLowerCase()));
    
    if (filtered.length === 0) {
        resultsEl.innerHTML = '<p class="uppercase-track-sm" style="padding: 1.5rem; opacity: 0.5; text-align: center;">No products found.</p>';
    } else {
        resultsEl.innerHTML = filtered.map(p => `
            <div class="cart-item-row" onclick="window.location.href='product.html?id=${p.id}'" style="cursor: pointer; border-bottom: 1px solid var(--c-bg-alt); margin-bottom: 0; padding: 1.5rem;">
                <img src="${p.img1}" class="cart-item-img" style="width: 60px; height: 80px;">
                <div class="cart-item-details">
                    <h4 class="font-serif">${p.name}</h4>
                    <p class="uppercase-track-sm text-light" style="font-size: 10px;">${p.category}</p>
                    <span style="font-weight: 300;">$${p.price.toFixed(2)}</span>
                </div>
            </div>
        `).join('');
    }
    lucide.createIcons();
}

// --- ANIMATIONS ---
function initAnimations() {
    ScrollTrigger.getAll().forEach(t => t.kill());

    const fadeElements = document.querySelectorAll('[data-animate="fade-up"]');
    fadeElements.forEach((el) => {
        gsap.fromTo(el, 
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 85%" }
            }
        );
    });
}

// --- HEADER SCROLL ---
function initHeader() {
    const header = document.getElementById('main-header');
    if (!header) return;

    const isHome = window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/');
    
    function updateHeader() {
        if(window.scrollY > 50) {
            header.classList.add('glass');
            header.classList.remove('transparent');
        } else {
            if(isHome && document.querySelector('.hero-img')) {
                header.classList.remove('glass');
                header.classList.add('transparent');
            } else {
                header.classList.add('glass');
                header.classList.remove('transparent');
            }
        }
    }

    window.addEventListener('scroll', updateHeader);
    updateHeader();
}

// --- PAGE TRANSITIONS ---
function initPageTransitions() {
    const loader = document.getElementById('page-loader');
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('fade-out');
            initAnimations();
        }, 500);
    });

    // Handle clicks on internal links for fade-out effect
    document.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href !== '#' && !href.startsWith('http') && !href.startsWith('mailto') && !href.startsWith('tel')) {
                e.preventDefault();
                loader.classList.remove('fade-out');
                setTimeout(() => {
                    window.location.href = href;
                }, 500);
            }
        });
    });
}

// --- MARQUEE ---
function initMarquee() {
    const marquee = document.querySelector('.marquee-content');
    if (!marquee) return;

    // Clone content for seamless loop
    const content = marquee.innerHTML;
    marquee.innerHTML = content + content + content + content;

    // Add hover pause functionality
    marquee.addEventListener('mouseenter', () => {
        marquee.style.animationPlayState = 'paused';
    });
    
    marquee.addEventListener('mouseleave', () => {
        marquee.style.animationPlayState = 'running';
    });
}

// --- SWIPER INITIALIZATION ---
function initSwipers() {
    if (typeof Swiper === 'undefined') return;

    // Trending Sliders
    const trendingContainer = document.getElementById('trending-products-container');
    if (trendingContainer) {
        new Swiper('#trending-products-container', {
            slidesPerView: 1.2,
            spaceBetween: 20,
            grabCursor: true,
            navigation: {
                nextEl: '.trending-next',
                prevEl: '.trending-prev',
            },
            breakpoints: {
                768: { slidesPerView: 2.2 },
                1024: { slidesPerView: 4 }
            }
        });
    }

    // Related Sliders
    const relatedContainer = document.getElementById('related-products-container');
    if (relatedContainer) {
        new Swiper('#related-products-container', {
            slidesPerView: 1.2,
            spaceBetween: 20,
            grabCursor: true,
            navigation: {
                nextEl: '.related-next',
                prevEl: '.related-prev',
            },
            breakpoints: {
                768: { slidesPerView: 2.2 },
                1024: { slidesPerView: 4 }
            }
        });
    }

    // Product Gallery Swiper
    const galleryContainer = document.querySelector('.product-gallery-swiper');
    if (galleryContainer) {
        new Swiper('.product-gallery-swiper', {
            slidesPerView: 1,
            spaceBetween: 10,
            grabCursor: true,
            pagination: {
                el: '.swiper-pagination',
                clickable: true
            },
            navigation: {
                nextEl: '.gallery-next',
                prevEl: '.gallery-prev',
            }
        });
    }
}

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    updateCartUI();
    initHeader();
    initMarquee();
    initSwipers();
    initPageTransitions();
});
