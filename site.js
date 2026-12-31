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
