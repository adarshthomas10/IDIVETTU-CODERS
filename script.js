// =========================================================================
// 6. SEGMENT 4 & PRODUCT DETAIL DATA + INTERACTIONS
// =========================================================================
const buyingProductsByFilter = {
    editors: [
        {
            id: 'ed-1',
            brand: 'Apple',
            name: 'iPhone 16 Pro Max',
            rating: '4.9',
            reviews: 412,
            price: '₹1,44,900',
            oldPrice: '₹1,59,900',
            availability: 'In Stock • Serial Verified & Ships in 24h',
            details: 'Grade 5 titanium design with 6.9-inch Super Retina XDR ProMotion display, A18 Pro chip, and 5x Tetraprism telephoto camera system.',
            colors: ['Black Titanium', 'Natural Titanium', 'Desert Titanium'],
            storages: ['256GB', '512GB', '1TB'],
            liked: false,
            image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85',
            fallback: 'https://placehold.co/500x600/e2e8f0/0f172a?text=iPhone+16+Pro'
        },
        {
            id: 'ed-2',
            brand: 'Apple',
            name: 'MacBook Pro 16" M4',
            rating: '4.8',
            reviews: 289,
            price: '₹2,49,900',
            oldPrice: '₹2,69,900',
            availability: 'In Stock • Serial Verified & Ships in 24h',
            details: 'Liquid Retina XDR display with 1,600 nits peak HDR brightness, M4 Pro unified architecture, and up to 22 hours of battery life.',
            colors: ['Space Black', 'Silver'],
            storages: ['512GB SSD', '1TB SSD', '2TB SSD'],
            liked: true,
            image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=700&q=85',
            fallback: 'https://placehold.co/500x600/e2e8f0/0f172a?text=MacBook+Pro'
        },
        {
            id: 'ed-3',
            brand: 'Sony',
            name: 'WH-1000XM5 ANC',
            rating: '4.7',
            reviews: 134,
            price: '₹26,990',
            oldPrice: '₹34,990',
            availability: 'In Stock • Serial Verified & Ships in 24h',
            details: 'Industry-leading dual-processor active noise cancellation with 8 microphones, 30-hour battery life, and multipoint lossless wireless audio.',
            colors: ['Midnight Black', 'Platinum Silver', 'Smoky Pink'],
            storages: ['Standard Edition', 'Travel Case Bundle'],
            liked: false,
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85',
            fallback: 'https://placehold.co/500x600/e2e8f0/0f172a?text=Sony+XM5'
        },
        {
            id: 'ed-4',
            brand: 'Samsung',
            name: 'Galaxy Watch Ultra',
            rating: '4.8',
            reviews: 198,
            price: '₹59,999',
            oldPrice: '₹69,999',
            availability: 'In Stock • Serial Verified & Ships in 24h',
            details: 'Aerospace-grade titanium cushion frame, 10ATM water resistance, dual-frequency L1+L5 GPS, and BioActive health telemetry sensor.',
            colors: ['Titanium Gray', 'Titanium White', 'Titanium Silver'],
            storages: ['47mm LTE', '47mm LTE + Trail Band'],
            liked: false,
            image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85',
            fallback: 'https://placehold.co/500x600/e2e8f0/0f172a?text=Galaxy+Watch'
        }
    ],
    trending: [
        {
            id: 'tr-1',
            brand: 'Samsung',
            name: 'Galaxy S25 Ultra',
            rating: '4.9',
            reviews: 518,
            price: '₹1,29,999',
            oldPrice: '₹1,41,999',
            availability: 'In Stock • Serial Verified & Ships in 24h',
            details: 'Corning Gorilla Armor anti-reflective QHD+ AMOLED display, built-in S Pen, and 200MP quad-telephoto pro camera system.',
            colors: ['Titanium Silverblue', 'Titanium Black', 'Titanium Gray'],
            storages: ['256GB', '512GB', '1TB'],
            liked: true,
            image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85',
            fallback: 'https://placehold.co/500x600/e2e8f0/0f172a?text=Galaxy+S25'
        },
        {
            id: 'tr-2',
            brand: 'Apple',
            name: 'iPad Pro 13" M4',
            rating: '4.9',
            reviews: 241,
            price: '₹1,29,900',
            oldPrice: '₹1,39,900',
            availability: 'In Stock • Serial Verified & Ships in 24h',
            details: 'Ultra-thin 5.1mm enclosure with Tandem OLED Ultra Retina XDR display, M4 neural engine, and Apple Pencil Pro support.',
            colors: ['Space Black', 'Silver'],
            storages: ['256GB', '512GB', '1TB'],
            liked: false,
            image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=700&q=85',
            fallback: 'https://placehold.co/500x600/e2e8f0/0f172a?text=iPad+Pro'
        },
        {
            id: 'tr-3',
            brand: 'Nexora',
            name: 'MagDock GaN 140W',
            rating: '4.7',
            reviews: 164,
            price: '₹8,499',
            oldPrice: '₹10,999',
            availability: 'In Stock • Serial Verified & Ships in 24h',
            details: 'Triple USB-C PD 3.1 + Qi2 magnetic desk charging station crafted from anodized CNC aluminum with active thermal control.',
            colors: ['Obsidian Slate', 'Anodized Silver'],
            storages: ['140W Base', '140W + Braided TB5 Cable'],
            liked: false,
            image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=700&q=85',
            fallback: 'https://placehold.co/500x600/e2e8f0/0f172a?text=MagDock+140W'
        },
        {
            id: 'tr-4',
            brand: 'Bose',
            name: 'QuietComfort Ultra',
            rating: '4.8',
            reviews: 207,
            price: '₹32,900',
            oldPrice: '₹37,900',
            availability: 'In Stock • Serial Verified & Ships in 24h',
            details: 'CustomTune spatial audio calibration, world-class quiet mode, and luxe protein-leather ear cushions for all-day studio comfort.',
            colors: ['Black', 'White Smoke', 'Sandstone'],
            storages: ['Standard Edition'],
            liked: false,
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85',
            fallback: 'https://placehold.co/500x600/e2e8f0/0f172a?text=Bose+Ultra'
        }
    ],
    landed: [
        {
            id: 'jl-1',
            brand: 'Nexora',
            name: 'X1 Ultra Flagship',
            rating: '4.9',
            reviews: 92,
            price: '₹89,990',
            oldPrice: '₹99,990',
            availability: 'In Stock • Fresh Batch Sealed',
            details: '6.8-inch 144Hz LTPO OLED display, 6000mAh silicon-carbon battery, and zero-bloat NexoraOS with 5 years of OS updates.',
            colors: ['Deep Cobalt', 'Matte Obsidian'],
            storages: ['256GB', '512GB'],
            liked: false,
            image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85',
            fallback: 'https://placehold.co/500x600/e2e8f0/0f172a?text=Nexora+X1'
        },
        {
            id: 'jl-2',
            brand: 'ASUS',
            name: 'ROG Zephyrus G16',
            rating: '4.8',
            reviews: 116,
            price: '₹1,89,990',
            oldPrice: '₹2,09,990',
            availability: 'In Stock • Fresh Batch Sealed',
            details: '2.5K 240Hz ROG Nebula OLED display inside a 1.49cm CNC aluminum chassis with tri-fan liquid metal cooling.',
            colors: ['Eclipse Gray', 'Platinum White'],
            storages: ['1TB NVMe', '2TB NVMe'],
            liked: false,
            image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=700&q=85',
            fallback: 'https://placehold.co/500x600/e2e8f0/0f172a?text=Zephyrus+G16'
        },
        {
            id: 'jl-3',
            brand: 'Garmin',
            name: 'Fenix 8 AMOLED',
            rating: '4.9',
            reviews: 84,
            price: '₹1,04,990',
            oldPrice: '₹1,14,990',
            availability: 'In Stock • Fresh Batch Sealed',
            details: 'Scratch-resistant sapphire lens, titanium bezel, built-in LED flashlight, and 16-day multi-sport GPS endurance.',
            colors: ['Carbon Gray DLC', 'Raw Titanium'],
            storages: ['47mm Sapphire', '51mm Sapphire'],
            liked: true,
            image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85',
            fallback: 'https://placehold.co/500x600/e2e8f0/0f172a?text=Garmin+Fenix+8'
        },
        {
            id: 'jl-4',
            brand: 'Nexora',
            name: 'Thunderbolt 5 Hub',
            rating: '4.7',
            reviews: 67,
            price: '₹16,499',
            oldPrice: '₹19,999',
            availability: 'In Stock • Fresh Batch Sealed',
            details: '120Gbps Bandwidth Boost, dual 8K display output, 140W host pass-through charging, and SD 4.0 UHS-II card reader.',
            colors: ['Space Gray'],
            storages: ['Pro 11-in-1'],
            liked: false,
            image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=700&q=85',
            fallback: 'https://placehold.co/500x600/e2e8f0/0f172a?text=TB5+Hub'
        }
    ]
};

