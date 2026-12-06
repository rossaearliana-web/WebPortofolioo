/* ===== Data ===== */
const skills = [
  { nama: "HTML", level: 90 },
  { nama: "CSS & Bootstrap", level: 85 },
  { nama: "JavaScript", level: 75 },
  { nama: "Git & GitHub", level: 70 },
  { nama: "PHP & MySQL", level: 60 },
  { nama: "UI Design (Figma)", level: 65 },
];

const projects = [
  { judul: "Website Toko Online", kategori: "web", ikon: "bi-bag", warna: "#3a5bff", tags: ["HTML", "CSS", "JS"], desk: "Katalog produk dengan keranjang belanja sederhana." },
  { judul: "Aplikasi To-Do List", kategori: "web", ikon: "bi-check2-square", warna: "#0f9d8a", tags: ["JS", "LocalStorage"], desk: "Catat, centang, dan hapus tugas harian." },
  { judul: "Landing Page Kafe", kategori: "tugas", ikon: "bi-cup-hot", warna: "#c1502e", tags: ["HTML", "Bootstrap"], desk: "Halaman promosi kafe yang responsif untuk tugas kuliah." },
  { judul: "Kalkulator BMI", kategori: "tugas", ikon: "bi-calculator", warna: "#7b4bd6", tags: ["HTML", "JS"], desk: "Hitung indeks massa tubuh dan tampilkan kategorinya." },
  { judul: "Blog Pribadi", kategori: "web", ikon: "bi-journal-text", warna: "#d4880a", tags: ["HTML", "CSS"], desk: "Blog statis berisi catatan belajar pemrograman web." },
];

/* ===== Render skill ===== */
const skillList = document.getElementById("skillList");
skillList.innerHTML = skills.map(s => `
  <div class="col-md-6">
    <div class="skill-name"><span>${s.nama}</span><span>${s.level}%</span></div>
    <div class="skill-bar"><div class="skill-fill" data-level="${s.level}"></div></div>
  </div>`).join("");

/* Animasi bar saat section terlihat */
new IntersectionObserver((entries, obs) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll(".skill-fill").forEach(b => b.style.width = b.dataset.level + "%");
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.3 }).observe(skillList);

/* ===== Render proyek + filter ===== */
const projectList = document.getElementById("projectList");
function renderProjects(filter = "all") {
  projectList.innerHTML = projects
    .filter(p => filter === "all" || p.kategori === filter)
    .map(p => `
      <div class="col-md-6 col-lg-4">
        <article class="project-card">
          <div class="project-thumb" style="background:${p.warna}"><i class="bi ${p.ikon}"></i></div>
          <div class="project-body">
            <h3>${p.judul}</h3>
            <div>${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>
            <p class="mt-2">${p.desk}</p>
            <a href="#" class="project-link">Lihat detail</a>
          </div>
        </article>
      </div>`).join("");
}
renderProjects();

document.getElementById("filters").addEventListener("click", e => {
  const btn = e.target.closest(".filter");
  if (!btn) return;
  document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderProjects(btn.dataset.filter);
});

/* ===== Efek mengetik ===== */
const roles = ["Web Developer", "Mahasiswa Informatika", "UI Enthusiast"];
let r = 0, c = 0, hapus = false;
function ketik() {
  const kata = roles[r];
  document.getElementById("typed").textContent = kata.slice(0, c);
  if (!hapus && c++ === kata.length) { hapus = true; return setTimeout(ketik, 1400); }
  if (hapus && --c === 0) { hapus = false; r = (r + 1) % roles.length; }
  setTimeout(ketik, hapus ? 50 : 100);
}
ketik();

/* ===== Tema gelap/terang ===== */
const root = document.documentElement;
const toggle = document.getElementById("themeToggle");
function setTheme(t) {
  root.setAttribute("data-theme", t);
  toggle.innerHTML = t === "dark" ? '<i class="bi bi-sun"></i>' : '<i class="bi bi-moon-stars"></i>';
}
setTheme(matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
toggle.addEventListener("click", () => setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark"));

/* ===== Tutup menu mobile saat link diklik ===== */
document.querySelectorAll("#menu .nav-link").forEach(link =>
  link.addEventListener("click", () => {
    const menu = document.getElementById("menu");
    if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  }));

/* ===== Validasi form kontak ===== */
const form = document.getElementById("contactForm");
form.addEventListener("submit", e => {
  e.preventDefault();
  const valid = form.checkValidity();
  form.querySelectorAll(".form-control").forEach(f => f.classList.toggle("is-invalid", !f.checkValidity()));
  if (valid) {
    document.getElementById("formAlert").classList.remove("d-none");
    form.reset();
  }
});

/* ===== Tahun footer ===== */
document.getElementById("year").textContent = new Date().getFullYear();
