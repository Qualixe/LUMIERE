const products = [
    { 
        id: 1, name: "The Silk Slip", price: 245, category: "Apparel", tag: "Best Seller", 
        images: [
            "https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop"
        ],
        img1: "https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?q=80&w=800&auto=format&fit=crop",
        img2: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?q=80&w=800&auto=format&fit=crop",
        desc: "Crafted from 100% pure mulberry silk. A fluid silhouette that drapes elegantly." 
    },
    { 
        id: 2, name: "Radiance Serum", price: 85, category: "Beauty", tag: "New", 
        images: [
            "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1556228448-61d0061e0993?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?q=80&w=800&auto=format&fit=crop"
        ],
        img1: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop",
        img2: "https://images.unsplash.com/photo-1556228448-61d0061e0993?q=80&w=800&auto=format&fit=crop",
        desc: "A potent blend of hyaluronic acid and botanical extracts for luminous skin." 
    },
    { 
        id: 3, name: "Cashmere Lounge Set", price: 320, category: "Apparel", tag: "", 
        images: [
            "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1539109132381-31512579f455?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop"
        ],
        img1: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop",
        img2: "https://images.unsplash.com/photo-1539109132381-31512579f455?q=80&w=800&auto=format&fit=crop",
        desc: "Ultra-soft Mongolian cashmere designed for elevated lounging." 
    },
    { 
        id: 4, name: "Sculpting Bodysuit", price: 68, category: "Essentials", tag: "Trending", 
        images: [
            "https://images.unsplash.com/photo-1524041255072-7da0525d6b34?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?q=80&w=800&auto=format&fit=crop"
        ],
        img1: "https://images.unsplash.com/photo-1524041255072-7da0525d6b34?q=80&w=800&auto=format&fit=crop",
        img2: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop",
        desc: "Seamless core control with a buttery soft finish." 
    },
    { 
        id: 5, name: "Signature Tote", price: 450, category: "Accessories", tag: "", 
        images: [
            "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1441984908746-d446d36afe45?q=80&w=800&auto=format&fit=crop"
        ],
        img1: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=800&auto=format&fit=crop",
        img2: "https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=800&auto=format&fit=crop",
        desc: "Structured Italian leather tote with minimal hardware." 
    },
    { 
        id: 6, name: "Botanical Body Oil", price: 55, category: "Beauty", tag: "Vegan", 
        images: [
            "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop"
        ],
        img1: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=800&auto=format&fit=crop",
        img2: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?q=80&w=800&auto=format&fit=crop",
        desc: "Nourishing squalane and jojoba oil blend." 
    },
    { 
        id: 7, name: "Oversized Blazer", price: 295, category: "Apparel", tag: "", 
        images: [
            "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1539109132381-31512579f455?q=80&w=800&auto=format&fit=crop"
        ],
        img1: "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=800&auto=format&fit=crop",
        img2: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?q=80&w=800&auto=format&fit=crop",
        desc: "The perfect boyfriend cut, tailored to perfection." 
    },
    { 
        id: 8, name: "Minimalist Watch", price: 180, category: "Accessories", tag: "Limited", 
        images: [
            "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1524041255072-7da0525d6b34?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1506332033947-cf677f6784a7?q=80&w=800&auto=format&fit=crop"
        ],
        img1: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?q=80&w=800&auto=format&fit=crop",
        img2: "https://images.unsplash.com/photo-1524041255072-7da0525d6b34?q=80&w=800&auto=format&fit=crop",
        desc: "Sleek gold-plated mesh design." 
    }
];

function productCardTemplate(product) {
    const primaryImg = product.images ? product.images[0] : product.img1;
    const secondaryImg = product.images ? (product.images[1] || product.images[0]) : product.img2;

    return `
        <div class="product-card swiper-slide" onclick="window.location.href='product.html?id=${product.id}'">
            <div class="product-img-wrapper">
                ${product.tag ? `<div class="product-badge">${product.tag}</div>` : ''}
                <img src="${primaryImg}" class="img-primary">
                <img src="${secondaryImg}" class="img-secondary">
                <button class="quick-add-btn uppercase-track-sm" onclick="event.stopPropagation(); addToCart(${product.id})">Quick Add</button>
            </div>
            <div class="product-info">
                <h3 class="product-name font-serif">${product.name}</h3>
                <p class="text-light" style="font-size: 0.875rem;">$${product.price.toFixed(2)}</p>
            </div>
        </div>
    `;
}
