function pesan(paket, harga) {
  const nomorWA = "6285946687556"; // GANTI nomor WA admin
  const pesanWA = `
Halo Admin VW Tour Borobudur 

Saya ingin memesan:
Paket: ${paket}
Harga: ${harga}

Mohon info ketersediaan ya.
Terima kasih 
    `;

  const url = `https://wa.me/${nomorWA}?text=${encodeURIComponent(pesanWA)}`;
  window.open(url, "_blank");
}

// ================= NAVBAR TOGGLE =================
  document.addEventListener('DOMContentLoaded', function () {
      const toggle = document.querySelector('.nav-toggle');
      const navLinks = document.querySelector('.nav-links');

      if (!toggle || !navLinks) return;

      toggle.addEventListener('click', () => {
          const expanded = toggle.getAttribute('aria-expanded') === 'true';
          toggle.setAttribute('aria-expanded', String(!expanded));
          navLinks.classList.toggle('show');
      });

      // Tutup menu saat klik item
      navLinks.querySelectorAll('a').forEach(link => {
          link.addEventListener('click', () => {
              navLinks.classList.remove('show');
              toggle.setAttribute('aria-expanded', 'false');
          });
      });
  });


  // Slideshow for each card: auto-rotate and pause on hover
  const slideshows = document.querySelectorAll('.slideshow');
  slideshows.forEach(slideshow => {
    const slides = slideshow.querySelectorAll('.slide');
    if (slides.length <= 1) return;
    let idx = 0;
    const intervalMs = 3000;
    let timer = setInterval(next, intervalMs);

    slideshow.addEventListener('mouseenter', () => clearInterval(timer));
    slideshow.addEventListener('mouseleave', () => { timer = setInterval(next, intervalMs); });

    function next() {
      slides[idx].classList.remove('active');
      idx = (idx + 1) % slides.length;
      slides[idx].classList.add('active');
    }
  });
  
// ================= AUTO YEAR FOOTER =================);

document.getElementById("year").textContent = new Date().getFullYear();

// ================= SMOOTH SCROLL NAVBAR =================
document.addEventListener("DOMContentLoaded", function () {
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (!targetSection) return;

            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = targetSection.offsetTop - navbarHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        });
    });
});


// ================= GALERI LIGHTBOX FIX =================
document.addEventListener("DOMContentLoaded", function () {

    const images = document.querySelectorAll(".gallery-img");
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const title = document.getElementById("lightboxTitle");
    const closeBtn = document.querySelector(".close");
    const nextBtn = document.querySelector(".next");
    const prevBtn = document.querySelector(".prev");

    let currentIndex = 0;

    if (!images.length) return; // safety check

    images.forEach((img, index) => {
        img.addEventListener("click", () => {
            currentIndex = index;
            openLightbox();
        });
    });

    function openLightbox() {
        lightbox.style.display = "flex";
        updateImage();
    }

    function updateImage() {
        lightboxImg.src = images[currentIndex].src;
        title.textContent = images[currentIndex].dataset.title;
    }

    nextBtn.onclick = () => {
        currentIndex = (currentIndex + 1) % images.length;
        updateImage();
    };

    prevBtn.onclick = () => {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        updateImage();
    };

    closeBtn.onclick = () => lightbox.style.display = "none";

    lightbox.addEventListener("click", e => {
        if (e.target === lightbox) {
            lightbox.style.display = "none";
        }
    });

    document.addEventListener("keydown", e => {
        if (lightbox.style.display === "flex") {
            if (e.key === "ArrowRight") nextBtn.click();
            if (e.key === "ArrowLeft") prevBtn.click();
            if (e.key === "Escape") lightbox.style.display = "none";
        }
    });

});
