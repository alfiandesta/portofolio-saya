// Fungsi untuk mendeteksi scroll
function reveal() {
    var reveals = document.querySelectorAll(".reveal");

    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 150; // Jarak muncul sebelum elemen terlihat sepenuhnya

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}

// Jalankan fungsi saat scroll
window.addEventListener("scroll", reveal);

// Jalankan sekali saat pertama kali buka web (untuk elemen di atas)
reveal();

// Ambil elemen tombol
const backToTopBtn = document.getElementById("backToTop");

// Fungsi untuk menampilkan/menyembunyikan tombol saat scroll
window.onscroll = function() {
    scrollFunction();
};

function scrollFunction() {
    // Tombol muncul jika user scroll lebih dari 300px dari atas
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        backToTopBtn.style.display = "block";
    } else {
        backToTopBtn.style.display = "none";
    }
}

// Fungsi untuk scroll ke atas secara halus saat diklik
backToTopBtn.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth" // Efek scroll halus
    });
});

// Menangani klik pada link navigasi
document.querySelectorAll('nav ul li a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault(); // Mencegah lompatan instan

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        // Menghitung posisi scroll agar tidak tertutup navbar (offset)
        const navHeight = document.querySelector('nav').offsetHeight;
        const targetPosition = targetElement.offsetTop - navHeight;

        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth' // Animasi scroll halus
        });
    });
});