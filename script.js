/* AURA Tailwind theme configuration */
tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        brand: {
                            orange: '#FF6F00',
                            orangeDark: '#E65100',
                            orangeLight: '#FFF3E0',
                            dark: '#121212',
                            surface: '#1E1E1E',
                            card: '#282828',
                            border: '#3A3A3A',
                            cream: '#FAF7F2',
                            gold: '#D4AF37',
                            muted: '#A0A0A0'
                        }
                    },
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        serif: ['Cormorant Garamond', 'serif']
                    }
                }
            }
        }

/* AURA page interactions */
document.addEventListener('DOMContentLoaded', () => {
    // Hero Slide Carousel Logic
            let currentSlide = 0;
            const slides = document.querySelectorAll('.hero-slide');
            const dots = document.querySelectorAll('.slide-dot');

            function setSlide(index) {
                if (!slides.length) return;
                currentSlide = index;
                slides.forEach((slide, i) => {
                    slide.classList.toggle('opacity-100', i === index);
                    slide.classList.toggle('opacity-0', i !== index);
                });
                dots.forEach((dot, i) => {
                    dot.classList.toggle('bg-brand-orange', i === index);
                    dot.classList.toggle('bg-white/30', i !== index);
                });
            }

            setInterval(() => {
                if (slides.length) {
                    currentSlide = (currentSlide + 1) % slides.length;
                    setSlide(currentSlide);
                }
            }, 5000);

            // Service Filter Cards Logic
            function filterServices(category, e) {
                document.querySelectorAll('.service-card').forEach(card => {
                    if (category === 'all' || card.classList.contains(category)) {
                        card.classList.remove('hidden');
                    } else {
                        card.classList.add('hidden');
                    }
                });

                document.querySelectorAll('.service-filter-btn').forEach(btn => {
                    btn.classList.remove('bg-brand-orange', 'text-white', 'border-brand-orange');
                    btn.classList.add('bg-brand-surface', 'text-brand-cream', 'border-brand-border');
                });
                e.currentTarget.classList.remove('bg-brand-surface', 'text-brand-cream', 'border-brand-border');
                e.currentTarget.classList.add('bg-brand-orange', 'text-white', 'border-brand-orange');
            }

            // Pricing Tabs Logic
            function switchPricingTab(tabKey) {
                document.querySelectorAll('.pricing-content').forEach(el => el.classList.add('hidden'));
                document.querySelectorAll('.pricing-tab').forEach(btn => {
                    btn.classList.remove('bg-brand-orange', 'text-white');
                    btn.classList.add('bg-brand-surface', 'text-brand-cream');
                });

                document.getElementById(`pcontent-${tabKey}`).classList.remove('hidden');
                const activeBtn = document.getElementById(`ptab-${tabKey}`);
                activeBtn.classList.remove('bg-brand-surface', 'text-brand-cream');
                activeBtn.classList.add('bg-brand-orange', 'text-white');
            }

            // Gallery Filter Logic
            function filterGallery(category) {
                document.querySelectorAll('.gallery-item').forEach(item => {
                    if (category === 'all' || item.classList.contains(category)) {
                        item.classList.remove('hidden');
                    } else {
                        item.classList.add('hidden');
                    }
                });

                document.querySelectorAll('.gallery-filter-btn').forEach(btn => {
                    btn.classList.remove('bg-brand-orange', 'text-white', 'border-brand-orange');
                    btn.classList.add('bg-brand-surface', 'text-brand-cream', 'border-brand-border');
                });
                e.currentTarget.classList.remove('bg-brand-surface', 'text-brand-cream', 'border-brand-border');
                e.currentTarget.classList.add('bg-brand-orange', 'text-white', 'border-brand-orange');
            }

            // Lightbox Logic
            function openLightbox(imgUrl, caption) {
                document.getElementById('lightboxImg').src = imgUrl;
                document.getElementById('lightboxCaption').innerText = caption;
                document.getElementById('lightboxModal').classList.remove('hidden');
            }

            function closeLightbox() {
                document.getElementById('lightboxModal').classList.add('hidden');
            }

            // Modal Dialog Booking
            function openBookingModal(serviceName = '') {
                document.getElementById('bookingModal').classList.remove('hidden');
                document.getElementById('modalBookingForm').classList.remove('hidden');
                document.getElementById('modalSuccess').classList.add('hidden');
            }

            function closeBookingModal() {
                document.getElementById('bookingModal').classList.add('hidden');
            }

            function handleModalSubmit(e) {
                e.preventDefault();
                document.getElementById('modalBookingForm').classList.add('hidden');
                document.getElementById('modalSuccess').classList.remove('hidden');
            }

            // Inline Form Handler
            function handleFormSubmit(e) {
                e.preventDefault();
                document.getElementById('inlineBookingForm').classList.add('hidden');
                document.getElementById('inlineSuccessMsg').classList.remove('hidden');
            }

            function resetInlineForm() {
                document.getElementById('inlineBookingForm').reset();
                document.getElementById('inlineBookingForm').classList.remove('hidden');
                document.getElementById('inlineSuccessMsg').classList.add('hidden');
            }


            Object.assign(window, {setSlide, filterServices, switchPricingTab, filterGallery, openLightbox, closeLightbox, openBookingModal, closeBookingModal, handleModalSubmit, handleFormSubmit, resetInlineForm});

            // Mobile Menu Toggle
            const mobileMenuBtn = document.getElementById('mobile-menu-btn');
            const mobileMenu = document.getElementById('mobile-menu');

            mobileMenuBtn.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
            });

            document.querySelectorAll('#mobile-menu a').forEach(link => {
                link.addEventListener('click', () => {
                    mobileMenu.classList.add('hidden');
                });
            });
});
