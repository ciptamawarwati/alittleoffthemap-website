/* =========================================================
   A LITTLE OFF THE MAP — script utama
   ========================================================= */

/* ---------- PENGATURAN — ubah di sini saja ----------
   whatsappNumber: nomor WhatsApp dengan kode negara, TANPA "+", spasi, atau "0" di depan.
   Contoh: 0812-3456-7890  ->  "6281234567890"                                   */
const CONFIG = {
  whatsappNumber: "62XXXXXXXXXX",
  whatsappMessage: "Halo A Little Off the Map! Saya mau tanya soal itinerary Korea 😊",
};

/* ---------- Semua tombol WhatsApp (elemen dengan atribut data-wa) ----------
   Pesan khusus per tombol bisa diberi lewat data-wa-message="...".               */
const waUrl = (message) =>
  `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;

document.querySelectorAll("[data-wa]").forEach((link) => {
  link.href = waUrl(link.dataset.waMessage || CONFIG.whatsappMessage);
  link.target = "_blank";
  link.rel = "noopener";
});

/* ---------- Formulir konsultasi (halaman Kontak) ----------
   - "Kirim via WhatsApp": menyusun pesan dari isi formulir lalu membuka WhatsApp.
   - "Kirim via Email": formulir dikirim ke Netlify Forms (aktif setelah di-hosting di Netlify). */
const form = document.getElementById("form-konsultasi");
if (form) {
  const f = form.elements;
  const status = document.getElementById("form-status");
  const requiredFields = [
    ["nama", "Nama belum diisi."],
    ["tanggal", "Rencana tanggal berangkat belum diisi — perkiraan juga boleh."],
    ["jumlah", "Jumlah orang belum diisi."],
  ];

  const showError = (message, field) => {
    status.textContent = message;
    status.classList.add("is-visible");
    field.setAttribute("aria-invalid", "true");
    field.focus();
  };

  const validate = (needContact) => {
    form.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
    status.classList.remove("is-visible");
    for (const [name, message] of requiredFields) {
      if (!f[name].value.trim()) { showError(message, f[name]); return false; }
    }
    if (Number(f.jumlah.value) < 1) { showError("Jumlah orang minimal 1.", f.jumlah); return false; }
    if (needContact && !f.kontak.value.trim()) {
      showError("Untuk kirim via email, tulis nomor WhatsApp atau email-mu supaya kami bisa membalas.", f.kontak);
      return false;
    }
    return true;
  };

  document.getElementById("kirim-wa").addEventListener("click", () => {
    if (!validate(false)) return;
    const minat = [...form.querySelectorAll('input[name="minat"]:checked')].map((i) => i.value).join(", ");
    const lines = [
      "Halo A Little Off the Map! Saya mau konsultasi itinerary Korea 😊",
      "",
      `Nama: ${f.nama.value.trim()}`,
      `Rencana berangkat: ${f.tanggal.value.trim()}`,
    ];
    if (f.durasi.value) lines.push(`Lama perjalanan: ${f.durasi.value}`);
    lines.push(`Jumlah orang: ${f.jumlah.value}`);
    if (minat) lines.push(`Minat: ${minat}`);
    if (f.cerita.value.trim()) lines.push("", `Cerita: ${f.cerita.value.trim()}`);
    window.open(waUrl(lines.join("\n")), "_blank", "noopener");
  });

  form.addEventListener("submit", (event) => {
    if (!validate(true)) event.preventDefault();
  });
}

/* ---------- Menu HP ---------- */
const navToggle = document.querySelector(".nav-toggle");
if (navToggle) {
  const setOpen = (open) => {
    document.body.classList.toggle("nav-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.querySelector(".sr-only").textContent = open ? "Tutup menu" : "Buka menu";
  };
  navToggle.addEventListener("click", () => setOpen(!document.body.classList.contains("nav-open")));
  document.querySelectorAll(".site-nav a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
}

/* ---------- Garis bawah header saat halaman di-scroll ---------- */
const header = document.querySelector(".site-header");
if (header) {
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ---------- Tahun otomatis di footer ---------- */
document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
