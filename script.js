document.addEventListener('DOMContentLoaded', () => {
    
    // =========================================
    // 1. LOGIKA HAMBURGER MENU (RESPONSIF)
    // =========================================
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    // Klik Hamburger untuk Buka/Tutup
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            navLinks.classList.toggle('active');
        });
    }

    // Klik di mana saja (luar menu) untuk Menutup
    document.addEventListener('click', (e) => {
        if (navLinks && menuToggle) {
            // Jika menu sedang aktif DAN yang diklik BUKAN menu DAN BUKAN tombol toggle
            if (navLinks.classList.contains('active') && 
                !navLinks.contains(e.target) && 
                !menuToggle.contains(e.target)) {
                navLinks.classList.remove('active');
            }
        }
    });

    // =========================================
    // 2. LOGIKA GALERI MODAL (LIGHTBOX)
    // =========================================
    const modal = document.getElementById("galleryModal");
    const modalImg = document.getElementById("imgFull");
    const captionText = document.getElementById("caption");
    const closeModal = document.querySelector(".close-modal");

    // Deteksi klik pada pembungkus '.gallery-item'
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    if (galleryItems.length > 0) {
        galleryItems.forEach(item => {
            item.addEventListener('click', function(e) {
                e.stopPropagation(); // Agar tidak bentrok dengan event click document
                
                // Cari elemen gambar di dalam item yang diklik
                const img = this.querySelector('img');
                
                if (img && modal && modalImg && captionText) {
                    modal.style.display = "block";
                    modalImg.src = img.src;      // Ambil src gambar
                    captionText.innerHTML = img.alt; // Ambil deskripsi
                }
            });
        });
    }

    // Tombol X untuk tutup
    if (closeModal && modal) {
        closeModal.onclick = function() {
            modal.style.display = "none";
        }
    }

    // Klik area hitam (luar gambar) untuk tutup modal
    if (modal) {
        window.onclick = function(event) {
            if (event.target == modal) {
                modal.style.display = "none";
            }
        }
    }

    // =========================================
    // 3. ANIMASI SCROLL & SMOOTH SCROLL
    // =========================================
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-up, .fade-in').forEach(el => {
        observer.observe(el);
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                
                // Opsional: Tutup menu hamburger setelah klik link (UX Mobile)
                if (navLinks && navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                }
            }
        });
    });

});