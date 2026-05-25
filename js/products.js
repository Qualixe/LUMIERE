const products = [
    { id: 1, name: "The Silk Slip", price: 245, category: "Apparel", tag: "Best Seller", img1: "https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?q=80&w=800&auto=format&fit=crop", img2: "https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?q=80&w=800&auto=format&fit=crop", desc: "Crafted from 100% pure mulberry silk. A fluid silhouette that drapes elegantly." },
    { id: 2, name: "Radiance Serum", price: 85, category: "Beauty", tag: "New", img1: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop", img2: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop", desc: "A potent blend of hyaluronic acid and botanical extracts for luminous skin." },
    { id: 3, name: "Cashmere Lounge Set", price: 320, category: "Apparel", tag: "", img1: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop", img2: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop", desc: "Ultra-soft Mongolian cashmere designed for elevated lounging." },
    { id: 4, name: "Sculpting Bodysuit", price: 68, category: "Essentials", tag: "Trending", img1: "https://images.unsplash.com/photo-1524041255072-7da0525d6b34?q=80&w=800&auto=format&fit=crop", img2: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop", desc: "Seamless core control with a buttery soft finish." },
    { id: 5, name: "Signature Tote", price: 450, category: "Accessories", tag: "", img1: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=800&auto=format&fit=crop", img2: "https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=800&auto=format&fit=crop", desc: "Structured Italian leather tote with minimal hardware." },
    { id: 6, name: "Botanical Body Oil", price: 55, category: "Beauty", tag: "Vegan", img1: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=800&auto=format&fit=crop", img2: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=800&auto=format&fit=crop", desc: "Nourishing squalane and jojoba oil blend." },
    { id: 7, name: "Oversized Blazer", price: 295, category: "Apparel", tag: "", img1: "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=800&auto=format&fit=crop", img2: "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=800&auto=format&fit=crop", desc: "The perfect boyfriend cut, tailored to perfection." },
    { id: 8, name: "Minimalist Watch", price: 180, category: "Accessories", tag: "Limited", img1: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?q=80&w=800&auto=format&fit=crop", img2: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?q=80&w=800&auto=format&fit=crop", desc: "Sleek gold-plated mesh design." }
];

function productCardTemplate(product) {
    return `
        <div class="product-card" onclick="window.location.href='product.html?id=${product.id}'">
            <div class="product-img-wrapper">
                ${product.tag ? `<div class="product-badge">${product.tag}</div>` : ''}
                <img src="${product.img1}" class="img-primary">
                <img src="${product.img2}" class="img-secondary">
                <button class="quick-add-btn uppercase-track-sm" onclick="event.stopPropagation(); addToCart(${product.id})">Quick Add</button>
            </div>
            <div class="product-info">
                <h3 class="product-name font-serif">${product.name}</h3>
                <p class="text-light" style="font-size: 0.875rem;">$${product.price.toFixed(2)}</p>
            </div>
        </div>
    `;
}
