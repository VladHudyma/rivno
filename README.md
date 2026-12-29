# Рівно / Rivno

**UA.** Лендинг вигаданої компанії з ремонту квартир, концепт для портфоліо. Фото на першому екрані завалене, як крива стіна: відвідувач веде бульбашку рівня до центру, і бетонна коробка стає готовою вітальнею. Далі ціни, цінники просто на кімнаті, дизайн під клієнта, калькулятор із датою здачі та графік по тижнях.

**EN.** Landing page for a fictional flat renovation company, a portfolio concept. The first photo is tilted like a crooked wall: drag the spirit-level bubble to the centre and a concrete shell turns into a finished living room. Then prices, price tags on a real room, design made for the client, a calculator with a handover date and a week-by-week schedule.

## Запуск / Run

Відкрийте `index.html`. Open `index.html`. No build step, no libraries, the font is in the project. `?lang=en` opens the English version.

## Де що міняти / Where to edit

- Ціни й терміни калькулятора: перші рядки `js/main.js` (`RATE`, `OLD`, `PROJECT`, `weeksFor`, `STAGES`). Ті самі ціни написані текстом в `index.html`.
- Українські тексти: `index.html`. Англійські: `js/i18n.js`.
- Підвал повторюється в `index.html`, `about.html`, `oferta.html`, `privacy.html`: міняти в усіх чотирьох. The footer is repeated in all four pages.

## Для реального клієнта / Before real use

- Замінити назву, контакти, ціни, гарантію та умови: усе вигадане. Replace all fictional details.
- Тексти оферти й політики: зразки, їх має перевірити юрист. Посилання на соцмережі ведуть на головні сторінки Instagram і Telegram. The offer and privacy texts are samples; social links are placeholders.
- Форма нічого не надсилає. The form sends nothing.
- `og:image` потребує повної адреси. `og:image` needs an absolute URL.

## Зображення / Images

Unsplash License: https://unsplash.com/license

| File | Source |
|---|---|
| room-after | https://unsplash.com/photos/KSfe2Z4REEM (Spacejoy) |
| teal, og | https://unsplash.com/photos/vUN8Hl7AarY |
| teal2 | https://unsplash.com/photos/bkRFra3gCEg |
| samples | https://unsplash.com/photos/D6mlvnGbAVg |
| kitchen | https://unsplash.com/photos/87qT8FiZ0ys |
| bath | https://unsplash.com/photos/SqVUSrGysbo |
| mint | https://unsplash.com/photos/o-rEzMxdxVI |
| loft | https://unsplash.com/photos/WGxnqo9vAOk |
| chevron | https://unsplash.com/photos/F1tC72f9648 |
| screed | https://unsplash.com/photos/ohF5oGzMcUY |

`room-before` is a 3D render matched to the camera of `room-after` (the window comes from that photo). Models and textures: Poly Haven, CC0.

Font: Geologica (OFL).
