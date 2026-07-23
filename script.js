// Inisialisasi animasi AOS
        AOS.init({
            once: true,
            offset: 80,
            easing: 'ease-in-out',
        });

        // Script untuk Menu Hamburger Mobile
        document.addEventListener('DOMContentLoaded', function() {
            const btn = document.getElementById('mobile-menu-btn');
            const menu = document.getElementById('mobile-menu');
            const icon = document.getElementById('hamburger-icon');
            const mobileLinks = document.querySelectorAll('.mobile-link');

            // Toggle menu saat tombol ditekan
            btn.addEventListener('click', function() {
                menu.classList.toggle('hidden');
                
                // Animasi ubah ikon dari garis tiga ke tanda silang
                if (menu.classList.contains('hidden')) {
                    icon.classList.remove('fa-xmark');
                    icon.classList.add('fa-bars');
                } else {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-xmark');
                }
            });

            // Tutup menu otomatis jika salah satu menu di-klik
            mobileLinks.forEach(function(link) {
                link.addEventListener('click', function() {
                    menu.classList.add('hidden');
                    icon.classList.remove('fa-xmark');
                    icon.classList.add('fa-bars');
                });
            });
        });