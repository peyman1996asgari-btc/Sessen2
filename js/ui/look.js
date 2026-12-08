/* FOXPIPO — applyLang (translate the whole UI) + theme toggle
   file: js/ui/look.js */
/* ===== language & theme ===== */
function applyLang(){
  document.documentElement.lang=lang;document.documentElement.dir=isRtl()?'rtl':'ltr';
  document.querySelectorAll('[data-k]').forEach(e=>e.textContent=t(e.dataset.k));
  document.querySelectorAll('[data-h]').forEach(e=>e.textContent=t('h_'+e.dataset.h));
  paintIcons();
  {const b=$('pxFetch');if(b){b.setAttribute('aria-label',t('px_refresh'));b.title=t('px_refresh')}}
  const th=document.documentElement.dataset.theme;
  $('bt').innerHTML=icn(th==='light'?'moon':'sun');
  syncLook();
  renderComingSoon();
  renderBanner();
  scheduleBanner();
  syncJournalFormMode();
  if(!$('view-journal').hidden)renderJournal();
  run();
  refreshGoldStatus();
  paintIcons();
}
function toggleTheme(){const r=document.documentElement;r.dataset.theme=r.dataset.theme==='light'?'dark':'light';sv('theme',r.dataset.theme);saveSettings();applyLang()}
$('bt').onclick=toggleTheme;

FP.mod('js/ui/look.js');
