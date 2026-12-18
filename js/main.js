// ====== GANTI NOMOR WHATSAPP DI SINI (format 62, tanpa + dan 0 di depan) ======
const WA_NUMBER = "62882007641341";
// ===============================================================================
const wa = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
const hello = "Halo GeoToWork, saya mau tanya apakah proyek spasial saya bisa dikerjakan.";
document.getElementById("waDirect").href = wa(hello);
document.getElementById("waFloat").href = wa(hello);
document.getElementById("yr").textContent = new Date().getFullYear();

const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("scrolled", scrollY > 30);
onScroll(); addEventListener("scroll", onScroll);

document.getElementById("kirim").addEventListener("click", () => {
  const nama = document.getElementById("nama").value.trim() || "-";
  const lay = document.getElementById("layanan-pilih").value;
  const pesan = document.getElementById("pesan").value.trim() || "-";
  window.open(wa(`Halo GeoToWork,\nNama: ${nama}\nLayanan: ${lay}\nKebutuhan: ${pesan}`), "_blank");
});

const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  e.target.style.transitionDelay = (e.target.dataset.d || 0) + "ms";
  e.target.classList.add("in"); io.unobserve(e.target);
}), { threshold: .15 });
document.querySelectorAll(".reveal").forEach((el, i) => { el.dataset.d = (i % 4) * 90; io.observe(el); });

const co = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || "", t0 = performance.now();
  const tick = (t) => { const p = Math.min((t - t0) / 1200, 1); el.textContent = Math.round(end * p) + suf; if (p < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick); co.unobserve(el);
}), { threshold: .6 });
document.querySelectorAll("[data-count]").forEach((el) => co.observe(el));

document.querySelectorAll(".nav-link,.navbar .btn").forEach((a) => a.addEventListener("click", () => {
  const m = document.getElementById("menu"); if (m.classList.contains("show")) bootstrap.Collapse.getInstance(m)?.hide();
}));
