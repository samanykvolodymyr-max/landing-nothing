# Nothing — Адаптивний лендінг (Лабораторна робота №10)

**Варіант 2:** Макет *Nothing* (`v2 Nothing`), методологія організації стилів — **BEM + ITCSS**.

- **Макет у Figma:** [Nothing (v2 Nothing)](https://www.figma.com/design/xIVUXiPZ3hdpEFiIC0qbTL/BOSE-New-Version?node-id=6802-139)
- **Демо (GitHub Pages):** `https://<username>.github.io/landing-nothing/`

## Команди запуску

```bash
npm install             # встановлення залежностей
npm run dev             # запуск локального dev-сервера Vite з HMR
npm run build           # збірка продакшн-версії у папку dist/
npm run preview         # локальний перегляд зібраного dist/
npm run lint:styles     # перевірка SCSS за допомогою Stylelint
npm run format          # форматування коду через Prettier
npm run optimize:images # генерація AVIF, WebP та fallback JPEG (400w, 800w)
```

## Декомпозиція сторінки на BEM-блоки

- `c-page` — кореневий блок сторінки, керує станом відкритого меню без JavaScript (`:has(.c-page__menu-state:checked)`).
- `c-header` — верхня шапка сайту з логотипом, телефоном (з появою номера при hover/focus) та кнопкою-лейблом меню.
- `c-menu` — повноекранне навігаційне меню-оверлей (`#e5e6e8`), що відкривається/закривається на чистому CSS.
- `c-hero` — перший екран із фоновим `<picture>` (`fetchpriority="high"`) та головним заголовком `h1`.
- `c-section-title` — уніфікований заголовок секцій (`Space Grotesk`, 32px → 40px → 48px).
- `c-recommended` + `c-product-card` — секція рекомендованих товарів та окрема картка товару (мікс `c-product-card c-recommended__item`).
- `c-categories` + `c-category` — секція категорій та асиметрична галерея фотографій (`8 + 4` колонок на десктопі).
- `c-banner` — повноширинний декоративний банер між секціями (`object-fit: cover`).
- `c-about` — двоколонковий блок опису бренду.
- `c-contact` + `c-form` — секція контактів із формою зворотного звʼязку та адресною інформацією.
- `c-button` — перевикористовувана кнопка з модифікатором `--primary` та станами `hover` / `:active` / `:focus-visible`.

## Архітектура стилів (BEM + ITCSS)

Стилі організовані за принципом перевернутого трикутника **ITCSS** (від найнижчої специфічності до найвищої) у `src/styles/`:

1. `1-settings/` — дизайн-токени (кольори, шрифти `Space Grotesk` і `Space Mono`, брейкпоінти, відступи).
2. `2-tools/` — SCSS-міксини адаптивності (`tablet`, `desktop`) та безпечного ховера (`hover`).
3. `3-generic/` — скидання стилів браузера (`_reset.scss`).
4. `4-elements/` — базові стилі тегів та глобальний `:focus-visible` (`_base.scss`).
5. `5-objects/` — структурні обʼєкти без візуального оформлення (`.o-container`, `.o-grid`).
6. `6-components/` — ізольовані BEM-компоненти з префіксом `c-` (один блок — один файл).
7. `7-utilities/` — допоміжні утиліти з префіксом `u-` (`.u-visually-hidden`), єдиний шар із дозволеним `!important`.

## Модульна сітка

Сітка реалізована на **CSS Grid** через обʼєкт `.o-grid` та контейнер `.o-container` (mobile-first):

- **Mobile (320px):** 2 колонки, gutter `20px`, поля `20px`.
- **Tablet (744px):** 6 колонок, gutter `24px`, поля `72px`.
- **Desktop (1260px+):** 12 колонок, gutter `24px`, поля `120px`, максимальна ширина контенту `1020px`.

## Перевірка якості (скріншоти)

### PerfectPixel (320px / 744px / 1260px)
- [ ] Додати скріншот накладання 320px
- [ ] Додати скріншот накладання 744px
- [ ] Додати скріншот накладання 1260px

### W3C Markup Validator
- [ ] Додати скріншот перевірки (0 помилок)

### PageSpeed Insights (Mobile & Desktop)
- [ ] Додати скріншот Mobile (90–100)
- [ ] Додати скріншот Desktop (90–100)

## Validation & Quality Assurance

### W3C HTML Validation
![W3C Validation](docs/screenshots/w3c-validator.png)

### Google PageSpeed Insights
| Mobile | Desktop |
| :---: | :---: |
| ![PageSpeed Mobile](docs/screenshots/pagespeed-mobile.png) | ![PageSpeed Desktop](docs/screenshots/pagespeed-desktop.png) |

### PerfectPixel Responsive Verification
| Mobile (320px) | Tablet (744px) | Desktop (1260px) |
| :---: | :---: | :---: |
| ![PerfectPixel 320px](docs/screenshots/perfectpixel-320.png) | ![PerfectPixel 744px](docs/screenshots/perfectpixel-744.png) | ![PerfectPixel 1260px](docs/screenshots/perfectpixel-1260.png) |
