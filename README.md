# Pixel Cat Ocean Collection: web collection

The web companion of the Garmin Connect IQ watch face **Pixel Cat Ocean Collection** (像素小貓咪：海洋圖鑑).
Paste the save code shown on the watch to see your own collection, or browse the whole collection and the game guide.

Live: https://george16886.github.io/pixel-cat-ocean/

Watch face on the Connect IQ Store: https://apps.garmin.com/en-US/apps/7665a144-d006-4748-bb80-b93f9edf7bf1

- `index.html`, `style.css`, `app.js`: the page (no build step, no external requests).
- `savecode.js`: reads the 35-character save code. The code is decoded in the browser only; nothing is uploaded.
- `sprites.js`: the pixel art, generated from the watch face's art files.
- `info.json`: the creature and discovery notes (Traditional Chinese and English).

<!-- 維護（主 repo 的 2_web/pixel-cat-ocean/ 是原稿）：
     改了圖 → python 0_develop/pixel-cat-ocean/build_web.py 重新產生 sprites.js；
     存檔碼格式在 0_develop/pixel-cat-ocean/source/SaveCode.mc、0_develop/pixel-cat-ocean/savecode.py、這裡的 savecode.js 三處要一致；
     改完把 2_web/pixel-cat-ocean/ 整個複製到公開 repo george16886/pixel-cat-ocean 再 push（GitHub Pages 從 main 的根目錄發佈）。 -->
