/* Global language selector for every Viator Claritatis page. */
(() => {
  function install() {
    if (document.getElementById("vc-language-tools")) return;
    const existingPicker = document.querySelector("[data-language-picker], #languageSelect, #language-selector");
    const style = document.createElement("style");
    style.id = "vc-language-tools-style";
    style.textContent = `
      #vc-language-tools{box-sizing:border-box;position:relative;z-index:1000;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:7px 10px;width:100%;padding:10px 14px;background:#15110d;border-bottom:1px solid rgba(190,158,99,.55);color:#e9dfd1;font:12px Arial,sans-serif}
      #vc-language-tools label{color:#d7b56f;font-weight:700}
      #vc-language-tools select{box-sizing:border-box;max-width:min(100%,260px);min-width:190px;padding:8px 30px 8px 10px;background:#100d0b;border:1px solid #796442;border-radius:6px;color:#f0e9df;font:inherit}
      #vc-language-tools small{font-size:11px;opacity:.8}
      @media(max-width:520px){#vc-language-tools{padding:8px 10px;gap:6px}#vc-language-tools select{min-width:170px;flex:1}}
    `;
    document.head.appendChild(style);
    const bar=document.createElement("div");
    bar.id="vc-language-tools";
    bar.setAttribute("aria-label","Pilihan bahasa");
    bar.innerHTML='<label for="vc-site-language">Bahasa / Language</label><select id="vc-site-language" aria-label="Pilih bahasa terjemahan"><option value="">Pilih bahasa…</option><option value="id">Bahasa Indonesia — asli</option><option value="en">English</option><option value="zh-CN">中文（简体）</option><option value="zh-TW">中文（繁體）</option><option value="es">Español</option><option value="fr">Français</option><option value="de">Deutsch</option><option value="pt">Português</option><option value="ar">العربية</option><option value="hi">हिन्दी</option><option value="ja">日本語</option><option value="ko">한국어</option><option value="ru">Русский</option><option value="it">Italiano</option><option value="nl">Nederlands</option><option value="tr">Türkçe</option><option value="th">ไทย</option><option value="vi">Tiếng Việt</option><option value="ms">Bahasa Melayu</option><option value="bn">বাংলা</option><option value="ur">اردو</option><option value="tl">Filipino</option></select><small>Terjemahan otomatis · Google Translate</small>';
    const nav=document.querySelector("header.site-header, header, nav");
    if(!existingPicker){if(nav && nav.parentNode) nav.insertAdjacentElement("afterend",bar);else document.body.insertBefore(bar,document.body.firstChild);}
    const picker=existingPicker||bar.querySelector("select");
    picker.addEventListener("change",e=>{
      const lang=e.target.value;if(!lang)return;
      if(lang==="id"){location.reload();return;}
      const target="https://translate.google.com/translate?sl=auto&tl="+encodeURIComponent(lang)+"&u="+encodeURIComponent(location.href);
      location.href=target;
    });
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",install,{once:true}); else install();
})();