const heldDevices = [
    {
        id: 'held-1',
        brand: 'Apple',
        title: 'iPhone 16 Pro Max',
        name: 'iPhone 16 Pro Max',
        rating: '4.9',
        reviews: 412,
        badges: ['6.9" OLED', 'A18 Pro', 'Titanium'],
        price: '₹1,44,900',
        oldPrice: '₹1,59,900',
        availability: 'In Stock • Ready for 24h Dispatch',
        details: 'Our team’s daily benchmark smartphone: Grade 5 titanium frame, Camera Control tactile shutter, 4K120 Dolby Vision, and unmatched battery longevity.',
        colors: ['Black Titanium', 'Natural Titanium', 'Desert Titanium'],
        storages: ['256GB', '512GB', '1TB'],
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=85',
        fallback: 'https://placehold.co/600x700/0f172a/38bdf8?text=iPhone+16+Pro+Max'
    },
    {
        id: 'held-2',
        brand: 'Apple',
        title: 'MacBook Pro 16 M4',
        name: 'MacBook Pro 16 M4',
        rating: '4.9',
        reviews: 289,
        badges: ['M4 Max', '120Hz XDR', '22h Batt'],
        price: '₹2,49,900',
        oldPrice: '₹2,69,900',
        availability: 'In Stock • Ready for 24h Dispatch',
        details: 'Desktop-class 16-core CPU and 40-core GPU performance inside a whisper-quiet aluminum unibody with studio-grade 6-speaker spatial sound.',
        colors: ['Space Black', 'Silver'],
        storages: ['512GB SSD', '1TB SSD', '2TB SSD'],
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=85',
        fallback: 'https://placehold.co/600x700/0f172a/38bdf8?text=MacBook+Pro+16'
    },
    {
        id: 'held-3',
        brand: 'Sony',
        title: 'Sony WH-1000XM5',
        name: 'Sony WH-1000XM5',
        rating: '4.8',
        reviews: 194,
        badges: ['30h Play', '-48dB ANC', 'LDAC Hi-Res'],
        price: '₹26,990',
        oldPrice: '₹34,990',
        availability: 'In Stock • Ready for 24h Dispatch',
        details: 'Featherlight 250g noiseless design with carbon-fiber composite 30mm drivers and crystal-clear AI voice isolation.',
        colors: ['Midnight Black', 'Platinum Silver'],
        storages: ['Standard Edition'],
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=85',
        fallback: 'https://placehold.co/600x700/0f172a/38bdf8?text=Sony+XM5'
    },
    {
        id: 'held-4',
        brand: 'Samsung',
        title: 'Galaxy Watch Ultra',
        name: 'Galaxy Watch Ultra',
        rating: '4.8',
        reviews: 198,
        badges: ['10ATM', 'Dual GPS', 'Sapphire'],
        price: '₹59,999',
        oldPrice: '₹69,999',
        availability: 'In Stock • Ready for 24h Dispatch',
        details: 'Engineered for extreme endurance from -20°C to 55°C with a quick-release marine band and 100-hour power-saving telemetry mode.',
        colors: ['Titanium Gray', 'Titanium Silver'],
        storages: ['47mm LTE'],
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=85',
        fallback: 'https://placehold.co/600x700/0f172a/38bdf8?text=Galaxy+Watch+Ultra'
    },
    {
        id: 'held-5',
        brand: 'Apple',
        title: 'iPad Pro 13 Tandem',
        name: 'iPad Pro 13 Tandem',
        rating: '4.9',
        reviews: 241,
        badges: ['5.1mm Thin', 'OLED XDR', 'M4 Chip'],
        price: '₹1,29,900',
        oldPrice: '₹1,39,900',
        availability: 'In Stock • Ready for 24h Dispatch',
        details: 'The thinnest Apple creation ever, delivering pinpoint Tandem OLED contrast and instant hardware-accelerated ray tracing.',
        colors: ['Space Black', 'Silver'],
        storages: ['256GB', '512GB', '1TB'],
        image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=85',
        fallback: 'https://placehold.co/600x700/0f172a/38bdf8?text=iPad+Pro+13'
    }
];

const sampleReviews = [
    {
        author: 'Rohan Kulkarni',
        city: 'Bengaluru',
        rating: '5.0',
        title: 'Factory-sealed & genuine serial verified in 10 seconds',
        comment: 'Ordered at 2 PM and received it the next morning in Bengaluru. Serial number checked out on the official brand portal immediately.'
    },
    {
        author: 'Ananya Menon',
        city: 'Mumbai',
        rating: '4.9',
        title: 'Zero marketplace clutter, straight to the best hardware',
        comment: 'Love how Nexora curates only the top models instead of 500 confusing listings. Packaging was pristine and no-cost EMI worked smoothly.'
    },
    {
        author: 'Siddharth Verma',
        city: 'New Delhi',
        rating: '4.8',
        title: 'Build quality and battery life exceed expectations',
        comment: 'Reaches for this device every single day. The team clearly tests what they stock because the experience out of the box is flawless.'
    }
];

let activeBuyingFilter = 'editors';
let currentPdpProduct = null;
let pdpSelectedColor = '';
let pdpSelectedStorage = '';
let pdpQuantity = 1;
let lastActiveView = 'storefront';

function getAllCatalogProducts() {
    return [
        ...buyingProductsByFilter.editors,
        ...buyingProductsByFilter.trending,
        ...buyingProductsByFilter.landed,
        ...heldDevices,
        ...fullCatalogueProducts
    ];
}

function openProductDetailById(productId) {
    const found = getAllCatalogProducts().find(p => p.id === productId);
    if (found) openProductDetail(found);
}

