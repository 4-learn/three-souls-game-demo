# 幽精館：三魂失序

《幽精館：三魂失序》是以「東方民間信仰 × 哥德美學 × 心理敘事」為方向的原生網頁遊戲 Demo。

> 子夜之後，名字尚在，人卻遺失了一部分。

## Demo 範圍

- 遊戲封面與返照堂
- 胎光、爽靈、幽精三盞魂燈
- 胎光室的窗戶、床底、舊信三項調查
- 尸狗魄影與一次心理選擇
- 選擇影響三魂數值
- 一個短結局與重新遊玩

## 畫面預覽

### 遊戲封面

![《幽精館：三魂失序》遊戲封面](screenshots/desktop-cover.png)

### 返照堂

![返照堂與三盞魂燈](screenshots/desktop-hall.png)

### 胎光室

![胎光室的三個互動線索](screenshots/desktop-room.png)

### 手機版結局

![手機版胎光復燃結局](screenshots/mobile-ending.png)

## 執行方式

不需要安裝套件或 build tool。直接開啟 `index.html`，或啟動簡單的 HTTP server：

```bash
python3 -m http.server 8000
```

然後開啟 <http://localhost:8000>。

## 技術結構

```text
index.html   場景與文字結構
style.css    色彩、版面、燭火、霧氣與響應式設計
script.js    場景切換、線索、三魂數值與結局
assets/      原創 SVG 素材與來源說明
```

JavaScript 刻意維持初學者可讀的寫法，只使用變數、物件、函式、`if/else`、`querySelector` 與 `addEventListener` 等基礎語法。

## 內容說明

- 本作品借用「三魂七魄」相關名稱作為文化與文學意象。
- 尸狗與心理狀態的連結屬遊戲創作，不是歷史定論，也不是心理診斷。
- 視覺、SVG 圖像與文字均為本 Demo 原創。
- 未使用《第五人格》的角色、圖片、音樂或世界觀素材。
- 第一版不包含音樂或音效。

## 企劃

[黃檸的網頁遊戲教材企劃｜幽精館：三魂失序](https://hackmd.io/@yillkid/SJD9pY_vGe)
