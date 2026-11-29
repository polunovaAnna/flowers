# Rosette

Персональний проект в межах курсу "Інструменти та принципи веб-розробки", тема 11 "Флористика". Лише фронтенд, дані лежать в JSON.
Сайт флористичного салону "Rosette". Каталог квітів зі значеннями квітів, готові букети, конструктор власного букета.
Репозиторій: https://github.com/polunovaAnna/flowers

## Можливості

- **Головна:** слайдер зображень, інформація про салон, принципи роботи.
- **Квіти:** каталог зі значенням кожної квітки; пошук за назвою, сортування (за назвою, ціною), фільтри (за кольором, нагодою, ціною); клієнтська пагінація (9 карток на сторінці на десктоп, 8 карток на сторінці для планшетів та мобілок).
- **Букети:** готові букети з ціною та складом (склад згортається); пошук за назвою, сортування (за назвою, ціною), фільтри (за нагодою, ціною); клієнтська пагінація (9 карток на сторінці на десктоп, 8 карток на сторінці для планшетів та мобілок).
- **Конструктор:** вибір квітів і обгортки, прев'ю букета, ціна наживо з урахуванням квітів, обгортки та складності композиції; пошук і фільтр за кольором у списку квітів; використані квіти показуються нагорі
- **Контакти:** адреса, телефон, години роботи та карта (Leaflet, OpenStreetMap)
- Шапка з горизонтальним меню, підменю та бургером на мобілці
- Шапка та слайдер нерухомі, прокручується лише контент; немає горизонтальної прокрутки
- Адаптивний макет від 360 px; фото в галереї квадратні (оригінали різних розмірів, вписуються через `object-fit`)
- Обробка помилок: недоступна мережа, пошкоджений JSON, фото, що не завантажилось, порожній результат пошуку

## Стек

- React (Vite), JavaScript
- react-router-dom (SPA)
- Leaflet (карта)
- Sass / SCSS (препроцесор), методологія BEM
- ESLint 9

## Запуск

```
npm install
npm run dev        # режим розробки
npm run build      # збірка
npm run preview    # перегляд збірки
npm run lint       # перевірка коду
```

## Стурктура проєкту

```
public/
    bouquets/       фото готових букетів (WebP)
    data/           bouquets.json, complexity.json, flowers.json, wrappers.json
    flowers/        фото квіток (WebP)
    flowers_svg/    вектори квіток (SVG)
    logo/           логотип (60x60, 200x200, 600x600)
    slider/         зображення слайдера та фото салону
    wrapper-svg/    вектори обгорток (SVG)
src/
    api/            завантаження JSON (fetchJson та функції для кожного файлу даних)
    components/     повторно використовувані компоненти
    hooks/          власні хуки
    pages/          сторінки
    utils/          чисті функції: розрахунок ціни, сортування, підписи
    styles/         SCSS: змінні, міксини, components/, pages/
    App.jsx         маршрути застосунку (сторінки всередині спільного Layout, невідомі адреси ведуть на головну)
    constants.js    спільні налаштування (контакти салону, ліміти, розміри)
    main.jsx        точка входу (монтує застосунок у #root, підключає BrowserRouter, StrictMode і головний файл стилів)
```

## Додатково виконано

- ESLint для перевірки коду
- CSS-препроцесор (SCSS)
- SPA на react-router-dom

## Як додати дані

- **Квітка:** запис у `public/data/flowers.json` та фото у `public/flowers/`. Якщо колір або нагода нові, додати їх також у `src/utils/labels.js` (`COLOR_LABELS`, `COLOR_SWATCHES`, `OCCASION_LABELS`). Для прев'ю в конструкторі потрібне поле `illustration`.
- **Готовий букет:** запис у `public/data/bouquets.json`; `flowerId` та `wrapperId` мають збігатися з id у `flowers.json` та `wrappers.json`. Ціна рахується автоматично.
- **Рівень складності:** запис у `public/data/complexity.json` (`minFlowers`, `fee`).