function openProductDetail(product) {
    currentPdpProduct = product;
    pdpSelectedColor = (product.colors && product.colors[0]) || 'Obsidian Black';
    pdpSelectedStorage = (product.storages && product.storages[0]) || '256GB';
    pdpQuantity = 1;

    const mainView = document.getElementById('storefront-main-view');
    const subShell = document.getElementById('subpages-shell');
    const detailPage = document.getElementById('product-detail-page');

    if (subShell && !subShell.classList.contains('hidden')) {
        lastActiveView = 'subpages';
    } else {
        lastActiveView = 'storefront';
    }

    if (mainView) mainView.classList.add('hidden');
    if (subShell) subShell.classList.add('hidden');
    if (detailPage) detailPage.classList.remove('hidden');

    const imgEl = document.getElementById('pdp-image');
    imgEl.src = product.image;
    imgEl.onerror = function() {
        this.onerror = null;
        this.src = product.fallback || 'https://placehold.co/600x700/e2e8f0/0f172a?text=Nexora+Device';
    };

    document.getElementById('pdp-brand').textContent = product.brand || 'NEXORA';
    document.getElementById('pdp-title').textContent = product.name || product.title;
    document.getElementById('pdp-rating').textContent = product.rating || '4.9';
    document.getElementById('pdp-reviews-count').textContent = `(${product.reviews || 184} verified reviews)`;
    document.getElementById('pdp-price').textContent = product.price;
    document.getElementById('pdp-old-price').textContent = product.oldPrice || '';
    document.getElementById('pdp-details').textContent = product.details || '';
    document.getElementById('pdp-qty-value').textContent = String(pdpQuantity);
    document.getElementById('detail-bag-count').textContent = String(bagCount);

    const availEl = document.getElementById('pdp-availability');
    availEl.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> ${product.availability || 'In Stock • Ships in 24h'}`;

    renderPdpSelectors();
    renderPdpReviews();
    renderPdpRelated(product.id);
    lucide.createIcons();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeProductDetailPage() {
    const mainView = document.getElementById('storefront-main-view');
    const subShell = document.getElementById('subpages-shell');
    const detailPage = document.getElementById('product-detail-page');
    if (detailPage) detailPage.classList.add('hidden');

    if (lastActiveView === 'subpages' && subShell) {
        subShell.classList.remove('hidden');
    } else if (mainView) {
        mainView.classList.remove('hidden');
    }
    lucide.createIcons();
}

function renderPdpSelectors() {
    if (!currentPdpProduct) return;
    const colors = currentPdpProduct.colors || ['Obsidian Black', 'Titanium Silver'];
    const storages = currentPdpProduct.storages || ['256GB', '512GB'];

    document.getElementById('pdp-selected-color').textContent = pdpSelectedColor;
    document.getElementById('pdp-selected-storage').textContent = pdpSelectedStorage;

    const colorWrap = document.getElementById('pdp-color-options');
    colorWrap.innerHTML = colors.map(col => `
        <button
            type="button"
            onclick="selectPdpColor('${col.replace(/'/g, "\\'")}')"
            class="px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                col === pdpSelectedColor
                    ? 'bg-[#090d16] text-white border-[#090d16] shadow-xs'
                    : 'bg-white text-slate-700 border-slate-300 hover:border-slate-500'
            }"
        >
            ${col}
        </button>
    `).join('');

    const storageWrap = document.getElementById('pdp-storage-options');
    storageWrap.innerHTML = storages.map(st => `
        <button
            type="button"
            onclick="selectPdpStorage('${st.replace(/'/g, "\\'")}')"
            class="px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                st === pdpSelectedStorage
                    ? 'bg-[#090d16] text-white border-[#090d16] shadow-xs'
                    : 'bg-white text-slate-700 border-slate-300 hover:border-slate-500'
            }"
        >
            ${st}
        </button>
    `).join('');
}

function selectPdpColor(color) {
    pdpSelectedColor = color;
    renderPdpSelectors();
}

function selectPdpStorage(storage) {
    pdpSelectedStorage = storage;
    renderPdpSelectors();
}

function adjustPdpQuantity(delta) {
    pdpQuantity = Math.max(1, Math.min(10, pdpQuantity + delta));
    document.getElementById('pdp-qty-value').textContent = String(pdpQuantity);
}

function initGlitterPedestal() {
    const outerRing = document.getElementById('glitter-ring-outer');
    if (!outerRing) return;
    const sparkCount = 28;
    let sparksHtml = '';
    for (let i = 0; i < sparkCount; i++) {
        const angleRad = (i / sparkCount) * Math.PI * 2;
        const radiusPct = i % 2 === 0 ? 48 : 37;
        const leftPct = (50 + Math.cos(angleRad) * radiusPct).toFixed(2);
        const topPct = (50 + Math.sin(angleRad) * radiusPct).toFixed(2);
        const delay = ((i % 7) * 0.32).toFixed(2);
        sparksHtml += `<span class="glitter-spark" style="left:${leftPct}%;top:${topPct}%;animation-delay:${delay}s;"></span>`;
    }
    outerRing.innerHTML = sparksHtml;
}

const devices = [
    {
        id: 'smartphone',
        name: 'Smartphone',
        tagline: 'Nexora Phone Pro',
        spec: 'OLED 120Hz • 5G',
        description: 'Flagship titanium-frame smartphones with computational triple cameras, all-day silicon battery life, and instant cross-device handoff.',
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=85',
        fallback: 'https://placehold.co/500x650/0F172A/38BDF8?text=Smartphone'
    },
    {
        id: 'laptops',
        name: 'Laptops',
        tagline: 'Nexora Book Studio',
        spec: 'M-Series • Liquid XDR',
        description: 'Ultra-thin aluminum workstations built for sustained compile speeds, color-accurate creative grading, and whisper-quiet thermals.',
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=85',
        fallback: 'https://placehold.co/500x650/0F172A/38BDF8?text=Laptops'
    },
    {
        id: 'headphones',
        name: 'Headphones',
        tagline: 'Nexora Pulse ANC',
        spec: 'Lossless • Spatial Audio',
        description: 'Adaptive noise-cancelling over-ear headphones tuned for studio clarity, plush acoustic isolation, and 40-hour wireless playback.',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=85',
        fallback: 'https://placehold.co/500x650/0F172A/38BDF8?text=Headphones'
    },
    {
        id: 'smart-watch',
        name: 'Smart Watch',
        tagline: 'Nexora Watch Ultra',
        spec: 'Sapphire • Dual GPS',
        description: 'Precision wrist telemetry with multi-band GPS, continuous biometric insights, and a rugged sapphire display for training and travel.',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=85',
        fallback: 'https://placehold.co/500x650/0F172A/38BDF8?text=Smart+Watch'
    },
    {
        id: 'tablet',
        name: 'Tablet',
        tagline: 'Nexora Slate Pro',
        spec: 'ProMotion • Stylus Ready',
        description: 'Edge-to-edge canvas tablets engineered for digital sketching, split-screen multitasking, and ultra-low-latency stylus precision.',
        image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=85',
        fallback: 'https://placehold.co/500x650/0F172A/38BDF8?text=Tablet'
    },
    {
        id: 'accessories',
        name: 'Accessories',
        tagline: 'Nexora MagDock & Gear',
        spec: 'GaN 140W • Thunderbolt',
        description: 'CNC-machined charging docks, high-speed Thunderbolt hubs, and precision peripherals that complete your everyday setup.',
        image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=85',
        fallback: 'https://placehold.co/500x650/0F172A/38BDF8?text=Accessories'
    }
];

// =========================================================================
// 2. 3D CAROUSEL STATE & GEOMETRY
// =========================================================================
let activeIndex = 0;
let currentRotationAngle = 0;
let isAutoRotating = true;
let autoRotateTimer = null;
let bagCount = 1;

const totalItems = devices.length;
const angleStep = 360 / totalItems;

function getCarouselRadius() {
    return window.innerWidth >= 1280 ? 328 : 272;
}

function initCarousel() {
    const ring = document.getElementById('carousel-ring');
    const footerContainer = document.getElementById('footer-categories');
    const radius = getCarouselRadius();

    ring.innerHTML = '';
    footerContainer.innerHTML = '';

    devices.forEach((device, index) => {
        const itemAngle = index * angleStep;

        const card = document.createElement('div');
        card.className = `carousel-card bg-[#0b152c] cursor-pointer group ${index === 0 ? 'is-active' : ''}`;
        card.dataset.index = index;
        card.style.transform = `rotateY(${itemAngle}deg) translateZ(${radius}px)`;
        card.style.animationDelay = `${(index * 0.45).toFixed(2)}s`;

        card.innerHTML = `
            <div class="w-full h-full rounded-[1.35rem] overflow-hidden">
                <img 
                    src="${device.image}" 
                    alt="${device.name}" 
                    onerror="this.onerror=null;this.src='${device.fallback}';"
                    class="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    draggable="false"
                />
            </div>
            <div class="card-floor-reflection" aria-hidden="true">
                <img 
                    src="${device.image}" 
                    alt="" 
                    onerror="this.onerror=null;this.src='${device.fallback}';"
                    class="w-full h-full object-cover object-center"
                    draggable="false"
                />
            </div>
        `;

        card.addEventListener('click', () => {
            selectDevice(index);
        });

        ring.appendChild(card);

        const footerBtn = document.createElement('button');
        footerBtn.type = 'button';
        footerBtn.dataset.index = index;
        footerBtn.onclick = () => selectDevice(index);
        footerBtn.className = `footer-cat-btn px-3.5 py-1.5 rounded-full text-xs xl:text-sm font-medium transition-all duration-300 flex items-center gap-2 cursor-pointer ${
            index === 0 
            ? 'bg-sky-500/15 text-white border border-sky-400/50 shadow-sm shadow-sky-500/20' 
            : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04] border border-transparent'
        }`;

        footerBtn.innerHTML = `
            <span class="cat-dot w-1.5 h-1.5 rounded-full transition-all ${index === 0 ? 'bg-sky-400 scale-125' : 'bg-slate-600'}"></span>
            <span>${device.name}</span>
        `;

        footerContainer.appendChild(footerBtn);
    });

    updateActiveStateUI();
}

function selectDevice(targetIndex) {
    const normalizedTarget = ((targetIndex % totalItems) + totalItems) % totalItems;
    let diff = normalizedTarget - activeIndex;
    if (diff > totalItems / 2) diff -= totalItems;
    if (diff < -totalItems / 2) diff += totalItems;

    activeIndex = normalizedTarget;
    currentRotationAngle -= diff * angleStep;

    const ring = document.getElementById('carousel-ring');
    ring.style.transform = `rotateY(${currentRotationAngle}deg)`;

    updateActiveStateUI();
    resetAutoRotateTimer();
}

function rotateCarousel(direction) {
    selectDevice(activeIndex + direction);
}

