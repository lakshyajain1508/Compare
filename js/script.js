// Core Mock Data
const products = [
    {
        id: 1,
        name: "Lumina X-Phone Ultra",
        category: "Tech",
        price: 999,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800&auto=format&fit=crop",
        description: "The future of mobile interaction with holographic display.",
        specs: { screen: "6.8 inch OLED", ram: "12GB", storage: "256GB" }
    },
    {
        id: 2,
        name: "SonicPulse Headphones",
        category: "Audio",
        price: 249,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop",
        description: "Immersive noise-cancelling audio experience.",
        specs: { battery: "30h", type: "Over-ear", connection: "Bluetooth 5.2" }
    },
    {
        id: 3,
        name: "CyberWatch Pro",
        category: "Wearables",
        price: 399,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop",
        description: "Health monitoring meeting next-gen connectivity.",
        specs: { battery: "48h", sensor: "BioActive", waterResist: "5ATM" }
    },
    {
        id: 4,
        name: "Velocity Drone 4k",
        category: "Tech",
        price: 799,
        image: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?q=80&w=800&auto=format&fit=crop",
        description: "Capture the world from above in stunning resolution.",
        specs: { range: "10km", time: "40min", camera: "4K 60fps" }
    },
    {
        id: 5,
        name: "NeonGlow Keyboard",
        category: "Gaming",
        price: 129,
        image: "https://www.boyikeyboard.com/Uploads/pro/Neon-Keyboard-with-Knob-Picture.118.3-1.jpg",
        description: "Mechanical precision with fully customizable RGB.",
        specs: { switches: "Blue", connection: "Wired/Wireless", layout: "100%" }
    },
    {
        id: 6,
        name: "Vision AR Glasses",
        category: "Tech",
        price: 1299,
        image: "https://images.unsplash.com/photo-1555255707-c07966088b7b?q=80&w=800&auto=format&fit=crop",
        description: "Augmented reality that fits seamlessly into your life.",
        specs: { weight: "70g", os: "LuminaOS", connectivity: "5G" }
    }
];

// State Management
const getCompareList = () => JSON.parse(localStorage.getItem('compareList')) || [];
const saveCompareList = (list) => localStorage.setItem('compareList', JSON.stringify(list));

// Utilities
const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
};

// Render Functions
function renderFeaturedProducts() {
    const grid = document.getElementById('featured-grid');
    if (!grid) return;

    grid.innerHTML = products.map(product => `
        <div class="glass-panel product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="card-content">
                <span class="category-tag">${product.category}</span>
                <h3 class="product-title">${product.name}</h3>
                <span class="price-tag">${formatCurrency(product.price)}</span>
                <div class="card-actions">
                    <a href="product.html?id=${product.id}" class="btn btn-outline btn-sm">Details</a>
                    <button onclick="addToCompare(${product.id})" class="btn btn-primary btn-sm">Compare +</button>
                </div>
            </div>
        </div>
    `).join('');
}

function addToCompare(productId) {
    let list = getCompareList();
    if (!list.includes(productId)) {
        if (list.length >= 3) {
            alert("You can only compare up to 3 items.");
            return;
        }
        list.push(productId);
        saveCompareList(list);
        updateCompareCount();
        showNotification("Added to comparison!");
    } else {
        showNotification("Already in comparison.");
    }
}

function updateCompareCount() {
    const badge = document.getElementById('compare-count');
    if (badge) {
        badge.innerText = getCompareList().length;
    }
}

function showNotification(msg) {
    // Simple alert for now, could be a toast later
    // In a real app we'd create a DOM element
    console.log(msg); // Placeholder for UI notification
    const btn = document.activeElement;
    if (btn && btn.tagName === 'BUTTON') {
        const originalText = btn.innerText;
        btn.innerText = "Added!";
        setTimeout(() => btn.innerText = originalText, 1000);
    }
}

