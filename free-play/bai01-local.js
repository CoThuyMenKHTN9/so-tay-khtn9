(()=>{'use strict';

// Memory-only services used for anonymous practice. No Google API, persistent storage or network.
const dateFormat='dd/MM/yyyy HH:mm:ss.000';
function sheet(name,rows=[],parent){
 const formats=new Map();
 const sh={name,rows,getParent:()=>parent,getName:()=>name,getLastRow:()=>rows.length,getLastColumn:()=>Math.max(0,...rows.map(r=>r.length)),getMaxColumns:()=>26,getSheetId:()=>1,
 getRange:(r,c=1,n=1,w=1)=>{if(typeof r==='string'){c=r.charCodeAt(0)-64;r=Number(r.slice(1));}
 const put=(rr,cc,v)=>{while(rows.length<rr)rows.push([]);rows[rr-1][cc-1]=v instanceof Date?new Date(v.getTime()):typeof v==='number'&&formats.get(rr+','+cc)===dateFormat?new Date(Math.round((v-25569-7/24)*86400000)):v;};
 const a={getValue:()=>rows[r-1]?.[c-1]??'',getDisplayValue:()=>String(rows[r-1]?.[c-1]??''),getValues:()=>Array.from({length:n},(_,i)=>Array.from({length:w},(_,j)=>rows[r-1+i]?.[c-1+j]??'')),
 setValue:v=>{put(r,c,v);return a;},setValues:vv=>{vv.forEach((rr,i)=>rr.forEach((v,j)=>put(r+i,c+j,v)));return a;},
 setNumberFormat:f=>{formats.set(r+','+c,f);return a;},setNumberFormats:ff=>{ff.forEach((rr,i)=>rr.forEach((v,j)=>formats.set((r+i)+','+(c+j),v)));return a;}};
 return a;},appendRow:r=>rows.push(Array.from(r)),setFrozenRows(){},setColumnWidth(){},hideSheet(){}};
 return sh;
}
function spreadsheet(id,role,school){
 const tabs=new Map(),ss={id,tabs,getId:()=>id,tz:'Asia/Saigon',getSpreadsheetTimeZone:()=>ss.tz,setSpreadsheetTimeZone:z=>{ss.tz=z;},getUrl:()=>'https://docs.google.com/spreadsheets/d/'+id+'/edit',getSheetByName:k=>tabs.get(k)||null,getSheets:()=>[...tabs.values()],insertSheet:k=>{if(tabs.has(k))throw Error("Tab exists");const a=sheet(k,[],ss);tabs.set(k,a);return a;}};
 if(role){tabs.set('CHUYEN_GIAO_RIENG',sheet('CHUYEN_GIAO_RIENG',[[role==='HOST'?'CM_ROUTE_HOST_PILOT_V3':'CM_ROUTE_TEACHER_PILOT_V31'],[id]],ss));
 const cfg={revision:'r1',activeRound:'2026_2027_DOT_1',rounds:[{id:'2026_2027_DOT_1',schools:[{code:'A',name:school,classes:['9TN1'],enabled:true}]}]};
 tabs.set('CAU_HINH',sheet('CAU_HINH',[['CM_KHTN_SHARED_CONFIG_V1'],[JSON.stringify(cfg)]],ss));}
 return ss;
}

const SC_SHEET_ID='anonymous_practice_memory_only';
let ss=spreadsheet(SC_SHEET_ID,'TEACHER','Ôn tập tự do');
const Session={getScriptTimeZone:()=>'+0700'};
const SpreadsheetApp={openById:id=>{if(id!==SC_SHEET_ID)throw Error('Local only');return ss;},flush(){}};
const props=new Map();
const PropertiesService={getScriptProperties:()=>({getProperty:k=>props.get(k)||null,setProperty:(k,v)=>{props.set(k,v);},deleteProperty:k=>props.delete(k),getProperties:()=>Object.fromEntries(props)})};
const Utilities={
 getUuid:()=>globalThis.crypto?.randomUUID?.()||'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{let r=Math.random()*16|0;return (c==='x'?r:(r&3|8)).toString(16);}),
 DigestAlgorithm:{SHA_256:'local'},Charset:{UTF_8:'utf8'},formatDate:()=>'+0700',
 // A local integrity identifier, not security or authentication. No external token is ever issued.
 computeDigest:(_alg,s)=>{let a=2166136261;for(let i=0;i<s.length;i++)a=Math.imul(a^s.charCodeAt(i),16777619);return Array.from({length:32},(_,i)=>{a=Math.imul(a^(i+1),16777619);return a>>>24;});}
};
const LockService={getScriptLock:()=>({waitLock(){},releaseLock(){}})};
function scZoneOK_(){}
const SC_GAME1=(()=>{
// Bộ khung KHTN9_CM_DOC_LAP_BAI01_v2.0.0 — chỉ có Bài 1 đã duyệt.
const SPREADSHEET_ID = SC_SHEET_ID;
const FRAMEWORK_VERSION = 'KHTN9_CM_DOC_LAP_BAI01_v2.0.0';
const LEGACY_ROUND = '2026_2027_DOT_1';
const DEFAULT_GAME = 'bai_01';
const RAW_RESULT = 'KetQua_Bai01';
const RAW_INFO = 'ThongTin_Bai01';
const RAW_JOURNAL = 'NhatKy_Bai01';
const LEGACY_SCHOOLS = [
  {code:'A',name:'TRUONG_THCS_CUA_BAN',classes:['9A1']},
  {code:'OTHER',name:'Trường khác – tự nhập tên trường',classes:[]}
];
const GAMES = {
  bai_01: {
    id:'bai_01', version:'bai01_v1.0', gameName:'Khu vườn tri thức – 10 đóa hoa nở', ui:'garden',
    lesson:'Bài 1: Nhận biết một số dụng cụ, hoá chất. Thuyết trình một vấn đề khoa học',
    pass:7,
    questions:[
      {id:'q1', text:'Nhóm nào gồm các dụng cụ dùng trong thí nghiệm quang học?', options:['Điện kế, đồng hồ đo điện đa năng, cuộn dây dẫn','Đèn laser, bản bán trụ, bảng chia độ','Bát sứ, phễu chiết, bình cầu','Kính hiển vi, tiêu bản nhiễm sắc thể, dầu soi kính hiển vi'], correctIndex:1, explanation:'Đèn laser, bản bán trụ và bảng chia độ đều là dụng cụ thí nghiệm quang học.', source:'Mục I.1 – Một số dụng cụ thí nghiệm quang học, tr. 6.'},
      {id:'q2', text:'Khi sử dụng đèn laser trong thí nghiệm, cần tránh hành động nào?', options:['Đặt đèn ở vị trí ổn định','Dùng công tắc để bật hoặc tắt tia sáng','Hướng tia sáng vào màn chắn','Để tia laser chiếu vào mắt'], correctIndex:3, explanation:'Tia laser không được chiếu vào mắt.', source:'Mục I.1.a – Nguồn sáng, tr. 6.'},
      {id:'q3', text:'Bảng chia độ trong bộ dụng cụ quang học dùng để đọc những giá trị nào?', options:['Góc tới, góc khúc xạ và góc phản xạ','Cường độ dòng điện, hiệu điện thế và điện trở','Khối lượng, thể tích và nhiệt độ','Quãng đường, thời gian và tốc độ'], correctIndex:0, explanation:'Bảng chia độ giúp đọc các góc khi nghiên cứu hiện tượng khúc xạ ánh sáng và phản xạ toàn phần.', source:'Mục I.1.b – Bản bán trụ và bảng chia độ, tr. 6.'},
      {id:'q4', text:'Dụng cụ nào dùng để phát hiện dòng điện cảm ứng?', options:['Phễu chiết','Bảng chia độ','Điện kế','Kính hiển vi'], correctIndex:2, explanation:'Điện kế dùng để phát hiện dòng điện cảm ứng.', source:'Mục I.2.a – Điện kế, tr. 7.'},
      {id:'q5', text:'Đồng hồ đo điện đa năng có thể đo nhóm đại lượng nào sau đây?', options:['Khối lượng, chiều dài và thời gian','Cường độ dòng điện, hiệu điện thế và điện trở','Nhiệt độ, thể tích và khối lượng','Góc tới, góc phản xạ và góc khúc xạ'], correctIndex:1, explanation:'Đồng hồ đo điện đa năng đo được cường độ dòng điện, hiệu điện thế, điện trở… trong mạch điện một chiều và xoay chiều.', source:'Mục I.2.b – Đồng hồ đo điện đa năng, tr. 7.'},
      {id:'q6', text:'Phễu chiết được sử dụng để làm gì?', options:['Tách chất theo phương pháp chiết','Phân tán nhiệt khi đốt','Quan sát nhiễm sắc thể','Đo hiệu điện thế'], correctIndex:0, explanation:'Phễu chiết dùng để tách chất theo phương pháp chiết.', source:'Mục I.3 – Một số dụng cụ thí nghiệm tìm hiểu về chất và sự biến đổi chất, Hình 1.8b, tr. 8.'},
      {id:'q7', text:'Khi đun nóng dung dịch trong cốc thuỷ tinh, lưới tản nhiệt có chức năng gì?', options:['Đo nhiệt độ của dung dịch','Lọc chất rắn ra khỏi dung dịch','Phân tán nhiệt khi đốt','Đo thể tích của dung dịch'], correctIndex:2, explanation:'Lưới tản nhiệt được dùng để phân tán nhiệt khi đốt.', source:'Mục I.3, Hình 1.10 – Lưới tản nhiệt, tr. 8.'},
      {id:'q8', text:'Hoá chất dễ bị phân huỷ bởi ánh sáng như KMnO₄, AgNO₃ cần được bảo quản theo cách nào?', options:['Đựng trong lọ trong suốt và đặt dưới ánh nắng','Để trong lọ không có nắp','Đựng chung với các hoá chất khác trong một lọ','Đựng trong lọ tối màu, để chỗ tối hoặc bọc kín bên ngoài lọ bằng giấy màu đen'], correctIndex:3, explanation:'Cách bảo quản này hạn chế ánh sáng tác động đến hoá chất.', source:'Mục II – Một số hoá chất cơ bản trong phòng thí nghiệm, tr. 9.'},
      {id:'q9', text:'Phần tóm tắt của báo cáo một vấn đề khoa học cần tổng hợp những nội dung nào?', options:['Mục tiêu, phương pháp, kết quả và kết luận','Chỉ tên tác giả và tài liệu tham khảo','Chỉ dụng cụ và hoá chất đã sử dụng','Chỉ các câu hỏi dành cho người nghe'], correctIndex:0, explanation:'Phần tóm tắt là đoạn văn ngắn tổng hợp nội dung chính của báo cáo.', source:'Mục III – Viết và trình bày báo cáo một vấn đề khoa học, tr. 9.'},
      {id:'q10', text:'Khi thuyết trình một vấn đề khoa học, người trình bày nên sử dụng ngôn ngữ như thế nào?', options:['Dài dòng, dùng nhiều từ khó để tạo ấn tượng','Đơn giản, rõ ràng, tập trung vào thông điệp chính và tương tác với người nghe','Chỉ đọc nguyên văn mọi nội dung trên màn hình','Nói liên tục và không tương tác với người nghe'], correctIndex:1, explanation:'Ngôn ngữ đơn giản, rõ ràng giúp truyền đạt thông điệp chính; người thuyết trình cần tương tác với người nghe.', source:'Mục IV.1 – Thuyết trình trên các phần mềm trình chiếu, tr. 11.'}
    ]
  }
};
const RESULT_HEADERS = ['Thời gian nộp','Mã lượt làm','Họ và tên học sinh','Lớp','Mã trò chơi','Phiên bản nội dung','Tên bài','Số câu đúng','Tổng số câu','Điểm','Câu trả lời'];
const INFO_HEADERS = ['Mã lượt làm','Mã trường/phân hiệu','Tên trường/phân hiệu','Lớp','Mã học sinh','Đợt triển khai','Thời lượng (giây)','Chế độ chơi','Thời gian bắt đầu','Thời lượng trình duyệt (giây)','Thời gian hợp lí','Khóa nhận diện','Thứ tự lượt','Tên hiển thị'];
const JOURNAL_HEADERS = ['Mã lượt làm','Khóa xác thực đã băm','Dữ liệu lượt làm','Trạng thái'];

function doGet(e) {
  const id = e && e.parameter && e.parameter.bai;
  const teacher=e && e.parameter && e.parameter.giaovien==='1';
  const template = HtmlService.createTemplateFromFile('Index');
  template.storageScope=JSON.stringify(hash_('V3_teacher_'+SPREADSHEET_ID).slice(0,24));
  template.teacherView=teacher ? 'true':'false';
  template.initialGame = JSON.stringify(id && /^[a-z0-9_]+$/.test(id) ? id : DEFAULT_GAME);
  return template.evaluate().setTitle(teacher ? 'Xếp hạng lớp học | Cô Mến-KHTN' : 'Trò chơi KHTN 9 | Cô Mến-KHTN')
    .addMetaTag('viewport','width=device-width, initial-scale=1.0')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
function getGameData() {
  const cfg=config_();
  return {framework:FRAMEWORK_VERSION, round:cfg.activeRound, configRevision:cfg.revision, schools:activeSchools_(cfg),
    games:Object.keys(GAMES).map(function(id) {
      const g=GAMES[id]; return {id:g.id, lesson:g.lesson, gameName:g.gameName, version:g.version, ui:g.ui || 'garden', pass:g.pass, stations:g.stations || []};
    })};
}
function spreadsheet_() {
  return transferGuard_(transferOpen_());
}
function prepareSheet_(ss,name,headers) {
  let sh=ss.getSheetByName(name);
  if (!sh) sh=ss.insertSheet(name);
  if (sh.getLastRow()===0) sh.getRange(1,1,1,headers.length).setValues([headers]);
  const row=sh.getRange(1,1,1,headers.length).getValues()[0];
  if (!headers.every(function(x,i){return row[i]===x;})) {
    throw new Error('Tiêu đề trang '+name+' khác bộ khung. Hãy giữ bản cũ và dùng bảng tính mới; không tự xóa dữ liệu.');
  }
  return sh;
}
function sheets_() {
  const ss=spreadsheet_();
  return {result:prepareSheet_(ss,RAW_RESULT,RESULT_HEADERS), info:prepareSheet_(ss,RAW_INFO,INFO_HEADERS), journal:prepareSheet_(ss,RAW_JOURNAL,JOURNAL_HEADERS)};
}
function locked_(fn) {
  const lock=LockService.getScriptLock(); lock.waitLock(20000);
  try {return fn();} finally {lock.releaseLock();}
}
function khoiTaoBangDiem_() {
  return locked_(function(){
    const sheets=sheets_();
    [sheets.result,sheets.info,sheets.journal].forEach(function(sh){
      sh.getRange(1,1,1,sh.getLastColumn()).setFontWeight('bold').setBackground('#dcf3e7').setWrap(true);
      sh.setFrozenRows(1); sh.setColumnWidths(1,sh.getLastColumn(),160);
    });
    sheets.result.setColumnWidth(7,340); sheets.result.setColumnWidth(11,420);
    SpreadsheetApp.flush();
    return 'Đã khởi tạo các trang dữ liệu riêng; giữ dữ liệu cũ.';
  });
}
function text_(value,label,max,optional) {
  if (optional && (value===undefined || value==='')) return '';
  if (typeof value!=='string') throw new Error(label+' không hợp lệ.');
  const s=value.normalize('NFC').replace(/[\u0000-\u001f\u007f\u200b-\u200d\ufeff]/g,' ').replace(/\s+/g,' ').trim();
  if ((!s && !optional) || s.length>max) throw new Error('Kiểm tra '+label+' (tối đa '+max+' ký tự).');
  return s;
}
function class_(v) {return text_(v,'lớp',40,false).replace(/\s/g,'').toUpperCase();}
function schoolKey_(code,name) {return code==='OTHER' ? 'OTHER:'+name.toLocaleLowerCase('vi') : code;}
function identity_(m) {
  return JSON.stringify([schoolKey_(m.schoolCode,m.schoolName),m.studentClass,
    m.studentCode ? 'code:'+m.studentCode : 'name:'+m.studentId.toLocaleLowerCase('vi')]);
}
function display_(m) {
  if (m.studentCode) return 'HS '+m.studentCode;
  const a=m.studentId.split(' ');
  return a.slice(0,-1).map(function(t){return t[0]+'.';}).join('')+' '+a[a.length-1];
}
function safeCell_(v) {return typeof v==='string' && /^[=+\-@']/.test(v) ? "'"+v : v;}
function hash_(s) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,s,Utilities.Charset.UTF_8)
    .map(function(b){return ('0'+((b+256)%256).toString(16)).slice(-2);}).join('');
}
function rows_(sh) {return sh.getLastRow()<2 ? [] : sh.getRange(2,1,sh.getLastRow()-1,sh.getLastColumn()).getValues();}
function rowIndex_(sh,id,col) {
  const rows=rows_(sh), k=(col||1)-1;
  for (let i=0;i<rows.length;i++) if (String(rows[i][k])===id) return i+2;
  return 0;
}
function readAttempt_(sh,p) {
  if (!p || typeof p.attemptId!=='string' || typeof p.token!=='string' || p.token.length>100) throw new Error('Thiếu thông tin lượt làm.');
  const row=rowIndex_(sh,p.attemptId);
  if (!row) throw new Error('Không tìm thấy lượt làm.');
  const data=sh.getRange(row,1,1,4).getValues()[0];
  if (hash_(p.token)!==data[1]) throw new Error('Khóa lượt làm không hợp lệ.');
  return {row:row, data:JSON.parse(data[2]), status:data[3]};
}
function publicGame_(g) {
  return {id:g.id, version:g.version, lesson:g.lesson, gameName:g.gameName, pass:g.pass, ui:g.ui || 'garden', stations:g.stations || [],
    questions:g.questions.map(function(q){return {id:q.id,text:q.text,options:q.options};})};
}
function startGame(p) {
  if (!p || !Object.prototype.hasOwnProperty.call(GAMES,p.gameId)) throw new Error('Bài này chưa có nội dung đã duyệt.');
  const g=GAMES[p.gameId];
  if (p.version!==g.version) throw new Error('Phiên bản câu hỏi đã thay đổi. Hãy tải lại trang.');
  const studentId=text_(p.studentId,'họ và tên',100,false);
  const studentClass=class_(p.studentClass);
  const cfg=config_();
  if(p.configRevision!==cfg.revision)throw new Error("Danh sách trường/lớp hoặc đợt đã đổi. Hãy tải lại trang trước khi bắt đầu.");
  const school=activeSchools_(cfg).find(function(s){return s.code===p.schoolCode;});
  if (!school) throw new Error('Hãy chọn trường hoặc phân hiệu.');
  const schoolName=school.code==='OTHER' ? text_(p.schoolName,'tên trường',160,false) : school.name;
  if (school.code==='OTHER' && /^(trường khác(?: – tự nhập tên trường)?|lớp khác)$/i.test(schoolName)) throw new Error('Hãy nhập tên trường thực tế.');
  if (['LỚPKHÁC','OTHER','CUSTOM'].includes(studentClass)) throw new Error('Hãy nhập tên lớp thực tế.');
  if (!['listed','custom'].includes(p.classType)) throw new Error('Cách chọn lớp không hợp lệ.');
  if (p.classType==='listed' && !school.classes.includes(studentClass)) throw new Error('Lớp không thuộc trường/phân hiệu đã chọn.');
  if (school.code==='OTHER' && p.classType!=='custom') throw new Error('Trường khác cần tự nhập lớp.');
  if (!['tu_dong','luyen_tap','thi_dua'].includes(p.mode)) throw new Error('Chế độ chơi không hợp lệ.');
  const m={studentId:studentId, studentClass:studentClass, schoolCode:school.code, schoolName:schoolName,
    studentCode:text_(p.studentCode,'mã học sinh',40,true).toUpperCase(),
    round:cfg.activeRound, requestedMode:p.mode};
  m.identity=identity_(m); m.displayName=display_(m);
  const id=Utilities.getUuid(), token=Utilities.getUuid()+Utilities.getUuid();
  const data={meta:m, game:g, startedAt:Date.now(), finishedAt:null, answers:null};
  locked_(function(){const sh=sheets_().journal; sh.appendRow([id,hash_(token),JSON.stringify(data),'STARTED']); SpreadsheetApp.flush();});
  return {attemptId:id, token:token, meta:m, game:publicGame_(g), startedAt:data.startedAt};
}
// Chốt đáp án đầu tiên để hiệu ứng tức thời không làm sai điểm và xếp hạng.
function checkGardenAnswer(p) {
  return locked_(function(){
    const sh=sheets_().journal, found=readAttempt_(sh,p), a=found.data;
    if(a.finishedAt) throw new Error('Lượt chơi đã kết thúc.');
    if(Date.now()-a.startedAt>24*3600000) throw new Error('Lượt làm quá 24 giờ. Hãy bắt đầu lượt mới.');
    const i=p.questionIndex, q=a.game.questions[i];
    if(!Number.isInteger(i) || !q || !Number.isInteger(p.answerIndex) || p.answerIndex<0 || p.answerIndex>=q.options.length) throw new Error('Lựa chọn không hợp lệ.');
    a.gardenAnswers=a.gardenAnswers || Array(a.game.questions.length).fill(null);
    if(a.gardenAnswers[i]===null) a.gardenAnswers[i]=p.answerIndex;
    sh.getRange(found.row,3).setValue(JSON.stringify(a)); SpreadsheetApp.flush();
    const chosen=a.gardenAnswers[i];
    return {questionIndex:i,answerIndex:chosen,correct:chosen===q.correctIndex,explanation:q.explanation};
  });
}
function answers_(values,g) {
  if (!Array.isArray(values) || values.length!==g.questions.length) throw new Error('Hãy trả lời đủ các câu hỏi.');
  return values.map(function(v,i){
    if (!Number.isInteger(v) || v<0 || v>=g.questions[i].options.length) throw new Error('Câu '+(i+1)+' chưa có lựa chọn hợp lệ.');
    return v;
  });
}
function equalsCell_(actual,expected) {
  if (expected instanceof Date) return actual instanceof Date && Math.abs(actual.getTime()-expected.getTime())<=1;
  return actual===expected || (typeof expected==='string' && expected[0]==="'" && actual===expected.slice(1));
}
function sheetSerial_(d,tz) {
  const z=Utilities.formatDate(d,tz,'Z');
  if(z!=='+0700')throw new Error('Múi giờ bảng phải là GMT+07:00.');
  return d.getTime()/86400000+25569+7/24;
}
function ensureRow_(sh,id,col,values) {
  const row=rowIndex_(sh,id,col);
  if (row) {
    const old=sh.getRange(row,1,1,values.length).getValues()[0];
    if (!values.every(function(v,i){return equalsCell_(old[i],v);})) throw new Error('Dữ liệu lượt đã lưu khác bản gốc. Giáo viên cần kiểm tra mã lượt '+id+'.');
    return;
  }
  const next=sh.getLastRow()+1,tz=sh.getParent().getSpreadsheetTimeZone();
  const encoded=values.map(v=>v instanceof Date?sheetSerial_(v,tz):v);
  const range=sh.getRange(next,1,1,values.length);
  range.setNumberFormats([values.map(v=>v instanceof Date?'dd/MM/yyyy HH:mm:ss.000':typeof v==='string'?'@':'General')]);
  range.setValues([encoded]);
}
function result_(a,id,duplicate) {
  const g=a.game;
  const n=a.answers.filter(function(v,i){return v===g.questions[i].correctIndex;}).length;
  return {status:'success',saved:true,attemptId:id,score:Math.round(n/g.questions.length*100)/10,
    correctCount:n,total:g.questions.length,unlocked:n>=g.pass,duration:a.duration,
    timingValid:a.timingValid,mode:a.mode,ordinal:a.ordinal,isDuplicate:duplicate,
    review:g.questions.map(function(q,i){return {text:q.text,options:q.options,studentAnsIndex:a.answers[i],correctIndex:q.correctIndex,explanation:q.explanation,source:q.source};})};
}
function submitGame(p) {
  return locked_(function(){
    const sheets=sheets_(), found=readAttempt_(sheets.journal,p), a=found.data, g=a.game;
    if (p.gameId!==g.id || p.version!==g.version) throw new Error('Bài hoặc phiên bản không khớp lượt làm.');
    const answers=answers_(p.answers,g);
    if(a.gardenAnswers && answers.some(function(v,i){return a.gardenAnswers[i]!==v;})) throw new Error('Đáp án phải khớp các câu đã chăm sóc trong khu vườn.');
    const duplicate=!!a.finishedAt;
    if (duplicate && JSON.stringify(answers)!==JSON.stringify(a.answers)) throw new Error('Lượt này đã chốt câu trả lời. Hãy gửi lại đúng bài đã nộp.');
    if (!duplicate) {
      if (Date.now()-a.startedAt>24*3600000) throw new Error('Lượt làm quá 24 giờ. Hãy bắt đầu lượt mới.');
      if (!Number.isInteger(p.elapsedSeconds) || p.elapsedSeconds<0 || p.elapsedSeconds>86400) throw new Error('Thời lượng trình duyệt không hợp lệ.');
      a.answers=answers; a.finishedAt=Date.now();
      a.duration=Math.max(0,Math.round((a.finishedAt-a.startedAt)/1000));
      a.clientDuration=p.elapsedSeconds;
      a.timingValid=a.duration>=5 && a.duration<=3600 && Math.abs(a.duration-a.clientDuration)<=Math.max(15,a.duration*0.2);
      // Đếm lượt đã chốt, gồm lượt đang chờ hoàn tất ghi hai trang.
      a.ordinal=1+rows_(sheets.journal).filter(function(r){
        const other=JSON.parse(r[2]); return other.finishedAt && other.meta.identity===a.meta.identity && other.meta.round===a.meta.round && other.game.id===g.id;
      }).length;
      a.mode=a.meta.requestedMode==='tu_dong' ? (a.ordinal===1 ? 'luot_dau':'luyen_tap') : a.meta.requestedMode;
      sheets.journal.getRange(found.row,3,1,2).setValues([[JSON.stringify(a),'PENDING']]);
      SpreadsheetApp.flush();
    }
    const r=result_(a,p.attemptId,duplicate), m=a.meta;
    const answerText=a.answers.map(function(v,i){return 'Câu '+(i+1)+': '+String.fromCharCode(65+v);}).join(' | ');
    const resultRow=[new Date(a.finishedAt),p.attemptId,m.studentId,m.studentClass,g.id,g.version,g.lesson,r.correctCount,r.total,r.score,answerText].map(safeCell_);
    const infoRow=[p.attemptId,m.schoolCode,m.schoolName,m.studentClass,m.studentCode,m.round,a.duration,a.mode,new Date(a.startedAt),a.clientDuration,a.timingValid,m.identity,a.ordinal,m.displayName].map(safeCell_);
    // Thử lại sẽ bổ sung trang còn thiếu, giữ nguyên thời gian và câu trả lời.
    ensureRow_(sheets.result,p.attemptId,2,resultRow);
    ensureRow_(sheets.info,p.attemptId,1,infoRow);
    SpreadsheetApp.flush();
    ensureRow_(sheets.result,p.attemptId,2,resultRow);
    ensureRow_(sheets.info,p.attemptId,1,infoRow);
    sheets.journal.getRange(found.row,4).setValue('DONE');
    SpreadsheetApp.flush();
    // Báo cáo phụ không làm mất xác nhận lưu kết quả nếu cập nhật báo cáo gặp lỗi.
    try {
      const view=spreadsheet_().getSheetByName(reportName_(g.id));
      if (view && reportOwned_(view)) refreshReport_(view,g.id,reportRecords_(sheets));
    } catch (error) { console.error('Cập nhật trang bài: '+error.message); }
    return r;
  });
}
function rankCompare_(a,b) {
  if (a.score!==b.score) return b.score-a.score;
  const x=a.timingValid ? a.duration : Infinity, y=b.timingValid ? b.duration : Infinity;
  return x===y ? 0 : (x<y ? -1:1);
}
// Các hàm có dấu _ ở cuối chỉ chạy tại máy chủ.
function rankingInfo_(sheets) {
  const infoIds=new Set(rows_(sheets.info).map(function(r){return r[0];}));
  return rows_(sheets.journal).filter(function(r){return r[3]==='DONE' && infoIds.has(r[0]);}).map(function(r){
    const a=JSON.parse(r[2]), n=a.meta;
    return [r[0],n.schoolCode,n.schoolName,n.studentClass,n.studentCode,n.round,a.duration,a.mode,a.startedAt,a.clientDuration,a.timingValid,n.identity,a.ordinal,n.displayName];
  });
}
function ranking_(sheets,p,schoolKey,schoolName,teacher) {
  if (!Object.prototype.hasOwnProperty.call(GAMES,p.gameId)) throw new Error('Bài chưa có nội dung.');
  const mode=p.mode || 'all';
  if (!['all','luot_dau','luyen_tap','thi_dua'].includes(mode)) throw new Error('Bộ lọc chế độ không hợp lệ.');
  const cls=p.studentClass ? class_(p.studentClass):'';
  const round=text_(p.round,'đợt triển khai',80,false);
  const infos=rankingInfo_(sheets).filter(function(r){return schoolKey_(r[1],r[2])===schoolKey;});
  const rounds=Array.from(new Set(infos.map(function(r){return r[5];}))).sort();
  if (!teacher && !rounds.includes(round)) throw new Error('Đợt này chưa có dữ liệu tại trường/phân hiệu của bạn.');
  if(teacher){const cfg=config_();cfg.rounds.forEach(r=>{if(r.schools.some(s=>s.code===schoolKey)&&!rounds.includes(r.id))rounds.push(r.id);});if(!rounds.includes(cfg.activeRound))rounds.push(cfg.activeRound);}
  const classes=Array.from(new Set(infos.filter(function(r){return r[5]===round;}).map(function(r){return r[3];}))).sort();
  const results={}; rows_(sheets.result).forEach(function(r){results[r[1]]=r;});
  const best={}; let attempts=0, fallback=false;
  infos.forEach(function(i){
    const r=results[i[0]];
    if (!r || r[4]!==p.gameId || r[5]!==GAMES[p.gameId].version || i[5]!==round || (cls && i[3]!==cls) || (mode!=='all' && i[7]!==mode)) return;
    attempts++; if (!i[4]) fallback=true;
    const item={displayName:i[13],studentClass:i[3],score:Number(r[9]),duration:Number(i[6]),timingValid:i[10]===true};
    if (!best[i[11]] || rankCompare_(item,best[i[11]])<0) best[i[11]]=item;
  });
  const list=Object.keys(best).map(function(k){return best[k];}).sort(rankCompare_);
  let rank=0; list.forEach(function(x,i){if (i===0 || rankCompare_(list[i-1],x)!==0) rank=i+1; x.rank=rank; if (!x.timingValid) x.duration=null;});
  return {schoolKey:schoolKey,schoolName:schoolName,rounds:rounds,classes:classes,
    attempts:attempts,groups:list.length,hasNameFallback:fallback,rows:teacher ? list:list.slice(0,100),version:GAMES[p.gameId].version};
}
function getLeaderboard(p) {
  return locked_(function(){
    const sheets=sheets_(), found=readAttempt_(sheets.journal,p);
    if (found.status!=='DONE') throw new Error('Cần lưu bài thành công trước khi xem xếp hạng.');
    const m=found.data.meta, schoolKey=schoolKey_(m.schoolCode,m.schoolName);
    if (p.schoolKey!==schoolKey) throw new Error('Chỉ xem xếp hạng trường/phân hiệu của lượt làm này.');
    return ranking_(sheets,p,schoolKey,m.schoolName,false);
  });
}
// Đặt MAT_KHAU_GIAO_VIEN trong Cài đặt dự án → Thuộc tính tập lệnh.
// Mật khẩu không được đưa vào HTML, đường dẫn hoặc bảng tính.
function teacherPasswordHash_() {
  const password=PropertiesService.getScriptProperties().getProperty('MAT_KHAU_GIAO_VIEN');
  if (!password || password.length<10 || password.length>200) throw new Error('Giáo viên cần đặt thuộc tính MAT_KHAU_GIAO_VIEN, từ 10 đến 200 ký tự, trong Cài đặt dự án.');
  return hash_(password);
}
// Phiên giáo viên: token ngẫu nhiên, chỉ lưu bản băm ở Script Properties; tối đa 7 ngày.
const TEACHER_SESSION_PREFIX='CM_TEACHER7:';
const TEACHER_MAX_SESSIONS=32;
function requireTeacher_(p) {
  if (!p || typeof p.teacherToken!=='string' || !/^[a-f0-9-]{72}$/i.test(p.teacherToken)) throw new Error('Phiên giáo viên hết hạn. Hãy đăng nhập lại.');
  const props=PropertiesService.getScriptProperties(),key=TEACHER_SESSION_PREFIX+hash_(p.teacherToken);
  const raw=props.getProperty(key);
  if(!raw)throw new Error('Phiên giáo viên hết hạn. Hãy đăng nhập lại.');
  let auth;
  try{auth=JSON.parse(raw);}catch(e){props.deleteProperty(key);throw new Error('Phiên giáo viên hết hạn. Hãy đăng nhập lại.');}
  if(!auth||!Number.isFinite(auth.expiresAt)||Date.now()>=auth.expiresAt||auth.passwordHash!==teacherPasswordHash_()){
    props.deleteProperty(key);throw new Error('Phiên giáo viên hết hạn. Hãy đăng nhập lại.');
  }
  return auth;
}
function teacherLogin(p) {
  if(!p||typeof p.password!=='string'||p.password.length>200)throw new Error('Mật khẩu không hợp lệ.');
  return locked_(function(){
    const expected=teacherPasswordHash_(),props=PropertiesService.getScriptProperties();
    const now=Date.now(),attempts=JSON.parse(props.getProperty('CM_TEACHER_LOGIN_LIMIT')||'{"count":0,"until":0}');
    if(attempts.until>now&&attempts.count>=20)throw new Error('Có nhiều lần đăng nhập sai. Hãy chờ một phút rồi thử lại.');
    if(hash_(p.password)!==expected){
      const count=attempts.until>now?attempts.count+1:1;
      props.setProperty('CM_TEACHER_LOGIN_LIMIT',JSON.stringify({count,until:attempts.until>now?attempts.until:now+60000}));
      throw new Error('Mật khẩu giáo viên chưa đúng.');
    }
    props.deleteProperty('CM_TEACHER_LOGIN_LIMIT');
    const existing=props.getProperties(),sessions=[];
    Object.keys(existing).filter(k=>k.startsWith(TEACHER_SESSION_PREFIX)).forEach(k=>{
      try{const a=JSON.parse(existing[k]);if(a.expiresAt>now&&a.passwordHash===expected)sessions.push({k,expiresAt:a.expiresAt});else props.deleteProperty(k);}
      catch(e){props.deleteProperty(k);}
    });
    sessions.sort((a,b)=>a.expiresAt-b.expiresAt);
    while(sessions.length>=TEACHER_MAX_SESSIONS)props.deleteProperty(sessions.shift().k);
    const remember=p.remember===true,token=Utilities.getUuid()+Utilities.getUuid(),expiresAt=now+(remember?7*24*3600000:7200000);
    props.setProperty(TEACHER_SESSION_PREFIX+hash_(token),JSON.stringify({passwordHash:expected,expiresAt}));
    return {teacherToken:token,expiresAt,remember};
  });
}
function teacherLogout(p) {
  if(p&&typeof p.teacherToken==='string'&&/^[a-f0-9-]{72}$/i.test(p.teacherToken)){
    PropertiesService.getScriptProperties().deleteProperty(TEACHER_SESSION_PREFIX+hash_(p.teacherToken));
  }
  return {success:true};
}
function teacherLogoutAll(p){
  requireTeacher_(p);
  return locked_(function(){
    const props=PropertiesService.getScriptProperties();
    Object.keys(props.getProperties()).filter(k=>k.startsWith(TEACHER_SESSION_PREFIX)).forEach(k=>props.deleteProperty(k));
    return {success:true};
  });
}

function teacherFilters_(sheets) {
  const cfg=config_(),schools=[],seen=new Set(),scopes={};
  // Đợt đang hoạt động ưu tiên tên mới; dữ liệu và lớp lịch sử vẫn đọc được.
  const ordered=cfg.rounds.slice().sort((a,b)=>Number(b.id===cfg.activeRound)-Number(a.id===cfg.activeRound));
  ordered.forEach(r=>r.schools.forEach(s=>{
    if(!seen.has(s.code)){schools.push({key:s.code,name:s.name,classes:[]});seen.add(s.code);}
    scopes[JSON.stringify([s.code,r.id])]={schoolKey:s.code,round:r.id,classes:s.classes.slice()};
  }));
  rankingInfo_(sheets).forEach(function(i){
    const key=schoolKey_(i[1],i[2]);
    if (!seen.has(key)){schools.push({key:key,name:i[2],classes:[]});seen.add(key);}
    const scopeKey=JSON.stringify([key,i[5]]);
    if (!scopes[scopeKey]) scopes[scopeKey]={schoolKey:key,round:i[5],classes:[]};
    if (!scopes[scopeKey].classes.includes(i[3])) scopes[scopeKey].classes.push(i[3]);
  });
  return {schools:schools,scopes:Object.keys(scopes).map(function(k){return scopes[k];}),round:cfg.activeRound};
}
function getTeacherFilters(p) {
  requireTeacher_(p);
  return locked_(function(){return teacherFilters_(sheets_());});
}
function getTeacherLeaderboard(p) {
  requireTeacher_(p);
  return locked_(function(){
    const sheets=sheets_(), filters=teacherFilters_(sheets);
    const school=filters.schools.find(function(s){return s.key===p.schoolKey;});
    if (!school) throw new Error('Trường/phân hiệu chưa có trong danh sách.');
    const result=ranking_(sheets,p,school.key,school.name,true);
    result.filters=filters;
    return result;
  });
}


// TRANG XEM THEO BÀI: chỉ đọc dữ liệu gốc, không chuyển hoặc xóa lượt làm.
const REPORT_MARKER = 'CM_REPORT_v1.2';
const REPORT_ALL = 'Tất cả';
const REPORT_MODES = {'Lượt đầu':'luot_dau','Luyện tập':'luyen_tap','Thi đua':'thi_dua'};
function reportName_(gameId) {return 'Bài '+gameId.slice(-2);}
function reportOwned_(sh) {return sh.getRange(1,13).getValue()===REPORT_MARKER;}
function reportRecords_(sheets) {
  const results=new Map(rows_(sheets.result).map(function(r){return [r[1],r];}));
  const infos=new Set(rows_(sheets.info).map(function(r){return r[0];}));
  return rows_(sheets.journal).filter(function(r){return r[3]==='DONE' && results.has(r[0]) && infos.has(r[0]);}).map(function(r){
    const a=JSON.parse(r[2]), m=a.meta, result=results.get(r[0]);
    return {id:r[0],gameId:a.game.id,version:a.game.version,name:m.studentId,
      school:m.schoolCode+' · '+m.schoolName,cls:m.studentClass,round:m.round,mode:a.mode,
      score:Number(result[9]),correct:Number(result[7]),total:Number(result[8]),
      duration:a.duration,timingValid:a.timingValid,finishedAt:a.finishedAt};
  });
}
function reportChoices_(sh,row,col,values) {
  const cell=sh.getRange(row,col), old=cell.getValue();
  const choices=[REPORT_ALL].concat(Array.from(new Set(values)).sort());
  cell.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(choices,true).setAllowInvalid(false).build());
  cell.setValue(choices.includes(old) ? old : REPORT_ALL);
  return cell.getValue();
}
function refreshReport_(sh,gameId,records,cfg) {
  cfg=cfg||config_();
  if (!reportOwned_(sh)) throw new Error('Trang '+sh.getName()+' không thuộc bộ báo cáo.');
  const data=records.filter(function(r){return r.gameId===gameId;});
  const fixed=cfg.rounds.flatMap(r=>r.schools.map(s=>s.code+' · '+s.name));
  const school=reportChoices_(sh,4,2,fixed.concat(data.map(r=>r.school)));
  const scoped=data.filter(r=>school===REPORT_ALL || r.school===school);
  const configRounds=cfg.rounds.filter(r=>school===REPORT_ALL || r.schools.some(s=>s.code+' · '+s.name===school)).map(r=>r.id);
  const round=reportChoices_(sh,5,2,configRounds.concat(scoped.map(r=>r.round)));
  const setupClasses=cfg.rounds.filter(r=>round===REPORT_ALL || r.id===round).flatMap(r=>r.schools.filter(s=>school===REPORT_ALL||s.code+' · '+s.name===school).flatMap(s=>s.classes));
  const cls=reportChoices_(sh,4,8,setupClasses.concat(scoped.filter(r=>round===REPORT_ALL||r.round===round).map(r=>r.cls)));
  const mode=reportChoices_(sh,5,8,Object.keys(REPORT_MODES));
  const version=reportChoices_(sh,6,2,data.map(function(r){return r.version;}));
  const selected=scoped.filter(function(r){
    return (cls===REPORT_ALL || r.cls===cls) && (round===REPORT_ALL || r.round===round) &&
      (mode===REPORT_ALL || r.mode===REPORT_MODES[mode]) && (version===REPORT_ALL || r.version===version);
  }).sort(function(a,b){return b.finishedAt-a.finishedAt || a.id.localeCompare(b.id);});
  const needed=Math.max(20,selected.length+10);
  if (sh.getMaxRows()<needed) sh.insertRowsAfter(sh.getMaxRows(),needed-sh.getMaxRows());
  // Chỉ vùng kết quả của trang báo cáo được thay mới. Ba trang dữ liệu gốc giữ nguyên.
  const last=sh.getLastRow();
  if (last>=11) sh.getRange(11,1,last-10,11).clearContent();
  const modeLabel={luot_dau:'Lượt đầu',luyen_tap:'Luyện tập',thi_dua:'Thi đua'};
  const values=selected.map(function(r,i){return [i+1,r.name,r.school,r.cls,r.score,
    r.correct+'/'+r.total,r.timingValid ? r.duration/86400 : '',sheetSerial_(new Date(r.finishedAt),sh.getParent().getSpreadsheetTimeZone()),
    modeLabel[r.mode] || r.mode,r.round,r.version].map(safeCell_);});
  if (values.length) {
    sh.getRange(11,1,values.length,11).setValues(values).setWrap(true).setVerticalAlignment('middle');
    sh.getRange(11,5,values.length,1).setNumberFormat('0.0');
    sh.getRange(11,7,values.length,1).setNumberFormat('[m]:ss');
    sh.getRange(11,8,values.length,1).setNumberFormat('dd/MM/yyyy HH:mm:ss');
  }
  sh.getRange(8,1).setValue('Số lượt: '+selected.length);
  const average=selected.length ? (selected.reduce(function(n,r){return n+r.score;},0)/selected.length).toFixed(2) : '—';
  sh.getRange(8,5).setValue('Điểm TB: '+average);
  sh.getRange(9,1).setValue(selected.length ? 'Tất cả lượt đã lưu đầy đủ; mới nhất ở trên. Thời lượng trống: chưa hợp lí.' : 'Chưa có kết quả phù hợp bộ lọc.');
  sh.getRange(6,8).setValue(sheetSerial_(new Date(),sh.getParent().getSpreadsheetTimeZone())).setNumberFormat('dd/MM/yyyy HH:mm:ss');
}
function prepareReport_(ss,n) {
  const id='bai_'+('0'+n).slice(-2), name=reportName_(id);
  let sh=ss.getSheetByName(name); if (!sh) sh=ss.insertSheet(name);
  if (sh.getMaxColumns()<13) sh.insertColumnsAfter(sh.getMaxColumns(),13-sh.getMaxColumns());
  if (sh.getMaxRows()<20) sh.insertRowsAfter(sh.getMaxRows(),20-sh.getMaxRows());
  sh.getRange(1,13).setValue(REPORT_MARKER);
  [[1,1,1,11],[2,1,1,11],[3,1,1,11],[4,2,1,5],[4,8,1,4],[5,2,1,5],
    [5,8,1,4],[6,2,1,5],[6,8,1,4],[8,1,1,4],[8,5,1,3],[9,1,1,11]].forEach(function(a){
      const range=sh.getRange.apply(sh,a); range.breakApart(); range.merge();
    });
  sh.getRange(1,1).setValue(name+' · KẾT QUẢ TRÒ CHƠI').setFontSize(18).setFontWeight('bold');
  sh.getRange(1,1,1,11).setBackground('#ef8a23').setFontColor('#ffffff');
  sh.getRange(2,1).setValue(GAMES[id] ? GAMES[id].lesson : 'Chưa có nội dung trò chơi được duyệt.');
  sh.getRange(3,1).setValue('Chọn các ô màu xanh để xem kết quả · © Cô Mến-KHTN');
  [[4,1,'Trường'],[4,7,'Lớp'],[5,1,'Đợt'],[5,7,'Chế độ'],[6,1,'Phiên bản'],[6,7,'Cập nhật']].forEach(function(a){sh.getRange(a[0],a[1]).setValue(a[2]).setFontWeight('bold');});
  [[4,2,1,5],[4,8,1,4],[5,2,1,5],[5,8,1,4],[6,2,1,5]].forEach(function(a){sh.getRange.apply(sh,a).setBackground('#dcf3e7');});
  sh.getRange(10,1,1,11).setValues([['STT','Họ và tên','Trường/phân hiệu','Lớp','Điểm','Câu đúng','Thời lượng','Ngày nộp','Chế độ','Đợt','Phiên bản']])
    .setBackground('#24754f').setFontColor('#ffffff').setFontWeight('bold');
  sh.getRange(1,1,10,11).setWrap(true).setVerticalAlignment('middle');
  sh.setColumnWidths(1,11,110); sh.setColumnWidth(1,65); sh.setColumnWidth(2,220);
  sh.setColumnWidth(3,330); sh.setColumnWidth(8,170); sh.setColumnWidth(10,175);
  sh.setRowHeight(1,38); sh.setFrozenRows(10); sh.setTabColor('#24754f'); sh.hideColumns(13);
  return {sheet:sh,id:id};
}

// Chạy một lần trong trình soạn thảo. Giữ toàn bộ dữ liệu gốc của hệ thống cũ.
function khoiTaoBaiDocLap_() {
  return locked_(function(){
    const ss=spreadsheet_(), name=reportName_(DEFAULT_GAME), old=ss.getSheetByName(name);
    if(old && old.getLastRow()>0 && (old.getMaxColumns()<13 || !reportOwned_(old)))
      throw new Error('Trang '+name+' có dữ liệu riêng. Đổi tên trang đó rồi chạy lại; không xóa dữ liệu.');
    const raw=sheets_();
    const copied=copyLegacy_(ss,raw);
    const v=prepareReport_(ss,Number(DEFAULT_GAME.slice(-2)));
    refreshReport_(v.sheet,DEFAULT_GAME,reportRecords_(raw));
    // Mỗi dự án chỉ quản lý trình kích hoạt của chính dự án đó.

    [raw.result,raw.info,raw.journal].forEach(function(sh){
      sh.getRange(1,1,1,sh.getLastColumn()).setFontWeight('bold').setBackground('#dcf3e7').setWrap(true);
      sh.setFrozenRows(1);sh.setColumnWidths(1,sh.getLastColumn(),160);
    });
    raw.result.setColumnWidth(7,340);raw.result.setColumnWidth(11,420);
    SpreadsheetApp.flush();ss.setActiveSheet(v.sheet);
    [raw.result,raw.info,raw.journal].forEach(function(sh){sh.hideSheet();});
    return 'Đã khởi tạo '+name+' độc lập; sao chép '+copied+' lượt cũ. Bản gốc được giữ nguyên.';
  });
}
function khoiTaoCacTrangBai_() {return khoiTaoBaiDocLap_();}
function capNhatCacTrangBai_() {
  return locked_(function(){
    const ss=spreadsheet_(), sh=ss.getSheetByName(reportName_(DEFAULT_GAME));
    if(!sh || !reportOwned_(sh)) throw new Error('Hãy chạy khoiTaoBaiDocLap_ trước.');
    refreshReport_(sh,DEFAULT_GAME,reportRecords_(sheets_()));SpreadsheetApp.flush();
    return 'Đã cập nhật '+sh.getName()+'.';
  });
}
function capNhatKhiDoiBoLoc_(e) {
  if(!e || !e.range || !e.source || e.source.getId()!==SPREADSHEET_ID)return;
  const sh=e.range.getSheet();
  if(sh.getName()!==reportName_(DEFAULT_GAME) || !reportOwned_(sh))return;
  const r=e.range.getRow(),c=e.range.getColumn(),endR=r+e.range.getNumRows()-1,endC=c+e.range.getNumColumns()-1;
  if(![[4,2],[4,8],[5,2],[5,8],[6,2]].some(function(a){return r<=a[0] && endR>=a[0] && c<=a[1] && endC>=a[1];}))return;
  locked_(function(){refreshReport_(sh,DEFAULT_GAME,reportRecords_(sheets_()));SpreadsheetApp.flush();});
}
function copyLegacy_(ss,target) {
  const source={result:ss.getSheetByName('KetQua'),info:ss.getSheetByName('ThongTinLuotChoi'),journal:ss.getSheetByName('LuotChoi')};
  if(!source.result && !source.info && !source.journal)return 0;
  if(!source.result || !source.info || !source.journal)
    throw new Error('Hệ thống cũ thiếu trang dữ liệu. Giữ nguyên các trang và kiểm tra trước khi sao chép.');
  [[source.result,RESULT_HEADERS],[source.info,INFO_HEADERS],[source.journal,JOURNAL_HEADERS]].forEach(function(pair){
    const header=pair[0].getRange(1,1,1,pair[1].length).getValues()[0];
    if(!pair[1].every(function(x,i){return header[i]===x;}))
      throw new Error('Tiêu đề dữ liệu cũ không khớp. Chưa sửa dữ liệu gốc.');
  });
  const results=new Map(rows_(source.result).map(function(r){return [r[1],r];}));
  const infos=new Map(rows_(source.info).map(function(r){return [r[0],r];}));
  let copied=0;
  rows_(source.journal).forEach(function(row){
    const a=JSON.parse(row[2]);
    if(a.game.id!==DEFAULT_GAME || rowIndex_(target.journal,row[0]))return;
    const result=results.get(row[0]),info=infos.get(row[0]);
    if(row[3]==='DONE' && (!result || !info))
      throw new Error('Lượt cũ '+row[0]+' báo DONE nhưng thiếu dữ liệu; cần kiểm tra, không xóa bản gốc.');
    // Dữ liệu chữ lấy từ nhật ký để giữ đúng tên, trường và lớp, chống nhập công thức.
    if(result){
      const m=a.meta,g=a.game;
      ensureRow_(target.result,row[0],2,[new Date(a.finishedAt),row[0],m.studentId,m.studentClass,g.id,g.version,g.lesson,
        Number(result[7]),Number(result[8]),Number(result[9]),a.answers.map(function(v,i){return 'Câu '+(i+1)+': '+String.fromCharCode(65+v);}).join(' | ')].map(safeCell_));
    }
    if(info){
      const m=a.meta;
      ensureRow_(target.info,row[0],1,[row[0],m.schoolCode,m.schoolName,m.studentClass,m.studentCode,m.round,a.duration,a.mode,
        new Date(a.startedAt),a.clientDuration,a.timingValid,m.identity,a.ordinal,m.displayName].map(safeCell_));
    }
    SpreadsheetApp.flush();
    ensureRow_(target.journal,row[0],1,row.map(safeCell_));
    SpreadsheetApp.flush();copied++;
  });
  return copied;
}

// Cấu hình chung: chỉ dự án Bài 01 được ghi; các bài khác đọc cùng bảng tính.
// Một ô JSON ghi nguyên khối, tránh trạng thái nửa chừng. Không thay đổi các bảng kết quả.
const CONFIG_TAB = 'CAU_HINH';
const CONFIG_MARKER = 'CM_KHTN_SHARED_CONFIG_V1';
const CONFIG_WRITER = DEFAULT_GAME === 'bai_01';
const OTHER_SCHOOL = {code:'OTHER',name:'Trường khác – tự nhập tên trường',classes:[]};
function defaultConfig_(){
  return {revision:'legacy',activeRound:LEGACY_ROUND,rounds:[{id:LEGACY_ROUND,schools:LEGACY_SCHOOLS.filter(s=>s.code!=='OTHER').map(s=>({code:s.code,name:s.name,classes:s.classes.slice(),enabled:true}))}]};
}
function validateConfig_(input){
  if(!input || !Array.isArray(input.rounds)||!input.rounds.length||input.rounds.length>80)throw new Error('Cần từ 1 đến 80 đợt triển khai.');
  const ids=new Set();
  const rounds=input.rounds.map(r=>{
    const id=text_(r.id,'mã đợt',80,false);
    const match=id.match(/^(\d{4})_(\d{4})_DOT_([1-9]\d{0,2})$/);
    if(!match||Number(match[2])!==Number(match[1])+1)throw new Error('Mã đợt phải có dạng 2026_2027_DOT_1, hai năm liên tiếp.');
    if(ids.has(id))throw new Error('Trùng mã đợt: '+id);ids.add(id);
    if(!Array.isArray(r.schools)||r.schools.length>150)throw new Error('Danh sách trường không hợp lệ.');
    const codes=new Set(),names=new Set();
    const schools=r.schools.map(s=>{
      const code=text_(s.code,'mã trường',60,false);
      if(!/^(?:[ABC]|S_[a-f0-9]{24})$/.test(code)||codes.has(code))throw new Error('Mã trường không hợp lệ hoặc trùng.');
      codes.add(code);
      const name=text_(s.name,'tên trường',160,false),key=name.toLocaleLowerCase('vi');
      if(/^[=+\-@']/.test(name)||names.has(key))throw new Error('Tên trường trùng hoặc không hợp lệ: '+name);names.add(key);
      if(!Array.isArray(s.classes)||s.classes.length>150)throw new Error('Danh sách lớp không hợp lệ.');
      const classes=s.classes.map(c=>class_(c));
      if(new Set(classes).size!==classes.length||classes.some(c=>['OTHER','CUSTOM','LỚPKHÁC','TẤTCẢ'].includes(c)||/^[=+\-@']/.test(c)))throw new Error('Lớp bị trùng hoặc không hợp lệ tại '+name);
      if(s.enabled!==true && s.enabled!==false)throw new Error('Trạng thái trường không hợp lệ.');
      if(s.enabled && !classes.length)throw new Error('Trường đang dùng cần ít nhất một lớp: '+name);
      return {code,name,classes,enabled:s.enabled};
    });
    return {id,schools};
  });
  const activeRound=text_(input.activeRound,'đợt đang dùng',80,false);
  if(!ids.has(activeRound)||!rounds.find(r=>r.id===activeRound).schools.some(s=>s.enabled))throw new Error('Đợt đang dùng cần ít nhất một trường hoạt động.');
  return {revision:typeof input.revision==='string'?input.revision:'',activeRound,rounds};
}
function config_(){
  const sh=spreadsheet_().getSheetByName(CONFIG_TAB);
  if(!sh){
    if(PropertiesService.getScriptProperties().getProperty('CM_CONFIG_INSTALLED')==='yes')throw new Error('Không tìm thấy CAU_HINH đã cài đặt. Hãy khôi phục trang tính; không tự quay về cấu hình cũ.');
    return defaultConfig_();
  }
  if(sh.getRange('A1').getValue()!==CONFIG_MARKER)throw new Error('Trang CAU_HINH không thuộc hệ thống. Không ghi đè; hãy liên hệ quản trị.');
  const raw=sh.getRange('A2').getValue();
  if(typeof raw!=='string'||!raw)throw new Error('CAU_HINH chưa có dữ liệu hợp lệ. Không dùng cấu hình mặc định thay thế.');
  return validateConfig_(JSON.parse(raw));
}
function activeSchools_(cfg){
  return cfg.rounds.find(r=>r.id===cfg.activeRound).schools.filter(s=>s.enabled).map(s=>({code:s.code,name:s.name,classes:s.classes})).concat([OTHER_SCHOOL]);
}
function configScope_(cfg,round,code){
  const r=cfg.rounds.find(x=>x.id===round);
  return r?r.schools.filter(s=>!code||s.code===code):[];
}
function configWrite_(next){
  const ss=spreadsheet_(),raw=JSON.stringify(next);
  if(raw.length>45000)throw new Error('Cấu hình vượt giới hạn 45.000 ký tự. Hãy liên hệ quản trị để mở rộng.');
  let sh=ss.getSheetByName(CONFIG_TAB);
  if(!sh){
    sh=ss.insertSheet(CONFIG_TAB);
    sh.getRange('A1:A2').setValues([[CONFIG_MARKER],[raw]]);
    sh.getRange('A3').setValue('Cấu hình dùng chung. Chỉ sửa qua trang giáo viên Bài 01; không sửa ô A1/A2.');
    sh.setColumnWidth(1,450);sh.setRowHeight(2,26);sh.setFrozenRows(1);
    sh.getRange('A1').setFontWeight('bold').setBackground('#dcf3e7');
  }else{
    if(sh.getRange('A1').getValue()!==CONFIG_MARKER)throw new Error('CAU_HINH không thuộc hệ thống.');
    sh.getRange('A2').setValue(raw);
  }
  SpreadsheetApp.flush();
}
function getSharedConfig(p){
  requireTeacher_(p);return {config:config_(),canWrite:CONFIG_WRITER};
}
function saveSharedConfig(p){
  requireTeacher_(p);
  if(!CONFIG_WRITER)throw new Error('Chỉ quản trị tại Bài 01 để tránh ghi đồng thời giữa các dự án.');
  return locked_(function(){
    const old=config_();
    if(p.expectedRevision!==old.revision)throw new Error('Cấu hình đã thay đổi. Tải lại trước khi lưu.');
    const next=validateConfig_(p.config);
    // Không xóa đợt hoặc trường đã tạo. Ngừng sử dụng thay vì xóa.
    old.rounds.forEach(r=>{
      const n=next.rounds.find(x=>x.id===r.id);
      if(!n||r.schools.some(s=>!n.schools.some(t=>t.code===s.code)))throw new Error('Không xóa đợt hoặc trường đã tạo; hãy ngừng sử dụng.');
    });
    next.revision=Utilities.getUuid();
    configWrite_(next);
    let warning='';
    try{refreshOwnConfigReport_(next);}catch(e){warning='Đã lưu cấu hình; báo cáo sẽ cập nhật lại: '+e.message;}
    return {config:next,canWrite:true,warning};
  });
}
function refreshOwnConfigReport_(cfg){
  const sh=spreadsheet_().getSheetByName(reportName_(DEFAULT_GAME));
  if(sh && reportOwned_(sh))refreshReport_(sh,DEFAULT_GAME,reportRecords_(sheets_()),cfg);
  PropertiesService.getScriptProperties().setProperty('CM_CONFIG_REPORT_REV_01',cfg.revision);
}
// Chạy một lần từ trình soạn thảo Apps Script của từng bài (không gọi qua web).
function caiDatCauHinhChung_(){
  return locked_(function(){
    const cfg=config_();
    if(CONFIG_WRITER && !spreadsheet_().getSheetByName(CONFIG_TAB))configWrite_(cfg);
    if(!spreadsheet_().getSheetByName(CONFIG_TAB))throw new Error('Hãy cài đặt cấu hình chung tại Bài 01 trước.');
    PropertiesService.getScriptProperties().setProperty('CM_CONFIG_INSTALLED','yes');
    refreshOwnConfigReport_(cfg);

    return 'Đã thiết lập đồng bộ cấu hình cho '+DEFAULT_GAME+'. Không xóa dữ liệu.';
  });
}
function dongBoCauHinhDinhKy_(){
  return locked_(function(){
    const cfg=config_();
    if(PropertiesService.getScriptProperties().getProperty('CM_CONFIG_REPORT_REV_01')!==cfg.revision)refreshOwnConfigReport_(cfg);
  });
}

// TRUNG TÂM QUẢN TRỊ — đọc dữ liệu, tuyệt đối không tạo hoặc thay đổi bảng của bài khác.
const CENTRAL_COUNT=17;
function centralGameId_(n){return 'bai_'+('0'+n).slice(-2);}
function centralSheetSet_(ss,n){
  const suffix=('0'+n).slice(-2);
  return {result:ss.getSheetByName('KetQua_Bai'+suffix),info:(ss.getSheetByName('ThongTin_Bai'+suffix)&&ss.getSheetByName('ThongTinLuotChoi_Bai'+suffix))?null:(ss.getSheetByName('ThongTin_Bai'+suffix)||ss.getSheetByName('ThongTinLuotChoi_Bai'+suffix)),journal:ss.getSheetByName('NhatKy_Bai'+suffix)};
}
function centralLegacySet_(ss){return {result:ss.getSheetByName('KetQua'),info:ss.getSheetByName('ThongTinLuotChoi'),journal:ss.getSheetByName('LuotChoi')};}
function centralComplete_(s){return !!(s.result&&s.info&&s.journal);}
function centralValid_(s){
  if(!centralComplete_(s))return false;
  return [[s.result,RESULT_HEADERS],[s.info,INFO_HEADERS],[s.journal,JOURNAL_HEADERS]].every(pair=>{
    if(pair[0].getLastColumn()<pair[1].length)return false;
    const h=pair[0].getRange(1,1,1,pair[1].length).getValues()[0];
    return pair[1].every((v,i)=>v===h[i]);
  });
}
function getCentralCatalog(p){
  requireTeacher_(p);
  const ss=spreadsheet_(), legacy=centralComplete_(centralLegacySet_(ss)),games=[];
  for(let i=1;i<=CENTRAL_COUNT;i++){
    const id=centralGameId_(i), report=ss.getSheetByName(reportName_(id)), raw=centralComplete_(centralSheetSet_(ss,i));
    let title='Bài '+('0'+i).slice(-2);
    if(report && report.getMaxColumns()>=13 && reportOwned_(report)){
      const t=String(report.getRange(2,1).getDisplayValue()||'').trim();if(t)title=t;
    }
    games.push({id,title,source:raw?'Có bộ bảng riêng':legacy?'Có thể đọc dữ liệu cũ':'Cần kiểm tra nguồn',reportUrl:report?ss.getUrl()+'#gid='+report.getSheetId():''});
  }
  return {games,activeRound:config_().activeRound};
}
function centralRead_(s,gameId){
  const results=new Map(rows_(s.result).filter(r=>r[4]===gameId).map(r=>[String(r[1]),r]));
  const infoIds=new Set(rows_(s.info).map(r=>String(r[0])));
  const found=new Map(), warning={bad:0,missing:0};let hasGame=results.size>0;
  for(const j of rows_(s.journal)){
    let a;
    try{a=JSON.parse(j[2]);}catch(e){warning.bad++;continue;}
    if(!a||!a.game||a.game.id!==gameId)continue;
    hasGame=true;if(j[3]!=='DONE')continue;
    const id=String(j[0]),r=results.get(id),m=a.meta;
    if(!id||!r||!infoIds.has(id)){warning.missing++;continue;}
    if(!m||typeof m.schoolCode!=='string'||typeof m.schoolName!=='string'||typeof m.studentId!=='string'||typeof m.studentClass!=='string'||typeof m.round!=='string'||!a.game.version||!Number.isFinite(Number(a.finishedAt))||Number(a.finishedAt)<=0||r[9]===''||r[9]===null||!Number.isFinite(Number(r[9]))||Number(r[9])<0||Number(r[9])>10||String(r[5])!==String(a.game.version)){warning.bad++;continue;}
    const key=schoolKey_(m.schoolCode,m.schoolName),code=typeof m.studentCode==='string'?m.studentCode:'';
    const duration=Number(a.duration),timingValid=a.timingValid===true&&Number.isFinite(duration)&&duration>=0;
    const record={id,schoolKey:key,schoolName:m.schoolName,cls:m.studentClass,round:m.round,version:String(a.game.version),mode:String(a.mode||''),name:m.studentId,displayName:typeof m.displayName==='string'&&m.displayName?m.displayName:display_({studentId:m.studentId,studentCode:code}),studentCode:code,
      score:Number(r[9]),correct:Number.isFinite(Number(r[7]))?Number(r[7]):null,total:Number.isFinite(Number(r[8]))?Number(r[8]):null,duration:timingValid?duration:null,timingValid,finishedAt:Number(a.finishedAt),
      identity:JSON.stringify([key,m.studentClass,code?'code:'+code:'name:'+m.studentId.toLocaleLowerCase('vi')])};
    if(found.has(id)){warning.bad++;continue;}found.set(id,record);
  }
  return {found,warning,hasGame};
}
function centralLoad_(ss,n){
  const gameId=centralGameId_(n),own=centralSheetSet_(ss,n),legacy=centralLegacySet_(ss),sources=[],warnings=[],merged=new Map();
  // Dữ liệu cũ có thể đã được sao chép vào bảng riêng. Gộp theo mã lượt, ưu tiên bảng riêng.
  for(const [name,set] of [['Bảng riêng',own],['Bảng cũ',legacy]]){
    const any=!!(set.result||set.info||set.journal);
    if(!any)continue;
    if(!centralValid_(set)){warnings.push(name+' thiếu bảng hoặc tiêu đề không khớp; không đọc nguồn này.');continue;}
    const data=centralRead_(set,gameId);
    if(name==='Bảng cũ'&&!data.hasGame){if(!sources.length)warnings.push('Không tìm thấy lượt nào xác nhận bài này trong bộ bảng cũ.');continue;}
    sources.push(name);
    if(data.warning.bad||data.warning.missing)warnings.push(name+': bỏ qua '+data.warning.bad+' dòng không hợp lệ và '+data.warning.missing+' lượt chưa đủ 3 bảng.');
    let conflicts=0;
    for(const [id,r] of data.found){
      if(!merged.has(id))merged.set(id,r);
      else{const a=merged.get(id);if(a.score!==r.score||a.round!==r.round||a.version!==r.version||a.name!==r.name||a.cls!==r.cls||a.schoolKey!==r.schoolKey)conflicts++;}
    }
    if(conflicts)warnings.push(name+': '+conflicts+' mã lượt có nội dung khác nhau; ưu tiên bảng riêng, cần đối chiếu.');
  }
  return {records:Array.from(merged.values()),sources,warnings};
}
function centralUnique_(a){return Array.from(new Set(a)).sort((a,b)=>String(a).localeCompare(String(b),'vi'));}
function centralData_(loaded,cfg,p){
  const all=loaded.records, schoolMap=new Map();
  const ordered=cfg.rounds.slice().sort((a,b)=>Number(b.id===cfg.activeRound)-Number(a.id===cfg.activeRound));
  ordered.forEach(r=>r.schools.forEach(s=>{if(!schoolMap.has(s.code))schoolMap.set(s.code,s.name);}));
  all.forEach(r=>{if(!schoolMap.has(r.schoolKey))schoolMap.set(r.schoolKey,r.schoolName);});
  const school=typeof p.school==='string'&&schoolMap.has(p.school)?p.school:'';
  const schoolRecords=all.filter(r=>!school||r.schoolKey===school);
  const rounds=centralUnique_(cfg.rounds.filter(r=>!school||r.schools.some(s=>s.code===school)).map(r=>r.id).concat(schoolRecords.map(r=>r.round)));
  let round=typeof p.round==='string'&&rounds.includes(p.round)?p.round:'';
  if(p.round===undefined&&rounds.includes(cfg.activeRound))round=cfg.activeRound;
  const scope=schoolRecords.filter(r=>!round||r.round===round);
  const classes=centralUnique_(scope.map(r=>r.cls).concat(cfg.rounds.filter(r=>!round||r.id===round).flatMap(r=>r.schools.filter(s=>!school||s.code===school).flatMap(s=>s.classes))));
  const cls=typeof p.cls==='string'&&classes.includes(p.cls)?p.cls:'';
  const classRecords=scope.filter(r=>!cls||r.cls===cls);
  const versions=centralUnique_(classRecords.map(r=>r.version));
  const version=typeof p.version==='string'&&versions.includes(p.version)?p.version:'';
  const mode=['luot_dau','luyen_tap','thi_dua'].includes(p.mode)?p.mode:'';
  const filtered=classRecords.filter(r=>(!version||r.version===version)&&(!mode||r.mode===mode)).sort((a,b)=>b.finishedAt-a.finishedAt||a.id.localeCompare(b.id));
  const stats={attempts:filtered.length,average:filtered.length?Math.round(filtered.reduce((s,r)=>s+r.score,0)/filtered.length*100)/100:null};
  const isRank=p.view==='rank';let list=filtered,rankNotice='';
  if(isRank){
    // Không xếp hạng gộp trường, đợt hoặc nhiều phiên bản nội dung.
    if(!school||!round||!version){list=[];rankNotice='Hãy chọn một trường, một đợt và một phiên bản nội dung để xếp hạng công bằng.';}
    else{
      const best=new Map();
      for(const r of filtered)if(!best.has(r.identity)||rankCompare_(r,best.get(r.identity))<0)best.set(r.identity,r);
      list=Array.from(best.values()).sort(rankCompare_);let rank=0;
      list=list.map((r,i)=>{if(i===0||rankCompare_(list[i-1],r)!==0)rank=i+1;return Object.assign({},r,{rank});});
      rankNotice='Xếp hạng lượt tốt nhất: điểm cao hơn, sau đó thời gian hợp lệ ngắn hơn. Không hiện họ tên đầy đủ.';
      if(filtered.some(r=>!r.studentCode))rankNotice+=' Không có mã HS: nhóm tạm theo trường/lớp/họ tên; có thể gộp người trùng tên.';
    }
  }
  const pageSize=100,pageCount=Math.max(1,Math.ceil(list.length/pageSize)),page=Math.max(1,Math.min(pageCount,Number.isInteger(p.page)?p.page:1));
  return {sources:loaded.sources,warnings:loaded.warnings,schools:Array.from(schoolMap,([key,name])=>({key,name})),rounds,classes,versions,selected:{school,round,cls,version,mode},stats,view:isRank?'rank':'results',rankNotice,page,pageCount,total:list.length,
    rows:list.slice((page-1)*pageSize,page*pageSize).map(r=>isRank?{rank:r.rank,displayName:r.displayName,cls:r.cls,score:r.score,duration:r.duration}:{name:r.name,schoolName:r.schoolName,cls:r.cls,score:r.score,correct:r.correct,total:r.total,duration:r.duration,finishedAt:r.finishedAt,round:r.round,mode:r.mode,version:r.version})};
}
function getCentralData(p){
  requireTeacher_(p);
  if(!p||typeof p.gameId!=='string'||!/^bai_(?:0[1-9]|1[0-7])$/.test(p.gameId))throw new Error('Chọn một bài từ 01 đến 17.');
  const n=Number(p.gameId.slice(-2));
  // Chỉ đọc các bảng có sẵn; không gọi sheets_() hay hàm khởi tạo của bài khác.
  return centralData_(centralLoad_(spreadsheet_(),n),config_(),p);
}

// Chỉ dùng cho bản chuyển giao. Không bao giờ cài lên hệ thống gốc.
const TRANSFER_TAB='CHUYEN_GIAO_RIENG';
const TRANSFER_MARKER='CM_ROUTE_TEACHER_V32';
function transferOpen_(){
  if(!/^[A-Za-z0-9_-]{20,160}$/.test(SPREADSHEET_ID)||SPREADSHEET_ID==='DAN_ID_BANG_TINH_VAO_DAY')throw new Error('Chưa thiết lập ID Google Sheets RIÊNG.');
  return SpreadsheetApp.openById(SPREADSHEET_ID);
}
function transferGuard_(ss){
  const sh=ss.getSheetByName(TRANSFER_TAB);
  if(!sh||!['CM_ROUTE_TEACHER_PILOT_V31',TRANSFER_MARKER].includes(sh.getRange('A1').getValue())||sh.getRange('A2').getValue()!==ss.getId())
    throw new Error('Chưa khởi tạo bản chuyển giao riêng. Không đọc hoặc ghi vào bảng tính này.');
  scZoneOK_(ss);return ss;
}
function khoiTaoChuyenGiao_(){
  if(DEFAULT_GAME==='bai_01' && LEGACY_SCHOOLS[0].name==='TRUONG_THCS_CUA_BAN')throw new Error('Chưa thiết lập tên trường/lớp bằng công cụ cài đặt.');
  const ss=transferOpen_();
  let sh=ss.getSheetByName(TRANSFER_TAB);
  if(!sh){
    if(DEFAULT_GAME!=='bai_01')throw new Error('Cài Bài 01 trước, rồi mới cài các bài khác.');
    if(ss.getSheets().some(t=>t.getLastRow()>0))throw new Error('Bảng tính không trống. Tạo Google Sheets mới hoàn toàn để tránh tác động dữ liệu cũ.');
    sh=ss.insertSheet(TRANSFER_TAB);
    sh.getRange('A1:A3').setValues([[TRANSFER_MARKER],[ss.getId()],['Bản chuyển giao của giáo viên — không dùng bảng tính gốc của tác giả. Không sửa A1/A2.']]);
    SpreadsheetApp.flush();
  }
  transferGuard_(ss);
  caiDatCauHinhChung_();
  const result=khoiTaoBaiDocLap_();
  return 'Đã kết nối bản riêng '+DEFAULT_GAME+'. '+result;
}

return {capNhatKhiDoiBoLoc_,checkGardenAnswer,doGet,dongBoCauHinhDinhKy_,getCentralCatalog,getCentralData,getGameData,getLeaderboard,getSharedConfig,getTeacherFilters,getTeacherLeaderboard,khoiTaoChuyenGiao_,saveSharedConfig,startGame,submitGame,teacherLogin,teacherLogout,teacherLogoutAll};
})();
const bank=SC_GAME1, allowed=new Set(["getGameData", "startGame", "submitGame", "checkGardenAnswer", "getFishingState", "gradeFishingAnswer", "checkAnswer", "checkMiningAnswer", "getMiningState", "getRunnerState", "answerRunner", "checkBubbleAnswer", "getBubbleState", "checkTreasureAnswer", "getTreasureState", "checkBellAnswer", "getBellState", "checkMillionAnswer", "getMillionState", "useMillionLifeline", "checkFarmAnswer", "getFarmState"]);
globalThis.SC_FREE_RPC=function(method,p){
 if(!allowed.has(method)||!Object.prototype.hasOwnProperty.call(bank,method)||typeof bank[method]!=='function')throw Error('Chức năng không có trong chế độ tự do.');
 if(method==='startGame'){
  // Reset scratch memory for each fresh round. No actual information is read or stored.
  ss=spreadsheet(SC_SHEET_ID,'TEACHER','Ôn tập tự do');
  p={...p,studentId:'Người chơi tự do',schoolCode:'A',schoolName:'',studentClass:'9TN1',classType:'listed',studentCode:'',mode:'luyen_tap'};
 }
 return bank[method](p||{});
};

})();
