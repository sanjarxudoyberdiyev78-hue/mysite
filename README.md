# Vizitka sayt — Sanjar Xudoyberdiyev

Bitta sahifadan iborat oddiy shaxsiy vizitka sayt.

## Qanday ochiladi?

`index.html` faylini ikki marta bosing — u brauzerda ochiladi. Internet ham, qo'shimcha dastur ham kerak emas.

## Fayllar

Sayt 3 ta fayldan iborat. Uchalasi bir papkada turishi shart:

| Fayl | Vazifasi |
|---|---|
| `index.html` | **Mazmun** — matnlar va tugmalar. 4 bo'lim: hero (rasm bilan), xizmatlar, loyihalarim, aloqa |
| `rasm.jpg` | **Sizning rasmingiz** — o'zingiz qo'yasiz. Bo'lmasa, o'rnida "SX" harflari chiqadi |
| `style.css` | **Ko'rinish** — ranglar, shriftlar, o'lchamlar |
| `script.js` | **Harakat** — pastdagi yilni avtomatik yangilaydi |

`index.html` qolgan ikkitasini shu qatorlar orqali chaqiradi:
- `<link rel="stylesheet" href="style.css">` — CSS ni ulaydi
- `<script src="script.js"></script>` — JS ni ulaydi

## Qanday o'zgartiraman?

- **Matnni o'zgartirish:** `index.html` ni Notepad yoki VS Code'da oching, kerakli so'zni toping va almashtiring.
- **Asosiy rangni o'zgartirish:** `style.css` ning yuqorisidagi `--asosiy: #1e3a5f;` qatoridagi rang kodini boshqasiga almashtiring.
- **Rasm qo'yish:** rasmingizni `rasm.jpg` deb nomlang va shu papkaga tashlang.
- **Loyihalarni yozish:** `index.html` dagi "Loyihalarim" qismida "1-loyiha nomi", "Yil" va "Bu yerga loyiha haqida..." so'zlarini o'z ma'lumotingiz bilan almashtiring.
- **Yangi karta qo'shish:** `<article class="karta">` dan `</article>` gacha bo'lgan qismni nusxalab, pastiga qo'shing.

## Tugmalar qanday ishlaydi?

- `tel:+998970455514` — telefonda bosilsa, to'g'ridan-to'g'ri qo'ng'iroq oynasi ochiladi.
- `https://t.me/S070901` — Telegram'da sizning profilingizni ochadi.