function renderProductDetails() {
    const container = document.getElementById('product-details-container');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'));
    const product = products.find(p => p.id === id);

    if (!product) {
        container.innerHTML = "<h2>Product not found</h2>";
        return;
    }

    // Mock Retailers
    const retailers = [
        { name: "Amazon", price: product.price },
        { name: "BestBuy", price: product.price + 10 },
        { name: "Walmart", price: product.price - 5 }
    ];

    container.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px;">
            <div class="glass-panel" style="padding: 20px;">
                <img src="${product.image}" alt="${product.name}" style="width: 100%; border-radius: 8px;">
            </div>
            <div>
                <span class="category-tag">${product.category}</span>
                <h1 style="font-size: 2.5rem; margin-bottom: 10px;">${product.name}</h1>
                <p style="font-size: 1.5rem; color: var(--primary); margin-bottom: 20px; font-weight: bold;">
                    ${formatCurrency(product.price)}
                </p>
                <p style="color: var(--text-muted); margin-bottom: 30px; font-size: 1.1rem;">
                    ${product.description}
                </p>
                <button onclick="addToCompare(${product.id})" class="btn btn-primary">Add to Compare</button>

                <div style="margin-top: 40px;">
                    <h3 style="margin-bottom: 20px;">Price Comparison</h3>
                    <div class="glass-panel" style="padding: 20px;">
                        ${retailers.map(r => `
                            <div style="display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid var(--glass-border);">
                                <span>${r.name}</span>
                                <span style="font-weight: bold; color: ${r.price < product.price ? 'var(--secondary)' : 'white'}">
                                    ${formatCurrency(r.price)}
                                </span>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div style="margin-top: 40px;">
                    <h3 style="margin-bottom: 20px;">Specifications</h3>
                    <div class="glass-panel" style="padding: 20px;">
                        ${Object.entries(product.specs).map(([key, val]) => `
                            <div style="display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid var(--glass-border);">
                                <span style="text-transform: capitalize; color: var(--text-muted);">${key}</span>
                                <span>${val}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderComparison() {
    const container = document.getElementById('compare-container');
    if (!container) return;

    const list = getCompareList();
    if (list.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <h2>No items to compare</h2>
                <p>Go back to the home page and add some products!</p>
                <a href="index.html" class="btn btn-primary" style="margin-top: 20px;">Browse Products</a>
            </div>
        `;
        return;
    }

    const comparisonProducts = list.map(id => products.find(p => p.id === id)).filter(Boolean);

    // Get all unique spec keys
    const allSpecKeys = new Set();
    comparisonProducts.forEach(p => Object.keys(p.specs).forEach(k => allSpecKeys.add(k)));

    container.innerHTML = `
        <div class="glass-panel" style="padding: 30px; overflow-x: auto;">
            <table class="comparison-table">
                <thead>
                    <tr>
                        <th style="min-width: 200px;"></th>
                        ${comparisonProducts.map(p => `
                            <th class="comparison-header" style="min-width: 250px;">
                                <img src="${p.image}" alt="${p.name}">
                                <h3>${p.name}</h3>
                                <div style="color: var(--primary); font-size: 1.2rem; font-weight: bold; margin: 10px 0;">
                                    ${formatCurrency(p.price)}
                                </div>
                                <button onclick="removeFromCompare(${p.id})" class="btn btn-outline btn-sm">Remove</button>
                            </th>
                        `).join('')}
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style="font-weight: bold;">Category</td>
                        ${comparisonProducts.map(p => `<td>${p.category}</td>`).join('')}
                    </tr>
                    <tr>
                        <td style="font-weight: bold;">Description</td>
                        ${comparisonProducts.map(p => `<td><small>${p.description}</small></td>`).join('')}
                    </tr>
                     <!-- Dynamic Specs -->
                     ${Array.from(allSpecKeys).map(key => `
                        <tr>
                            <td style="text-transform: capitalize; font-weight: bold;">${key}</td>
                            ${comparisonProducts.map(p => `<td>${p.specs[key] || '-'}</td>`).join('')}
                        </tr>
                     `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function removeFromCompare(id) {
    let list = getCompareList();
    list = list.filter(item => item !== id);
    saveCompareList(list);
    renderComparison(); // Re-render
    updateCompareCount();
}

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    updateCompareCount();

    // Router logic based on current page
    if (document.getElementById('featured-grid')) {
        renderFeaturedProducts();
    } else if (document.getElementById('product-details-container')) {
        renderProductDetails();
    } else if (document.getElementById('compare-container')) {
        renderComparison();
    }
});
