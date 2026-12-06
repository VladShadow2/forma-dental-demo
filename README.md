# FORMA DENTAL — демо-концепт

Односторінковий презентаційний сайт вигаданої стоматології. Назва, ролі лікарів, контакти, графік і ціни умовні. Форма нічого не надсилає і не зберігає.

Фото в першому екрані й у розділі команди — безкоштовні знімки з [Pexels](https://www.pexels.com/license/). Окрему платну ліцензію купувати не потрібно, атрибуція не обов’язкова. Це не фото клініки й не її лікарі.

- Консультація: [Dentist having a Discussion with a Patient](https://www.pexels.com/photo/dentist-having-a-discussion-with-a-patient-6627283/), kaboompics
- Портрет 1: [Professional Headshot of Confident Female in Greenville](https://www.pexels.com/photo/professional-headshot-of-confident-female-in-greenville-30004323/), Daniel & Hannah Snipes
- Портрет 2: [Professional Portrait of a Smiling Man in Business Attire](https://www.pexels.com/photo/professional-portrait-of-a-smiling-man-in-business-attire-29856511/), Christoph Sixt
- Портрет 3: [Professional Business Portrait of a Smiling Man](https://www.pexels.com/photo/professional-business-portrait-of-a-smiling-man-37605833/), Shiva Kumar Reddy

## Запуск

Потрібен лише браузер. З папки проєкту:

```bash
python -m http.server 5500
```

Відкрийте `http://localhost:5500`.

Якщо Python немає, відкрийте `index.html` подвійним кліком. Шрифти Cormorant Garamond і Manrope підвантажуються з Google Fonts; без мережі сторінка лишається читабельною на запасних шрифтах.

## Що замінити для конкретної клініки

- Назву бренду й текстовий знак `FORMA DENTAL`
- Позначку `ДЕМО-КОНЦЕПТ` у верхній смузі — прибрати після узгодження вмісту
- Телефон `+380 (00) 000-00-00` і посилання `tel:+380000000000`
- Рядок `Адреса клініки, місто`
- Години роботи (зараз це умовний приклад)
- Чотири ціни в розділі «Орієнтир щодо вартості»
- Стокові фото команди й консультації — на знімки, імена та спеціалізації лікарів клініки
- Тексти послуг, кроків першого візиту й відповідей у запитаннях
- Дію «Побудувати маршрут» — на справжнє посилання, коли з’явиться адреса
- Форму запису — підключити до пошти або CRM і прибрати повідомлення, що запит не надіслано
- Схематичну карту — на мапу з реальною адресою, якщо вона потрібна
