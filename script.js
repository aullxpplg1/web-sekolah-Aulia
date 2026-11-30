
// =====================================
// SMK BRANTAS KARANGKATES
// JAVASCRIPT
// =====================================


// 1. NAVBAR SCROLL

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
});


// 2. MOBILE MENU

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);
});

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");

        navLinks.forEach(item => item.classList.remove("active"));
        link.classList.add("active");
    });
});


// 3. ANIMASI SCROLL

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    observer.observe(element);
});


// 4. BACK TO TOP

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// 5. TAHUN OTOMATIS

document.getElementById("year").textContent =
    new Date().getFullYear();


// 6. DATA BERITA DINAMIS

const beritaSekolah = [
    {
        kategori: "PENDIDIKAN",
        judul: "Kelas Industri yang Ada di SMK Brantas!!",
        deskripsi: "SMK Brantas Karangkates menjalankan program Kelas Industri bersama mitra dunia usaha dan industri (DUDI) seperti PT Universal Big Data (UBIG) untuk jurusan PPLG (Pengembangan Perangkat Lunak dan Gim), serta mitra industri lain seperti Suzuki, Yamaha, dan program pembangkit bersama PLN.",
        icon: "📚"
    },
    {
        kategori: "KEGIATAN",
        judul: "Segera Hadir! OLYMPIC SKILLS 2026",
        deskripsi: "Olympic Skill di SMK Brantas Karangkates (Sumberpucung, Kabupaten Malang) adalah ajang perlombaan antarsiswa (class meeting / jeda semester) untuk menyegarkan pikiran setelah ujian sekaligus memetakan bakat dan minat siswa.",
        icon: "🎓"
    },
    {
        kategori: "PENGUMUMAN",
        judul: "SPMB SMK Brantas Karangkates Resmi diBuka!",
        deskripsi: "SMKS Brantas Karangkates telah membuka pendataan Sistem Penerimaan Murid Baru (SPMB) Tahun Ajaran 2027/2028 sejak September 2026, dengan proses seleksi Gelombang 1 yang juga sudah berjalan (termasuk tes wawancara pada November 2026).",
        icon: "📢"
    }
];

const newsGrid = document.getElementById("newsGrid");

beritaSekolah.forEach(berita => {

    const card = document.createElement("article");

    card.classList.add("news-card");

    const image = document.createElement("div");
    image.classList.add("news-image");
    image.textContent = berita.icon;

    const body = document.createElement("div");
    body.classList.add("news-body");

    const category = document.createElement("span");
    category.textContent = berita.kategori;

    const title = document.createElement("h3");
    title.textContent = berita.judul;

    const description = document.createElement("p");
    description.textContent = berita.deskripsi;

    body.append(category, title, description);
    card.append(image, body);

    newsGrid.appendChild(card);
});


// 7. FORM KONTAK

const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const pesan = document.getElementById("pesan").value.trim();

    if (!nama || !email || !pesan) {
        formNote.textContent = "Mohon lengkapi seluruh formulir.";
        return;
    }

    // Ganti dengan nomor WhatsApp resmi sekolah.
    // Format: 628xxxxxxxxxx
    const nomorSekolah = "";

    if (!nomorSekolah) {
        formNote.textContent =
            "Terima kasih! Formulir sudah diisi. Hubungkan nomor WhatsApp resmi sekolah agar pesan dapat dikirim.";
        return;
    }

    const isiPesan =
        `Halo SMK Brantas Karangkates.%0A%0A` +
        `Nama: ${encodeURIComponent(nama)}%0A` +
        `Email: ${encodeURIComponent(email)}%0A` +
        `Pesan: ${encodeURIComponent(pesan)}`;

    const urlWhatsApp =
        `https://wa.me/${nomorSekolah}?text=${isiPesan}`;

    window.open(urlWhatsApp, "_blank", "noopener,noreferrer");

    formNote.textContent = "Pesan siap dikirim melalui WhatsApp.";

    contactForm.reset();
});


// 8. ACTIVE NAVBAR SAAT SCROLL

const sections = document.querySelectorAll("main section[id]");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }
    });
});
