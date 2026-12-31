# Vibe Wellness: страница ивента с записью и оплатой

Отдельный Cloudflare Worker, с «Тихой ночью» не связан.

```
public/index.html, style.css, app.js   страница и анимации
public/admin.html                      список броней для организатора
src/worker.js                          запись, статусы, проверка свободных мест
wrangler.jsonc                         ссылка Revolut, цена, число мест
```

## Как понять, кто оплатил

1. Гость оставляет имя, почту и телефон и получает код, например `VIBE-7XWR`. Бронь уже в вашем списке.
2. Он платит по ссылке Revolut и вставляет код в комментарий к переводу, потом нажимает «I’ve paid».
3. Вы открываете `/admin`, сверяете код (или имя плательщика и сумму) с Revolut и нажимаете «Оплачено». Гость увидит подтверждение на странице.

Сама страница не знает, пришли ли деньги: «I’ve paid» только слова гостя, статус «Оплачено» ставите вы. Неоплаченная бронь держит место, пока вы её не отмените.

## Настройка

В `wrangler.jsonc`, раздел `vars`:

- `REVOLUT_LINK`: ссылка на оплату (`https://revolut.me/...` или ссылка на `revolut.com`)
- `PRICE_EUR`: цена за человека
- `EARLY_PRICE_EUR` и `EARLY_UNTIL`: билет для ранних пташек, цена и последний день включительно (`2026-12-31`). После этого дня цена сама возвращается к `PRICE_EUR`. Бронь сохраняет свою сумму, но если гость ещё не заплатил и действует ранняя цена, она снизится, когда он откроет страницу
- `CAPACITY`: сколько всего мест, пусто = без ограничения
- `MAX_SEATS`: сколько мест в одной брони. Если в ссылке зашита сумма за одного, поставьте `1`

Пока цена или ссылка пустые, страница показывает «Booking opens soon».

## Флаеры

`flyers/print/vibe-flyer-a5-print.pdf`: А5, две стороны, вылеты 3 мм. Для своего принтера, без вылетов: `vibe-flyer-a5-2pages.pdf` (две страницы) и `vibe-flyer-a4-2up.pdf` (по два флаера на А4), их делает `node duplex.js` после `build.js`. Маленькие флаеры, четыре на А4: `vibe-flyer-small-4up.pdf` и `vibe-flyer-small-4up-75.pdf` (цена после 3 января), их делает сам `build.js`. `flyers/social/`: посты и сторис для Instagram. На сайт они не выкладываются.

Рисунки берутся со страницы, тексты и цена вписаны в `flyers/build.js`. Пересобрать после правок: `SITE=https://ваш-адрес node build.js` в папке `flyers` (нужны `playwright`, `qrcode`, `pdf-lib`). `SITE` попадает в QR-код.

Рилс собирается отдельно, готовый файл в репозиторий не кладётся (большой):

```bash
node reel.js frames && python3 reel-music.py music.wav && ffmpeg -framerate 30 -i frames/%04d.jpg -i music.wav -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -af volume=-2dB -c:v libx264 -crf 18 -c:a aac -b:a 192k -movflags +faststart -t 19.2 social/vibe-reel.mp4
```

## Выкладка на Cloudflare

1. Workers & Pages → Create → Import a repository, этот репозиторий. Имя проекта `vibe-wellness`, Root directory `vibe-wellness`, Deploy command `npx wrangler deploy`. База создаётся сама при первом деплое.
2. Settings → Variables and Secrets → Add: тип Secret, имя `ADMIN_TOKEN`, длинный пароль (от 12 символов). Это вход в `/admin`.
3. Свой домен: Settings → Domains & Routes → Add.

Проверить у себя: `npm install`, затем `npm run dev`.
