// Menunggu sampai seluruh halaman (HTML) selesai dimuat
document.addEventListener('DOMContentLoaded', function() {
            
    // Memilih semua elemen yang kita perlukan
    const navButtons = document.querySelectorAll('.nav-button');
    const slides = document.querySelectorAll('.slide');
    const contentWrapper = document.querySelector('.content-wrapper');

    // Fungsi untuk menangani klik navigasi
    function switchSlide(event) {
        
        // Dapatkan ID slide target dari atribut 'data-slide' tombol yang diklik
        const targetSlideId = event.currentTarget.getAttribute('data-slide');

        // 1. Atur tombol navigasi
        // Hapus kelas 'active' dari SEMUA tombol
        navButtons.forEach(button => {
            button.classList.remove('active');
        });
        // Tambahkan kelas 'active' HANYA ke tombol yang diklik
        event.currentTarget.classList.add('active');

        // 2. Atur slide
        // Hapus kelas 'active' dari SEMUA slide (menyembunyikan mereka)
        slides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        // Temukan slide yang dituju berdasarkan ID dan tambahkan kelas 'active'
        const targetSlide = document.getElementById(targetSlideId);
        if (targetSlide) {
            targetSlide.classList.add('active');
        }
        
        // 3. Saat pindah slide, scroll area konten kembali ke atas
        contentWrapper.scrollTo(0, 0);
    }

    // Tambahkan event listener (pendengar klik) ke setiap tombol navigasi
    navButtons.forEach(button => {
        button.addEventListener('click', switchSlide);
    });

});