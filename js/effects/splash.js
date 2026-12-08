/* FOXPIPO — app-opening video (fox turns into the logo)
   file: js/effects/splash.js   (styles: css/splash.css, clip + modes: config/fox.config.js -> splash)
   First launch plays the full clip, later launches the short version. Tap = skip. */
function initSplash(){
  const el=$('splash');if(!el)return;
  if(!document.documentElement.classList.contains('app-mode')){el.remove();return}   // web: no opening clip
  const S=FP.config.fox.splash;
  let over=false;
  const done=()=>{if(over)return;over=true;el.classList.add('off');setTimeout(()=>el.remove(),S.fadeMs+60);const b=$('brand');if(b){b.classList.remove('play');void b.offsetWidth;b.classList.add('play')}};
  let seen=false;try{seen=localStorage.getItem('fp_splash_seen')==='1'}catch(e){}
  const mode=seen?S.later:S.first;
  if(mode==='skip'||reducedMotion.matches){el.remove();return}
  const v=el.querySelector('video');if(!v){el.remove();return}
  const t0=mode==='short'?S.short.from:0,t1=mode==='short'?S.short.to:0;
  v.muted=true;v.playsInline=true;v.poster=S.poster;v.src=S.file;
  v.addEventListener('loadedmetadata',()=>{if(t0)v.currentTime=t0},{once:true});
  v.addEventListener('timeupdate',()=>{if(t1&&v.currentTime>=t1){v.pause();done()}});
  v.addEventListener('ended',done);
  v.addEventListener('error',()=>{over=true;el.remove()});
  const p=v.play();if(p&&p.catch)p.catch(()=>{over=true;el.remove()});
  try{localStorage.setItem('fp_splash_seen','1')}catch(e){}
  el.addEventListener('click',done);
  setTimeout(done,mode==='short'?(t1-t0)*1000+3000:12000);   // safety
}

FP.mod('js/effects/splash.js');