function updateActiveStateUI() {
    const currentDevice = devices[activeIndex];

    document.querySelectorAll('.carousel-card').forEach((card, idx) => {
        if (idx === activeIndex) {
            card.classList.add('is-active');
        } else {
            card.classList.remove('is-active');
        }
    });

    document.querySelectorAll('.footer-cat-btn').forEach((btn, idx) => {
        const dot = btn.querySelector('.cat-dot');
        if (idx === activeIndex) {
            btn.className = 'footer-cat-btn px-3.5 py-1.5 rounded-full text-xs xl:text-sm font-semibold transition-all duration-300 flex items-center gap-2 cursor-pointer bg-sky-500/20 text-white border border-sky-400/60 shadow-md shadow-sky-500/15';
            dot.className = 'cat-dot w-2 h-2 rounded-full bg-sky-400 transition-all';
        } else {
            btn.className = 'footer-cat-btn px-3.5 py-1.5 rounded-full text-xs xl:text-sm font-medium transition-all duration-300 flex items-center gap-2 cursor-pointer text-slate-400 hover:text-slate-200 hover:bg-white/[0.04] border border-transparent';
            dot.className = 'cat-dot w-1.5 h-1.5 rounded-full bg-slate-600 transition-all';
        }
    });

    const badgeEl = document.getElementById('device-badge');
    const descEl = document.getElementById('device-description');
    const btnLabelEl = document.getElementById('explore-btn-label');

    badgeEl.textContent = `NEXORA ${currentDevice.name.toUpperCase()} SERIES`;
    descEl.style.opacity = '0.35';
    setTimeout(() => {
        descEl.textContent = currentDevice.description;
        descEl.style.opacity = '1';
    }, 140);
    btnLabelEl.textContent = `Explore ${currentDevice.name}`;
}

function startAutoRotate() {
    stopAutoRotate();
    autoRotateTimer = setInterval(() => {
        if (isAutoRotating) {
            rotateCarousel(1);
        }
    }, 3400);
}

function stopAutoRotate() {
    if (autoRotateTimer) clearInterval(autoRotateTimer);
}

function resetAutoRotateTimer() {
    if (isAutoRotating) {
        startAutoRotate();
    }
}

const viewport = document.getElementById('carousel-viewport');
let dragStartX = 0;
let isDragging = false;

viewport.addEventListener('mouseenter', () => {
    isAutoRotating = false;
    stopAutoRotate();
});

viewport.addEventListener('mouseleave', () => {
    if (!isDragging) {
        isAutoRotating = true;
        startAutoRotate();
    }
});

viewport.addEventListener('pointerdown', (e) => {
    dragStartX = e.clientX;
    isDragging = true;
});

window.addEventListener('pointerup', (e) => {
    if (!isDragging) return;
    isDragging = false;
    const deltaX = e.clientX - dragStartX;
    if (Math.abs(deltaX) > 40) {
        rotateCarousel(deltaX < 0 ? 1 : -1);
    }
});

window.addEventListener('resize', () => {
    const radius = getCarouselRadius();
    document.querySelectorAll('.carousel-card').forEach((card, index) => {
        card.style.transform = `rotateY(${index * angleStep}deg) translateZ(${radius}px)`;
    });
});

// =========================================================================
// 3. SEGMENT 2: DUAL LED MARQUEE, LIVE IST CLOCK & SCROLL LETTER REVEAL
// =========================================================================
function updateIndiaClock() {
    const clockEls = document.querySelectorAll('.ist-live-clock');
    if (!clockEls.length) return;
    const now = new Date();
    const istTimeStr = now.toLocaleTimeString('en-US', {
        timeZone: 'Asia/Kolkata',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });
    clockEls.forEach(el => {
        el.textContent = istTimeStr;
    });
}

function initSegmentTwo() {
    updateIndiaClock();
    setInterval(updateIndiaClock, 1000);

    const phrases = [
        "Ships in 24 hours",
        "No cost EMI",
        "Genuine serial numbers",
        "Free express delivery over ₹5000",
        "7-day replacement",
        "Genuine serial numbers"
    ];

    const geminiLogoSvg = `
        <svg class="w-4 h-4 mx-4 shrink-0 inline-block" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 2C12.3 7.4 16.6 11.7 22 12C16.6 12.3 12.3 16.6 12 22C11.7 16.6 7.4 12.3 2 12C7.4 11.7 11.7 7.4 12 2Z" fill="url(#gemini-grad)"/>
            <defs>
                <linearGradient id="gemini-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#38BDF8"/>
                    <stop offset="0.55" stop-color="#6366F1"/>
                    <stop offset="1" stop-color="#A855F7"/>
                </linearGradient>
            </defs>
        </svg>
    `;

    function buildMarqueeTrack(textColorClass) {
        const repeated = [...phrases, ...phrases, ...phrases, ...phrases];
        return repeated.map(phrase => `
            <span class="inline-flex items-center whitespace-nowrap text-xs sm:text-sm font-semibold tracking-wide uppercase ${textColorClass}">
                <span>${phrase}</span>
                ${geminiLogoSvg}
            </span>
        `).join('');
    }

    const leftTrack = document.getElementById('marquee-row-left');
    const rightTrack = document.getElementById('marquee-row-right');
    if (leftTrack) leftTrack.innerHTML = buildMarqueeTrack('text-[#090d16]');
    if (rightTrack) rightTrack.innerHTML = buildMarqueeTrack('text-slate-400');

    const statementEl = document.getElementById('scroll-reveal-statement');
    if (!statementEl) return;

    const rawText = statementEl.textContent.trim().replace(/\s+/g, ' ');
    const words = rawText.split(' ');
    statementEl.innerHTML = words.map(word => {
        const charsHtml = Array.from(word).map(ch => `<span class="reveal-char">${ch}</span>`).join('');
        return `<span class="inline-block whitespace-nowrap">${charsHtml}</span>`;
    }).join(' ');

    const charSpans = Array.from(statementEl.querySelectorAll('.reveal-char'));
    const segment2El = document.getElementById('segment-2');

    function updateLetterRevealOnScroll() {
        const rect = segment2El.getBoundingClientRect();
        const viewportH = window.innerHeight;
        const startTrigger = viewportH * 0.85;
        const endTrigger = viewportH * 0.05;
        const rawProgress = (startTrigger - rect.top) / (startTrigger - endTrigger);
        const progress = Math.max(0, Math.min(1, rawProgress));
        const activeCharCount = Math.floor(progress * charSpans.length);

        for (let i = 0; i < charSpans.length; i++) {
            if (i < activeCharCount) {
                charSpans[i].classList.add('is-revealed');
            } else {
                charSpans[i].classList.remove('is-revealed');
            }
        }
    }

    window.addEventListener('scroll', updateLetterRevealOnScroll, { passive: true });
    window.addEventListener('resize', updateLetterRevealOnScroll, { passive: true });
    updateLetterRevealOnScroll();
}

// =========================================================================
// 4. SMOOTH MOUSE-FOLLOWING BLUE DOT INSIDE A CIRCLE INDICATOR
// =========================================================================
function initCursorFollower() {
    const follower = document.getElementById('custom-cursor-follower');
    if (!follower) return;

    let mouseX = -100;
    let mouseY = -100;
    let currentX = -100;
    let currentY = -100;
    let isVisible = false;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (!isVisible) {
            currentX = mouseX;
            currentY = mouseY;
            isVisible = true;
            follower.style.opacity = '1';
        }

        const productCardTarget = e.target.closest('.buying-card');
        const interactiveTarget = e.target.closest('a, button, input, .carousel-card, .tilt-card, [role="button"]');

        if (productCardTarget) {
            follower.classList.remove('is-hovering');
            follower.classList.add('is-view-mode');
        } else if (interactiveTarget) {
            follower.classList.remove('is-view-mode');
            follower.classList.add('is-hovering');
        } else {
            follower.classList.remove('is-view-mode');
            follower.classList.remove('is-hovering');
        }
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
        isVisible = false;
        follower.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
        if (mouseX >= 0 && mouseY >= 0) {
            isVisible = true;
            follower.style.opacity = '1';
        }
    });

    function animateCursor() {
        currentX += (mouseX - currentX) * 0.22;
        currentY += (mouseY - currentY) * 0.22;

        follower.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
        requestAnimationFrame(animateCursor);
    }

    requestAnimationFrame(animateCursor);
}

// =========================================================================
// 5. SEGMENT 3: 3D TILT CARD PHYSICS & SPECULAR GLARE
// =========================================================================
function initSegmentThreeTilt() {
    const tiltCards = document.querySelectorAll('.tilt-card');
    const maxTiltDeg = 10;

    tiltCards.forEach((card) => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const relX = (e.clientX - rect.left) / rect.width;
            const relY = (e.clientY - rect.top) / rect.height;

            const rotateY = (relX - 0.5) * (maxTiltDeg * 2);
            const rotateX = (0.5 - relY) * (maxTiltDeg * 2);

            card.style.setProperty('--glare-x', `${(relX * 100).toFixed(1)}%`);
            card.style.setProperty('--glare-y', `${(relY * 100).toFixed(1)}%`);
            card.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        });
    });
}

function selectDeviceAndScroll(deviceIndex) {
    selectDevice(deviceIndex);
    openCatalogueWithCategory(devices[deviceIndex].name);
}

// =========================================================================
// 5B. MULTI-PAGE SWITCHING: CATALOGUE, NEW IN, PC BUILDER & OFFERS
// =========================================================================
const randomImagePool = [
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=85"
];

