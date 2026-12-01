
tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
                        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
                    }
                }
            }
        }

const STORAGE_KEY = 'atelier_pastel_artworks_v1';

        function createArtSVG(variant) {
            const svgs = {
                1: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 720" width="600" height="720">
                    <defs>
                        <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stop-color="#fbcfe8"/>
                            <stop offset="50%" stop-color="#e9d5ff"/>
                            <stop offset="100%" stop-color="#c084fc"/>
                        </linearGradient>
                        <radialGradient id="sun1" cx="50%" cy="38%" r="35%">
                            <stop offset="0%" stop-color="#fff1f2"/>
                            <stop offset="60%" stop-color="#f9a8d4" stop-opacity="0.7"/>
                            <stop offset="100%" stop-color="#e9d5ff" stop-opacity="0"/>
                        </radialGradient>
                    </defs>
                    <rect width="600" height="720" fill="url(#g1)"/>
                    <circle cx="300" cy="270" r="190" fill="url(#sun1)"/>
                    <circle cx="300" cy="270" r="85" fill="#fff5f7" opacity="0.9"/>
                    <path d="M0 440 Q150 370 300 430 T600 400 L600 720 L0 720 Z" fill="#d8b4fe" opacity="0.7"/>
                    <path d="M0 510 Q200 460 380 520 T600 490 L600 720 L0 720 Z" fill="#a855f7" opacity="0.45"/>
                    <path d="M0 590 Q160 550 320 600 T600 575 L600 720 L0 720 Z" fill="#7e22ce" opacity="0.4"/>
                    <circle cx="140" cy="150" r="4" fill="#ffffff" opacity="0.8"/>
                    <circle cx="470" cy="190" r="6" fill="#ffffff" opacity="0.7"/>
                    <circle cx="420" cy="110" r="3" fill="#ffffff" opacity="0.9"/>
                </svg>`,
                2: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 520" width="600" height="520">
                    <defs>
                        <linearGradient id="g2" x1="0%" y1="100%" x2="100%" y2="0%">
                            <stop offset="0%" stop-color="#fae8ff"/>
                            <stop offset="50%" stop-color="#f5d0fe"/>
                            <stop offset="100%" stop-color="#fbcfe8"/>
                        </linearGradient>
                    </defs>
                    <rect width="600" height="520" fill="url(#g2)"/>
                    <g transform="translate(300,260)">
                        <ellipse rx="170" ry="60" transform="rotate(0)" fill="#f472b6" opacity="0.35"/>
                        <ellipse rx="170" ry="60" transform="rotate(45)" fill="#c084fc" opacity="0.35"/>
                        <ellipse rx="170" ry="60" transform="rotate(90)" fill="#e879f9" opacity="0.35"/>
                        <ellipse rx="170" ry="60" transform="rotate(135)" fill="#fb7185" opacity="0.3"/>
                        <circle r="42" fill="#fdf2f8" stroke="#d946ef" stroke-width="3"/>
                        <circle r="16" fill="#f472b6"/>
                    </g>
                </svg>`,
                3: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 680" width="600" height="680">
                    <defs>
                        <linearGradient id="g3" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stop-color="#f3e8ff"/>
                            <stop offset="100%" stop-color="#fce7f3"/>
                        </linearGradient>
                    </defs>
                    <rect width="600" height="680" fill="url(#g3)"/>
                    <rect x="85" y="90" width="430" height="500" rx="215" fill="#e9d5ff" opacity="0.65"/>
                    <circle cx="300" cy="260" r="95" fill="#fbcfe8"/>
                    <path d="M185 520 C185 400, 415 400, 415 520 Z" fill="#d8b4fe"/>
                    <path d="M235 210 Q300 130 365 210" fill="none" stroke="#9333ea" stroke-width="5" stroke-linecap="round"/>
                    <circle cx="385" cy="180" r="26" fill="#f472b6" opacity="0.7"/>
                    <circle cx="210" cy="340" r="18" fill="#c084fc" opacity="0.6"/>
                </svg>`,
                4: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 500" width="600" height="500">
                    <rect width="600" height="500" fill="#fdf4ff"/>
                    <circle cx="180" cy="180" r="120" fill="#f9a8d4" opacity="0.55"/>
                    <circle cx="390" cy="270" r="145" fill="#c084fc" opacity="0.45"/>
                    <rect x="140" y="140" width="320" height="220" rx="30" fill="none" stroke="#a855f7" stroke-width="3" stroke-dasharray="10 8"/>
                    <path d="M120 390 L260 210 L360 320 L440 230 L510 390 Z" fill="#e879f9" opacity="0.4"/>
                </svg>`,
                5: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 740" width="600" height="740">
                    <defs>
                        <linearGradient id="g5" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stop-color="#ffe4e6"/>
                            <stop offset="50%" stop-color="#f5d0fe"/>
                            <stop offset="100%" stop-color="#ddd6fe"/>
                        </linearGradient>
                    </defs>
                    <rect width="600" height="740" fill="url(#g5)"/>
                    <path d="M300 120 C420 220, 460 380, 300 580 C140 380, 180 220, 300 120 Z" fill="#f472b6" opacity="0.35"/>
                    <path d="M300 180 C380 260, 400 370, 300 520 C200 370, 220 260, 300 180 Z" fill="#a855f7" opacity="0.4"/>
                    <line x1="300" y1="100" x2="300" y2="640" stroke="#86198f" stroke-width="3" stroke-linecap="round" opacity="0.5"/>
                </svg>`,
                6: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 560" width="600" height="560">
                    <rect width="600" height="560" fill="#fce7f3"/>
                    <polygon points="300,70 500,440 100,440" fill="#d8b4fe" opacity="0.75"/>
                    <polygon points="300,150 440,410 160,410" fill="#f472b6" opacity="0.55"/>
                    <circle cx="300" cy="310" r="55" fill="#fff1f2"/>
                </svg>`
            };
            return 'data:image/svg+xml;utf8,' + encodeURIComponent(svgs[variant] || svgs[1]);
        }

        const DEFAULT_ARTWORKS = [
            {
                id: 'art-1',
                title: 'Crepúsculo en Valle de Lavanda',
                category: 'Pintura',
                description: 'Estudio atmosférico en acuarela y gouache sobre papel de algodón. Quise capturar ese instante exacto en el que el cielo rosado se funde con las sombras violetas de las montañas.',
                tags: ['acuarela', 'paisaje', 'lavanda', 'atmósfera'],
                image: createArtSVG(1),
                date: '14 May 2025',
                likes: 24,
                liked: true
            },
            {
                id: 'art-2',
                title: 'Botánica Onírica Nº 4',
                category: 'Ilustración Digital',
                description: 'Exploración de simetría radial y transparencias florales inspirada en los jardines de primavera al amanecer.',
                tags: ['ilustración', 'flores', 'simetría', 'pastel'],
                image: createArtSVG(2),
                date: '10 May 2025',
                likes: 18,
                liked: false
            },
            {
                id: 'art-3',
                title: 'Serenidad bajo el Arco',
                category: 'Bocetos',
                description: 'Boceto preparatorio para una serie de retratos minimalistas centrados en la calma interior y las formas orgánicas suaves.',
                tags: ['retrato', 'minimalismo', 'boceto'],
                image: createArtSVG(3),
                date: '04 May 2025',
                likes: 31,
                liked: true
            },
            {
                id: 'art-4',
                title: 'Fragmentos de Memoria',
                category: 'Collage',
                description: 'Composición mixta combinando recortes geométricos translúcidos, texturas de papel artesanal y trazos suturados.',
                tags: ['collage', 'texturas', 'geometría'],
                image: createArtSVG(4),
                date: '28 Abr 2025',
                likes: 15,
                liked: false
            },
            {
                id: 'art-5',
                title: 'Crisálida de Cuarzo',
                category: 'Escultura',
                description: 'Diseño conceptual para pieza en resina translúcida pigmentada en tonos rosa cuarzo y amatista.',
                tags: ['escultura', 'resina', 'orgánico'],
                image: createArtSVG(5),
                date: '19 Abr 2025',
                likes: 27,
                liked: false
            },
            {
                id: 'art-6',
                title: 'Equilibrio Solar',
                category: 'Fotografía',
                description: 'Juego de luces y sombras proyectadas a través de filtros dicroicos rosados y violetas en estudio.',
                tags: ['luz', 'estudio', 'color'],
                image: createArtSVG(6),
                date: '11 Abr 2025',
                likes: 22,
                liked: false
            }
        ];

        let artworks = [];
        let activeCategory = 'Todas';
        let searchQuery = '';
        let currentLightboxId = null;
        let pendingDeleteId = null;
        let uploadedImageBase64 = '';
        let activeImageTab = 'file';

        const galleryContainer = document.getElementById('galleryContainer');
        const emptyState = document.getElementById('emptyState');
        const statTotalWorks = document.getElementById('statTotalWorks');
        const statTotalLikes = document.getElementById('statTotalLikes');
        const searchInput = document.getElementById('searchInput');
        const clearSearchBtn = document.getElementById('clearSearchBtn');

        const publishModal = document.getElementById('publishModal');
        const lightboxModal = document.getElementById('lightboxModal');
        const confirmModal = document.getElementById('confirmModal');

        window.addEventListener('DOMContentLoaded', () => {
            loadArtworks();
            renderGallery();
            setupEventListeners();
        });

        function loadArtworks() {
            try {
                const saved = localStorage.getItem(STORAGE_KEY);
                if (saved) {
                    const parsed = JSON.parse(saved);
                    if (Array.isArray(parsed) && parsed.length > 0) {
                        artworks = parsed;
                        return;
                    }
                }
            } catch (e) {
                console.warn('No se pudo leer localStorage:', e);
            }
            artworks = [...DEFAULT_ARTWORKS];
            saveArtworks();
        }

        function saveArtworks() {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(artworks));
            } catch (e) {
                showToast('⚠️', 'Espacio lleno en el navegador. Intenta usar imágenes más ligeras o enlaces URL.');
            }
        }

        function renderGallery() {
            const filtered = artworks.filter(art => {
                const matchesCategory = activeCategory === 'Todas' || art.category === activeCategory;
                const q = searchQuery.trim().toLowerCase();
                const matchesSearch = !q || 
                    art.title.toLowerCase().includes(q) || 
                    art.description.toLowerCase().includes(q) ||
                    (art.tags && art.tags.some(t => t.toLowerCase().includes(q)));
                return matchesCategory && matchesSearch;
            });

            statTotalWorks.textContent = artworks.length;
            const totalLikes = artworks.reduce((sum, item) => sum + (item.likes || 0), 0);
            statTotalLikes.textContent = totalLikes;

            galleryContainer.innerHTML = '';

            if (filtered.length === 0) {
                emptyState.classList.remove('hidden');
                return;
            } else {
                emptyState.classList.add('hidden');
            }

            filtered.forEach((art, index) => {
                const card = document.createElement('article');
                card.className = 'masonry-item glass-card rounded-3xl overflow-hidden group transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_14px_34px_-6px_rgba(255,46,147,0.38),0_0_20px_rgba(0,245,160,0.28)] animate-card flex flex-col';
                card.style.animationDelay = `${Math.min(index * 45, 300)}ms`;

                const tagsHTML = (art.tags || []).slice(0, 3).map(tag => 
                    `<span class="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-emerald-50/95 text-emerald-900 border border-emerald-300/80">#${escapeHTML(tag)}</span>`
                ).join('');

                card.innerHTML = `
                    <div class="relative overflow-hidden cursor-pointer bg-indigo-950/10" onclick="openLightbox('${art.id}')">
                        <img src="${art.image}" alt="${escapeHTML(art.title)}" 
                            onerror="this.onerror=null; this.src='https://placehold.co/600x500/0b1124/ff2e93?text=Obra+Artística';"
                            class="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105">
                        
                        <div class="absolute inset-0 bg-gradient-to-t from-[#090d1a]/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                            <span class="text-emerald-200 text-xs font-semibold bg-slate-950/75 backdrop-blur-md px-3 py-1 rounded-full border border-emerald-400/50">
                                🔍 Ver obra completa
                            </span>
                        </div>

                        <span class="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-semibold bg-slate-950/85 backdrop-blur-md text-pink-200 shadow-sm border border-pink-400/50">
                            ${escapeHTML(art.category)}
                        </span>
                    </div>

                    <div class="p-5 flex-1 flex flex-col justify-between">
                        <div>
                            <div class="flex items-start justify-between gap-2 mb-1.5">
                                <h3 onclick="openLightbox('${art.id}')" class="font-serif text-xl sm:text-2xl font-bold text-slate-950 hover:text-pink-600 transition cursor-pointer leading-snug">
                                    ${escapeHTML(art.title)}
                                </h3>
                            </div>
                            <p class="text-xs sm:text-sm text-slate-700 line-clamp-3 leading-relaxed mb-3">
                                ${escapeHTML(art.description)}
                            </p>
                            ${tagsHTML ? `<div class="flex flex-wrap gap-1.5 mb-4">${tagsHTML}</div>` : ''}
                        </div>

                        <div class="pt-3 border-t border-pink-200/80 flex items-center justify-between text-xs">
                            <span class="text-indigo-950/70 font-medium">${escapeHTML(art.date)}</span>
                            
                            <div class="flex items-center gap-2">
                                <button onclick="toggleLike('${art.id}')" aria-label="Me gusta"
                                    class="flex items-center gap-1.5 px-3 py-1.5 rounded-full font-semibold transition-all cursor-pointer ${art.liked ? 'bg-pink-200/95 text-pink-900 border border-pink-400 shadow-[0_0_10px_rgba(255,46,147,0.25)]' : 'bg-white/90 text-indigo-950 hover:bg-emerald-50 border border-pink-200 hover:border-emerald-300'}">
                                    <span>${art.liked ? '💖' : '🤍'}</span>
                                    <span>${art.likes}</span>
                                </button>

                                <button onclick="requestDeleteArtwork('${art.id}')" title="Eliminar publicación" aria-label="Eliminar"
                                    class="p-1.5 rounded-full text-indigo-800/70 hover:text-rose-600 hover:bg-rose-100/80 transition cursor-pointer">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                `;
                galleryContainer.appendChild(card);
            });
        }

        window.toggleLike = function(id) {
            const art = artworks.find(a => a.id === id);
            if (!art) return;
            art.liked = !art.liked;
            art.likes = Math.max(0, (art.likes || 0) + (art.liked ? 1 : -1));
            saveArtworks();
            renderGallery();

            if (currentLightboxId === id) {
                updateLightboxLikeUI(art);
            }
        };

        window.openLightbox = function(id) {
            const art = artworks.find(a => a.id === id);
            if (!art) return;
            currentLightboxId = id;

            document.getElementById('lightboxImg').src = art.image;
            document.getElementById('lightboxCategory').textContent = art.category;
            document.getElementById('lightboxDate').textContent = art.date;
            document.getElementById('lightboxTitle').textContent = art.title;
            document.getElementById('lightboxDesc').textContent = art.description;

            const tagsContainer = document.getElementById('lightboxTags');
            tagsContainer.innerHTML = (art.tags || []).map(tag => 
                `<span class="px-3 py-1 rounded-full text-xs font-medium bg-emerald-100/90 text-emerald-950 border border-emerald-300">#${escapeHTML(tag)}</span>`
            ).join('');

            updateLightboxLikeUI(art);

            lightboxModal.classList.remove('hidden');
            lightboxModal.classList.add('flex');
            document.body.style.overflow = 'hidden';
        };

        function updateLightboxLikeUI(art) {
            const btn = document.getElementById('lightboxLikeBtn');
            const icon = document.getElementById('lightboxLikeIcon');
            const count = document.getElementById('lightboxLikeCount');

            icon.textContent = art.liked ? '💖' : '🤍';
            count.textContent = art.likes;

            if (art.liked) {
                btn.className = 'flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-semibold transition-all shadow-sm cursor-pointer bg-pink-200 text-pink-950 border border-pink-400';
            } else {
                btn.className = 'flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-semibold transition-all shadow-sm cursor-pointer bg-white text-indigo-950 hover:bg-emerald-50 border border-pink-200';
            }
        }

        function closeLightbox() {
            lightboxModal.classList.add('hidden');
            lightboxModal.classList.remove('flex');
            document.body.style.overflow = '';
            currentLightboxId = null;
        }

        window.requestDeleteArtwork = function(id) {
            pendingDeleteId = id;
            document.getElementById('confirmTitle').textContent = '¿Eliminar esta obra?';
            document.getElementById('confirmMessage').textContent = 'Esta acción quitará la publicación de tu galería permanentemente.';
            document.getElementById('confirmAcceptBtn').textContent = 'Sí, eliminar';
            confirmModal.dataset.mode = 'delete';
            confirmModal.classList.remove('hidden');
            confirmModal.classList.add('flex');
        };

        function processUploadedImage(file) {
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = function(event) {
                    const img = new Image();
                    img.onload = function() {
                        const canvas = document.createElement('canvas');
                        const MAX_WIDTH = 950;
                        let width = img.width;
                        let height = img.height;

                        if (width > MAX_WIDTH) {
                            height = Math.round((height * MAX_WIDTH) / width);
                            width = MAX_WIDTH;
                        }

                        canvas.width = width;
                        canvas.height = height;
                        const ctx = canvas.getContext('2d');
                        ctx.drawImage(img, 0, 0, width, height);
                        resolve(canvas.toDataURL('image/jpeg', 0.85));
                    };
                    img.onerror = reject;
                    img.src = event.target.result;
                };
                reader.onerror = reject;
                reader.readAsDataURL(file);
            });
        }

        function setupEventListeners() {
            const openPub = () => {
                publishModal.classList.remove('hidden');
                publishModal.classList.add('flex');
                document.body.style.overflow = 'hidden';
            };
            const closePub = () => {
                publishModal.classList.add('hidden');
                publishModal.classList.remove('flex');
                document.body.style.overflow = '';
            };

            document.getElementById('btnOpenPublish').addEventListener('click', openPub);
            document.getElementById('btnEmptyPublish').addEventListener('click', openPub);
            document.getElementById('closePublishModal').addEventListener('click', closePub);
            document.getElementById('cancelPublishBtn').addEventListener('click', closePub);

            const tabUploadFile = document.getElementById('tabUploadFile');
            const tabImageUrl = document.getElementById('tabImageUrl');
            const uploadFileArea = document.getElementById('uploadFileArea');
            const imageUrlArea = document.getElementById('imageUrlArea');
            const previewContainer = document.getElementById('previewContainer');
            const imagePreview = document.getElementById('imagePreview');
            const artFileInput = document.getElementById('artFileInput');
            const artUrlInput = document.getElementById('artUrlInput');

            tabUploadFile.addEventListener('click', () => {
                activeImageTab = 'file';
                tabUploadFile.className = 'flex-1 py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold bg-pink-200/85 text-pink-950 border border-pink-400 transition cursor-pointer';
                tabImageUrl.className = 'flex-1 py-2 px-3 rounded-xl text-xs sm:text-sm font-medium bg-white/85 text-indigo-900 border border-indigo-200 hover:bg-emerald-50 transition cursor-pointer';
                uploadFileArea.classList.remove('hidden');
                imageUrlArea.classList.add('hidden');
                if (uploadedImageBase64) {
                    imagePreview.src = uploadedImageBase64;
                    previewContainer.classList.remove('hidden');
                } else {
                    previewContainer.classList.add('hidden');
                }
            });

            tabImageUrl.addEventListener('click', () => {
                activeImageTab = 'url';
                tabImageUrl.className = 'flex-1 py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold bg-pink-200/85 text-pink-950 border border-pink-400 transition cursor-pointer';
                tabUploadFile.className = 'flex-1 py-2 px-3 rounded-xl text-xs sm:text-sm font-medium bg-white/85 text-indigo-900 border border-indigo-200 hover:bg-emerald-50 transition cursor-pointer';
                imageUrlArea.classList.remove('hidden');
                uploadFileArea.classList.add('hidden');
                if (artUrlInput.value.trim()) {
                    imagePreview.src = artUrlInput.value.trim();
                    previewContainer.classList.remove('hidden');
                } else {
                    previewContainer.classList.add('hidden');
                }
            });

            artFileInput.addEventListener('change', async (e) => {
                const file = e.target.files[0];
                if (!file) return;
                try {
                    uploadedImageBase64 = await processUploadedImage(file);
                    imagePreview.src = uploadedImageBase64;
                    previewContainer.classList.remove('hidden');
                } catch (err) {
                    showToast('⚠️', 'No se pudo procesar la imagen seleccionada.');
                }
            });

            artUrlInput.addEventListener('input', () => {
                const url = artUrlInput.value.trim();
                if (url) {
                    imagePreview.src = url;
                    previewContainer.classList.remove('hidden');
                } else {
                    previewContainer.classList.add('hidden');
                }
            });

            document.getElementById('removePreviewBtn').addEventListener('click', () => {
                uploadedImageBase64 = '';
                artFileInput.value = '';
                artUrlInput.value = '';
                previewContainer.classList.add('hidden');
            });

            document.getElementById('publishForm').addEventListener('submit', (e) => {
                e.preventDefault();
                const finalImage = activeImageTab === 'file' ? uploadedImageBase64 : artUrlInput.value.trim();

                if (!finalImage) {
                    showToast('🖼️', 'Por favor sube una imagen o pega un enlace válido.');
                    return;
                }

                const title = document.getElementById('artTitle').value.trim();
                const category = document.getElementById('artCategory').value;
                const description = document.getElementById('artDescription').value.trim();
                const rawTags = document.getElementById('artTags').value;
                const tags = rawTags
                    .split(',')
                    .map(t => t.trim().replace(/^#/, ''))
                    .filter(Boolean);

                const now = new Date();
                const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
                const formattedDate = `${String(now.getDate()).padStart(2, '0')} ${months[now.getMonth()]} ${now.getFullYear()}`;

                const newArt = {
                    id: 'art-' + Date.now(),
                    title,
                    category,
                    description,
                    tags,
                    image: finalImage,
                    date: formattedDate,
                    likes: 1,
                    liked: true
                };

                artworks.unshift(newArt);
                saveArtworks();

                e.target.reset();
                uploadedImageBase64 = '';
                previewContainer.classList.add('hidden');
                closePub();

                activeCategory = 'Todas';
                updateCategoryButtonsUI();
                renderGallery();
                showToast('✨', '¡Tu obra ha sido publicada en tu galería!');
            });

            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    activeCategory = btn.dataset.category;
                    updateCategoryButtonsUI();
                    renderGallery();
                });
            });

            searchInput.addEventListener('input', () => {
                searchQuery = searchInput.value;
                clearSearchBtn.classList.toggle('hidden', !searchQuery);
                renderGallery();
            });

            clearSearchBtn.addEventListener('click', () => {
                searchInput.value = '';
                searchQuery = '';
                clearSearchBtn.classList.add('hidden');
                renderGallery();
            });

            document.getElementById('closeLightboxBtn').addEventListener('click', closeLightbox);
            lightboxModal.addEventListener('click', (e) => {
                if (e.target === lightboxModal) closeLightbox();
            });

            document.getElementById('lightboxLikeBtn').addEventListener('click', () => {
                if (currentLightboxId) toggleLike(currentLightboxId);
            });

            document.getElementById('lightboxDeleteBtn').addEventListener('click', () => {
                if (currentLightboxId) requestDeleteArtwork(currentLightboxId);
            });

            document.getElementById('btnResetDemo').addEventListener('click', () => {
                document.getElementById('confirmTitle').textContent = '¿Restaurar obras de ejemplo?';
                document.getElementById('confirmMessage').textContent = 'Se volverán a cargar las 6 ilustraciones iniciales de muestra en tu galería.';
                document.getElementById('confirmAcceptBtn').textContent = 'Sí, restaurar';
                confirmModal.dataset.mode = 'reset';
                confirmModal.classList.remove('hidden');
                confirmModal.classList.add('flex');
            });

            document.getElementById('confirmCancelBtn').addEventListener('click', () => {
                confirmModal.classList.add('hidden');
                confirmModal.classList.remove('flex');
                pendingDeleteId = null;
            });

            document.getElementById('confirmAcceptBtn').addEventListener('click', () => {
                const mode = confirmModal.dataset.mode;
                if (mode === 'delete' && pendingDeleteId) {
                    artworks = artworks.filter(a => a.id !== pendingDeleteId);
                    saveArtworks();
                    if (currentLightboxId === pendingDeleteId) closeLightbox();
                    renderGallery();
                    showToast('🗑️', 'La obra fue eliminada de tu galería.');
                } else if (mode === 'reset') {
                    artworks = [...DEFAULT_ARTWORKS];
                    saveArtworks();
                    activeCategory = 'Todas';
                    updateCategoryButtonsUI();
                    renderGallery();
                    showToast('🎨', 'Se restauraron las obras de ejemplo.');
                }
                confirmModal.classList.add('hidden');
                confirmModal.classList.remove('flex');
                pendingDeleteId = null;
            });

            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    if (!confirmModal.classList.contains('hidden')) {
                        confirmModal.classList.add('hidden');
                        confirmModal.classList.remove('flex');
                    } else if (!lightboxModal.classList.contains('hidden')) {
                        closeLightbox();
                    } else if (!publishModal.classList.contains('hidden')) {
                        closePub();
                    }
                }
            });
        }

        function updateCategoryButtonsUI() {
            document.querySelectorAll('.filter-btn').forEach(btn => {
                if (btn.dataset.category === activeCategory) {
                    btn.className = 'filter-btn active px-4 py-2 rounded-2xl text-sm font-semibold transition-all whitespace-nowrap bg-gradient-to-r from-pink-500 to-indigo-900 text-white border border-emerald-300/70 shadow-[0_0_15px_rgba(255,46,147,0.35)] cursor-pointer';
                } else {
                    btn.className = 'filter-btn px-4 py-2 rounded-2xl text-sm font-medium transition-all whitespace-nowrap bg-white/90 text-indigo-950 hover:bg-pink-50 border border-pink-300/80 hover:border-emerald-400 cursor-pointer';
                }
            });
        }

        let toastTimer = null;
        function showToast(icon, text) {
            const toast = document.getElementById('toastNotification');
            document.getElementById('toastIcon').textContent = icon;
            document.getElementById('toastText').textContent = text;

            toast.classList.remove('translate-y-24', 'opacity-0');
            clearTimeout(toastTimer);
            toastTimer = setTimeout(() => {
                toast.classList.add('translate-y-24', 'opacity-0');
            }, 3200);
        }

        function escapeHTML(str) {
            if (!str) return '';
            return String(str)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#039;');
        }