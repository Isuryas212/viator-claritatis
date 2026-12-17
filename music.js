/* Global ambient music player for every Viator Claritatis page. */
(() => {
  function install(){
    if(document.getElementById("vc-global-music-player"))return;
    const style=document.createElement("style");
    style.id="vc-music-player-style";
    style.textContent=`
      #vc-global-music-player{box-sizing:border-box;position:fixed;right:12px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:2147483000;display:flex;align-items:center;gap:8px;max-width:calc(100vw - 24px);padding:8px 10px;border:1px solid #927647;border-radius:12px;background:rgba(18,14,10,.97);color:#f0e9df;box-shadow:0 5px 24px #0009;font:12px Arial,sans-serif}
      #vc-global-music-player button{box-sizing:border-box;min-width:36px;min-height:36px;border:1px solid #796442;border-radius:8px;background:#302416;color:#e6c47f;font-size:16px}
      #vc-global-music-player .vc-music-meta{display:flex;flex-direction:column;gap:3px;min-width:76px}
      #vc-global-music-player .vc-music-meta strong{font-size:10px;letter-spacing:1.2px;color:#d7b56f}
      #vc-global-music-player .vc-music-status{font-size:10px;color:#d8cfc3}
      #vc-global-music-player .vc-music-select{box-sizing:border-box;width:112px;max-width:28vw;padding:8px 3px;border:1px solid #796442;border-radius:7px;background:#100d0b;color:#f0e9df;font-size:11px}
      @media(max-width:420px){#vc-global-music-player{right:8px;bottom:calc(8px + env(safe-area-inset-bottom));gap:6px;padding:7px}#vc-global-music-player .vc-music-meta{min-width:62px}#vc-global-music-player .vc-music-select{width:96px;font-size:10px}}
    `;
    document.head.appendChild(style);
    const player=document.createElement("section");
    player.id="vc-global-music-player";player.setAttribute("aria-label","Pemutar musik Viator Claritatis");
    player.innerHTML='<button class="vc-music-toggle" type="button" aria-label="Putar musik" title="Putar atau jeda musik">▶</button><div class="vc-music-meta"><strong>SUASANA</strong><span class="vc-music-status" aria-live="polite">Pilih musik pengiring</span></div><select class="vc-music-select" aria-label="Pilih musik"><option value="anthem">Viator Anthem</option><option value="wanderer">Pengembara</option><option value="sanctum">Sanctum Claritatis</option><option value="veiltarot">Veil Tarot</option><option value="viasilentii">Via Silenti et Claritatis</option></select><button class="vc-music-volume" type="button" aria-label="Matikan suara" title="Matikan atau nyalakan suara">♫</button>';
    document.body.appendChild(player);
    const audio=document.createElement("audio");audio.preload="none";audio.loop=true;audio.volume=.18;audio.id="vc-global-music-audio";document.body.appendChild(audio);
    const tracks={anthem:["Viator Anthem","viator-anthem.mp3"],wanderer:["Pengembara","Pengembara-1.mp3"],sanctum:["Sanctum Claritatis","SANCTUM CLARITATIS_(Anthem Viator Claritatis).mp3"],veiltarot:["Veil Tarot","veiltarot.mp3"],viasilentii:["Via Silenti et Claritatis","viasilentii.mp3"]};
    const select=player.querySelector("select"),toggle=player.querySelector(".vc-music-toggle"),status=player.querySelector(".vc-music-status"),volume=player.querySelector(".vc-music-volume");
    const safeGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
    const safeSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
    const saved=safeGet("vc-music-track");let current=tracks[saved]?saved:"anthem";let enabled=safeGet("vc-music-enabled")==="yes";
    const script=document.querySelector('script[src*="music.js"]');
    const root=script?new URL(".",script.src):new URL("/",location.href);
    const musicBase=new URL("assets/music/",root);
    function setTrack(key){current=key;select.value=key;audio.src=new URL(tracks[key][1],musicBase).href;safeSet("vc-music-track",key);status.textContent=tracks[key][0];}
    function show(playing){toggle.textContent=playing?"Ⅱ":"▶";toggle.setAttribute("aria-label",playing?"Jeda musik":"Putar musik");if(!playing)status.textContent=tracks[current][0]+" · dijeda";}
    async function play(){try{await audio.play();enabled=true;safeSet("vc-music-enabled","yes");show(true)}catch(e){show(false);status.textContent="Tekan ▶ untuk memulai musik";}}
    setTrack(current);
    toggle.addEventListener("click",()=>audio.paused?play():audio.pause());
    audio.addEventListener("play",()=>show(true));audio.addEventListener("pause",()=>show(false));
    select.addEventListener("change",()=>{const playing=!audio.paused;setTrack(select.value);if(playing||enabled)play();});
    volume.addEventListener("click",()=>{audio.muted=!audio.muted;volume.textContent=audio.muted?"×":"♫";volume.setAttribute("aria-label",audio.muted?"Nyalakan suara":"Matikan suara");});
    if(enabled)status.textContent="Tekan ▶ untuk melanjutkan musik";else status.textContent="Tekan ▶ untuk memulai musik";
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",install,{once:true});else install();
})();