## Credits (фото)

| Квіти                                  | Автор                     | Джерело                                                                                    | Ліцензія       |
| -------------------------------------- | :------------------------ | ------------------------------------------------------------------------------------------ | -------------- |
| `public/flowers/pink-peony.webp`       | Studio Naae               | https://www.pexels.com/photo/pink-flowers-in-close-up-photography-10164400/                | Pexels License |
| `public/flowers/red-rose.webp`         | Nour Alhoda               | https://www.pexels.com/photo/elegant-red-roses-on-soft-white-fabric-33906675/              | Pexels License |
| `public/flowers/white-daisy.webp`      | Neslihan Ercan            | https://www.pexels.com/photo/white-daisies-in-close-up-photography-8121031/                | Pexels License |
| `public/flowers/white-rose.webp`       | solod_sha Content creator | https://www.pexels.com/photo/white-rose-on-white-textile-7664099/                          | Pexels License |
| `public/flowers/yellow-tulip.webp`     | Esra Erdem                | https://www.pexels.com/photo/yellow-tulip-on-white-sheet-21675075/                         | Pexels License |
| `public/flowers/orange-rose.webp`      | Jill Burrow               | https://www.pexels.com/photo/roses-in-line-near-white-wall-6636017/                        | Pexels License |
| `public/flowers/white-calla.webp`      | Alina Skazka              | https://www.pexels.com/photo/lilies-in-vase-in-home-decor-16318288/                        | Pexels License |
| `public/flowers/white-daffodil.webp`   | Ekaterina Nekhai          | https://www.pexels.com/photo/close-up-photo-of-daffodil-flowers-8597551/                   | Pexels License |
| `public/flowers/white-gypsophila.webp` | Leeloo The First          | https://www.pexels.com/photo/close-up-of-wild-flowers-on-white-background-5038744/         | Pexels License |
| `public/flowers/pink-carnation.webp`   | KATRIN BOLOTSOVA          | https://www.pexels.com/photo/a-close-up-shot-of-a-carnation-flower-9130828/                | Pexels License |
| `public/flowers/eucalyptus.webp`       | Eva Bronzini              | https://www.pexels.com/photo/eucalyptus-branch-on-gray-background-6066993/                 | Pexels License |
| `public/flowers/purple-eustoma.webp`   | Feyza Daştan              | https://www.pexels.com/photo/purple-flowers-on-white-bedding-18386638/                     | Pexels License |
| `public/flowers/red-tulip.webp`        | Kulbir                    | https://www.pexels.com/photo/red-flower-in-close-up-photography-10817651/                  | Pexels License |
| `public/flower/red-carnation.webp`     | AmberLily                 | https://www.pinterest.com/pin/776800635776421120/                                          | Pinterest      |
| `public/flowers/pink-rose.webp`        | Amelia Cui                | https://www.pexels.com/photo/close-up-of-a-pink-rose-lying-on-a-handwritten-note-13635648/ | Pexels License |
| `public/flowers/orange-tulip.webp`     | Yvonne Gustafsson         | https://www.pexels.com/photo/vibrant-orange-tulip-in-sunlit-interior-setting-36929717/     | Pexels License |
| `public/flowers/pink-tulip.webp`       | Fiona Murray              | https://www.pexels.com/photo/pastel-pink-tulip-against-soft-purple-background-37947522/    | Pexels License |
| `public/flowers/pink-eustoma.webp`     | solod_sha Content creator | https://www.pexels.com/photo/flowers-in-a-glass-of-champagne-7663741/                      | Pexels License |
| `public/flowers/yellow-daffodil.webp`  | Kristina Paukshtite       | https://www.pexels.com/photo/selective-photography-of-yellow-petaled-flower-983300/        | Pexels License |
| `public/flowers/purple-tulip.webp`     | kokokara                  | https://www.pexels.com/photo/close-up-on-pink-tulip-flower-4164060/                        | Pexels License |
| `public/flowers/white-eustoma.webp`    | Olya Prutskova            | https://www.pexels.com/photo/white-flower-with-green-leaves-8976496/                       | Pexels License |

