'use strict';
const one=id=>document.getElementById(id);
let timer=0;
function flip(id) {
  for(const btn of document.querySelectorAll('[data-tab]')){
    const on=btn.dataset.tab===id;
    btn.setAttribute('aria-pressed',String(on));
    one(btn.dataset.tab).hidden=!on;
  }
}
for(const b of document.querySelectorAll('[data-tab]'))b.addEventListener('click',()=>flip(b.dataset.tab));
for(const b of document.querySelectorAll('[data-open]'))b.addEventListener('click',()=>{
  const dlg=one(b.dataset.open);
  if(dlg===one('help'))flip(matchMedia('(pointer: coarse)').matches?'mobile':'desk');
  if(dlg===one('send'))one('copyLink').querySelector('span').textContent='复制链接';
  dlg.showModal();
  dlg.scrollTop=0;
});
for(const dlg of document.querySelectorAll('dialog')){
  dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('[data-close]'))dlg.close()});
}
const field=one('address');
field.onclick=()=>field.select();
one('copyLink').addEventListener('click',async()=>{
  const result=one('copyLink').querySelector('span');
  let ok=false;
  try{
    await navigator.clipboard.writeText(field.value);ok=true;
  }catch{
    field.focus();field.select();field.setSelectionRange(0,field.value.length);
    try{ok=document.execCommand('copy')}catch{}
  }
  result.textContent=ok?'已复制游戏链接':'链接已选中，请手动复制';
  clearTimeout(timer);timer=setTimeout(()=>result.textContent='复制链接',2700);
});
if(navigator.share){
  one('native').hidden=false;
  one('native').addEventListener('click',async()=>{
    try{await navigator.share({title:'奶娃飞行队 · 飞越八校',url:field.value})}
    catch(e){if(e.name!=='AbortError'){field.focus();field.select()}}
  });
}

for(const b of document.querySelectorAll('[data-photo]')){
  b.addEventListener('click',()=>{
    for(const candidate of document.querySelectorAll('[data-photo]')){
      candidate.setAttribute('aria-pressed',candidate===b);
      one(candidate.getAttribute('aria-controls')).hidden=candidate!==b;
    }
  });
}

// While the visitor chooses a campus, warm one version of the game. The
// response carries a cache key that changes on each engine update.
function warmGame(){
  if(!/^https?:$/.test(location.protocol)||!matchMedia('(hover: hover) and (pointer: fine)').matches)return;
  const link=document.createElement('link');
  if(!link.relList.supports?.('prefetch'))return;
  let pending,started=false,loading='',destination='',fallback;
  const status=one('launch-status');
  function cancel(){
    clearTimeout(fallback);destination='';
    if(status)status.hidden=true;
  }
  function finish(){
    loading='';
    const next=destination;
    cancel();
    if(next)location.assign(next);
  }
  function schedule(href,delay){
    if(started)return;
    clearTimeout(pending);
    pending=setTimeout(async()=>{
      const net=navigator.connection;
      if(started||document.hidden||net?.saveData||/2g|3g/.test(net?.effectiveType))return;
      started=true;
      try{
        const page=await fetch(href,{priority:'low'});
        if(!page.ok||document.hidden)return;
        const entry=(await page.text()).match(/src="(assets\/game\/(play|map|coop)\.js\?v=[a-f0-9]{12})"/);
        if(!entry||document.hidden)return;
        const path=entry[2]==='coop'?'team/':entry[2]+'.html';
        if(!href.startsWith(path))return;
        loading=path;
        link.onload=link.onerror=finish;
        link.rel='prefetch';link.as='script';link.href=new URL(entry[1],page.url).href;document.head.append(link);
      }catch{finish()}
    },delay);
  }
  function interest(e){
    const href=e.target.closest?.('a')?.getAttribute('href');
    if(href&&/^(?:(play|map)\.html|team\/)(?:$|\?|#)/.test(href))schedule(href,200);
  }
  document.addEventListener('focusin',interest);
  document.addEventListener('pointerover',interest);
  document.addEventListener('pointerdown',()=>clearTimeout(pending));
  // A navigation can abort a partial prefetch. Only for a matching, plain
  // click, finish it once, showing feedback. A slow connection, new tab or
  // unavailable prefetch always retains a direct path into the game.
  document.addEventListener('click',e=>{
    clearTimeout(pending);
    const a=e.target.closest?.('a');
    if(!a){if(e.target.closest?.('button'))cancel();return}
    const again=a.href===destination;
    cancel();
    if(again||!status||!loading||e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||
       a.target||a.hasAttribute('download')||!a.getAttribute('href')?.startsWith(loading))return;
    e.preventDefault();
    a.closest('dialog')?.close();
    const school=a.closest('.school-card')?.querySelector('h3')?.textContent;
    status.querySelector('span').textContent='正在进入'+(school||'游戏')+'…';
    destination=a.href;status.hidden=false;
    fallback=setTimeout(finish,1500);
  });
  status?.querySelector('button')?.addEventListener('click',cancel);
  document.addEventListener('keydown',e=>{if(e.key==='Escape')cancel()});
  window.addEventListener('pagehide',()=>{clearTimeout(pending);loading='';cancel()});
  // A deliberate hover warms only the chosen edition. No room is joined here.
}
warmGame();
