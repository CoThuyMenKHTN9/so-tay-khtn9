/* SMART CONNECT V3.3 - Cô Thùy Mến
 * Bổ sung độc lập: không sửa data.js, app.js, các trò chơi hoặc đường link nguồn.
 * Chỉ chạy ở trang bài học đúng #lesson/1...17 và đúng URL links.game của bài.
 */
(()=>{
 'use strict';
 if(window.__smartConnectV33Loaded)return;window.__smartConnectV33Loaded=true;
 const KEY='cm_sotay_teacher_v33',PARAM='scgv', valid=c=>c==='OWN'||/^[A-HJ-NP-Z2-9]{6}$/.test(c)||/^GV-[A-F0-9]{16}$/.test(c);
 const REG_URL="https://script.google.com/macros/s/AKfycbx0YFuqvu3WLYZrK2guJq-T5-gwTm5imDlhw04QutW-4PM93iSEckdxPB9Z_WZK_8PeDg/exec?sc_register=1";
 let memory='',pending=null,queued=false,dialog,promptCode,remember,status,originalFocus;
 function read(store){try{return window[store].getItem(KEY)||'';}catch(e){return '';}}
 function write(store,val){try{if(val)window[store].setItem(KEY,val);else window[store].removeItem(KEY);}catch(e){}}
 function selection(){const v=memory||read('sessionStorage')||read('localStorage');return valid(v)?v:'';}
 function choose(code,persist){memory=code;write('sessionStorage',persist?'':code);write('localStorage',persist?code:'');render();}
 function parseGame(raw){
  try{const u=new URL(raw,location.href);
   if(u.protocol!=='https:'||u.hostname!=='script.google.com'||u.port||u.username||u.password||!/^\/macros\/(?:a\/macros\/[^/]+\/)?s\/[A-Za-z0-9_-]{20,200}\/exec$/.test(u.pathname))return null;
   u.searchParams.delete(PARAM);
   if(u.searchParams.has('giaovien'))return null;
   return u;
  }catch(e){return null;}
 }
 function currentGame(){
  const id=location.hash.match(/^#lesson\/(\d{1,2})$/);
  if(!id||+id[1]<1||+id[1]>17)return null;
  const list=window.SOTAY_DATA;if(!Array.isArray(list))return null;
  const matches=list.filter(x=>x&&Number(x.id)===+id[1]);
  if(matches.length!==1)return null;
  return parseGame(matches[0].links&&matches[0].links.game);
 }
 function matchLink(a,u){
  if(!a||!u||!a.closest('#view'))return false;
  // Match the specific GAME button, not a simulation/assistant/teacher tool with another URL.
  if(!/trò\s*chơi/i.test(a.textContent||'')&&!a.hasAttribute('data-sc33-game'))return false;
  const b=parseGame(a.getAttribute('href'));return !!b&&b.href===u.href;
 }
 function routed(u,code){const next=new URL(u.href);if(valid(code))next.searchParams.set(PARAM,code);return next.href;}
 function label(code){return code==='OWN'?'Cô Thùy Mến':code?'Mã GV: '+code:'Chọn giáo viên';}
 function render(){
  const root=document.getElementById('view');if(!root)return;
  const route=location.hash||'#home';
  let reg=root.querySelector('#sc33RegisterHome');
  if(route==='#home'){
   const tiles=root.querySelector('.tiles');
   if(tiles&&!reg){
    reg=document.createElement('a');reg.id='sc33RegisterHome';reg.className='action secondary';
    reg.href=REG_URL;reg.target='_blank';reg.rel='noopener noreferrer';reg.textContent='Đăng ký dành cho giáo viên ↗';
    reg.style.cssText='margin:12px 0;display:inline-flex;max-width:100%;white-space:normal';
    tiles.after(reg);
    const install=document.createElement('a');install.id='sc34Install';install.className='action secondary';install.href='smart-install.html';install.target='_blank';install.rel='noopener noreferrer';install.textContent='Cài đặt dành cho giáo viên ↗';install.style.cssText='margin:12px 8px;display:inline-flex;white-space:normal';reg.after(install);
   }
  }else {if(reg)reg.remove();const install=root.querySelector('#sc34Install');if(install)install.remove();}
  const u=currentGame(),code=selection();
  const matches=u?[...root.querySelectorAll('a[href]')].filter(a=>matchLink(a,u)):[];
  // Only decorate matching anchors, preserve all other pages and links.
  for(const a of root.querySelectorAll('a[data-sc33-game]'))if(!matches.includes(a)){
   const base=a.dataset.sc33Game;if(base&&a.getAttribute('href')===a.dataset.sc33Routed)a.setAttribute('href',base);
   delete a.dataset.sc33Game;delete a.dataset.sc33Routed;
  }
  for(const a of matches){
   const href=routed(u,code);if(!a.dataset.sc33Game)a.dataset.sc33Game=u.href;
   a.dataset.sc33Routed=href;if(a.getAttribute('href')!==href)a.setAttribute('href',href);
  }
  let b=root.querySelector('#sc33TeacherChoice');
  let free=root.querySelector('#sc34Free');
  if(!matches.length){if(b)b.remove();if(free)free.remove();return;}
  const lesson=location.hash.match(/^#lesson\/(\d{1,2})$/);
  if(!free){free=document.createElement('a');free.id='sc34Free';free.className='action secondary';free.target='_blank';free.rel='noopener noreferrer';free.textContent='Chơi tự do – không lưu kết quả ↗';free.style.cssText='display:block;width:100%;font-size:13px;padding:8px 12px;margin:5px 0 10px;white-space:normal;box-sizing:border-box';matches[0].after(free);}
  const freeHref='free-play/bai'+String(+lesson[1]).padStart(2,'0')+'.html';
  if(free.getAttribute('href')!==freeHref)free.href=freeHref;
  if(!b){b=document.createElement('button');b.id='sc33TeacherChoice';b.type='button';b.className='action secondary';b.style.cssText='display:block;width:100%;font-size:13px;padding:8px 12px;margin:5px 0 10px;white-space:normal';b.addEventListener('click',()=>open(null,b));matches[0].after(b);}
  const t=code?label(code)+' · Đổi GV':'Chọn giáo viên (một lần)';if(b.textContent!==t)b.textContent=t;
 }
 function schedule(){if(queued)return;queued=true;queueMicrotask(()=>{queued=false;render();});}
 function createDialog(){
  dialog=document.createElement('dialog');dialog.id='sc33Dialog';dialog.setAttribute('aria-labelledby','sc33Title');
  dialog.style.cssText='border:1px solid #a5c6ce;border-radius:18px;padding:22px;max-width:min(440px,calc(100% - 36px));width:100%;background:#f7fbfd;color:#163b51;box-shadow:0 18px 48px #14374644;box-sizing:border-box';
  dialog.innerHTML='<form id="sc33Form" style="display:grid;gap:12px"><h2 id="sc33Title" style="margin:0;font-size:1.35rem">Chọn giáo viên phụ trách</h2><p style="margin:0">Chọn một lần để mở 17 trò chơi. Kiểm tra tên giáo viên hiện trong trò chơi trước khi nhập thông tin học sinh.</p><button class="action" type="button" id="sc33Own">Cô Thùy Mến</button><label for="sc33Code" style="font-weight:700">Mã giáo viên khác (6 ký tự)</label><input id="sc33Code" maxlength="19" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Ví dụ K7M2PQ" style="padding:12px;border:1px solid #abc6cf;border-radius:9px;font-size:18px;width:100%;box-sizing:border-box;text-transform:uppercase"><label style="display:flex;align-items:flex-start;gap:8px;font-size:14px"><input id="sc33Remember" type="checkbox"> Ghi nhớ trên thiết bị cá nhân (không chọn trên máy dùng chung)</label><p id="sc33Status" role="status" style="margin:0;color:#9d431c;font-size:14px"></p><button class="action" type="submit" id="sc33Submit">Xác nhận</button><a class="action secondary" id="sc33RegisterDialog" target="_blank" rel="noopener noreferrer" href="https://script.google.com/macros/s/AKfycbx0YFuqvu3WLYZrK2guJq-T5-gwTm5imDlhw04QutW-4PM93iSEckdxPB9Z_WZK_8PeDg/exec?sc_register=1">Đăng ký dành cho giáo viên ↗</a><button class="action secondary" type="button" id="sc33Cancel">Hủy</button></form>';
  document.body.append(dialog);promptCode=dialog.querySelector('#sc33Code');remember=dialog.querySelector('#sc33Remember');status=dialog.querySelector('#sc33Status');
  dialog.querySelector('#sc33Own').addEventListener('click',()=>finish('OWN'));
  dialog.querySelector('form').addEventListener('submit',e=>{e.preventDefault();const code=promptCode.value.trim().toUpperCase();if(code==='OWN'||!valid(code)){status.textContent='Nhập đúng 6 ký tự của mã GV (hoặc mã dài đã cấp).';return;}finish(code);});
  dialog.querySelector('#sc33Cancel').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{pending=null;if(originalFocus&&originalFocus.isConnected)originalFocus.focus();});
 }
 function open(u,focus){
  if(!dialog)createDialog();if(dialog.open)return;
  pending=u;originalFocus=focus;const c=selection();promptCode.value=c==='OWN'?'':c;remember.checked=!!read('localStorage');status.textContent='';dialog.querySelector('#sc33Submit').textContent=u?'Xác nhận và mở trò chơi':'Lưu giáo viên';
  dialog.showModal();
 }
 function finish(code){
  const u=pending;choose(code,remember.checked);dialog.close();
  if(u){const a=document.createElement('a');a.href=routed(u,code);a.target='_blank';a.rel='noopener noreferrer';document.body.append(a);a.click();a.remove();}
 }
 document.addEventListener('click',e=>{
  const a=e.target.closest&&e.target.closest('a[href]'),u=currentGame();if(!matchLink(a,u))return;
  const code=selection();
  if(!code){e.preventDefault();e.stopImmediatePropagation();open(u,a);return;}
  const href=routed(u,code);if(a.getAttribute('href')!==href)a.setAttribute('href',href);
 },true);
 window.addEventListener('hashchange',schedule);
 window.addEventListener('storage',e=>{if(e.key===KEY&&!read('sessionStorage')){memory='';schedule();}});
 const root=document.getElementById('view');if(root)new MutationObserver(schedule).observe(root,{childList:true,subtree:true});
 render();
})();
