// typing.js - 專注領域輪播打字效果
const snippets = [
  "前端開發 · JavaScript / HTML / CSS",
  "互動式網頁 · Canvas 與遊戲邏輯",
  "RWD 響應式版面與元件切版",
  "整合第三方套件 · 動畫 / 圖表 / 表單驗證"
];

let snippetIndex = 0;
let charIndex = 0;
const displayEl = document.getElementById("code-display");
const TYPING_INTERVAL = 80;
const HOLD_DELAY = 1800;

function typeNextChar() {
  if (!displayEl) return;
  const current = snippets[snippetIndex];

  if (charIndex <= current.length) {
    displayEl.textContent = current.slice(0, charIndex);
    charIndex += 1;
    setTimeout(typeNextChar, TYPING_INTERVAL);
  } else {
    setTimeout(() => {
      charIndex = 0;
      snippetIndex = (snippetIndex + 1) % snippets.length;
      typeNextChar();
    }, HOLD_DELAY);
  }
}

if (displayEl) {
  typeNextChar();
}
