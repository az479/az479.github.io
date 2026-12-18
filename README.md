# Portfolio sayt

3 ta fayl, 0 ta kutubxona, 0 ta build step. `index.html` ni brauzerda ochish yetarli.

```
portfolio/
├─ index.html    barcha matn shu yerda
├─ styles.css    dizayn (o'zgartirish uchun :root o'zgaruvchilari)
├─ script.js     scroll animatsiyasi va nav (40 qator)
├─ cv.html       rezyume (contact bo'limidagi "Résumé" linki uchun)
└─ README.md     shu fayl
```

---

## Holat: to'ldirilgan ✅

Barcha `{{...}}` belgilar almashtirilgan: ism, email, telefon, Telegram (`@Warlo777`),
GitHub (`az479`), shahar, tajriba, real loyihalar (uzumslot, SecOps Panel, logwatch,
apicheck, portscan-lite) va raqamlar. Sayt ochilishga tayyor.

Agar keyin o'zgartirmoqchi bo'lsangiz:
- Matnlar — `index.html` ichida.
- Rezyume — `rezyume/cv-en.html` ni tahrirlab, shu papkaga `cv.html` qilib nusxalang
  (yoki to'g'ridan-to'g'ri `cv.html` ni tahrirlang).
- `styles.css` boshidagi `:root` — ranglar va shriftlar.

> `cv.html` — `rezyume/cv-en.html` ning nusxasi. Rezyumeni tahrirlasangiz, uni qayta
> nusxalab qo'ying yoki to'g'ridan-to'g'ri shu faylni tahrirlang.

---

## Deploy: GitHub Pages (bepul, 3 daqiqa)

```powershell
# portfolio papkasi ichida
git init
git add .
git commit -m "feat: personal site"
git branch -M main
git remote add origin https://github.com/az479/az479.github.io.git
git push -u origin main
```

Repo nomi **aynan `<username>.github.io`** bo'lishi kerak. Keyin:

`Settings → Pages → Source: Deploy from a branch → main / (root) → Save`

2 daqiqadan keyin: `https://<username>.github.io`

Alternativa: [Netlify Drop](https://app.netlify.com/drop) — papkani sudrab tashlaysiz, 20
sekundda jonli link. Custom domen shart emas.

---

## Dizayn haqida (o'zgartirmoqchi bo'lsangiz)

- **Ranglar** — `styles.css` boshidagi `:root`: `--paper` (fon), `--ink` (matn),
  `--accent` (ko'k). Akcentni o'zgartirsangiz butun sayt o'zgaradi.
- **Shriftlar** — tashqi webfont yo'q. Sarlavhalar serif (Georgia/Palatino), matn system
  sans, yorliqlar monospace. Bu tez yuklanadi va "shablon"ga o'xshamaydi.
- **Animatsiya** — faqat scroll'da yumshoq chiqish (70 ms stagger).
  `prefers-reduced-motion` hurmat qilinadi.
- **Nima yo'q:** gradient, glassmorphism, parallax, "scroll hire me" popup, cookie banner.
  Har biri saytni sekinlashtiradi va e'tiborni matndan chalg'itadi.

---

## Tekshirish ro'yxati (deploydan oldin)

- [ ] Barcha `{{...}}` almashtirilgan (`Ctrl+F` → `{{`).
- [ ] Har bir link bosilganda ochiladi (GitHub repo'lari real bo'lsin!).
- [ ] Telefonda ochib ko'rilgan (Chrome DevTools → 375px).
- [ ] `cv.html` PDF qilib chiqarilgan va ishlaydi.
- [ ] Lighthouse: Performance 95+, Accessibility 100 bo'lishi kerak (tashqi
      resurs yo'qligi uchun oson).
- [ ] Title va description o'zgartirilgan.

---

## Nega aynan shu tuzilma

Mijoz saytga 8 sekund beradi. Shuning uchun yuqorida: kim ekaningiz, nima qilishingiz,
va bitta tugma. Loyihalar ikkinchi ekranda. "Men haqimda" — uchinchi.

Har bir loyiha kartasida **natija raqami** bor ("40 min → seconds"), chunki "log parser
yozdim" hech narsa demaydi, "40 daqiqalik aniqlashni sekundga tushirdim" esa sotadi.