const fullCatalogueProducts = [
    { id: 'cat-ph-1', category: 'Smartphone', brand: 'Apple', name: 'iPhone 16 Pro', priceNum: 119900, price: '₹1,19,900', oldPrice: '₹1,29,900', rating: 4.9, reviews: 318, details: 'Titanium flagship phone with pro camera array and A18 Pro chip.', colors: ['Black Titanium', 'Natural Titanium'], storages: ['128GB', '256GB', '512GB'], image: randomImagePool[0] },
    { id: 'cat-ph-2', category: 'Smartphone', brand: 'Samsung', name: 'Galaxy S25', priceNum: 79999, price: '₹79,999', oldPrice: '₹85,999', rating: 4.7, reviews: 204, details: 'Compact flagship smartphone with 120Hz AMOLED screen and fast charging.', colors: ['Icyblue', 'Silver Shadow'], storages: ['128GB', '256GB'], image: randomImagePool[0] },
    { id: 'cat-ph-3', category: 'Smartphone', brand: 'Nexora', name: 'Nexora Phone X1', priceNum: 64999, price: '₹64,999', oldPrice: '₹71,999', rating: 4.6, reviews: 142, details: 'Clean OLED display, high-capacity battery, and verified serial warranty.', colors: ['Midnight Blue', 'Slate'], storages: ['256GB', '512GB'], image: randomImagePool[0] },
    { id: 'cat-lp-1', category: 'Laptops', brand: 'Apple', name: 'MacBook Air 15" M3', priceNum: 134900, price: '₹1,34,900', oldPrice: '₹1,44,900', rating: 4.9, reviews: 265, details: 'Fanless silent performance, 18-hour battery life, and Liquid Retina display.', colors: ['Midnight', 'Starlight'], storages: ['256GB', '512GB', '1TB'], image: randomImagePool[1] },
    { id: 'cat-lp-2', category: 'Laptops', brand: 'Dell', name: 'XPS 14 Creator', priceNum: 199990, price: '₹1,99,990', oldPrice: '₹2,19,990', rating: 4.5, reviews: 98, details: 'CNC machined aluminum laptop with InfinityEdge display and high-wattage charging.', colors: ['Platinum', 'Graphite'], storages: ['512GB SSD', '1TB SSD'], image: randomImagePool[1] },
    { id: 'cat-lp-3', category: 'Laptops', brand: 'Asus', name: 'ROG Zephyrus G14', priceNum: 164990, price: '₹1,64,990', oldPrice: '₹1,79,990', rating: 4.8, reviews: 173, details: 'Portable high-refresh OLED gaming and creative workstation.', colors: ['Eclipse Gray', 'Platinum White'], storages: ['1TB SSD', '2TB SSD'], image: randomImagePool[1] },
    { id: 'cat-hp-1', category: 'Headphones', brand: 'Sony', name: 'WH-1000XM5', priceNum: 26990, price: '₹26,990', oldPrice: '₹34,990', rating: 4.7, reviews: 134, details: 'Adaptive noise cancellation and crystal-clear call microphones.', colors: ['Black', 'Silver'], storages: ['Standard'], image: randomImagePool[2] },
    { id: 'cat-hp-2', category: 'Headphones', brand: 'Apple', name: 'AirPods Max USB-C', priceNum: 59900, price: '₹59,900', oldPrice: '₹64,900', rating: 4.8, reviews: 161, details: 'Custom acoustic design with spatial audio and knit mesh canopy.', colors: ['Midnight', 'Blue', 'Starlight'], storages: ['Standard'], image: randomImagePool[2] },
    { id: 'cat-hp-3', category: 'Headphones', brand: 'Nexora', name: 'Studio Wave ANC', priceNum: 14990, price: '₹14,990', oldPrice: '₹18,990', rating: 3.9, reviews: 77, details: 'Lightweight everyday wireless headphones with 45h playback.', colors: ['Obsidian', 'Sand'], storages: ['Standard'], image: randomImagePool[2] },
    { id: 'cat-sw-1', category: 'Smart Watch', brand: 'Apple', name: 'Watch Series 10', priceNum: 46900, price: '₹46,900', oldPrice: '₹49,900', rating: 4.8, reviews: 192, details: 'Thinnest Apple Watch design with wide-angle OLED display.', colors: ['Jet Black', 'Rose Gold'], storages: ['42mm', '46mm'], image: randomImagePool[3] },
    { id: 'cat-sw-2', category: 'Smart Watch', brand: 'Samsung', name: 'Galaxy Watch7', priceNum: 29999, price: '₹29,999', oldPrice: '₹33,999', rating: 4.4, reviews: 115, details: 'Dual-frequency GPS and wellness tracking in a sleek dial.', colors: ['Green', 'Cream'], storages: ['40mm', '44mm'], image: randomImagePool[3] },
    { id: 'cat-tb-1', category: 'Tablets', brand: 'Apple', name: 'iPad Air 13" M2', priceNum: 79900, price: '₹79,900', oldPrice: '₹84,900', rating: 4.9, reviews: 154, details: 'Large Liquid Retina display with M2 speed and stylus support.', colors: ['Space Gray', 'Blue'], storages: ['128GB', '256GB', '512GB'], image: randomImagePool[4] },
    { id: 'cat-tb-2', category: 'Tablets', brand: 'Samsung', name: 'Galaxy Tab S10+', priceNum: 90999, price: '₹90,999', oldPrice: '₹99,999', rating: 4.6, reviews: 89, details: 'Anti-reflective AMOLED display with S Pen included in box.', colors: ['Moonstone Gray', 'Platinum Silver'], storages: ['256GB', '512GB'], image: randomImagePool[4] },
    { id: 'cat-ac-1', category: 'Accessories', brand: 'Nexora', name: 'MagDock 3-in-1', priceNum: 5999, price: '₹5,999', oldPrice: '₹7,499', rating: 4.5, reviews: 210, details: 'Magnetic fast wireless charging stand for phone, watch, and earbuds.', colors: ['Matte Black', 'White'], storages: ['3-in-1 Stand'], image: randomImagePool[5] },
    { id: 'cat-ac-2', category: 'Accessories', brand: 'Dell', name: 'Thunderbolt Dock WD22TB4', priceNum: 24999, price: '₹24,999', oldPrice: '₹28,999', rating: 4.2, reviews: 63, details: 'Multi-display workstation hub with high-wattage host delivery.', colors: ['Black'], storages: ['180W Adapter'], image: randomImagePool[5] }
];

const pcPartsList = [
    { key: 'Processor', note: '16-Core / 24-Thread Boost' },
    { key: 'Motherboard', note: 'PCIe 5.0 • Wi-Fi 7' },
    { key: 'Memory', note: 'DDR5 Dual-Channel Kit' },
    { key: 'Graphics Card', note: 'Ray-Tracing Studio GPU' },
    { key: 'Cooler', note: '360mm Liquid / Vapor' },
    { key: 'Power Supply', note: '80+ Gold Modular ATX 3.1' },
    { key: 'Case', note: 'Tempered Glass Airflow' },
    { key: 'Storage', note: 'Gen4 / Gen5 NVMe SSD' }
];

const pcRigOptions = [
    { id: 'pc-vertex', name: 'Vertex', badge: 'Flagship Rig', price: '₹1,84,900', spec: 'Vertex X900 Series • High-FPS & 4K Rendering', image: randomImagePool[1] },
    { id: 'pc-corex', name: 'Corex', badge: 'Creator Rig', price: '₹1,49,900', spec: 'Corex Pro V7 • Balanced Compute & Thermals', image: randomImagePool[5] },
    { id: 'pc-aether', name: 'Aether Mini', badge: 'Compact SFF', price: '₹1,24,900', spec: 'Aether SFF • Quiet Desk Footprint', image: randomImagePool[4] },
    { id: 'pc-titan', name: 'Titan Studio', badge: 'Workstation', price: '₹2,39,900', spec: 'Titan Max • Heavy Simulation & AI', image: randomImagePool[1] }
];

let activePcComponentSlot = 'Processor';
let activeNewInCategory = 'All';

