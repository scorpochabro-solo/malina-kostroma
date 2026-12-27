# Малина · Кострома

[Открыть сайт на GitHub Pages](https://scorpochabro-solo.github.io/malina-kostroma/)

Промосайт студии маникюра и педикюра. На странице шесть разделов — обложка, услуги и цены, палитра, галерея идей, о студии и контакты. Кнопки записи ведут в Saby для выбранного адреса.

## Запуск

Проект работает на Vite и TypeScript. Для воспроизведения сборки подойдёт Node.js 22.12+ или 24 с npm.

```sh
npm ci
npm run dev -- --port 5188
```

По умолчанию для локальных проверок используется [127.0.0.1:5188](http://127.0.0.1:5188/). Переменная окружения `BASE_URL` позволяет проверить другой адрес.

## Код и материалы

- В `index.html` находятся цены, адреса, ссылки на запись, названия оттенков и тексты галереи. Цены перенесены из [прайса студии](https://vk.ru/wall-197354766_2601) вручную. Контакты и ссылки на запись взяты из [Taplink](https://taplink.cc/malina_kostroma). Часы работы можно проверить в [Saby](https://sabyget.ru/shop/sennmalina).
- В `src/ui.ts` реализованы меню, слайдеры, диалоги и прайс. В `src/motion.ts` описаны переходы GSAP и ScrollTrigger. Сайт учитывает системную настройку уменьшения движения.
- В `src/packaging.ts`, `src/model.ts` и `src/finish.glsl` находятся геометрия, освещение, материалы и логика 3D-сцены. Three.js загружается при приближении к палитре. Баночка вращается пальцем, мышью или стрелками. Двойной щелчок или Enter возвращают исходное положение.
- В `src/palette.ts` реализованы выбор цвета и сохранение карточки PNG размером 1200 × 1500. Без WebGL 2 доступен образец цвета. Оттенки служат ориентиром для мастера.
- [Графика и запросы к ImageGen](docs/graphics.md) описывают авторскую упаковку и иллюстрации для промокампании. Галерея содержит идеи маникюра. Фотографии клиентов в проекте не использовались.
- В `public/licenses/` находятся лицензии Three.js и шрифтов Manrope и Cormorant Garamond. Для анимаций используется [GSAP](https://gsap.com/standard-license/).

## Проверка

```sh
npm run lint
npm run build
npx playwright install chromium webkit
npm test
ENGINE=webkit npm test
```

По умолчанию `npm test` поднимает локальный сервер собранного сайта по пути `/malina-kostroma/`. Проверяются шесть разделов, навигация, диалоги, адреса Saby, 3D, экспорт изображений, доступность через axe-core и работа без WebGL. Тесты не создают запись в салоне.

Для измерений при запущенном dev-сервере доступны дополнительные команды.

```sh
node qa/layout.mjs
node qa/snap.mjs 390x844,1440x900 home,services,palette,gallery,studio,contacts
node qa/scroll.mjs 1440 900
node qa/scroll.mjs 390 844 --record
```

Снимки, отчёты и видео сохраняются локально в `artifacts/`. Замеры частоты отрисовки зависят от устройства и режима записи.

## Публикация

Ветка `main` хранит исходный код. GitHub Pages публикует корень ветки `gh-pages`, содержащей результат `npm run build` из `dist/`, включая `.nojekyll`. При изменении домена нужно обновить ссылки canonical и Open Graph в `index.html`.

## Визуальные ориентиры

В основе композиции — крупная типографика, макросъёмка и смена цвета вместе с выбранным образом. Ориентирами послужили [Keanis](https://www.awwwards.com/sites/keanis) и [Fitosauna](https://www.awwwards.com/sites/fitosauna). Для движения изучены примеры Codrops с [масками при прокрутке](https://tympanus.net/codrops/2026/03/11/svg-mask-transitions-on-scroll-with-gsap-and-scrolltrigger/) и [переходами в галерее](https://tympanus.net/codrops/2026/07/30/building-an-infinite-gsap-scroll-gallery-with-parallax-and-flip-transitions/).
