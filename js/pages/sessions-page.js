/* FOXPIPO v0.17.3.1 — Sessions page: mounts the independent Session Clock module (folder session-clock/) inside #view-sess
   file: js/pages/sessions-page.js
   The module is created the first time the page opens, paused when you leave it (no timers running in the background) and resumed on return.
   To change hours / sessions / texts see session-clock/src/session-defaults.js; API and hooks: session-clock/README.md */
let _sessClock=null;
function sessionsPage(v){
  const root=$('view-sess');if(!root)return;
  if(v!=='sess'){if(_sessClock)_sessClock.pause();return}
  if(typeof FoxSession==='undefined'||!FoxSession.mount){root.innerHTML='<div class="dev"><h2>'+esc(t('nav_sess'))+'</h2><p class="sub">ماژول سشن بارگذاری نشد.</p></div>';return}
  if(!_sessClock){
    root.innerHTML='<h2 class="lab-title">'+icn('clock3')+'<span>'+esc(t('nav_sess'))+'</span></h2><div id="sessApp"></div>';
    _sessClock=FoxSession.mount('#sessApp',{});
    return;
  }
  _sessClock.resume();
}

FP.mod('js/pages/sessions-page.js');