function showSubPageShell(pageId) {
    const mainView = document.getElementById('storefront-main-view');
    const detailPage = document.getElementById('product-detail-page');
    const subShell = document.getElementById('subpages-shell');

    if (mainView) mainView.classList.add('hidden');
    if (detailPage) detailPage.classList.add('hidden');
    if (subShell) subShell.classList.remove('hidden');

    ['catalogue-page', 'new-in-page', 'pc-builder-page', 'offers-page'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            if (id === pageId) el.classList.remove('hidden');
            else el.classList.add('hidden');
        }
    });

    document.querySelectorAll('.subpage-nav-link').forEach(link => {
        const target = link.dataset.subnav;
        const activeMap = {
            'catalogue': 'catalogue-page',
            'new-in': 'new-in-page',
            'pc-builder': 'pc-builder-page',
            'offers': 'offers-page'
        };
        if (activeMap[target] === pageId) {
            link.classList.add('text-purple-700', 'font-bold');
        } else {
            link.classList.remove('text-purple-700', 'font-bold');
        }
    });

    updateBagBadges();
    lucide.createIcons();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openSubPage(event, pageName) {
    if (event) event.preventDefault();
    if (pageName === 'catalogue') {
        showSubPageShell('catalogue-page');
        renderCatalogueCards(fullCatalogueProducts);
    } else if (pageName === 'new-in') {
        showSubPageShell('new-in-page');
        renderNewInCards();
    } else if (pageName === 'pc-builder') {
        showSubPageShell('pc-builder-page');
        renderPcBuilderUI();
    } else if (pageName === 'offers') {
        showSubPageShell('offers-page');
    }
}

function openCatalogueWithCategory(categoryName) {
    showSubPageShell('catalogue-page');
    const boxes = document.querySelectorAll('input[name="catFilter"]');
    boxes.forEach(cb => {
        cb.checked = (cb.value === categoryName);
    });
    applyCatalogueFilters();
}

function returnToStorefrontSection(event, selector) {
    if (event) event.preventDefault();
    const subShell = document.getElementById('subpages-shell');
    const detailPage = document.getElementById('product-detail-page');
    const mainView = document.getElementById('storefront-main-view');
    if (subShell) subShell.classList.add('hidden');
    if (detailPage) detailPage.classList.add('hidden');
    if (mainView) mainView.classList.remove('hidden');
    lucide.createIcons();
    const target = document.querySelector(selector);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
}

function toggleFilterBody() {
    const body = document.getElementById('catalogue-filter-body');
    if (body) body.classList.toggle('hidden');
}

function handleCategoryCheckbox(changedCb) {
    const allBoxes = Array.from(document.querySelectorAll('input[name="catFilter"]'));
    const allCatBox = allBoxes.find(b => b.value === 'All Category');
    if (changedCb.value === 'All Category' && changedCb.checked) {
        allBoxes.forEach(b => { if (b.value !== 'All Category') b.checked = false; });
    } else {
        const anySpecific = allBoxes.some(b => b.value !== 'All Category' && b.checked);
        if (allCatBox) allCatBox.checked = !anySpecific;
    }
}

function resetCatalogueFilters() {
    document.querySelectorAll('input[name="catFilter"]').forEach(cb => {
        cb.checked = (cb.value === 'All Category');
    });
    document.querySelectorAll('input[name="brandFilter"]').forEach(cb => { cb.checked = false; });
    document.querySelectorAll('input[name="ratingFilter"]').forEach(cb => { cb.checked = false; });
    const minInput = document.getElementById('cat-min-price');
    const maxInput = document.getElementById('cat-max-price');
    if (minInput) minInput.value = '';
    if (maxInput) maxInput.value = '';
    applyCatalogueFilters();
}

function applyCatalogueFilters() {
    const selectedCats = Array.from(document.querySelectorAll('input[name="catFilter"]:checked')).map(c => c.value);
    const selectedBrands = Array.from(document.querySelectorAll('input[name="brandFilter"]:checked')).map(c => c.value);
    const selectedRatings = Array.from(document.querySelectorAll('input[name="ratingFilter"]:checked')).map(c => parseFloat(c.value));
    const minVal = parseFloat(document.getElementById('cat-min-price')?.value || '');
    const maxVal = parseFloat(document.getElementById('cat-max-price')?.value || '');

    const filtered = fullCatalogueProducts.filter(prod => {
        const catMatch = selectedCats.length === 0 || selectedCats.includes('All Category') || selectedCats.includes(prod.category);
        const brandMatch = selectedBrands.length === 0 || selectedBrands.includes(prod.brand);
        const minMatch = isNaN(minVal) || prod.priceNum >= minVal;
        const maxMatch = isNaN(maxVal) || prod.priceNum <= maxVal;
        const ratingMatch = selectedRatings.length === 0 || selectedRatings.some(minR => prod.rating >= minR);
        return catMatch && brandMatch && minMatch && maxMatch && ratingMatch;
    });

    renderCatalogueCards(filtered);
}

function buildHoverSwapCardHtml(prod) {
    return `
        <article
            onclick="openCatalogueProductById('${prod.id}')"
            onmouseenter="swapCardRandomImage(this, '${prod.image}')"
            onmouseleave="restoreCardImage(this, '${prod.image}')"
            class="group rounded-2xl bg-white border border-slate-200 hover:border-purple-400 shadow-xs hover:shadow-lg transition-all cursor-pointer overflow-hidden flex flex-col"
        >
            <div class="relative aspect-[4/3.4] w-full bg-slate-100 overflow-hidden">
                <img
                    src="${prod.image}"
                    alt="${prod.name}"
                    onerror="this.onerror=null;this.src='https://placehold.co/600x450/e2e8f0/0f172a?text=Nexora';"
                    class="swap-card-img w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    draggable="false"
                />
                <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 text-[11px] font-bold text-[#090d16] border border-slate-200">
                    ${prod.category}
                </span>
            </div>
            <div class="p-4 flex-1 flex flex-col justify-between space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                    <span class="text-xs font-bold uppercase tracking-wider text-purple-700">${prod.brand}</span>
                    <span class="text-xs font-semibold text-slate-700">★ ${prod.rating} <span class="text-slate-400">(${prod.reviews})</span></span>
                </div>
                <h3 class="font-display text-base font-bold text-[#090d16] truncate">${prod.name}</h3>
                <div class="flex items-center justify-between pt-2 border-t border-slate-100">
                    <div class="flex items-baseline gap-2">
                        <span class="text-sm font-bold text-[#090d16]">${prod.price}</span>
                        <span class="text-xs text-slate-400 line-through">${prod.oldPrice}</span>
                    </div>
                    <button type="button" onclick="event.stopPropagation(); bagCount += 1; updateBagBadges(); showToast('Added ${prod.name} to bag');" class="px-3 py-1.5 rounded-full bg-[#090d16] hover:bg-purple-700 text-white text-xs font-semibold transition-colors cursor-pointer">
                        + Add
                    </button>
                </div>
            </div>
        </article>
    `;
}

function swapCardRandomImage(cardEl, originalSrc) {
    const img = cardEl.querySelector('.swap-card-img');
    if (!img) return;
    const candidates = randomImagePool.filter(u => u !== originalSrc);
    const picked = candidates[Math.floor(Math.random() * candidates.length)] || originalSrc;
    img.src = picked;
}

function restoreCardImage(cardEl, originalSrc) {
    const img = cardEl.querySelector('.swap-card-img');
    if (img) img.src = originalSrc;
}

function renderCatalogueCards(list) {
    const grid = document.getElementById('catalogue-products-grid');
    const countLabel = document.getElementById('catalogue-count-label');
    if (!grid) return;

    if (countLabel) {
        countLabel.textContent = `Showing ${list.length} device${list.length === 1 ? '' : 's'}`;
    }

    if (list.length === 0) {
        grid.innerHTML = `<div class="col-span-full rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center text-sm text-slate-600">No devices match these filters. Try resetting or widening price/rating.</div>`;
        return;
    }

    grid.innerHTML = list.map(buildHoverSwapCardHtml).join('');
}

function openCatalogueProductById(id) {
    const found = fullCatalogueProducts.find(p => p.id === id);
    if (found) {
        openProductDetail({
            id: found.id,
            brand: found.brand,
            name: found.name,
            rating: String(found.rating),
            reviews: found.reviews,
            price: found.price,
            oldPrice: found.oldPrice,
            availability: 'In Stock • Ships in 24h with Serial Warranty',
            details: found.details,
            colors: found.colors,
            storages: found.storages,
            image: found.image,
            fallback: 'https://placehold.co/600x700/e2e8f0/0f172a?text=Nexora'
        });
    }
}

function filterNewInBy(category) {
    activeNewInCategory = category;
    renderNewInCards();
}

function renderNewInCards() {
    const grid = document.getElementById('new-in-products-grid');
    if (!grid) return;
    const source = activeNewInCategory === 'All'
        ? fullCatalogueProducts
        : fullCatalogueProducts.filter(p => p.category === activeNewInCategory);
    grid.innerHTML = source.map(buildHoverSwapCardHtml).join('');
}

