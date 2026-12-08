/* FOXPIPO — home banner carousel
   file: js/ui/hero-banner.js */
/* ===== home-only hero carousel ===== */

const BANNERS={
  fa:[
    {kicker:'مدیریت ریسک',title:'اول سرمایه‌ات را حفظ کن؛ بعد به سود فکر کن.',text:'پیش از ورود به هر معامله، حجم، حد ضرر و میزان ریسک خود را دقیق محاسبه کن.',cta:'شروع محاسبه ریسک',action:'calculator',image:HERO_ART.discipline,position:'50% 12%'},
    {kicker:'آموزش و نظم معاملاتی',title:'معامله‌گری حرفه‌ای، با تصمیم‌های حساب‌شده آغاز می‌شود.',text:'با محاسبهٔ دقیق حجم ورود، حد ضرر و نسبت ریسک به بازده، آگاهانه‌تر معامله کن.',cta:'ابزارهای معاملاتی',action:'calculator',image:HERO_ART.analytics,position:'50% 12%'},
    {kicker:'رشد و پیشرفت',title:'هر معامله یک تجربه؛ هر تجربه یک قدم به جلو.',text:'عملکردت را ثبت کن، اشتباهاتت را بشناس و با ژورنال معاملاتی منظم پیشرفت کن.',cta:'مشاهده ژورنال معاملات',action:'journal',image:HERO_ART.growth,position:'50% 12%'}
  ],
  en:[
    {kicker:'RISK MANAGEMENT',title:'Protect your capital before you think about profit.',text:'Before every trade, calculate your position size, stop loss, and risk.',cta:'Calculate risk',action:'calculator',image:HERO_ART.discipline,position:'50% 12%'},
    {kicker:'EDUCATION & DISCIPLINE',title:'Professional trading starts with measured decisions.',text:'Use position size, stop distance, and risk-to-reward to make a more informed plan.',cta:'Trading tools',action:'calculator',image:HERO_ART.analytics,position:'50% 12%'},
    {kicker:'GROWTH & PROGRESS',title:'Every trade is experience. Every lesson moves you forward.',text:'Track your performance, review mistakes, and learn from a consistent trading journal.',cta:'Open trade journal',action:'journal',image:HERO_ART.growth,position:'50% 12%'}
  ]
};
BANNERS.ar=BANNERS.en.map((b,i)=>Object.assign({},b,AR_BANNERS[i]||{}));   // Arabic texts live in js/i18n/lang.ar.js
const bannerSrc=i=>BANNERS[lang][i].image;
try{localStorage.removeItem('bitpey_banners')}catch(e){}
let bannerIndex=0,manualBannerPause=false,hoverBannerPause=false,autoBannerTimer=null,bannerTransitionTimer=null,touchStart=null,ignoreBannerClickUntil=0;
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
function bannerIsPaused(){return manualBannerPause||hoverBannerPause||document.hidden||reducedMotion.matches}
function updateBannerHint(){
  $('heroHint').textContent=manualBannerPause?(pick3('چرخش متوقف است؛ دوباره لمس کنید','Paused; tap again to resume',AR_HERO.paused)):reducedMotion.matches?(pick3('چرخش خودکار با تنظیم کاهش حرکت خاموش است','Auto-rotation is off for reduced motion',AR_HERO.reduced)):pick3('برای مکث، روی بنر لمس کنید','Tap the banner to pause',AR_HERO.tap);
}
function renderBanner(){
  const item=BANNERS[lang][bannerIndex];
  $('heroImage').src=bannerSrc(bannerIndex);
  $('heroImage').style.objectPosition=item.position;
  $('heroContent').dir=(isRtl()?'rtl':'ltr');
  $('heroKicker').textContent=item.kicker;
  $('heroTitle').textContent=item.title;
  $('heroText').textContent=item.text;
  $('heroCta').textContent=item.cta;
  $('heroCta').setAttribute('aria-label',item.cta);
  $('heroFrame').setAttribute('aria-label',`${item.kicker}: ${item.title}`);
  $('heroSlider').setAttribute('aria-label',pick3('بنرهای فاکس‌پیپو','FOXPIPO banners',AR_HERO.aria));
  $('heroPrev').setAttribute('aria-label',pick3('بنر قبلی','Previous banner',AR_HERO.prev));
  $('heroNext').setAttribute('aria-label',pick3('بنر بعدی','Next banner',AR_HERO.next));
  $('heroDots').innerHTML=BANNERS[lang].map((_,i)=>`<button class="hero-dot" type="button" data-index="${i}" aria-label="${pick3('نمایش بنر','Show banner',AR_HERO.show)} ${i+1}" aria-current="${i===bannerIndex}"></button>`).join('');
  updateBannerHint();
}
function scheduleBanner(){
  clearTimeout(autoBannerTimer);
  updateBannerHint();
  if(!bannerIsPaused())autoBannerTimer=setTimeout(()=>showBanner(bannerIndex+1,true),7000);
}
function showBanner(index,animate=true){
  bannerIndex=(index+BANNERS.fa.length)%BANNERS.fa.length;
  const frame=$('heroFrame');
  clearTimeout(bannerTransitionTimer);
  if(animate&&!reducedMotion.matches){
    frame.classList.add('is-changing');
    bannerTransitionTimer=setTimeout(()=>{renderBanner();requestAnimationFrame(()=>frame.classList.remove('is-changing'))},180);
  }else{frame.classList.remove('is-changing');renderBanner()}
  scheduleBanner();
}
$('heroPrev').addEventListener('click',()=>showBanner(bannerIndex-1));
$('heroNext').addEventListener('click',()=>showBanner(bannerIndex+1));
$('heroDots').addEventListener('click',e=>{const dot=e.target.closest('[data-index]');if(dot)showBanner(Number(dot.dataset.index))});
$('heroCta').addEventListener('click',()=>{
  const action=BANNERS[lang][bannerIndex].action;
  if(action==='journal')show('journal');
  else{show('lab');setTimeout(()=>{const form=$('c_s_t1');if(form)form.scrollIntoView({behavior:reducedMotion.matches?'auto':'smooth',block:'start'})},60)}
});
$('heroFrame').addEventListener('click',e=>{
  if(Date.now()<ignoreBannerClickUntil||e.target.closest('button'))return;
  manualBannerPause=!manualBannerPause;scheduleBanner();
});
$('heroFrame').addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hoverBannerPause=true;scheduleBanner()}});
$('heroFrame').addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){hoverBannerPause=false;scheduleBanner()}});
$('heroFrame').addEventListener('pointerdown',e=>{if(e.pointerType==='touch')touchStart={x:e.clientX,y:e.clientY}});
$('heroFrame').addEventListener('pointerup',e=>{
  if(e.pointerType!=='touch'||!touchStart)return;
  const dx=e.clientX-touchStart.x,dy=e.clientY-touchStart.y;touchStart=null;
  if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)){ignoreBannerClickUntil=Date.now()+700;showBanner(bannerIndex+(dx<0?1:-1))}
});
$('heroFrame').addEventListener('pointercancel',()=>{touchStart=null});
document.addEventListener('visibilitychange',scheduleBanner);
reducedMotion.addEventListener?.('change',scheduleBanner);
[...new Set(BANNERS.fa.map(item=>item.image))].forEach(src=>{const image=new Image();image.src=src});

FP.mod('js/ui/hero-banner.js');
