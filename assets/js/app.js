        // GLOBAL STATE
        const state = {
            currentMenu: 1, // Default menu: 1 (Katalog Utama)
            subMenus: [0, 0, 0, 0, 0, 0, 0, 0], // Active sub-menu index per menu
            searchQuery: '',
            currency: 'IDR', // 'IDR' or 'USD'
            exchangeRate: 15800,
            animStyle: 'slide-scale', // 'slide-scale', 'flip-3d', 'fade-blur', 'elastic'
            bookmarks: [1, 2, 3], // Bookmarked product IDs
            quotationItems: [
                { id: 1, qty: 1 },
                { id: 3, qty: 2 }
            ],
            compareSlots: [1, 2, 3],
            warrantyResult: null,
            chatMessages: [
                { sender: 'bot', text: 'Halo Kacie! Selamat datang di Layanan Teknis Catalogify. Ada tipe gadget atau klaim garansi yang ingin ditanyakan?' }
            ]
        };

        // ELECTRONIC PRODUCTS DATABASE
        const products = [
            {
                id: 1,
                code: '01',
                title: 'MacBook Air M3 Ultra Pro',
                category: 'Laptop & Workstation',
                priceIDR: 24999000,
                color: 'bg-brand-yellow',
                categoryPillColor: 'bg-brand-dark text-white',
                progress: 45,
                maxProgress: 50,
                progressLabel: '45/50 unit',
                brand: 'Apple Authorized',
                specialist: 'Conner Garcia',
                spec: 'Apple M3 Ultra • 32GB RAM • 1TB SSD • Retina 15.3"',
                duration: 'Garansi 2 Thn',
                rating: '4.9',
                reviewsCount: '+120',
                tag: 'Workstation Pro',
                avatars: [
                    'https://i.pravatar.cc/100?img=11',
                    'https://i.pravatar.cc/100?img=12',
                    'https://i.pravatar.cc/100?img=13',
                    'https://i.pravatar.cc/100?img=14'
                ],
                description: 'Laptop performa tinggi dengan chip M3 Ultra untuk rendering 3D, pemrograman AI, dan pengeditan video 8K tanpa suara kipas bising.'
            },
            {
                id: 2,
                code: '02',
                title: 'Digital Graphic Wacom Cintiq 27 Pro',
                category: 'Creative Gear',
                priceIDR: 38499000,
                color: 'bg-brand-purple',
                categoryPillColor: 'bg-brand-yellow text-brand-dark',
                progress: 12,
                maxProgress: 50,
                progressLabel: '12/50 unit',
                brand: 'Wacom Studio Specialist',
                specialist: 'Tony Ware',
                spec: '4K UHD 120Hz • 99% Adobe RGB • Pro Pen 3 • Touch Bar',
                duration: 'Garansi 3 Thn',
                rating: '4.8',
                reviewsCount: '+80',
                tag: 'Digital Art',
                avatars: [
                    'https://i.pravatar.cc/100?img=21',
                    'https://i.pravatar.cc/100?img=22',
                    'https://i.pravatar.cc/100?img=23'
                ],
                description: 'Kanvas digital flagship untuk ilustrator profesional & animator 3D dengan akurasi warna gamut 99% Adobe RGB.'
            },
            {
                id: 3,
                code: '03',
                title: 'Sony WH-1000XM5 Studio Edition',
                category: 'Smart Audio',
                priceIDR: 5499000,
                color: 'bg-brand-blue',
                categoryPillColor: 'bg-brand-purple text-brand-dark',
                progress: 18,
                maxProgress: 22,
                progressLabel: '18/22 unit',
                brand: 'Sony Audio Master',
                specialist: 'Saira Goodman',
                spec: 'Processor V1 • 8 Mic Noise Canceller • 30 Jam Baterai',
                duration: 'Garansi 1 Thn',
                rating: '4.9',
                reviewsCount: '+24',
                tag: 'Audiophile',
                avatars: [
                    'https://i.pravatar.cc/100?img=31',
                    'https://i.pravatar.cc/100?img=32',
                    'https://i.pravatar.cc/100?img=33'
                ],
                description: 'Headphone kedap suara terbaik dengan algoritma pemroses suara AI dan baterai super awet hingga 30 jam nonstop.'
            },
            {
                id: 4,
                code: '04',
                title: 'LG Smart OLED evo C3 65" 4K',
                category: 'Smart Home',
                priceIDR: 28999000,
                color: 'bg-brand-mint',
                categoryPillColor: 'bg-brand-dark text-white',
                progress: 8,
                maxProgress: 15,
                progressLabel: '8/15 unit',
                brand: 'LG Flagship Display',
                specialist: 'Zohaib Osborn',
                spec: 'a9 AI Processor Gen6 • 120Hz Dolby Vision • G-Sync',
                duration: 'Garansi 2 Thn',
                rating: '4.7',
                reviewsCount: '+45',
                tag: 'Smart Display',
                avatars: [
                    'https://i.pravatar.cc/100?img=41',
                    'https://i.pravatar.cc/100?img=42'
                ],
                description: 'Televisi OLED pintar dengan piksel mandiri untuk kontras hitam sempurna, cocok untuk bioskop rumah & gaming FPS tinggi.'
            },
            {
                id: 5,
                code: '05',
                title: 'Keychron Q1 Max Wireless Keyboard',
                category: 'Creative Gear',
                priceIDR: 3299000,
                color: 'bg-brand-peach',
                categoryPillColor: 'bg-brand-blue text-brand-dark',
                progress: 29,
                maxProgress: 30,
                progressLabel: '29/30 unit',
                brand: 'Keychron Customs',
                specialist: 'Mya Guzman',
                spec: 'Full Aluminum Body • Hot-swappable • 2.4Ghz + Bluetooth',
                duration: 'Garansi 1 Thn',
                rating: '4.9',
                reviewsCount: '+210',
                tag: 'Desk Setup',
                avatars: [
                    'https://i.pravatar.cc/100?img=51',
                    'https://i.pravatar.cc/100?img=52',
                    'https://i.pravatar.cc/100?img=53'
                ],
                description: 'Keyboard mekanikal premium berbahan aluminium murni dengan peredam akustik ganda dan konektivitas tri-mode.'
            },
            {
                id: 6,
                code: '06',
                title: 'Asus ROG Zephyrus G16 OLED',
                category: 'Laptop & Workstation',
                priceIDR: 42999000,
                color: 'bg-brand-yellow',
                categoryPillColor: 'bg-brand-dark text-white',
                progress: 5,
                maxProgress: 10,
                progressLabel: '5/10 unit',
                brand: 'ASUS ROG Official',
                specialist: 'Conner Garcia',
                spec: 'Intel Core Ultra 9 • RTX 4090 16GB • 2.5K 240Hz OLED',
                duration: 'Garansi 2 Thn Global',
                rating: '5.0',
                reviewsCount: '+64',
                tag: 'Ultimate Gaming',
                avatars: [
                    'https://i.pravatar.cc/100?img=15',
                    'https://i.pravatar.cc/100?img=16'
                ],
                description: 'Laptop super tipis dengan kartu grafis RTX 4090 dan layar ROG Nebula OLED 240Hz untuk performa game & AI ekstrem.'
            }
        ];

        // SUB-MENU DEFINITIONS FOR ALL 8 MENUS
        const menuSubTabs = [
            // Menu 0: Overview
            ['Ringkasan Eksekutif', 'Statistik Kategori', 'Tren Pencarian', 'Log Pembaruan'],
            // Menu 1: Katalog Utama (Exact reference match)
            ['All products', 'Laptop & Workstation', 'Smart Audio', 'Creative Gear', 'Smart Home'],
            // Menu 2: Promo & Bundling
            ['Flash Deal Hari Ini', 'Bundling Kantor & Studio', 'Voucher Diskon', 'Program Trade-In'],
            // Menu 3: Komparasi Specs
            ['Perbandingan Utama', 'Performa & Chipset', 'Layar & Visual', 'Konektivitas'],
            // Menu 4: Semua Katalog
            ['Semua Item (18+)', 'Flagship Tier', 'Best Seller', 'Rilis Baru', 'Stok Terbatas'],
            // Menu 5: Bookmark & Estimasi
            ['Bookmark Saya', 'Simulasi Anggaran (Quotation)', 'Riwayat Dilihat'],
            // Menu 6: Bantuan & Garansi
            ['Konsultasi Produk', 'Cek Garansi Resmi', 'FAQ Katalog', 'Experience Store'],
            // Menu 7: Pengaturan
            ['Animasi & Transisi', 'Tampilan & Mata Uang', 'Notifikasi System', 'Informasi Aplikasi']
        ];

        // FORMAT PRICE HELPER
        function formatPrice(amountIDR) {
            return CatalogifyUtils.formatPrice(amountIDR, state.currency, state.exchangeRate);
        }

        // INITIALIZATION
        window.addEventListener('DOMContentLoaded', () => {
            renderSidebarActivePill();
            renderViewportContent();
        });

        // SIDEBAR ACTIVE PILL SLIDER POSITIONING
        function renderSidebarActivePill() {
            const navBtn = document.querySelector(`.nav-btn[data-index="${state.currentMenu}"]`);
            const pillBg = document.getElementById('active-pill-bg');
            if (navBtn && pillBg) {
                const navContainer = document.getElementById('sidebar-nav');
                const btnRect = navBtn.getBoundingClientRect();
                const containerRect = navContainer.getBoundingClientRect();
                const topOffset = btnRect.top - containerRect.top;
                pillBg.style.top = `${topOffset}px`;

                // Highlight active icon text color
                document.querySelectorAll('.nav-btn').forEach((btn, idx) => {
                    if (idx === state.currentMenu) {
                        btn.classList.add('text-brand-dark');
                        btn.classList.remove('text-gray-400');
                    } else {
                        btn.classList.remove('text-brand-dark');
                        btn.classList.add('text-gray-400');
                    }
                });
            }
        }

        // SWITCH MENU
        function switchMenu(menuIndex) {
            if (state.currentMenu === menuIndex && document.getElementById('main-viewport').innerHTML.trim() !== '') return;
            state.currentMenu = menuIndex;
            renderSidebarActivePill();
            renderViewportContent();
        }

        // SWITCH SUB MENU TABS
        function switchSubMenu(subIndex) {
            state.subMenus[state.currentMenu] = subIndex;
            renderViewportContent();
        }

        // BOOKMARK TOGGLE
        function toggleBookmark(productId, event) {
            if(event) event.stopPropagation();
            const idx = state.bookmarks.indexOf(productId);
            if (idx > -1) {
                state.bookmarks.splice(idx, 1);
                showToast('Item dihapus dari Bookmark');
            } else {
                state.bookmarks.push(productId);
                showToast('Item ditambahkan ke Bookmark!');
            }
            renderViewportContent();
        }

        // RENDER VIEWPORT CONTENT (MAIN SWITCH ENGINE)
        function renderViewportContent() {
            const viewport = document.getElementById('main-viewport');
            
            // Apply selected animation class
            viewport.className = `flex-1 min-h-0 overflow-y-auto overflow-x-hidden pr-1 custom-scrollbar anim-${state.animStyle}`;

            // Generate Sub-Menu Filter Bar Header
            const activeSub = state.subMenus[state.currentMenu];
            const subTabs = menuSubTabs[state.currentMenu];
            
            let subNavHTML = `
                <div class="flex items-center gap-2 overflow-x-auto pb-2 mb-4 shrink-0 no-scrollbar">
                    ${subTabs.map((tab, idx) => `
                        <button onclick="switchSubMenu(${idx})" class="px-3.5 py-1.5 text-xs font-semibold rounded-full whitespace-nowrap transition-all border brutalist-border ${idx === activeSub ? 'bg-brand-dark text-white shadow-sm' : 'bg-white text-gray-700 hover:bg-gray-100'}">
                            ${tab}
                        </button>
                    `).join('')}
                </div>
            `;

            // Build menu body content based on state.currentMenu
            let contentHTML = '';

            switch (state.currentMenu) {
                case 0: // OVERVIEW
                    contentHTML = renderOverviewMenu(activeSub);
                    break;
                case 1: // KATALOG UTAMA (EXACT REFERENCE DESIGN)
                    contentHTML = renderKatalogUtamaMenu(activeSub);
                    break;
                case 2: // PROMO & BUNDLING
                    contentHTML = renderPromoMenu(activeSub);
                    break;
                case 3: // KOMPARASI SPECS
                    contentHTML = renderKomparasiMenu(activeSub);
                    break;
                case 4: // EKSPLORASI KATALOG PENUH
                    contentHTML = renderSemuaKatalogMenu(activeSub);
                    break;
                case 5: // BOOKMARK & ESTIMASI QUOTATION
                    contentHTML = renderTersimpanMenu(activeSub);
                    break;
                case 6: // BANTUAN & GARANSI
                    contentHTML = renderGaransiMenu(activeSub);
                    break;
                case 7: // PENGATURAN SYSTEM
                    contentHTML = renderPengaturanMenu(activeSub);
                    break;
            }

            viewport.innerHTML = subNavHTML + contentHTML;
        }

        // ==========================================
        // MENU 1: KATALOG UTAMA (EXACT REFERENCE LAYOUT)
        // ==========================================
        function renderKatalogUtamaMenu(activeSub) {
            // Filter products based on sub-menu selection
            let filteredProducts = [...products];
            if (activeSub === 1) filteredProducts = products.filter(p => p.category === 'Laptop & Workstation');
            else if (activeSub === 2) filteredProducts = products.filter(p => p.category === 'Smart Audio');
            else if (activeSub === 3) filteredProducts = products.filter(p => p.category === 'Creative Gear');
            else if (activeSub === 4) filteredProducts = products.filter(p => p.category === 'Smart Home');

            // Handle global search filter
            filteredProducts = CatalogifyUtils.filterProducts(filteredProducts, state.searchQuery);

            const topFeatured = filteredProducts.slice(0, 3);

            return `
                <div class="space-y-5">
                    <!-- Title Row -->
                    <div class="flex items-center justify-between">
                        <h2 class="text-xl sm:text-2xl font-bold font-display text-brand-dark">Katalog Utama</h2>
                        <span class="text-xs text-gray-500 font-medium">Menampilkan ${filteredProducts.length} Produk Elektronik</span>
                    </div>

                    <!-- TOP FEATURED 3-CARD ROW (YELLOW, PURPLE, SKY BLUE CARD LANGUAGE) -->
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                        ${topFeatured.map((prod, idx) => {
                            const isBookmarked = state.bookmarks.includes(prod.id);
                            return `
                                <div class="${prod.color} rounded-[24px] p-5 brutalist-border flex flex-col justify-between space-y-4 hover:translate-y-[-2px] transition-transform duration-200 relative group shadow-sm">
                                    <!-- Top Row: Category Pill & Bookmark Icon -->
                                    <div class="flex items-center justify-between">
                                        <span class="px-3 py-1 rounded-full text-xs font-bold ${prod.categoryPillColor} brutalist-border">
                                            ${prod.category}
                                        </span>
                                        <button onclick="toggleBookmark(${prod.id}, event)" class="w-8 h-8 rounded-full bg-white/80 hover:bg-white flex items-center justify-center brutalist-border text-brand-dark transition-colors">
                                            <i class="${isBookmarked ? 'fa-solid text-brand-coral' : 'fa-regular'} fa-bookmark text-xs"></i>
                                        </button>
                                    </div>

                                    <!-- Product Title & Price -->
                                    <div>
                                        <h3 class="text-base font-extrabold text-brand-dark font-display leading-tight line-clamp-2">${prod.title}</h3>
                                        <p class="text-xs font-semibold text-gray-700 mt-1">${formatPrice(prod.priceIDR)}</p>
                                    </div>

                                    <!-- Progress Bar (Ketersediaan Unit) -->
                                    <div class="space-y-1.5">
                                        <div class="flex justify-between text-[11px] font-bold text-brand-dark">
                                            <span>Progress Stok</span>
                                            <span>${prod.progressLabel}</span>
                                        </div>
                                        <div class="w-full h-2 bg-brand-dark/20 rounded-full overflow-hidden brutalist-border">
                                            <div class="h-full bg-brand-dark rounded-full transition-all duration-500" style="width: ${(prod.progress/prod.maxProgress)*100}%"></div>
                                        </div>
                                    </div>

                                    <!-- Bottom Row: Overlapping Avatars & Coral Action Button -->
                                    <div class="flex items-center justify-between pt-1">
                                        <div class="flex items-center -space-x-2">
                                            ${prod.avatars.slice(0, 3).map(img => `
                                                <img src="${img}" class="w-7 h-7 rounded-full border-2 border-white object-cover">
                                            `).join('')}
                                            <span class="w-7 h-7 rounded-full bg-brand-dark text-white text-[10px] font-bold flex items-center justify-center border-2 border-white">
                                                ${prod.reviewsCount}
                                            </span>
                                        </div>
                                        <button onclick="openProductModal(${prod.id})" class="px-4 py-1.5 bg-brand-coral hover:bg-brand-coralHover text-white text-xs font-bold rounded-full brutalist-border transition-colors shadow-sm">
                                            Detail
                                        </button>
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>

                    <!-- BOTTOM SPLIT SECTION (2/3 SPECS LIST + 1/3 FEATURED RECOMMENDATION CARD) -->
                    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 pt-2">
                        <!-- Left 2/3 List Container -->
                        <div class="lg:col-span-2 bg-white rounded-[24px] p-5 brutalist-border space-y-4">
                            <div class="flex items-center justify-between pb-3 border-b border-gray-100">
                                <h3 class="font-bold text-sm sm:text-base text-brand-dark">Daftar Spesifikasi & Seri Katalog</h3>
                                <button onclick="switchMenu(4)" class="text-xs font-bold text-brand-coral hover:underline flex items-center gap-1">
                                    View all catalog <i class="fa-solid fa-chevron-right text-[10px]"></i>
                                </button>
                            </div>

                            <!-- List Headers -->
                            <div class="grid grid-cols-12 text-[11px] font-bold text-gray-400 px-2">
                                <span class="col-span-6 sm:col-span-5">SERI & PRODUK</span>
                                <span class="col-span-3 sm:col-span-4">SPESIALIS / BRAND</span>
                                <span class="col-span-3 text-right">GARANSI & SPEC</span>
                            </div>

                            <!-- Scrollable Item Rows -->
                            <div class="space-y-2">
                                ${products.map((p, idx) => `
                                    <div onclick="openProductModal(${p.id})" class="grid grid-cols-12 items-center p-2.5 rounded-xl bg-gray-50 hover:bg-amber-50/60 brutalist-border transition-colors cursor-pointer text-xs">
                                        <div class="col-span-6 sm:col-span-5 flex items-center gap-2 pr-2">
                                            <span class="font-bold text-gray-400 text-[11px] w-5">${p.code}.</span>
                                            <div class="truncate">
                                                <p class="font-bold text-brand-dark truncate">${p.title}</p>
                                                <p class="text-[10px] text-gray-500 truncate">${p.category}</p>
                                            </div>
                                        </div>
                                        <div class="col-span-3 sm:col-span-4 flex items-center gap-2">
                                            <img src="${p.avatars[0]}" class="w-6 h-6 rounded-full object-cover border border-gray-300 hidden sm:block">
                                            <span class="text-gray-700 font-medium truncate">${p.specialist}</span>
                                        </div>
                                        <div class="col-span-3 text-right font-bold text-gray-700">
                                            ${p.duration}
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>

                        <!-- Right 1/3 Dark Featured Card (Exact match to reference dark card) -->
                        <div class="bg-brand-dark rounded-[24px] p-6 text-white brutalist-border flex flex-col justify-between space-y-6">
                            <div class="space-y-3">
                                <p class="text-xs text-gray-400 font-medium">Rekomendasi sesuai kebutuhan Anda</p>
                                <span class="inline-block px-3 py-1 bg-brand-yellow text-brand-dark text-xs font-bold rounded-full brutalist-border">
                                    Workstation Pro
                                </span>
                                <h3 class="text-lg font-bold font-display leading-snug pt-1">
                                    MacBook Studio M4 Max: Performa Komputasi AI & Render
                                </h3>
                            </div>

                            <div class="space-y-4">
                                <div>
                                    <p class="text-[11px] text-gray-400 mb-2">Sudah digunakan oleh:</p>
                                    <div class="flex items-center gap-2">
                                        <div class="flex -space-x-2">
                                            <img src="https://i.pravatar.cc/100?img=60" class="w-8 h-8 rounded-full border-2 border-brand-dark">
                                            <img src="https://i.pravatar.cc/100?img=61" class="w-8 h-8 rounded-full border-2 border-brand-dark">
                                            <img src="https://i.pravatar.cc/100?img=62" class="w-8 h-8 rounded-full border-2 border-brand-dark">
                                        </div>
                                        <span class="px-2.5 py-1 bg-brand-yellow text-brand-dark text-xs font-bold rounded-full brutalist-border">
                                            +100 Pro
                                        </span>
                                    </div>
                                </div>

                                <button onclick="openProductModal(1)" class="w-full py-3 bg-brand-coral hover:bg-brand-coralHover text-white font-bold text-xs rounded-xl brutalist-border transition-colors shadow-md">
                                    More details
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        // ==========================================
        // MENU 0: OVERVIEW DSHBOARD
        // ==========================================
        function renderOverviewMenu(activeSub) {
            return `
                <div class="space-y-5">
                    <div class="flex items-center justify-between">
                        <h2 class="text-xl sm:text-2xl font-bold font-display text-brand-dark">Executive Overview</h2>
                        <span class="text-xs font-semibold px-3 py-1 bg-brand-yellow rounded-full brutalist-border">Real-time Metrics</span>
                    </div>

                    <!-- 4 Metric Cards Grid -->
                    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div class="p-4 rounded-2xl bg-brand-yellow brutalist-border space-y-1">
                            <span class="text-xs font-bold text-gray-700">Total Katalog</span>
                            <h3 class="text-2xl font-extrabold text-brand-dark font-display">148 SKU</h3>
                            <p class="text-[10px] text-gray-600 font-medium">+12 Seri Baru Bulan Ini</p>
                        </div>
                        <div class="p-4 rounded-2xl bg-brand-purple brutalist-border space-y-1">
                            <span class="text-xs font-bold text-gray-700">Flagship Devices</span>
                            <h3 class="text-2xl font-extrabold text-brand-dark font-display">32 Unit</h3>
                            <p class="text-[10px] text-gray-600 font-medium">Kategori M-Series & RTX</p>
                        </div>
                        <div class="p-4 rounded-2xl bg-brand-blue brutalist-border space-y-1">
                            <span class="text-xs font-bold text-gray-700">Garansi Resmi</span>
                            <h3 class="text-2xl font-extrabold text-brand-dark font-display">100% Verified</h3>
                            <p class="text-[10px] text-gray-600 font-medium">Distributor Resmi Indonesia</p>
                        </div>
                        <div class="p-4 rounded-2xl bg-brand-mint brutalist-border space-y-1">
                            <span class="text-xs font-bold text-gray-700">Mitra Enterprise</span>
                            <h3 class="text-2xl font-extrabold text-brand-dark font-display">18 Studio</h3>
                            <p class="text-[10px] text-gray-600 font-medium">Pengadaan Studio Creative</p>
                        </div>
                    </div>

                    <!-- Chart & Activity Section -->
                    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
                        <!-- Category Distribution Chart -->
                        <div class="lg:col-span-2 bg-white rounded-2xl p-5 brutalist-border space-y-4">
                            <h3 class="font-bold text-sm text-brand-dark">Distribusi Stok per Kategori</h3>
                            <div class="space-y-3 pt-2">
                                <div>
                                    <div class="flex justify-between text-xs font-bold mb-1">
                                        <span>Laptop & Workstation</span>
                                        <span>42% (62 Unit)</span>
                                    </div>
                                    <div class="w-full h-3 bg-gray-100 rounded-full brutalist-border overflow-hidden">
                                        <div class="h-full bg-brand-yellow rounded-full" style="width: 42%"></div>
                                    </div>
                                </div>
                                <div>
                                    <div class="flex justify-between text-xs font-bold mb-1">
                                        <span>Smart Audio & ANC</span>
                                        <span>28% (41 Unit)</span>
                                    </div>
                                    <div class="w-full h-3 bg-gray-100 rounded-full brutalist-border overflow-hidden">
                                        <div class="h-full bg-brand-purple rounded-full" style="width: 28%"></div>
                                    </div>
                                </div>
                                <div>
                                    <div class="flex justify-between text-xs font-bold mb-1">
                                        <span>Creative Gear & Graphics</span>
                                        <span>18% (27 Unit)</span>
                                    </div>
                                    <div class="w-full h-3 bg-gray-100 rounded-full brutalist-border overflow-hidden">
                                        <div class="h-full bg-brand-blue rounded-full" style="width: 18%"></div>
                                    </div>
                                </div>
                                <div>
                                    <div class="flex justify-between text-xs font-bold mb-1">
                                        <span>Smart Home & Displays</span>
                                        <span>12% (18 Unit)</span>
                                    </div>
                                    <div class="w-full h-3 bg-gray-100 rounded-full brutalist-border overflow-hidden">
                                        <div class="h-full bg-brand-mint rounded-full" style="width: 12%"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Live Activity Feed -->
                        <div class="bg-gray-50 rounded-2xl p-5 brutalist-border space-y-3">
                            <h3 class="font-bold text-sm text-brand-dark">Audit Pembaruan Catalog</h3>
                            <div class="space-y-2 text-xs">
                                <div class="p-2.5 bg-white rounded-xl brutalist-border">
                                    <p class="font-bold text-brand-dark">Pembaruan Harga M3 Ultra</p>
                                    <span class="text-[10px] text-gray-500">10 Menit lalu • Oleh Admin Catalog</span>
                                </div>
                                <div class="p-2.5 bg-white rounded-xl brutalist-border">
                                    <p class="font-bold text-brand-dark">Stok Baru Sony XM5 +10 Unit</p>
                                    <span class="text-[10px] text-gray-500">1 Jam lalu • Gudang Jakarta</span>
                                </div>
                                <div class="p-2.5 bg-white rounded-xl brutalist-border">
                                    <p class="font-bold text-brand-dark">Voucher Studio Deal Dirilis</p>
                                    <span class="text-[10px] text-gray-500">3 Jam lalu • Tim Promo</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        // ==========================================
        // MENU 2: PROMO & BUNDLING
        // ==========================================
        function renderPromoMenu(activeSub) {
            return `
                <div class="space-y-5">
                    <!-- Flash Deal Banner with Live Countdown -->
                    <div class="bg-brand-coral text-white rounded-[24px] p-6 brutalist-border flex flex-col md:flex-row items-center justify-between gap-4">
                        <div class="space-y-1 text-center md:text-left">
                            <span class="px-3 py-1 bg-brand-yellow text-brand-dark text-xs font-bold rounded-full brutalist-border">
                                FLASH DEAL HARI INI
                            </span>
                            <h3 class="text-xl sm:text-2xl font-bold font-display">Diskon Hingga 35% untuk Workspace Bundle</h3>
                            <p class="text-xs text-white/90">Berlaku untuk paket laptop workstation + pen tablet creator.</p>
                        </div>
                        <div class="bg-brand-dark px-5 py-3 rounded-2xl brutalist-border text-center shrink-0">
                            <span class="text-[10px] text-gray-400 block uppercase font-bold tracking-wider">Berakhir Dalam</span>
                            <span class="text-lg font-mono font-bold text-brand-yellow" id="promo-timer">04:18:32</span>
                        </div>
                    </div>

                    <!-- Voucher Cards Grid -->
                    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        <div class="p-4 bg-brand-yellow rounded-2xl brutalist-border space-y-3">
                            <div class="flex justify-between items-center">
                                <span class="text-xs font-extrabold text-brand-dark">VOUCHER 10%</span>
                                <i class="fa-solid fa-ticket text-lg text-brand-dark"></i>
                            </div>
                            <h4 class="font-bold text-sm text-brand-dark">STUDIO2026</h4>
                            <p class="text-[11px] text-gray-700">Potongan Rp 1.500.000 min. belanja 15jt.</p>
                            <button onclick="copyVoucher('STUDIO2026')" class="w-full py-1.5 bg-brand-dark text-white text-xs font-bold rounded-xl brutalist-border hover:bg-gray-800 transition-colors">
                                Salin Kode
                            </button>
                        </div>
                        <div class="p-4 bg-brand-purple rounded-2xl brutalist-border space-y-3">
                            <div class="flex justify-between items-center">
                                <span class="text-xs font-extrabold text-brand-dark">CASHBACK AUDIO</span>
                                <i class="fa-solid fa-headphones text-lg text-brand-dark"></i>
                            </div>
                            <h4 class="font-bold text-sm text-brand-dark">SONYAUDIO500</h4>
                            <p class="text-[11px] text-gray-700">Cashback langsung Rp 500rb seri XM5.</p>
                            <button onclick="copyVoucher('SONYAUDIO500')" class="w-full py-1.5 bg-brand-dark text-white text-xs font-bold rounded-xl brutalist-border hover:bg-gray-800 transition-colors">
                                Salin Kode
                            </button>
                        </div>
                        <div class="p-4 bg-brand-mint rounded-2xl brutalist-border space-y-3">
                            <div class="flex justify-between items-center">
                                <span class="text-xs font-extrabold text-brand-dark">TRADE-IN BONUS</span>
                                <i class="fa-solid fa-arrows-rotate text-lg text-brand-dark"></i>
                            </div>
                            <h4 class="font-bold text-sm text-brand-dark">TRADEINPRO</h4>
                            <p class="text-[11px] text-gray-700">Tambahan subsidi tukar tambah Rp 1.000.000.</p>
                            <button onclick="copyVoucher('TRADEINPRO')" class="w-full py-1.5 bg-brand-dark text-white text-xs font-bold rounded-xl brutalist-border hover:bg-gray-800 transition-colors">
                                Salin Kode
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }

        // ==========================================
        // MENU 3: KOMPARASI SPECS
        // ==========================================
        function renderKomparasiMenu(activeSub) {
            const p1 = products.find(p => p.id === state.compareSlots[0]) || products[0];
            const p2 = products.find(p => p.id === state.compareSlots[1]) || products[1];
            const p3 = products.find(p => p.id === state.compareSlots[2]) || products[2];

            return `
                <div class="space-y-5">
                    <div class="flex items-center justify-between">
                        <h2 class="text-xl sm:text-2xl font-bold font-display text-brand-dark">Komparasi Spesifikasi Side-by-Side</h2>
                        <span class="text-xs text-gray-500 font-medium">Bandingkan hingga 3 produk sekaligus</span>
                    </div>

                    <!-- Comparison Matrix Grid -->
                    <div class="grid grid-cols-3 gap-3 sm:gap-4">
                        ${[p1, p2, p3].map((prod, slotIdx) => `
                            <div class="bg-white rounded-2xl p-4 brutalist-border space-y-3 flex flex-col justify-between">
                                <div class="space-y-2">
                                    <label class="text-[10px] font-bold text-gray-400 block uppercase">Pilih Produk ${slotIdx + 1}</label>
                                    <select onchange="changeCompareSlot(${slotIdx}, this.value)" class="w-full p-2 text-xs font-bold bg-gray-50 rounded-xl brutalist-border focus:outline-none">
                                        ${products.map(p => `
                                            <option value="${p.id}" ${p.id === prod.id ? 'selected' : ''}>${p.title}</option>
                                        `).join('')}
                                    </select>
                                    <div class="p-3 ${prod.color} rounded-xl brutalist-border text-center">
                                        <p class="font-extrabold text-xs text-brand-dark">${prod.title}</p>
                                        <p class="text-xs font-bold text-brand-coral mt-1">${formatPrice(prod.priceIDR)}</p>
                                    </div>
                                </div>

                                <div class="space-y-2 text-xs pt-2 border-t border-gray-100">
                                    <div>
                                        <span class="text-gray-500 text-[10px] font-bold">KATEGORI</span>
                                        <p class="font-bold text-brand-dark">${prod.category}</p>
                                    </div>
                                    <div>
                                        <span class="text-gray-500 text-[10px] font-bold">SPESIFIKASI KUNCI</span>
                                        <p class="font-medium text-gray-700 leading-tight">${prod.spec}</p>
                                    </div>
                                    <div>
                                        <span class="text-gray-500 text-[10px] font-bold">GARANSI</span>
                                        <p class="font-bold text-emerald-600">${prod.duration}</p>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }

        // ==========================================
        // MENU 4: EKSPLORASI KATALOG PENUH
        // ==========================================
        function renderSemuaKatalogMenu(activeSub) {
            return `
                <div class="space-y-5">
                    <div class="flex items-center justify-between">
                        <h2 class="text-xl sm:text-2xl font-bold font-display text-brand-dark">Semua Katalog Elektronik</h2>
                        <div class="flex items-center gap-2">
                            <span class="text-xs font-semibold text-gray-500">Urutkan:</span>
                            <select class="px-3 py-1 bg-white text-xs font-bold rounded-full brutalist-border focus:outline-none">
                                <option>Populer & Rekomendasi</option>
                                <option>Harga Terendah</option>
                                <option>Harga Tertinggi</option>
                            </select>
                        </div>
                    </div>

                    <!-- Full Catalog Grid -->
                    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        ${products.map(p => `
                            <div onclick="openProductModal(${p.id})" class="bg-white rounded-2xl p-4 brutalist-border space-y-3 hover:translate-y-[-2px] transition-transform cursor-pointer flex flex-col justify-between">
                                <div class="space-y-2">
                                    <div class="flex justify-between items-center">
                                        <span class="px-2.5 py-0.5 ${p.color} text-brand-dark text-[10px] font-bold rounded-full brutalist-border">
                                            ${p.category}
                                        </span>
                                        <span class="text-xs font-bold text-amber-500">★ ${p.rating}</span>
                                    </div>
                                    <h4 class="font-bold text-sm text-brand-dark font-display leading-tight">${p.title}</h4>
                                    <p class="text-xs text-gray-500 line-clamp-2">${p.spec}</p>
                                </div>

                                <div class="pt-3 border-t border-gray-100 flex items-center justify-between">
                                    <span class="font-extrabold text-xs text-brand-dark">${formatPrice(p.priceIDR)}</span>
                                    <button class="px-3 py-1 bg-brand-yellow text-brand-dark text-xs font-bold rounded-full brutalist-border hover:bg-brand-yellowActive transition-colors">
                                        Lihat Spec
                                    </button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }

        // ==========================================
        // MENU 5: TERSIMPAN & ESTIMASI QUOTATION
        // ==========================================
        function renderTersimpanMenu(activeSub) {
            if (activeSub === 1) { // QUOTATION CALCULATOR
                let grandTotalIDR = 0;
                return `
                    <div class="space-y-5">
                        <div class="flex items-center justify-between">
                            <h2 class="text-xl font-bold font-display text-brand-dark">Simulasi Anggaran & Quotation</h2>
                            <button onclick="exportQuotation()" class="px-3 py-1.5 bg-brand-dark text-white text-xs font-bold rounded-full brutalist-border hover:bg-gray-800 transition-colors">
                                <i class="fa-solid fa-download mr-1"></i> Export PDF / Cetak
                            </button>
                        </div>

                        <!-- Quotation Items Table -->
                        <div class="bg-white rounded-2xl p-5 brutalist-border space-y-4">
                            <div class="space-y-3">
                                ${state.quotationItems.map(q => {
                                    const item = products.find(p => p.id === q.id);
                                    if(!item) return '';
                                    const totalItemPrice = item.priceIDR * q.qty;
                                    grandTotalIDR += totalItemPrice;
                                    return `
                                        <div class="flex items-center justify-between p-3 bg-gray-50 rounded-xl brutalist-border text-xs">
                                            <div class="flex items-center gap-3">
                                                <div class="w-8 h-8 ${item.color} rounded-lg brutalist-border flex items-center justify-center font-bold text-brand-dark">
                                                    ${item.code}
                                                </div>
                                                <div>
                                                    <p class="font-bold text-brand-dark">${item.title}</p>
                                                    <p class="text-[10px] text-gray-500">${formatPrice(item.priceIDR)} / unit</p>
                                                </div>
                                            </div>

                                            <div class="flex items-center gap-4">
                                                <div class="flex items-center gap-2">
                                                    <button onclick="updateQty(${q.id}, -1)" class="w-6 h-6 rounded bg-white brutalist-border font-bold text-brand-dark hover:bg-gray-200">-</button>
                                                    <span class="font-bold w-6 text-center">${q.qty}</span>
                                                    <button onclick="updateQty(${q.id}, 1)" class="w-6 h-6 rounded bg-white brutalist-border font-bold text-brand-dark hover:bg-gray-200">+</button>
                                                </div>
                                                <span class="font-bold text-brand-dark w-28 text-right">${formatPrice(totalItemPrice)}</span>
                                            </div>
                                        </div>
                                    `;
                                }).join('')}
                            </div>

                            <div class="pt-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                                <div class="text-xs text-gray-500">
                                    <p>*Harga sudah termasuk PPN 11% dan Garansi Resmi.</p>
                                </div>
                                <div class="text-right">
                                    <span class="text-xs text-gray-500 block font-bold">ESTIMASI TOTAL ANGGARAN:</span>
                                    <span class="text-2xl font-extrabold text-brand-coral font-display">${formatPrice(grandTotalIDR)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            }

            // DEFAULT: BOOKMARK LIST
            const bookmarkedProds = products.filter(p => state.bookmarks.includes(p.id));

            return `
                <div class="space-y-5">
                    <div class="flex items-center justify-between">
                        <h2 class="text-xl font-bold font-display text-brand-dark">Koleksi Tersimpan (${bookmarkedProds.length})</h2>
                    </div>

                    ${bookmarkedProds.length === 0 ? `
                        <div class="text-center py-12 bg-gray-50 rounded-2xl brutalist-border space-y-3">
                            <i class="fa-regular fa-bookmark text-4xl text-gray-400"></i>
                            <p class="text-xs font-bold text-gray-500">Belum ada item yang disimpan ke bookmark.</p>
                        </div>
                    ` : `
                        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            ${bookmarkedProds.map(p => `
                                <div class="bg-white rounded-2xl p-4 brutalist-border space-y-3 flex flex-col justify-between">
                                    <div class="space-y-2">
                                        <div class="flex justify-between items-center">
                                            <span class="px-2.5 py-0.5 ${p.color} text-brand-dark text-[10px] font-bold rounded-full brutalist-border">
                                                ${p.category}
                                            </span>
                                            <button onclick="toggleBookmark(${p.id}, event)" class="text-xs text-red-500 font-bold hover:underline">
                                                Hapus
                                            </button>
                                        </div>
                                        <h4 class="font-bold text-sm text-brand-dark font-display leading-tight">${p.title}</h4>
                                        <p class="text-xs font-bold text-brand-coral">${formatPrice(p.priceIDR)}</p>
                                    </div>

                                    <button onclick="addToQuotation(${p.id})" class="w-full py-2 bg-brand-yellow hover:bg-brand-yellowActive text-brand-dark font-bold text-xs rounded-xl brutalist-border transition-colors">
                                        + Tambah ke Estimasi
                                    </button>
                                </div>
                            `).join('')}
                        </div>
                    `}
                </div>
            `;
        }

        // ==========================================
        // MENU 6: BANTUAN & GARANSI
        // ==========================================
        function renderGaransiMenu(activeSub) {
            return `
                <div class="space-y-5">
                    <!-- Serial Number Warranty Checker -->
                    <div class="bg-brand-purple rounded-2xl p-5 brutalist-border space-y-3">
                        <h3 class="font-bold text-sm text-brand-dark font-display">Cek Status Garansi Resmi Device</h3>
                        <p class="text-xs text-gray-700">Masukkan nomor seri (Serial Number) produk Anda untuk verifikasi klaim garansi.</p>
                        <div class="flex gap-2 max-w-md">
                            <input type="text" id="sn-input" placeholder="Contoh: SN-MAC-2026 atau SN-SONY-999" class="flex-1 px-3 py-2 text-xs rounded-xl brutalist-border focus:outline-none">
                            <button onclick="checkWarranty()" class="px-4 py-2 bg-brand-dark text-white text-xs font-bold rounded-xl brutalist-border hover:bg-gray-800 transition-colors">
                                Verifikasi
                            </button>
                        </div>
                        <div id="warranty-result" class="text-xs"></div>
                    </div>

                    <!-- Live Chat Assistant Box -->
                    <div class="bg-white rounded-2xl p-5 brutalist-border space-y-3">
                        <h3 class="font-bold text-sm text-brand-dark">Konsultasi Technical Support</h3>
                        <div class="h-44 bg-gray-50 rounded-xl p-3 brutalist-border overflow-y-auto space-y-2 custom-scrollbar text-xs" id="chat-box">
                            ${state.chatMessages.map(msg => `
                                <div class="flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}">
                                    <div class="max-w-[80%] p-2.5 rounded-xl ${msg.sender === 'user' ? 'bg-brand-coral text-white' : 'bg-white brutalist-border text-brand-dark'}">
                                        ${CatalogifyUtils.escapeHTML(msg.text)}
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                        <div class="flex gap-2">
                            <input type="text" id="chat-input" onkeyup="if(event.key==='Enter') sendChatMessage()" placeholder="Ketik pertanyaan teknis..." class="flex-1 px-3 py-2 text-xs rounded-xl brutalist-border focus:outline-none">
                            <button onclick="sendChatMessage()" class="px-4 py-2 bg-brand-coral text-white text-xs font-bold rounded-xl brutalist-border">Kirim</button>
                        </div>
                    </div>
                </div>
            `;
        }

        // ==========================================
        // MENU 7: PENGATURAN SYSTEM
        // ==========================================
        function renderPengaturanMenu(activeSub) {
            return `
                <div class="space-y-5">
                    <h2 class="text-xl font-bold font-display text-brand-dark">Pengaturan Sistem Katalog</h2>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <!-- Transition Animation Style Switcher -->
                        <div class="bg-white rounded-2xl p-5 brutalist-border space-y-3">
                            <h3 class="font-bold text-sm text-brand-dark">Gaya Animasi Berpindah Menu</h3>
                            <div class="space-y-2 text-xs">
                                ${[
                                    { id: 'slide-scale', name: 'Slide & Scale (Default Smooth)' },
                                    { id: 'flip-3d', name: '3D Flip Card Perspective' },
                                    { id: 'fade-blur', name: 'Smooth Fade & Soft Blur' },
                                    { id: 'elastic', name: 'Elastic Bounce Animation' }
                                ].map(anim => `
                                    <label class="flex items-center justify-between p-2.5 rounded-xl bg-gray-50 brutalist-border cursor-pointer hover:bg-amber-50/50">
                                        <span class="font-bold text-gray-700">${anim.name}</span>
                                        <input type="radio" name="anim-style" value="${anim.id}" ${state.animStyle === anim.id ? 'checked' : ''} onchange="changeAnimStyle('${anim.id}')" class="accent-brand-coral">
                                    </label>
                                `).join('')}
                            </div>
                        </div>

                        <!-- Currency Selector -->
                        <div class="bg-white rounded-2xl p-5 brutalist-border space-y-3">
                            <h3 class="font-bold text-sm text-brand-dark">Mata Uang & Format Harga</h3>
                            <div class="space-y-2 text-xs">
                                <label class="flex items-center justify-between p-2.5 rounded-xl bg-gray-50 brutalist-border cursor-pointer">
                                    <span class="font-bold text-gray-700">Rupiah Indonesia (IDR Rp)</span>
                                    <input type="radio" name="currency" value="IDR" ${state.currency === 'IDR' ? 'checked' : ''} onchange="changeCurrency('IDR')" class="accent-brand-coral">
                                </label>
                                <label class="flex items-center justify-between p-2.5 rounded-xl bg-gray-50 brutalist-border cursor-pointer">
                                    <span class="font-bold text-gray-700">US Dollar (USD $)</span>
                                    <input type="radio" name="currency" value="USD" ${state.currency === 'USD' ? 'checked' : ''} onchange="changeCurrency('USD')" class="accent-brand-coral">
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        // INTERACTIVE MODAL & HELPERS
        function openProductModal(productId) {
            const prod = products.find(p => p.id === productId);
            if (!prod) return;

            const isBookmarked = state.bookmarks.includes(prod.id);
            const modal = document.getElementById('product-modal');
            const card = document.getElementById('product-modal-card');
            const content = document.getElementById('modal-content');

            content.innerHTML = `
                <div class="space-y-5">
                    <div class="flex items-start justify-between pr-8">
                        <div>
                            <span class="px-3 py-1 ${prod.color} text-brand-dark text-xs font-bold rounded-full brutalist-border">
                                ${prod.category}
                            </span>
                            <h3 class="text-xl sm:text-2xl font-bold font-display text-brand-dark mt-2">${prod.title}</h3>
                        </div>
                    </div>

                    <div class="p-4 bg-gray-50 rounded-2xl brutalist-border space-y-2">
                        <div class="flex justify-between items-center">
                            <span class="text-xs text-gray-500 font-bold">Harga Katalog Resmi</span>
                            <span class="text-xl font-extrabold text-brand-coral font-display">${formatPrice(prod.priceIDR)}</span>
                        </div>
                        <p class="text-xs text-gray-600 leading-relaxed">${prod.description}</p>
                    </div>

                    <div class="space-y-2">
                        <h4 class="text-xs font-bold text-gray-400 uppercase tracking-wider">Spesifikasi Detail</h4>
                        <div class="p-3 bg-white rounded-xl brutalist-border text-xs font-semibold text-gray-700">
                            ${prod.spec}
                        </div>
                    </div>

                    <div class="flex gap-3 pt-2">
                        <button onclick="toggleBookmark(${prod.id}); openProductModal(${prod.id});" class="flex-1 py-2.5 bg-brand-yellow text-brand-dark font-bold text-xs rounded-xl brutalist-border hover:bg-brand-yellowActive transition-colors">
                            <i class="${isBookmarked ? 'fa-solid' : 'fa-regular'} fa-bookmark mr-1"></i>
                            ${isBookmarked ? 'Tersimpan' : 'Simpan Bookmark'}
                        </button>
                        <button onclick="addToQuotation(${prod.id}); closeProductModal();" class="flex-1 py-2.5 bg-brand-coral hover:bg-brand-coralHover text-white font-bold text-xs rounded-xl brutalist-border transition-colors">
                            + Tambah Ke Quotation
                        </button>
                    </div>
                </div>
            `;

            modal.classList.remove('hidden');
            setTimeout(() => {
                modal.classList.remove('opacity-0');
                card.classList.remove('scale-95');
            }, 10);
        }

        function closeProductModal() {
            const modal = document.getElementById('product-modal');
            const card = document.getElementById('product-modal-card');
            modal.classList.add('opacity-0');
            card.classList.add('scale-95');
            setTimeout(() => {
                modal.classList.add('hidden');
            }, 300);
        }

        function changeCompareSlot(slotIdx, val) {
            state.compareSlots[slotIdx] = parseInt(val);
            renderViewportContent();
        }

        function addToQuotation(prodId) {
            const existing = state.quotationItems.find(q => q.id === prodId);
            if (existing) existing.qty += 1;
            else state.quotationItems.push({ id: prodId, qty: 1 });
            showToast('Item berhasil ditambahkan ke Quotation!');
        }

        function updateQty(prodId, delta) {
            const item = state.quotationItems.find(q => q.id === prodId);
            if (item) {
                item.qty += delta;
                if (item.qty <= 0) {
                    state.quotationItems = state.quotationItems.filter(q => q.id !== prodId);
                }
            }
            renderViewportContent();
        }

        function exportQuotation() {
            showToast('Menyiapkan file Quotation PDF...');
            setTimeout(() => {
                window.print();
            }, 500);
        }

        function checkWarranty() {
            const input = document.getElementById('sn-input').value.trim();
            const res = document.getElementById('warranty-result');
            if (!input) {
                res.innerHTML = '<span class="text-red-500 font-bold">Harap masukkan Nomor Seri valid.</span>';
                return;
            }
            res.innerHTML = `
                <div class="mt-2 p-3 bg-emerald-100 text-emerald-800 rounded-xl brutalist-border">
                    <p class="font-bold">Garansi Resmi Terverifikasi Aktif!</p>
                    <p class="text-[11px]">SN: ${CatalogifyUtils.escapeHTML(input.toUpperCase())} • Masa Garansi s/d 14 November 2028 (Distributor Resmi Indonesia)</p>
                </div>
            `;
        }

        function sendChatMessage() {
            const input = document.getElementById('chat-input');
            const text = input.value.trim();
            if (!text) return;
            state.chatMessages.push({ sender: 'user', text });
            input.value = '';
            renderViewportContent();
            
            setTimeout(() => {
                state.chatMessages.push({ sender: 'bot', text: 'Terima kasih atas pertanyaannya! Tim spesialis kami siap membantu pengecekan ketersediaan unit dan garansi.' });
                if (state.currentMenu === 6) renderViewportContent();
                const chatBox = document.getElementById('chat-box');
                if (chatBox) chatBox.scrollTop = chatBox.scrollHeight;
            }, 800);
        }

        function copyVoucher(code) {
            const dummy = document.createElement('textarea');
            dummy.value = code;
            document.body.appendChild(dummy);
            dummy.select();
            document.execCommand('copy');
            document.body.removeChild(dummy);
            showToast(`Kode voucher "${code}" berhasil disalin!`);
        }

        function changeAnimStyle(styleId) {
            state.animStyle = styleId;
            showToast(`Gaya animasi berpindah menu diubah ke ${styleId}`);
        }

        function changeCurrency(curr) {
            state.currency = curr;
            showToast(`Mata uang diubah ke ${curr}`);
            renderViewportContent();
        }

        function toggleNotifications() {
            const pop = document.getElementById('notif-popover');
            pop.classList.toggle('hidden');
        }

        function handleGlobalSearch(e) {
            state.searchQuery = e.target.value;
            state.currentMenu = 1;
            renderSidebarActivePill();
            renderViewportContent();
        }

        function triggerSearch() {
            handleGlobalSearch({ target: document.getElementById('global-search') });
        }

        function openLogoutModal() {
            document.getElementById('modal-saved-count').innerText = `${state.bookmarks.length} Item`;
            document.getElementById('modal-curr').innerText = state.currency;
            document.getElementById('logout-modal').classList.remove('hidden');
        }

        function closeLogoutModal() {
            document.getElementById('logout-modal').classList.add('hidden');
        }

        function resetAppSession() {
            state.bookmarks = [1, 2, 3];
            state.quotationItems = [{ id: 1, qty: 1 }];
            showToast('Sesi katalog berhasil direset.');
            closeLogoutModal();
            renderViewportContent();
        }

        function showToast(msg) {
            const container = document.getElementById('toast-container');
            const toast = document.createElement('div');
            toast.className = 'px-4 py-2.5 bg-brand-dark text-white text-xs font-bold rounded-xl brutalist-border shadow-lg animate-bounce pointer-events-auto flex items-center gap-2';
            toast.innerHTML = `<i class="fa-solid fa-circle-check text-brand-yellow"></i> ${CatalogifyUtils.escapeHTML(msg)}`;
            container.appendChild(toast);
            setTimeout(() => {
                toast.remove();
            }, 3000);
        }
