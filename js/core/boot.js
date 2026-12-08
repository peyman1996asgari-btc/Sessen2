/* FOXPIPO — start-up: integrity check, initial state, optional effects
   file: js/core/boot.js (must be the LAST script in index.html) */
function fpCheckModules(){
  const expected=[...document.scripts].map(s=>s.getAttribute('src')||s.getAttribute('data-src')).filter(x=>x&&!/^https?:/.test(x)&&x!=='js/core/boot.js');
  const missing=expected.filter(x=>!FP.modules.includes(x));
  window.FPcheck={expected,loaded:FP.modules.slice(),missing};
  if(missing.length){
    const d=document.createElement('div');
    d.setAttribute('role','alert');
    d.style.cssText='position:fixed;z-index:2000;left:8px;right:8px;top:8px;padding:10px 12px;border-radius:10px;background:#7a1020;color:#fff;font:13px/1.7 Tahoma,sans-serif;direction:ltr;text-align:left;white-space:pre-wrap';
    d.textContent='Incomplete or missing files (re-upload them completely):\n'+missing.join('\n');
    document.body.appendChild(d);
  }
  return missing;
}
$('brand').addEventListener('click',()=>{const b=$('brand');b.classList.remove('play');void b.offsetWidth;b.classList.add('play')});   // tap the logo = replay
(function boot(){
  const bad=fpCheckModules();
  try{
    const r=document.documentElement;if(!r.dataset.theme)r.dataset.theme='dark';
    renderLangChips();
    applyDefaults();
    loadSettings();
    prevAcc=$('acc').value;
    e2m=$('e2').value.trim()!=='';
    if(!$('j_date').value)$('j_date').value=localDateString();if(!$('j_time').value)$('j_time').value=localTimeString();
    loadDailyRiskSettings();
    applyLang();
    renderJournal();
    show('calc');
    $('tr').textContent='';
    updateGoldFeed();
    paintIcons();run();
    $('footer').textContent='Developer: '+FP.config.app.developer+' · FOXPIPO v'+FP.version;
    const F=FP.config.app.flags;
    if(F.hero3d&&typeof initHero3D==='function')initHero3D();
    if(typeof initParticles==='function')initParticles();
    if(typeof initMenuEffects==='function')initMenuEffects();
    if(F.splash&&typeof initSplash==='function')initSplash();else{const sp=$('splash');if(sp)sp.remove()}
  }catch(err){
    console.error('FOXPIPO boot error',err);
    if(!bad.length){const d=document.createElement('div');d.style.cssText='position:fixed;z-index:2000;left:8px;right:8px;top:8px;padding:10px;border-radius:10px;background:#7a1020;color:#fff;font:12px monospace;direction:ltr';d.textContent='Startup error: '+(err&&err.message);document.body.appendChild(d)}
  }
})();

FP.mod('js/core/boot.js');
