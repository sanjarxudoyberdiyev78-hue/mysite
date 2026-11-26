// ===== 1. Pastki qismdagi yilni avtomatik yangilash =====
// Shunda har yili "© 2026" ni qo'lda o'zgartirish shart emas.
document.getElementById("yil").textContent = new Date().getFullYear();


// ===== 2. Kunduzgi / tungi rejim =====
const tugma = document.getElementById("mavzu-tugma");

// Rejimni yoqadi va tugma belgisini o'zgartiradi
function rejimniQoy(rejim) {
  if (rejim === "tungi") {
    document.documentElement.setAttribute("data-mavzu", "tungi");
    tugma.textContent = "☀️";   // tungi rejimda "quyosh" — kunduzga qaytish uchun
  } else {
    document.documentElement.removeAttribute("data-mavzu");
    tugma.textContent = "🌙";   // kunduzgi rejimda "oy" — tunga o'tish uchun
  }
}

// Sahifa ochilganda: avval tanlangan rejimni eslab qolamiz.
// Hali tanlanmagan bo'lsa, kompyuter/telefon sozlamasiga qaraymiz.
const saqlangan = localStorage.getItem("rejim");
const tizimTungi = window.matchMedia("(prefers-color-scheme: dark)").matches;
rejimniQoy(saqlangan || (tizimTungi ? "tungi" : "kunduzgi"));

// Tugma bosilganda rejimni almashtiramiz va eslab qolamiz
tugma.addEventListener("click", function () {
  const hozirTungi = document.documentElement.getAttribute("data-mavzu") === "tungi";
  const yangi = hozirTungi ? "kunduzgi" : "tungi";
  rejimniQoy(yangi);
  localStorage.setItem("rejim", yangi);
});