function renderPcBuilderUI() {
    const boxesWrap = document.getElementById('pc-part-boxes');
    const cardsWrap = document.getElementById('pc-builder-cards');
    const activeSlotLabel = document.getElementById('pc-builder-active-slot');

    if (activeSlotLabel) {
        activeSlotLabel.textContent = `Selected Slot: ${activePcComponentSlot}`;
    }

    if (boxesWrap) {
        boxesWrap.innerHTML = pcPartsList.map(part => {
            const isSel = part.key === activePcComponentSlot;
            return `
                <button
                    type="button"
                    onclick="selectPcPartSlot('${part.key}')"
                    class="p-3 rounded-2xl text-left border transition-all cursor-pointer ${
                        isSel
                            ? 'bg-purple-700 text-white border-purple-700 shadow-sm'
                            : 'bg-white text-[#090d16] border-slate-200 hover:border-purple-400'
                    }"
                >
                    <div class="text-xs font-bold">${part.key}</div>
                    <div class="text-[10px] mt-0.5 ${isSel ? 'text-purple-100' : 'text-slate-500'}">${part.note}</div>
                </button>
            `;
        }).join('');
    }

    if (cardsWrap) {
        cardsWrap.innerHTML = pcRigOptions.map(rig => `
            <article
                onclick="openProductDetail({ id: '${rig.id}', brand: 'Nexora PC Builder', name: '${rig.name} (${activePcComponentSlot})', rating: '4.9', reviews: 128, price: '${rig.price}', oldPrice: '', availability: 'In Stock • Custom Assembled & Tested', details: '${rig.spec} — configured with ${activePcComponentSlot} module.', colors: ['Matte Obsidian', 'Arctic White'], storages: ['1TB NVMe', '2TB NVMe'], image: '${rig.image}', fallback: 'https://placehold.co/600x400/e2e8f0/0f172a?text=Nexora+PC' })"
                class="group rounded-2xl bg-white border border-slate-200 hover:border-purple-500 overflow-hidden shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col sm:flex-row"
            >
                <div class="w-full sm:w-44 h-44 sm:h-auto bg-slate-100 shrink-0 overflow-hidden">
                    <img src="${rig.image}" alt="${rig.name}" class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div class="p-5 flex flex-col justify-between flex-1 space-y-2">
                    <div>
                        <span class="text-[11px] font-bold uppercase tracking-wider text-purple-700">${rig.badge} • ${activePcComponentSlot}</span>
                        <h3 class="font-display text-xl font-bold text-[#090d16] mt-0.5">${rig.name}</h3>
                        <p class="text-xs text-slate-600 mt-1">${rig.spec}</p>
                    </div>
                    <div class="flex items-center justify-between pt-2 border-t border-slate-100">
                        <span class="font-display text-base font-bold text-[#090d16]">${rig.price}</span>
                        <span class="text-xs font-semibold text-purple-700">Configure →</span>
                    </div>
                </div>
            </article>
        `).join('');
    }
}

function selectPcPartSlot(slotKey) {
    activePcComponentSlot = slotKey;
    renderPcBuilderUI();
    showToast(`Configured ${slotKey} for your PC build`);
}

function handleSubpageSearchEnter(event) {
    if (event.key === 'Enter') {
        const q = event.target.value.trim().toLowerCase();
        if (!q) return;
        showSubPageShell('catalogue-page');
        const matches = fullCatalogueProducts.filter(p =>
            p.name.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
        );
        renderCatalogueCards(matches.length ? matches : fullCatalogueProducts);
    }
}

function updateBagBadges() {
    const navBadge = document.getElementById('nav-bag-badge');
    const subBadge = document.getElementById('subpage-bag-badge');
    const detailCount = document.getElementById('detail-bag-count');
    if (navBadge) navBadge.textContent = String(bagCount);
    if (subBadge) subBadge.textContent = String(bagCount);
    if (detailCount) detailCount.textContent = String(bagCount);
}

function pdpAddToCart() {
    if (!currentPdpProduct) return;
    bagCount += pdpQuantity;
    updateBagBadges();
    const title = currentPdpProduct.name || currentPdpProduct.title;
    showToast(`Added ${pdpQuantity} × ${title} (${pdpSelectedColor}, ${pdpSelectedStorage}) to Cart`);
}

function pdpBuyNow() {
    if (!currentPdpProduct) return;
    const title = currentPdpProduct.name || currentPdpProduct.title;
    showToast(`Proceeding to Express Checkout: ${pdpQuantity} × ${title} (${currentPdpProduct.price})`);
}

function renderPdpReviews() {
    const list = document.getElementById('pdp-reviews-list');
    if (!list) return;
    list.innerHTML = sampleReviews.map(rev => `
        <article class="rounded-2xl bg-slate-50 border border-slate-200 p-5 flex flex-col justify-between space-y-3">
            <div class="space-y-2">
                <div class="flex items-center justify-between">
                    <span class="inline-flex items-center gap-1 text-xs font-bold text-[#090d16]">
                        <i data-lucide="star" class="w-3.5 h-3.5 fill-amber-400 text-amber-400"></i>
                        ${rev.rating}
                    </span>
                    <span class="text-[11px] text-slate-400">${rev.city}</span>
                </div>
                <h3 class="text-sm font-bold text-[#090d16]">${rev.title}</h3>
                <p class="text-xs text-slate-600 leading-relaxed">${rev.comment}</p>
            </div>
            <p class="text-[11px] font-semibold text-slate-500 pt-2 border-t border-slate-200/80">${rev.author}</p>
        </article>
    `).join('');
}

function renderPdpRelated(currentId) {
    const grid = document.getElementById('pdp-related-grid');
    if (!grid) return;
    const others = getAllCatalogProducts().filter(p => p.id !== currentId).slice(0, 4);
    grid.innerHTML = others.map(item => `
        <article onclick="openProductDetailById('${item.id}')" class="group rounded-2xl bg-white border border-slate-200 hover:border-slate-400 overflow-hidden shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col">
            <div class="aspect-square w-full bg-slate-100 overflow-hidden">
                <img src="${item.image}" alt="${item.name || item.title}" onerror="this.onerror=null;this.src='${item.fallback}';" class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div class="p-4 flex flex-col justify-between flex-1 space-y-2">
                <div>
                    <p class="text-[11px] font-bold uppercase tracking-wider text-slate-400">${item.brand || 'Nexora'}</p>
                    <h3 class="text-sm font-bold text-[#090d16] truncate">${item.name || item.title}</h3>
                </div>
                <div class="flex items-center justify-between pt-1">
                    <span class="text-sm font-bold text-[#090d16]">${item.price}</span>
                    <span class="text-xs font-semibold text-slate-600 group-hover:text-[#090d16]">View →</span>
                </div>
            </div>
        </article>
    `).join('');
}

function handleContactSubmit(e) {
    e.preventDefault();
    e.target.reset();
    showToast('Message sent to Nexora Support. We will reply shortly.');
}

function setBuyingFilter(filterKey) {
    activeBuyingFilter = filterKey;

    document.querySelectorAll('.seg4-filter-btn').forEach(btn => {
        const isActive = btn.dataset.filter === filterKey;
        btn.className = `seg4-filter-btn px-4 py-2 rounded-full text-xs sm:text-sm transition-all cursor-pointer ${
            isActive
                ? 'font-semibold bg-[#090d16] text-white shadow-sm'
                : 'font-medium bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-[#090d16]'
        }`;
    });

    const seeAllLabel = document.getElementById('seg4-see-all-label');
    if (seeAllLabel) {
        const labelMap = {
            editors: "See all editor's picks",
            trending: "See all trending devices",
            landed: "See all just landed gear"
        };
        seeAllLabel.textContent = labelMap[filterKey] || "See all editor's picks";
    }

    renderBuyingCards();
}

function toggleProductHeart(event, filterKey, productId) {
    event.stopPropagation();
    const list = buyingProductsByFilter[filterKey] || [];
    const item = list.find(p => p.id === productId);
    if (!item) return;
    item.liked = !item.liked;
    renderBuyingCards();
    showToast(item.liked ? `Saved ${item.brand} ${item.name} to wishlist` : `Removed ${item.name} from wishlist`);
}

function addBuyingProductToBag(event, brand, name, price) {
    event.stopPropagation();
    bagCount += 1;
    updateBagBadges();
    showToast(`Added ${brand} ${name} (${price}) to bag`);
}

function handleSeeAllPicks() {
    const firstItem = (buyingProductsByFilter[activeBuyingFilter] || buyingProductsByFilter.editors)[0];
    if (firstItem) {
        openProductDetail(firstItem);
    }
}