| Головна                       | Автор            | Джерело                                                                       | Ліцензія       |
| ----------------------------- | :--------------- | ----------------------------------------------------------------------------- | -------------- |
| `public/slider/slider-3.webp` | Julia Filirovska | https://www.pexels.com/photo/close-up-shot-of-pink-flowers-8236110/           | Pexels License |
| `public/slider/slider-2.webp` | Berke Can        | https://www.pexels.com/photo/pink-petals-of-flower-15032689/                  | Pexels License |
| `public/slider/slider-1.webp` | freestock.org    | https://www.pexels.com/photo/shallow-focus-photography-of-red-flowers-219294/ | Pexels License |
| `public/slider/salon.webp`    | Amina Filkins    | https://www.pexels.com/photo/happy-woman-waving-to-florist-5413717/           | Pexels License |

| Букети                                    | Автор             | Джерело                                                                                 | Ліцензія       |
| ----------------------------------------- | :---------------- | --------------------------------------------------------------------------------------- | -------------- |
| `public/bouquets/classic-love.webp`       | Jonny Pinto       | https://www.pexels.com/photo/red-and-white-rose-bouquet-8549429/                        | Pexels License |
| `public/bouquets/tender-morning.webp`     | Valeriia Miller   | https://www.pexels.com/photo/pink-flower-bouquet-3392982/                               | Pexels License |
| `public/bouquets/spring-sun.webp`         | Kader D. Kahraman | https://www.pexels.com/photo/woman-hands-on-bouquet-near-laptop-16536583/               | Pexels License |
| `public/bouquets/sunny-trio.webp`         | Andreea Simion    | https://www.pexels.com/photo/close-up-photo-of-yellow-flowers-11462290/                 | Pexels License |
| `public/bouquets/first-breath.webp`       | Rahime Gül        | https://www.pexels.com/photo/daffodils-and-cup-of-tea-19825969/                         | Pexels License |
| `public/bouquets/silk-harmony.webp`       | Anna Khomutova    | https://www.pexels.com/photo/elegant-bridal-bouquet-with-roses-and-carnations-31046054/ | Pexels License |
| `public/bouquets/velvet-evening.webp`     | Melika Hazrati    | https://www.pexels.com/photo/bouquet-with-lisianthus-16649797/                          | Pexels License |
| `public/bouquets/crimson-confession.webp` | Nadia Russu       | https://www.pexels.com/photo/red-tulips-in-vase-22027190/                               | Pexels License |
| `public/bouquets/tender-grace.webp`       | Ssümçiğ           | https://www.pexels.com/photo/pink-and-white-flowers-bouquet-20744187/                   | Pexels License |
| `public/bouquets/coral-breeze.webp`       | Əli Abasov        | https://www.pexels.com/photo/tulips-on-white-bedclothes-20550446/                       | Pexels License |
| `public/bouquets/sunny-contrast.webp`     | Sirli Jung        | https://www.pexels.com/photo/yellow-and-purple-flower-bouquet-9684572/                  | Pexels License |
| `public/bouquets/pastel-whisper.webp`     | Olena Bohovyk     | https://www.pexels.com/photo/a-person-holding-a-bouquet-of-flowers-11116449/            | Pexels License |
| `public/bouquets/pearl-dawn.webp`         | wagamama.008/akko | https://www.pexels.com/photo/white-and-yellow-flowers-in-cloth-4344846/                 | Pexels License |
| `public/bouquets/tender-blush.webp`       | Ayşe Sude         | https://www.pexels.com/photo/elegant-pink-flower-bouquet-with-carnations-31391575/      | Pexels License |

Логотип, ілюстрації квіток і обгорток створені авторкою. Карта: © учасники OpenStreetMap. Шрифти: Lora та Mulish (SIL Open Font License) через @fontsource.
