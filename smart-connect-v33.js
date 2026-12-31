/* SMART CONNECT V3.4.4 - Cô Thùy Mến: chọn chế độ trong một cửa sổ
 * Bổ sung độc lập: không sửa data.js, app.js, các trò chơi hoặc đường link nguồn.
 * Chỉ chạy ở trang bài học đúng #lesson/1...17 và đúng URL links.game của bài.
 */
(()=>{
 'use strict';
 if(window.__smartConnectV33Loaded)return;window.__smartConnectV33Loaded=true;
 const KEY='cm_sotay_teacher_v33',PARAM='scgv', valid=c=>c==='OWN'||/^[A-HJ-NP-Z2-9]{6}$/.test(c)||/^GV-[A-F0-9]{16}$/.test(c);
 const REG_URL="https://script.google.com/macros/s/AKfycbx0YFuqvu3WLYZrK2guJq-T5-gwTm5imDlhw04QutW-4PM93iSEckdxPB9Z_WZK_8PeDg/exec?sc_register=1";
 const RESULTS_URL=REG_URL.replace('?sc_register=1','?sc_results=1');
 const OWNER_URL=REG_URL.replace('?sc_register=1','?giaovien=1');
 let memory='',pending=null,pendingLesson=0,queued=false,dialog,promptCode,remember,status,originalFocus;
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
  // Teacher onboarding belongs to the teacher tools page only.
  for(const id of ['#sc33RegisterHome','#sc34Install']){
   const old=root.querySelector(id);if(old)old.remove();
  }
  const actions=route==='#teacher'?root.querySelector('.teacher-actions'):null;
  if(actions&&!root.querySelector('#sc34TeacherInstall')){
   const install=document.createElement('button');install.id='sc34TeacherInstall';install.type='button';install.className='action secondary';
   install.textContent='⚙ Cài đặt và đăng ký giáo viên';install.setAttribute('aria-haspopup','dialog');
   install.addEventListener('click',()=>openInstall(install));actions.append(install);
  }
  if(actions&&!root.querySelector('#sc344Results')){
   const results=document.createElement('a');results.id='sc344Results';results.className='action secondary';
   results.href=RESULTS_URL;results.target='_blank';results.rel='noopener noreferrer';
   results.textContent='📊 Quản lý kết quả học sinh của tôi';actions.append(results);
  }
  if(actions&&!root.querySelector('#sc344Owner')){
   const owner=document.createElement('button');owner.id='sc344Owner';owner.type='button';owner.className='action secondary';
   owner.textContent='🔐 Quản trị hệ thống';owner.setAttribute('aria-haspopup','dialog');
   owner.addEventListener('click',()=>openOwner(owner));actions.append(owner);
  }
  const u=currentGame(),code=selection();
  const matches=u?[...root.querySelectorAll('a[href]')].filter(a=>matchLink(a,u)):[];
  // Only decorate matching anchors, preserve all other pages and links.
  for(const a of root.querySelectorAll('a[data-sc33-game]'))if(!matches.includes(a)){
   const base=a.dataset.sc33Game;if(base&&a.getAttribute('href')===a.dataset.sc33Routed)a.setAttribute('href',base);
   delete a.dataset.sc33Game;delete a.dataset.sc33Routed;a.removeAttribute('aria-haspopup');
  }
  for(const a of matches){
   const href=routed(u,code);if(!a.dataset.sc33Game)a.dataset.sc33Game=u.href;
   a.dataset.sc33Routed=href;if(a.getAttribute('href')!==href)a.setAttribute('href',href);
  }
  // No separate mode/teacher buttons alongside the existing game button.
  for(const selector of ['#sc33TeacherChoice','#sc34Free']){
   const old=root.querySelector(selector);if(old)old.remove();
  }
  for(const a of matches)if(a.getAttribute('aria-haspopup')!=='dialog')a.setAttribute('aria-haspopup','dialog');
 }
 let ownerDialog,ownerFocus,ownerGeneration=0;
 function openOwner(focus){
  if(!window.TEACHER_AUTH?.isUnlocked())return;
  if(!ownerDialog){
   ownerDialog=document.createElement('dialog');ownerDialog.id='sc344OwnerDialog';
   ownerDialog.setAttribute('aria-labelledby','sc344OwnerTitle');
   ownerDialog.style.cssText='border:1px solid #a5c6ce;border-radius:18px;padding:22px;max-width:min(440px,calc(100% - 36px));width:100%;max-height:85vh;overflow:auto;background:#f7fbfd;color:#163b51;box-sizing:border-box';
   ownerDialog.innerHTML=`<h2 id="sc344OwnerTitle" style="margin:0 0 12px;font-size:1.35rem">Quản trị hệ thống · Cô Thùy Mến</h2>
   <p>Chỉ dành cho chủ hệ thống. Nhập passcode hiện tại, sau đó đăng nhập bằng mật khẩu quản trị chính thức.</p>
   <form id="sc344OwnerForm" style="display:grid;gap:12px">
   <label for="sc344PIN">Passcode chủ ứng dụng (6 số)</label>
   <input id="sc344PIN" type="password" inputmode="numeric" maxlength="6" pattern="[0-9]{6}" autocomplete="off" required style="padding:12px;width:100%;box-sizing:border-box;border:1px solid #abc6cf;border-radius:9px;font-size:18px">
   <button class="action" type="submit" id="sc344Verify">Xác nhận passcode</button></form>
   <p id="sc344OwnerStatus" role="status" style="color:#9d431c"></p>
   <a id="sc344OwnerLink" class="action" target="_blank" rel="noopener noreferrer" style="display:none">Mở trung tâm quản trị chính thức ↗</a>
   <button class="action secondary" id="sc344OwnerCancel" type="button">Đóng</button>`;
   document.body.append(ownerDialog);
   const form=ownerDialog.querySelector('#sc344OwnerForm'),pin=ownerDialog.querySelector('#sc344PIN'),status=ownerDialog.querySelector('#sc344OwnerStatus'),link=ownerDialog.querySelector('#sc344OwnerLink'),submit=ownerDialog.querySelector('#sc344Verify');
   form.addEventListener('submit',async e=>{
    e.preventDefault();if(submit.disabled)return;
    const generation=ownerGeneration;submit.disabled=true;status.textContent='Đang kiểm tra…';link.style.display='none';link.removeAttribute('href');
    try{
     const ok=await window.TEACHER_AUTH.verifyOwnerPasscode(pin.value);
     if(!ownerDialog.open||generation!==ownerGeneration)return;
     if(ok&&window.TEACHER_AUTH.isUnlocked()){form.style.display='none';status.textContent='Passcode hợp lệ. Tiếp tục đăng nhập quản trị bằng mật khẩu chính thức.';link.href=OWNER_URL;link.style.display='block';link.focus();}
     else{status.textContent='Passcode không đúng.';pin.focus();}
    }catch(e){if(generation===ownerGeneration)status.textContent='Không kiểm tra được passcode. Thử tải lại Sổ tay.';}
    finally{if(generation===ownerGeneration){pin.value='';submit.disabled=false;}}
   });
   link.addEventListener('click',()=>{setTimeout(()=>{if(ownerDialog.open)ownerDialog.close();},0);});
   ownerDialog.querySelector('#sc344OwnerCancel').addEventListener('click',()=>ownerDialog.close());
   ownerDialog.addEventListener('close',()=>{ownerGeneration++;pin.value='';link.removeAttribute('href');link.style.display='none';if(ownerFocus?.isConnected)ownerFocus.focus();});
  }
  if(!ownerDialog.open){
   ownerGeneration++;ownerFocus=focus;
   ownerDialog.querySelector('#sc344OwnerForm').style.display='grid';
   ownerDialog.querySelector('#sc344PIN').value='';
   ownerDialog.querySelector('#sc344OwnerStatus').textContent='';
   ownerDialog.querySelector('#sc344Verify').disabled=false;
   ownerDialog.querySelector('#sc344OwnerLink').style.display='none';
   ownerDialog.showModal();
  }
 }
 let installDialog,installFocus;
 function openInstall(focus){
  if(!installDialog){
   installDialog=document.createElement('dialog');installDialog.id='sc34InstallDialog';installDialog.setAttribute('aria-labelledby','sc34InstallTitle');
   installDialog.style.cssText='border:1px solid #a5c6ce;border-radius:18px;padding:22px;max-width:min(440px,calc(100% - 36px));width:100%;max-height:85vh;overflow:auto;background:#f7fbfd;color:#163b51;box-shadow:0 18px 48px #14374644;box-sizing:border-box';
   installDialog.innerHTML=`<h2 id="sc34InstallTitle" style="margin:0 0 12px;font-size:1.35rem">SMART INSTALL V3.4</h2>
   <div style="display:grid;gap:12px">
   <a class="action" id="sc34InstallNew" target="_blank" rel="noopener noreferrer" style="display:block;text-align:left;padding:14px;white-space:normal;background:#176b52;color:white"><strong style="display:block;font-size:17px">Giáo viên mới</strong><small style="display:block;font-weight:normal;line-height:1.45;margin-top:5px">Cài đặt 17 trò chơi, tạo bảng điểm riêng và đăng ký cấp mã GV.</small></a>
   <a class="action secondary" id="sc34InstallExisting" target="_blank" rel="noopener noreferrer" style="display:block;text-align:left;padding:14px;white-space:normal"><strong style="display:block;font-size:17px">Giáo viên đã cài đặt</strong><small style="display:block;font-weight:normal;line-height:1.45;margin-top:5px">Đăng ký cấp mã GV cho bộ kết nối hiện có, không cần cài lại.</small></a>
   <button class="action secondary" id="sc34InstallCancel" type="button">Hủy</button></div>`;
   document.body.append(installDialog);
   installDialog.querySelector('#sc34InstallNew').href='smart-install.html';
   installDialog.querySelector('#sc34InstallExisting').href=REG_URL;
   for(const id of ['#sc34InstallNew','#sc34InstallExisting'])installDialog.querySelector(id).addEventListener('click',()=>installDialog.close());
   installDialog.querySelector('#sc34InstallCancel').addEventListener('click',()=>installDialog.close());
   installDialog.addEventListener('close',()=>{if(installFocus?.isConnected)installFocus.focus();});
  }
  if(!installDialog.open){installFocus=focus;installDialog.showModal();}
 }
 function schedule(){if(queued)return;queued=true;queueMicrotask(()=>{queued=false;render();});}
 function freeHref(n){
  if(!Number.isInteger(n)||n<1||n>17)return null;
  return new URL('free-play/bai'+String(n).padStart(2,'0')+'.html',location.href).href;
 }
 function launch(href){
  const a=document.createElement('a');a.href=href;a.target='_blank';a.rel='noopener noreferrer';document.body.append(a);a.click();a.remove();
 }
 function createDialog(){
  dialog=document.createElement('dialog');dialog.id='sc33Dialog';dialog.setAttribute('aria-labelledby','sc33Title');
  dialog.style.cssText='border:1px solid #a5c6ce;border-radius:18px;padding:22px;max-width:min(440px,calc(100% - 36px));width:100%;max-height:85vh;overflow:auto;background:#f7fbfd;color:#163b51;box-shadow:0 18px 48px #14374644;box-sizing:border-box';
  dialog.innerHTML=`<h2 id="sc33Title" style="margin:0 0 12px;font-size:1.35rem">Chọn chế độ chơi</h2>
  <div id="sc34Modes" style="display:grid;gap:12px">
    <button class="action" id="sc34FreeMode" type="button" style="background:#176b52;color:white;text-align:left;width:100%;padding:14px;border-radius:12px;white-space:normal"><strong style="display:block;font-size:17px">🎮 Chơi tự do</strong><small style="display:block;font-weight:normal;line-height:1.4;margin-top:5px">Không nhập thông tin, có điểm và xem đáp án; không lưu kết quả.</small></button>
    <button class="action secondary" id="sc34TeacherMode" type="button" style="text-align:left;width:100%;padding:14px;border-radius:12px;white-space:normal"><strong style="display:block;font-size:17px">👩‍🏫 Chơi theo giáo viên</strong><small style="display:block;font-weight:normal;line-height:1.4;margin-top:5px">Chọn giáo viên phụ trách, lưu kết quả và xếp hạng.</small></button>
    <button class="action secondary" type="button" id="sc34Cancel">Hủy</button>
  </div>
  <form id="sc33Form" style="display:none;gap:12px">
    <p style="margin:0;line-height:1.45">Chọn giáo viên phụ trách. Kiểm tra tên giáo viên trước khi nhập thông tin học sinh.</p>
    <button class="action" type="button" id="sc34Resume" style="white-space:normal;display:none"></button>
    <button class="action" type="button" id="sc33Own">Cô Thùy Mến</button>
    <label for="sc33Code" style="font-weight:700">Mã giáo viên khác (6 ký tự)</label>
    <input id="sc33Code" maxlength="19" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Ví dụ K7M2PQ" style="padding:12px;border:1px solid #abc6cf;border-radius:9px;font-size:18px;width:100%;box-sizing:border-box;text-transform:uppercase">
    <label style="display:flex;align-items:flex-start;gap:8px;font-size:14px"><input id="sc33Remember" type="checkbox"> Ghi nhớ trên thiết bị cá nhân (không chọn trên máy dùng chung)</label>
    <p id="sc33Status" role="status" style="margin:0;color:#9d431c;font-size:14px"></p>
    <button class="action" type="submit" id="sc33Submit">Xác nhận và mở trò chơi</button>
    <a class="action secondary" id="sc33RegisterDialog" target="_blank" rel="noopener noreferrer">Đăng ký dành cho giáo viên ↗</a>
    <button class="action secondary" type="button" id="sc34Back">← Quay lại chọn chế độ</button>
    <button class="action secondary" type="button" id="sc33Cancel">Hủy</button>
  </form>`;
  document.body.append(dialog);promptCode=dialog.querySelector('#sc33Code');remember=dialog.querySelector('#sc33Remember');status=dialog.querySelector('#sc33Status');
  dialog.querySelector('#sc33RegisterDialog').href=REG_URL;
  dialog.querySelector('#sc34FreeMode').addEventListener('click',()=>{const href=freeHref(pendingLesson);if(!pending||!href)return;dialog.close();launch(href);});
  dialog.querySelector('#sc34TeacherMode').addEventListener('click',showTeacher);
  dialog.querySelector('#sc34Back').addEventListener('click',showModes);
  dialog.querySelector('#sc34Resume').addEventListener('click',()=>{const c=selection();if(valid(c))finish(c);});
  dialog.querySelector('#sc33Own').addEventListener('click',()=>finish('OWN'));
  dialog.querySelector('form').addEventListener('submit',e=>{e.preventDefault();const code=promptCode.value.trim().toUpperCase();if(code==='OWN'||!valid(code)){status.textContent='Nhập đúng 6 ký tự của mã GV (hoặc mã dài đã cấp).';return;}finish(code);});
  for(const id of ['#sc34Cancel','#sc33Cancel'])dialog.querySelector(id).addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{if(dialog.open)return;pending=null;pendingLesson=0;if(originalFocus&&originalFocus.isConnected)originalFocus.focus();});
 }
 function showModes(){
  dialog.querySelector('#sc33Title').textContent='Chọn chế độ chơi';
  dialog.querySelector('#sc33Form').style.display='none';
  dialog.querySelector('#sc34Modes').style.display='grid';
  if(dialog.open)dialog.querySelector('#sc34FreeMode').focus();
 }
 function showTeacher(){
  dialog.querySelector('#sc33Title').textContent='Chọn giáo viên phụ trách';
  dialog.querySelector('#sc34Modes').style.display='none';
  dialog.querySelector('#sc33Form').style.display='grid';
  const c=selection();promptCode.value=c==='OWN'?'':c;remember.checked=!!read('localStorage');status.textContent='';
  const resume=dialog.querySelector('#sc34Resume');
  resume.style.display=c?'block':'none';resume.textContent=c?'Tiếp tục với '+label(c):'';
  (c?resume:dialog.querySelector('#sc33Own')).focus();
 }
 function open(u,focus){
  if(!dialog)createDialog();if(dialog.open)return;
  pending=u;pendingLesson=Number((location.hash.match(/^#lesson\/(\d{1,2})$/)||[])[1]);originalFocus=focus;
  showModes();dialog.showModal();
 }
 function finish(code){
  const u=pending;if(!u)return;
  choose(code,remember.checked);dialog.close();launch(routed(u,code));
 }
 document.addEventListener('click',e=>{
  const a=e.target.closest&&e.target.closest('a[href]'),u=currentGame();if(!matchLink(a,u))return;
  // Always ask for play mode, even with a remembered teacher. Preserve all other links.
  e.preventDefault();e.stopImmediatePropagation();open(u,a);
 },true);
 window.addEventListener('hashchange',()=>{if(dialog&&dialog.open)dialog.close();if(installDialog&&installDialog.open)installDialog.close();if(ownerDialog&&ownerDialog.open)ownerDialog.close();schedule();});
 window.addEventListener('storage',e=>{if(e.key===KEY&&!read('sessionStorage')){memory='';schedule();}});
 const root=document.getElementById('view');if(root)new MutationObserver(schedule).observe(root,{childList:true,subtree:true});
 render();
})();