function renderBuyingCards() {
    const grid = document.getElementById('seg4-cards-grid');
    if (!grid) return;

    const items = buyingProductsByFilter[activeBuyingFilter] || [];
    grid.innerHTML = items.map(item => `
        <div class="buying-card-wrap w-full h-full min-h-0">
            <div onclick="openProductDetailById('${item.id}')" class="buying-card group w-full h-full rounded-2xl bg-white border border-slate-200/90 shadow-sm overflow-hidden flex flex-col cursor-pointer select-none">
                        
                <div class="relative flex-[4] w-full bg-slate-100 overflow-hidden min-h-0">
                    <img
                        src="${item.image}"
                        alt="${item.brand} ${item.name}"
                        onerror="this.onerror=null;this.src='${item.fallback}';"
                        class="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        draggable="false"
                    />
                    <button
                        type="button"
                        aria-label="Save ${item.name}"
                        onclick="toggleProductHeart(event, '${activeBuyingFilter}', '${item.id}')"
                        class="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/90 hover:bg-white backdrop-blur-sm border border-slate-200/80 shadow-sm flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
                    >
                        <svg class="w-4 h-4 transition-colors ${item.liked ? 'fill-rose-500 text-rose-500' : 'fill-none text-slate-700'}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                        </svg>
                    </button>
                </div>

                <div class="flex-[1.15] w-full bg-white px-3.5 py-2.5 flex flex-col justify-between border-t border-slate-100 shrink-0">
                    <div class="flex items-center justify-between gap-2">
                        <span class="text-xs sm:text-sm font-bold text-[#090d16] truncate">${item.brand}</span>
                        <div class="flex items-center gap-1 shrink-0 text-xs">
                            <svg class="w-3.5 h-3.5 fill-amber-400 text-amber-400" viewBox="0 0 24 24">
                                <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/>
                            </svg>
                            <span class="font-semibold text-[#090d16]">${item.rating}</span>
                            <span class="text-slate-400">(${item.reviews})</span>
                        </div>
                    </div>

                    <div class="flex items-center justify-between gap-2 mt-1">
                        <div class="flex items-baseline gap-1.5 min-w-0">
                            <span class="text-xs sm:text-sm font-bold text-[#090d16] truncate">${item.price}</span>
                            <span class="text-[11px] text-slate-400 line-through truncate">${item.oldPrice}</span>
                        </div>

                        <button
                            type="button"
                            onclick="addBuyingProductToBag(event, '${item.brand}', '${item.name}', '${item.price}')"
                            class="buying-add-btn h-7 w-7 group-hover:w-auto group-hover:px-2.5 rounded-full bg-[#090d16] text-white flex items-center justify-center gap-1 text-[11px] font-semibold shrink-0 cursor-pointer overflow-hidden"
                        >
                            <span class="text-sm leading-none font-normal">+</span>
                            <span class="hidden group-hover:inline whitespace-nowrap">Add</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    grid.querySelectorAll('.buying-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;
            const rotY = (x - 0.5) * 10;
            const rotX = (0.5 - y) * 10;
            card.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-4px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'rotateX(0deg) rotateY(0deg) translateY(0px)';
        });
    });
}

// =========================================================================
// 7. SEGMENT 5: BUILT TO BE HELD (OPEN PRODUCT DETAIL PAGE ON CLICK)
// =========================================================================
let seg5RightOffsetPx = 0;

function renderHeldCards() {
    const track = document.getElementById('seg5-cards-track');
    if (!track) return;

    track.innerHTML = heldDevices.map((dev, idx) => `
        <article
            onclick="openHeldProductDetail(${idx})"
            role="button"
            tabindex="0"
            class="group relative w-[275px] sm:w-[305px] xl:w-[325px] h-[370px] sm:h-[405px] xl:h-[430px] rounded-3xl overflow-hidden bg-[#0c1324] border border-white/15 hover:border-sky-400/60 shrink-0 cursor-pointer select-none shadow-2xl transition-all duration-300"
        >
            <img
                src="${dev.image}"
                alt="${dev.title}"
                onerror="this.onerror=null;this.src='${dev.fallback}';"
                class="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                draggable="false"
            />

            <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#03060d] via-[#040814]/45 to-transparent"></div>

            <div class="absolute inset-x-0 bottom-0 p-5 flex flex-col justify-end gap-3 z-10">
                <h3 class="font-display text-xl font-bold text-white tracking-tight leading-snug">
                    ${dev.title}
                </h3>

                <div class="flex items-center gap-2 flex-wrap">
                    ${dev.badges.map(b => `
                        <span class="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/25 flex items-center justify-center text-center px-1 text-[9px] font-semibold leading-tight text-white/95 shadow-inner">
                            ${b}
                        </span>
                    `).join('')}
                </div>

                <div class="flex items-center justify-between pt-1 border-t border-white/15">
                    <span class="font-display text-base font-bold text-white">${dev.price}</span>
                    <span class="w-8 h-8 rounded-full bg-white/15 group-hover:bg-sky-400 group-hover:text-slate-950 text-white flex items-center justify-center transition-colors">
                        <i data-lucide="arrow-right" class="w-4 h-4"></i>
                    </span>
                </div>
            </div>
        </article>
    `).join('');

    lucide.createIcons();
}

function openHeldProductDetail(index) {
    const dev = heldDevices[index];
    if (!dev) return;
    openProductDetail(dev);
}

function applySeg5Transform() {
    const track = document.getElementById('seg5-cards-track');
    if (!track) return;
    const maxShift = 220;
    const clamped = Math.max(-80, Math.min(maxShift, seg5RightOffsetPx));
    track.style.transform = `translate3d(${clamped}px, 0, 0)`;
}

function nudgeHeldTrack(deltaSteps) {
    seg5RightOffsetPx += deltaSteps * 55;
    applySeg5Transform();
}

function initSeg5ScrollGlide() {
    const seg5 = document.getElementById('segment-5');
    if (!seg5) return;

    window.addEventListener('scroll', () => {
        const rect = seg5.getBoundingClientRect();
        const vh = window.innerHeight;
        if (rect.top < vh && rect.bottom > 0) {
            const progress = Math.max(0, Math.min(1, (vh - rect.top) / (vh + rect.height)));
            seg5RightOffsetPx = (progress - 0.25) * 210;
            applySeg5Transform();
        }
    }, { passive: true });
}

// =========================================================================
// 8. SHARED NAVIGATION, SEARCH, MODAL & TOAST UTILITIES
// =========================================================================
function resetToHome(event) {
    if (event) event.preventDefault();
    const subShell = document.getElementById('subpages-shell');
    const detailPage = document.getElementById('product-detail-page');
    const mainView = document.getElementById('storefront-main-view');
    if (subShell) subShell.classList.add('hidden');
    if (detailPage) detailPage.classList.add('hidden');
    if (mainView) mainView.classList.remove('hidden');
    lastActiveView = 'storefront';
    selectDevice(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast('Returned to Nexora Home');
}

function exploreActiveDevice() {
    const current = devices[activeIndex];
    openCatalogueWithCategory(current.name);
}

function handleSearchEnter(event) {
    if (event.key === 'Enter') {
        const query = event.target.value.trim();
        if (!query) return;
        const matchIndex = devices.findIndex(d => 
            d.name.toLowerCase().includes(query.toLowerCase()) || 
            d.tagline.toLowerCase().includes(query.toLowerCase())
        );
        if (matchIndex !== -1) {
            selectDevice(matchIndex);
            showToast(`Showing ${devices[matchIndex].name}`);
        } else {
            showToast(`Searching Nexora catalog for "${query}"`);
        }
    }
}

function showBagSummary() {
    showToast(`Shopping Bag: ${bagCount} item(s) ready`);
}

function toggleSignInModal() {
    const modal = document.getElementById('signin-modal');
    const isHidden = modal.classList.contains('hidden');
    if (isHidden) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    } else {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
}

function handleSignInSubmit(e) {
    e.preventDefault();
    toggleSignInModal();
    showToast('Signed in to your Nexora account');
}

let toastTimeout = null;
function showToast(message) {
    const toastBox = document.getElementById('toast-box');
    const toastText = document.getElementById('toast-text');
    toastText.textContent = message;

    toastBox.classList.remove('opacity-0', 'translate-y-3');
    toastBox.classList.add('opacity-100', 'translate-y-0');

    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toastBox.classList.remove('opacity-100', 'translate-y-0');
        toastBox.classList.add('opacity-0', 'translate-y-3');
    }, 2600);
}

// Boot application on load
window.addEventListener('DOMContentLoaded', () => {
    initCarousel();
    initGlitterPedestal();
    initSegmentTwo();
    initSegmentThreeTilt();
    renderBuyingCards();
    renderHeldCards();
    renderCatalogueCards(fullCatalogueProducts);
    renderNewInCards();
    renderPcBuilderUI();
    initSeg5ScrollGlide();
    initCursorFollower();
    updateBagBadges();
    lucide.createIcons();
    startAutoRotate();
});
