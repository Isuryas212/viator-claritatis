/* Language access for Viator Claritatis.
   Adds a language picker to every regular page; Oracle pages are intentionally excluded. */
(() => {
  const path = window.location.pathname.toLowerCase();
  if (path.includes("/dual-oracle/")) return;

  if (!document.getElementById("vc-language-tools-style")) {
    const style = document.createElement("style");
    style.id = "vc-language-tools-style";
    style.textContent = ".language-tools{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:7px 10px;padding:10px 16px;background:rgba(18,14,10,.96);border-bottom:1px solid rgba(121,100,66,.42);color:#c4b9ad;font:12px Arial,sans-serif;position:relative;z-index:20}.language-tools label{color:#d7b56f;font-weight:700}.language-tools select{max-width:100%;min-width:190px;padding:7px 30px 7px 10px;background:#100d0b;border:1px solid #796442;color:#f0e9df;font:inherit}.language-tools span{font-size:11px;opacity:.75}";
    document.head.appendChild(style);
  }

  let picker = document.querySelector("[data-language-picker]");
  if (!picker) {
    const tools = document.createElement("div");
    tools.className = "language-tools";
    tools.setAttribute("aria-label", "Language options");
    tools.innerHTML = `
      <label for="site-language">Bahasa / Language</label>
      <select id="site-language" data-language-picker aria-label="Pilih bahasa terjemahan">
        <option value="">Pilih bahasa…</option>
        <option value="id">Bahasa Indonesia — asli</option>
        <option value="en">English</option>
        <option value="zh-CN">中文（简体）</option>
        <option value="zh-TW">中文（繁體）</option>
        <option value="es">Español</option>
        <option value="fr">Français</option>
        <option value="de">Deutsch</option>
        <option value="pt">Português</option>
        <option value="ar">العربية</option>
        <option value="hi">हिन्दी</option>
        <option value="ja">日本語</option>
        <option value="ko">한국어</option>
        <option value="ru">Русский</option>
        <option value="it">Italiano</option>
        <option value="nl">Nederlands</option>
        <option value="tr">Türkçe</option>
        <option value="th">ไทย</option>
        <option value="vi">Tiếng Việt</option>
        <option value="ms">Bahasa Melayu</option>
        <option value="bn">বাংলা</option>
        <option value="ur">اردو</option>
        <option value="tl">Filipino</option>
      </select>
      <span>Terjemahan otomatis oleh Google</span>`;
    const anchor = document.querySelector("header, nav");
    if (anchor && anchor.parentNode === document.body) {
      anchor.insertAdjacentElement("afterend", tools);
    } else {
      document.body.insertBefore(tools, document.body.firstChild);
    }
    picker = tools.querySelector("[data-language-picker]");
  }

  picker.addEventListener("change", () => {
    const language = picker.value;
    if (!language) return;
    if (language === "id") {
      picker.value = "";
      const originalPage = new URL(window.location.href).searchParams.get("u");\n      window.location.assign(originalPage || window.location.href);
      return;
    }
    const page = window.location.href;
    const translated = "https://translate.google.com/translate?sl=id&tl="
      + encodeURIComponent(language) + "&u=" + encodeURIComponent(page);
    window.location.assign(translated);
  });
})();