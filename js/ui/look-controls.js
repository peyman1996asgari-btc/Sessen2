/* FOXPIPO — language / theme chips in Settings
   file: js/ui/look-controls.js */
function syncLook(){document.querySelectorAll('#langChips .chip').forEach(b=>b.classList.toggle('on',b.dataset.lang===lang));const th=document.documentElement.dataset.theme;document.querySelectorAll('#themeChips .chip').forEach(b=>b.classList.toggle('on',b.dataset.th===th))}
$('langChips').addEventListener('click',e=>{const b=e.target.closest('[data-lang]');if(b&&b.dataset.lang!==lang)setLang(b.dataset.lang)});
$('themeChips').addEventListener('click',e=>{const b=e.target.closest('[data-th]');if(b&&b.dataset.th!==document.documentElement.dataset.theme)toggleTheme()});
$('riskGoSettings').onclick=()=>{show('settings');setTimeout(()=>{const c=$('dailyRiskHeading');if(c)c.scrollIntoView({behavior:'smooth',block:'start'})},60)};

FP.mod('js/ui/look-controls.js');
