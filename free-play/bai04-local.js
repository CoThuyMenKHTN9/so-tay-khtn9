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
const SC_GAME4=(()=>{
// Bài 4 độc lập – Công và công suất.
const SPREADSHEET_ID = SC_SHEET_ID;
const FRAMEWORK_VERSION = 'KHTN9_CM_DOC_LAP_BAI04_FISH3D_v3.0.0';
const LEGACY_ROUND = '2026_2027_DOT_1';
const DEFAULT_GAME = 'bai_04';
const RAW_RESULT = 'KetQua_Bai04';
const RAW_INFO = 'ThongTin_Bai04';
const RAW_JOURNAL = 'NhatKy_Bai04';
const LEGACY_SCHOOLS = [
  {code:'A',name:'TRUONG_THCS_CUA_BAN',classes:['9A1']},
  {code:'OTHER',name:'Trường khác – tự nhập tên trường',classes:[]}
];
const GAMES = {
  bai_04:{
    id:'bai_04',
    version:'bai04_v1.0',
    gameName:'Hồ câu tri thức 3D',
    lesson:'Bài 4: Công và công suất',
    ui:'fishing3d',
    pass:7,
    questions:[
      {
        id:'q1',
        text:'Công cơ học là số đo của đại lượng nào?',
        options:[
          'Thời gian vật chuyển động.',
          'Phần năng lượng được truyền từ vật này sang vật khác trong tương tác giữa các vật.',
          'Khối lượng của vật đang chuyển động.',
          'Tốc độ chuyển động của vật.'
        ],
        correctIndex:1,
        explanation:'Khi thực hiện công, năng lượng được truyền từ vật này sang vật khác. Công là số đo phần năng lượng được truyền đó.',
        source:'Mục I – Công, đoạn định nghĩa, trang 21.'
      },
      {
        id:'q2',
        text:'Một lực F không đổi làm vật dịch chuyển quãng đường s theo hướng của lực. Công A của lực được tính bằng công thức nào?',
        options:['A = F/s.','A = s/F.','A = F + s.','A = Fs.'],
        correctIndex:3,
        explanation:'Công bằng độ lớn của lực nhân với quãng đường vật dịch chuyển theo hướng của lực.',
        source:'Mục I – Công, công thức A = Fs và chú thích, trang 21.'
      },
      {
        id:'q3',
        text:'Đơn vị của công cơ học và cách quy đổi nào sau đây đúng?',
        options:[
          'Jun (J); 1 J = 1 N·m.',
          'Oát (W); 1 W = 1 N·m.',
          'Niutơn (N); 1 N = 1 J·m.',
          'Mét (m); 1 m = 1 J·N.'
        ],
        correctIndex:0,
        explanation:'Công có đơn vị là jun, kí hiệu J; 1 J = 1 N·m.',
        source:'Mục I – Công, đoạn về đơn vị của công, trang 21.'
      },
      {
        id:'q4',
        text:'Trong trường hợp nào sau đây, lực do người tác dụng lên vật không thực hiện công cơ học?',
        options:[
          'Người kéo một vật nặng lên cao.',
          'Vận động viên tác dụng lực làm chiếc lao chuyển động khi ném.',
          'Vận động viên đứng yên, giữ quả tạ ở một vị trí cố định.',
          'Người đẩy xe hàng dịch chuyển theo hướng lực đẩy.'
        ],
        correctIndex:2,
        explanation:'Quả tạ được giữ đứng yên, không dịch chuyển nên lực giữ tạ không thực hiện công cơ học.',
        source:'Mục I – Công, Hình 4.2d, trang 22; công thức tính công, trang 21.'
      },
      {
        id:'q5',
        text:'Một xe nâng tác dụng lực thẳng đứng hướng lên có độ lớn 700 N, nâng thùng hàng từ mặt đất lên độ cao 2 m. Công của lực nâng bằng bao nhiêu?',
        options:['350 J.','1 400 J.','702 J.','700 J.'],
        correctIndex:1,
        explanation:'A = Fs = 700 × 2 = 1 400 J.',
        source:'Mục I – Công, câu hỏi luyện tập cuối trang 22; giữ nguyên dữ kiện SGK.'
      },
      {
        id:'q6',
        text:'Công suất cho biết điều gì về một người hoặc thiết bị sinh công?',
        options:[
          'Tốc độ thực hiện công.',
          'Tổng khối lượng được di chuyển.',
          'Độ lớn của lực trong mọi trường hợp.',
          'Quãng đường dịch chuyển trong mọi trường hợp.'
        ],
        correctIndex:0,
        explanation:'Công suất cho biết công được thực hiện nhanh hay chậm.',
        source:'Mục II – Công suất, đoạn định nghĩa, trang 23.'
      },
      {
        id:'q7',
        text:'Một thiết bị thực hiện công A trong thời gian t. Công thức tính công suất và đơn vị tương ứng nào đúng?',
        options:[
          'Công suất = A × t; đơn vị W.',
          'Công suất = t/A; đơn vị J.',
          'Công suất = A/t; đơn vị J.',
          'Công suất = A/t; đơn vị W.'
        ],
        correctIndex:3,
        explanation:'Công suất bằng công thực hiện chia cho thời gian thực hiện công; đơn vị là oát, kí hiệu W.',
        source:'Mục II – Công suất, công thức và đơn vị, trang 23.'
      },
      {
        id:'q8',
        text:'1 kilôoát (kW) bằng bao nhiêu oát (W)?',
        options:['10 W.','100 W.','1 000 W.','1 000 000 W.'],
        correctIndex:2,
        explanation:'1 kW = 10³ W = 1 000 W.',
        source:'Mục II – Công suất, các bội của oát, trang 23.'
      },
      {
        id:'q9',
        text:'Xe nâng thứ nhất nâng thùng hàng có trọng lượng 500 N lên cao 1 m trong 10 s. Xe nâng thứ hai nâng thùng hàng có trọng lượng 700 N lên cao 1 m trong 15 s. Xe nào có công suất lớn hơn?',
        options:[
          'Xe thứ nhất, vì công suất là 50 W, lớn hơn khoảng 46,7 W của xe thứ hai.',
          'Xe thứ hai, vì thùng hàng có trọng lượng lớn hơn.',
          'Hai xe có công suất bằng nhau, vì cùng nâng lên cao 1 m.',
          'Xe thứ hai, vì thời gian nâng dài hơn.'
        ],
        correctIndex:0,
        explanation:'Xe thứ nhất: 500 × 1/10 = 50 W. Xe thứ hai: 700 × 1/15 ≈ 46,7 W. Xe thứ nhất có công suất lớn hơn.',
        source:'Mục II – Công suất, hoạt động so sánh hai xe nâng và Hình 4.4, trang 23; giữ nguyên dữ kiện SGK.'
      },
      {
        id:'q10',
        text:'Mỗi nhịp đập, tim thực hiện công khoảng 1 J. Muốn ước tính công suất của tim bằng đồng hồ bấm giây, cần làm cách nào?',
        options:[
          'Chỉ đo thời gian, không cần đếm nhịp tim.',
          'Đếm số nhịp tim trong một khoảng thời gian, tính tổng công rồi chia cho thời gian đó.',
          'Lấy số nhịp tim nhân với thời gian đo.',
          'Lấy thời gian đo chia cho số nhịp tim.'
        ],
        correctIndex:1,
        explanation:'Nếu đếm được N nhịp trong t giây, tổng công khoảng N × 1 J; công suất bằng tổng công chia cho t.',
        source:'Mục II – Công suất, hoạt động đề xuất đo công suất của tim, trang 24; công thức tính công suất, trang 23.'
      }
    ]
  }
};
const RESULT_HEADERS = [
  'Thời gian nộp','Mã lượt làm','Họ và tên học sinh','Lớp',
  'Mã trò chơi','Phiên bản nội dung','Tên bài','Số câu đúng',
  'Tổng số câu','Điểm','Câu trả lời'
];
const INFO_HEADERS = [
  'Mã lượt làm','Mã trường/phân hiệu','Tên trường/phân hiệu','Lớp',
  'Mã học sinh','Đợt triển khai','Thời lượng (giây)','Chế độ chơi',
  'Thời gian bắt đầu','Thời lượng trình duyệt (giây)',
  'Thời gian hợp lí','Khóa nhận diện','Thứ tự lượt','Tên hiển thị'
];
const JOURNAL_HEADERS = [
  'Mã lượt làm','Khóa xác thực đã băm','Dữ liệu lượt làm','Trạng thái'
];
function doGet(e) {
  const id = e && e.parameter && e.parameter.bai;
  const teacher = e && e.parameter && e.parameter.giaovien === '1';
  const template = HtmlService.createTemplateFromFile('Index');
  template.teacherView = teacher ? 'true' : 'false';
  template.initialGame = JSON.stringify(
    id && /^[a-z0-9_]+$/.test(id) ? id : DEFAULT_GAME
  );
  return template.evaluate()
    .setTitle(teacher
      ? 'Xếp hạng lớp học | Cô Mến-KHTN'
      : 'Trò chơi KHTN 9 | Cô Mến-KHTN')
    .addMetaTag('viewport','width=device-width, initial-scale=1.0')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
function getGameData() {
  const cfg=config_();
  return {
    framework:FRAMEWORK_VERSION,round:cfg.activeRound, configRevision:cfg.revision, schools:activeSchools_(cfg),
    games:Object.keys(GAMES).map(function(id) {
      const g = GAMES[id];
      return {
        id:g.id,lesson:g.lesson,gameName:g.gameName,
        version:g.version,ui:g.ui || 'lab',
        pass:g.pass,stations:g.stations || []
      };
    })
  };
}
function spreadsheet_() {
  return transferGuard_(transferOpen_());
}
function prepareSheet_(ss,name,headers) {
  let sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name);
  if (sh.getLastRow() === 0) {
    sh.getRange(1,1,1,headers.length).setValues([headers]);
  }
  const row = sh.getRange(1,1,1,headers.length).getValues()[0];
  if (!headers.every(function(x,i) {return row[i] === x;})) {
    throw new Error(
      'Tiêu đề trang '+name+
      ' khác bộ khung. Hãy giữ bản cũ và dùng bảng tính mới; không tự xóa dữ liệu.'
    );
  }
  return sh;
}
function sheets_() {
  const ss = spreadsheet_();
  return {
    result:prepareSheet_(ss,RAW_RESULT,RESULT_HEADERS),
    info:prepareSheet_(ss,RAW_INFO,INFO_HEADERS),
    journal:prepareSheet_(ss,RAW_JOURNAL,JOURNAL_HEADERS)
  };
}
function locked_(fn) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {return fn();}
  finally {lock.releaseLock();}
}
function khoiTaoBangDiem_() {
  return locked_(function() {
    const sheets = sheets_();
    [sheets.result,sheets.info,sheets.journal].forEach(function(sh) {
      sh.getRange(1,1,1,sh.getLastColumn())
        .setFontWeight('bold').setBackground('#dcf3e7').setWrap(true);
      sh.setFrozenRows(1);
      sh.setColumnWidths(1,sh.getLastColumn(),160);
    });
    sheets.result.setColumnWidth(7,340);
    sheets.result.setColumnWidth(11,420);
    SpreadsheetApp.flush();
    return 'Đã khởi tạo các trang dữ liệu riêng; giữ dữ liệu cũ.';
  });
}
function text_(value,label,max,optional) {
  if (optional && (value === undefined || value === '')) return '';
  if (typeof value !== 'string') throw new Error(label+' không hợp lệ.');
  const s = value.normalize('NFC')
    .replace(/[\u0000-\u001f\u007f\u200b-\u200d\ufeff]/g,' ')
    .replace(/\s+/g,' ').trim();
  if ((!s && !optional) || s.length > max) {
    throw new Error('Kiểm tra '+label+' (tối đa '+max+' ký tự).');
  }
  return s;
}
function class_(v) {
  return text_(v,'lớp',40,false).replace(/\s/g,'').toUpperCase();
}
function schoolKey_(code,name) {
  return code === 'OTHER'
    ? 'OTHER:'+name.toLocaleLowerCase('vi') : code;
}
function identity_(m) {
  return JSON.stringify([
    schoolKey_(m.schoolCode,m.schoolName),m.studentClass,
    m.studentCode
      ? 'code:'+m.studentCode
      : 'name:'+m.studentId.toLocaleLowerCase('vi')
  ]);
}
function display_(m) {
  if (m.studentCode) return 'HS '+m.studentCode;
  const a = m.studentId.split(' ');
  return a.slice(0,-1).map(function(t) {
    return t[0]+'.';
  }).join('')+' '+a[a.length-1];
}
function safeCell_(v) {
  return typeof v === 'string' && /^[=+\-@']/.test(v) ? "'"+v : v;
}
function hash_(s) {
  return Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,s,Utilities.Charset.UTF_8
  ).map(function(b) {
    return ('0'+((b+256)%256).toString(16)).slice(-2);
  }).join('');
}
function rows_(sh) {
  return sh.getLastRow() < 2 ? [] :
    sh.getRange(2,1,sh.getLastRow()-1,sh.getLastColumn()).getValues();
}
function rowIndex_(sh,id,col) {
  const rows = rows_(sh), k = (col || 1)-1;
  for (let i=0;i<rows.length;i++) {
    if (String(rows[i][k]) === id) return i+2;
  }
  return 0;
}
function readAttempt_(sh,p) {
  if (!p || typeof p.attemptId !== 'string' ||
      typeof p.token !== 'string' || p.token.length > 100) {
    throw new Error('Thiếu thông tin lượt làm.');
  }
  const row = rowIndex_(sh,p.attemptId);
  if (!row) throw new Error('Không tìm thấy lượt làm.');
  const data = sh.getRange(row,1,1,4).getValues()[0];
  if (hash_(p.token) !== data[1]) {
    throw new Error('Khóa lượt làm không hợp lệ.');
  }
  return {row:row,data:JSON.parse(data[2]),status:data[3]};
}
function publicGame_(g) {
  return {
    id:g.id,version:g.version,lesson:g.lesson,gameName:g.gameName,
    pass:g.pass,ui:g.ui || 'lab',stations:g.stations || [],
    questions:g.questions.map(function(q) {
      return {id:q.id,text:q.text,options:q.options};
    })
  };
}
function startGame(p) {
  if (!p || !Object.prototype.hasOwnProperty.call(GAMES,p.gameId)) {
    throw new Error('Bài này chưa có nội dung đã duyệt.');
  }
  const g = GAMES[p.gameId];
  if (p.version !== g.version) {
    throw new Error('Phiên bản câu hỏi đã thay đổi. Hãy tải lại trang.');
  }
  const studentId = text_(p.studentId,'họ và tên',100,false);
  const studentClass = class_(p.studentClass);
  const cfg=config_();
  if(p.configRevision!==cfg.revision)throw new Error("Danh sách trường/lớp hoặc đợt đã đổi. Hãy tải lại trang trước khi bắt đầu.");
  const school=activeSchools_(cfg).find(function(s) {
    return s.code === p.schoolCode;
  });
  if (!school) throw new Error('Hãy chọn trường hoặc phân hiệu.');
  const schoolName = school.code === 'OTHER'
    ? text_(p.schoolName,'tên trường',160,false) : school.name;
  if (school.code === 'OTHER' &&
      /^(trường khác(?: – tự nhập tên trường)?|lớp khác)$/i.test(schoolName)) {
    throw new Error('Hãy nhập tên trường thực tế.');
  }
  if (['LỚPKHÁC','OTHER','CUSTOM'].includes(studentClass)) {
    throw new Error('Hãy nhập tên lớp thực tế.');
  }
  if (!['listed','custom'].includes(p.classType)) {
    throw new Error('Cách chọn lớp không hợp lệ.');
  }
  if (p.classType === 'listed' &&
      !school.classes.includes(studentClass)) {
    throw new Error('Lớp không thuộc trường/phân hiệu đã chọn.');
  }
  if (school.code === 'OTHER' && p.classType !== 'custom') {
    throw new Error('Trường khác cần tự nhập lớp.');
  }
  if (!['tu_dong','luyen_tap','thi_dua'].includes(p.mode)) {
    throw new Error('Chế độ chơi không hợp lệ.');
  }
  const m = {
    studentId:studentId,studentClass:studentClass,
    schoolCode:school.code,schoolName:schoolName,
    studentCode:text_(p.studentCode,'mã học sinh',40,true).toUpperCase(),
    round:cfg.activeRound, requestedMode:p.mode
  };
  m.identity = identity_(m);
  m.displayName = display_(m);
  const id = Utilities.getUuid();
  const token = Utilities.getUuid()+Utilities.getUuid();
  const data = {
    meta:m,game:g,startedAt:Date.now(),finishedAt:null,answers:null,
    answerPolicy:'first_confirm_v1',fishAnswers:Array(g.questions.length).fill(null)
  };
  locked_(function() {
    const sh = sheets_().journal;
    sh.appendRow([id,hash_(token),JSON.stringify(data),'STARTED']);
    SpreadsheetApp.flush();
  });
  return {
    attemptId:id,token:token,meta:m,
    game:publicGame_(g),startedAt:data.startedAt,answerPolicy:data.answerPolicy
  };
}
function answers_(values,g) {
  if (!Array.isArray(values) || values.length !== g.questions.length) {
    throw new Error('Hãy trả lời đủ các câu hỏi.');
  }
  return values.map(function(v,i) {
    if (!Number.isInteger(v) || v < 0 ||
        v >= g.questions[i].options.length) {
      throw new Error('Câu '+(i+1)+' chưa có lựa chọn hợp lệ.');
    }
    return v;
  });
}
function equalsCell_(actual,expected) {
  if (expected instanceof Date) {
    return actual instanceof Date &&
      Math.abs(actual.getTime()-expected.getTime())<=1;
  }
  return actual === expected ||
    (typeof expected === 'string' &&
      expected[0] === "'" && actual === expected.slice(1));
}
function sheetSerial_(d,tz) {
  const z=Utilities.formatDate(d,tz,'Z');
  if(z!=='+0700')throw new Error('Múi giờ bảng phải là GMT+07:00.');
  return d.getTime()/86400000+25569+7/24;
}
function ensureRow_(sh,id,col,values) {
  const row = rowIndex_(sh,id,col);
  if (row) {
    const old = sh.getRange(row,1,1,values.length).getValues()[0];
    if (!values.every(function(v,i) {
      return equalsCell_(old[i],v);
    })) {
      throw new Error(
        'Dữ liệu lượt đã lưu khác bản gốc. Giáo viên cần kiểm tra mã lượt '+id+'.'
      );
    }
    return;
  }
  const next=sh.getLastRow()+1,tz=sh.getParent().getSpreadsheetTimeZone();
  const encoded=values.map(v=>v instanceof Date?sheetSerial_(v,tz):v);
  const range=sh.getRange(next,1,1,values.length);
  range.setNumberFormats([values.map(v=>v instanceof Date?'dd/MM/yyyy HH:mm:ss.000':typeof v==='string'?'@':'General')]);
  range.setValues([encoded]);
}
function result_(a,id,duplicate) {
  const g = a.game;
  const n = a.answers.filter(function(v,i) {
    return v === g.questions[i].correctIndex;
  }).length;
  return {
    status:'success',saved:true,attemptId:id,
    score:Math.round(n/g.questions.length*100)/10,
    correctCount:n,total:g.questions.length,unlocked:n >= g.pass,
    duration:a.duration,timingValid:a.timingValid,mode:a.mode,
    ordinal:a.ordinal,isDuplicate:duplicate,
    review:g.questions.map(function(q,i) {
      return {
        text:q.text,options:q.options,studentAnsIndex:a.answers[i],
        correctIndex:q.correctIndex,
        explanation:q.explanation,source:q.source
      };
    })
  };
}
function submitGame(p) {
  return locked_(function() {
    const sheets = sheets_();
    const found = readAttempt_(sheets.journal,p);
    const a = found.data, g = a.game;
    if (p.gameId !== g.id || p.version !== g.version) {
      throw new Error('Bài hoặc phiên bản không khớp lượt làm.');
    }
    const answers = answers_(p.answers,g);
    if (a.answerPolicy === 'first_confirm_v1') {
      if (!Array.isArray(a.fishAnswers) || a.fishAnswers.some(function(v) {return v === null;})) {
        throw new Error('Hãy xác nhận đủ 10 câu hỏi trước khi nộp.');
      }
      if (JSON.stringify(answers) !== JSON.stringify(a.fishAnswers)) {
        throw new Error('Câu trả lời không khớp các lần xác nhận đã lưu trên máy chủ.');
      }
    }
    const duplicate = !!a.finishedAt;
    if (duplicate &&
        JSON.stringify(answers) !== JSON.stringify(a.answers)) {
      throw new Error(
        'Lượt này đã chốt câu trả lời. Hãy gửi lại đúng bài đã nộp.'
      );
    }
    if (!duplicate) {
      if (Date.now()-a.startedAt > 24*3600000) {
        throw new Error('Lượt làm quá 24 giờ. Hãy bắt đầu lượt mới.');
      }
      if (!Number.isInteger(p.elapsedSeconds) ||
          p.elapsedSeconds < 0 || p.elapsedSeconds > 86400) {
        throw new Error('Thời lượng trình duyệt không hợp lệ.');
      }
      a.answers = answers;
      a.finishedAt = Date.now();
      a.duration = Math.max(
        0,Math.round((a.finishedAt-a.startedAt)/1000)
      );
      a.clientDuration = p.elapsedSeconds;
      a.timingValid = a.duration >= 5 && a.duration <= 3600 &&
        Math.abs(a.duration-a.clientDuration) <=
          Math.max(15,a.duration*0.2);
      a.ordinal = 1+rows_(sheets.journal).filter(function(r) {
        const other = JSON.parse(r[2]);
        return other.finishedAt &&
          other.meta.identity === a.meta.identity &&
          other.meta.round === a.meta.round &&
          other.game.id === g.id;
      }).length;
      a.mode = a.meta.requestedMode === 'tu_dong'
        ? (a.ordinal === 1 ? 'luot_dau' : 'luyen_tap')
        : a.meta.requestedMode;
      sheets.journal.getRange(found.row,3,1,2)
        .setValues([[JSON.stringify(a),'PENDING']]);
      SpreadsheetApp.flush();
    }
    const r = result_(a,p.attemptId,duplicate), m = a.meta;
    const answerText = a.answers.map(function(v,i) {
      return 'Câu '+(i+1)+': '+String.fromCharCode(65+v);
    }).join(' | ');
    const resultRow = [
      new Date(a.finishedAt),p.attemptId,m.studentId,m.studentClass,
      g.id,g.version,g.lesson,r.correctCount,r.total,r.score,answerText
    ].map(safeCell_);
    const infoRow = [
      p.attemptId,m.schoolCode,m.schoolName,m.studentClass,m.studentCode,
      m.round,a.duration,a.mode,new Date(a.startedAt),a.clientDuration,
      a.timingValid,m.identity,a.ordinal,m.displayName
    ].map(safeCell_);
    ensureRow_(sheets.result,p.attemptId,2,resultRow);
    ensureRow_(sheets.info,p.attemptId,1,infoRow);
    SpreadsheetApp.flush();
    ensureRow_(sheets.result,p.attemptId,2,resultRow);
    ensureRow_(sheets.info,p.attemptId,1,infoRow);
    sheets.journal.getRange(found.row,4).setValue('DONE');
    SpreadsheetApp.flush();
    try {
      const view = spreadsheet_().getSheetByName(reportName_(g.id));
      if (view && reportOwned_(view)) {
        refreshReport_(view,g.id,reportRecords_(sheets));
      }
    } catch (error) {
      console.error('Cập nhật trang bài: '+error.message);
    }
    return r;
  });
}
function rankCompare_(a,b) {
  if (a.score !== b.score) return b.score-a.score;
  const x = a.timingValid ? a.duration : Infinity;
  const y = b.timingValid ? b.duration : Infinity;
  return x === y ? 0 : (x < y ? -1 : 1);
}
function rankingInfo_(sheets) {
  const infoIds = new Set(rows_(sheets.info).map(function(r) {
    return r[0];
  }));
  return rows_(sheets.journal).filter(function(r) {
    return r[3] === 'DONE' && infoIds.has(r[0]);
  }).map(function(r) {
    const a = JSON.parse(r[2]), n = a.meta;
    return [
      r[0],n.schoolCode,n.schoolName,n.studentClass,n.studentCode,
      n.round,a.duration,a.mode,a.startedAt,a.clientDuration,
      a.timingValid,n.identity,a.ordinal,n.displayName,n.studentId
    ];
  });
}
function ranking_(sheets,p,schoolKey,schoolName,teacher) {
  if (!Object.prototype.hasOwnProperty.call(GAMES,p.gameId)) {
    throw new Error('Bài chưa có nội dung.');
  }
  const mode = p.mode || 'all';
  if (!['all','luot_dau','luyen_tap','thi_dua'].includes(mode)) {
    throw new Error('Bộ lọc chế độ không hợp lệ.');
  }
  const cls = p.studentClass ? class_(p.studentClass) : '';
  const round = text_(p.round,'đợt triển khai',80,false);
  const infos = rankingInfo_(sheets).filter(function(r) {
    return schoolKey_(r[1],r[2]) === schoolKey;
  });
  const rounds = Array.from(new Set(infos.map(function(r) {
    return r[5];
  }))).sort();
  if (!teacher && !rounds.includes(round)) {
    throw new Error(
      'Đợt này chưa có dữ liệu tại trường/phân hiệu của bạn.'
    );
  }
  if(teacher){const cfg=config_();cfg.rounds.forEach(r=>{if(r.schools.some(s=>s.code===schoolKey)&&!rounds.includes(r.id))rounds.push(r.id);});if(!rounds.includes(cfg.activeRound))rounds.push(cfg.activeRound);}
  const classes = Array.from(new Set(infos.filter(function(r) {
    return r[5] === round;
  }).map(function(r) {return r[3];}))).sort();
  const results = {};
  rows_(sheets.result).forEach(function(r) {results[r[1]] = r;});
  const best = {};
  let attempts = 0, fallback = false;
  infos.forEach(function(i) {
    const r = results[i[0]];
    if (!r || r[4] !== p.gameId ||
        r[5] !== GAMES[p.gameId].version || i[5] !== round ||
        (cls && i[3] !== cls) || (mode !== 'all' && i[7] !== mode)) return;
    attempts++;
    if (!i[4]) fallback = true;
    const item = {
      displayName:teacher ? i[14] : i[13],studentClass:i[3],
      score:Number(r[9]),duration:Number(i[6]),
      timingValid:i[10] === true
    };
    if (!best[i[11]] || rankCompare_(item,best[i[11]]) < 0) {
      best[i[11]] = item;
    }
  });
  const list = Object.keys(best).map(function(k) {
    return best[k];
  }).sort(rankCompare_);
  let rank = 0;
  list.forEach(function(x,i) {
    if (i === 0 || rankCompare_(list[i-1],x) !== 0) rank = i+1;
    x.rank = rank;
    if (!x.timingValid) x.duration = null;
  });
  return {
    schoolKey:schoolKey,schoolName:schoolName,rounds:rounds,
    classes:classes,attempts:attempts,groups:list.length,
    hasNameFallback:fallback,rows:teacher ? list : list.slice(0,100),
    version:GAMES[p.gameId].version
  };
}
function getLeaderboard(p) {
  return locked_(function() {
    const sheets = sheets_();
    const found = readAttempt_(sheets.journal,p);
    if (found.status !== 'DONE') {
      throw new Error('Cần lưu bài thành công trước khi xem xếp hạng.');
    }
    const m = found.data.meta;
    const schoolKey = schoolKey_(m.schoolCode,m.schoolName);
    if (p.schoolKey !== schoolKey) {
      throw new Error(
        'Chỉ xem xếp hạng trường/phân hiệu của lượt làm này.'
      );
    }
    return ranking_(sheets,p,schoolKey,m.schoolName,false);
  });
}
function teacherPasswordHash_() {
  const password = PropertiesService.getScriptProperties()
    .getProperty('MAT_KHAU_GIAO_VIEN');
  if (!password || password.length < 10 || password.length > 200) {
    throw new Error(
      'Giáo viên cần đặt thuộc tính MAT_KHAU_GIAO_VIEN, từ 10 đến 200 ký tự, trong Cài đặt dự án.'
    );
  }
  return hash_(password);
}
function requireTeacher_(p) {
  if (!p || typeof p.teacherToken !== 'string' ||
      !/^[a-f0-9-]{72}$/i.test(p.teacherToken)) {
    throw new Error('Phiên giáo viên hết hạn. Hãy đăng nhập lại.');
  }
  const cache = CacheService.getScriptCache();
  const record = cache.get('CM_TEACHER:'+hash_(p.teacherToken));
  if (!record) {
    throw new Error('Phiên giáo viên hết hạn. Hãy đăng nhập lại.');
  }
  const auth = JSON.parse(record);
  if (Date.now() > auth.expiresAt ||
      auth.passwordHash !== teacherPasswordHash_()) {
    cache.remove('CM_TEACHER:'+hash_(p.teacherToken));
    throw new Error('Phiên giáo viên hết hạn. Hãy đăng nhập lại.');
  }
  return auth;
}
function teacherLogin(p) {
  const expected = teacherPasswordHash_();
  if (!p || typeof p.password !== 'string' || p.password.length > 200) {
    throw new Error('Mật khẩu không hợp lệ.');
  }
  return locked_(function() {
    const cache = CacheService.getScriptCache();
    const attempts = JSON.parse(
      cache.get('CM_TEACHER_LOGIN') || '{"count":0,"until":0}'
    );
    if (attempts.until > Date.now() && attempts.count >= 20) {
      throw new Error(
        'Có nhiều lần đăng nhập sai. Hãy chờ một phút rồi thử lại.'
      );
    }
    if (hash_(p.password) !== expected) {
      const count = attempts.until > Date.now() ? attempts.count+1 : 1;
      cache.put('CM_TEACHER_LOGIN',JSON.stringify({
        count:count,
        until:attempts.until > Date.now()
          ? attempts.until : Date.now()+60000
      }),60);
      throw new Error('Mật khẩu giáo viên chưa đúng.');
    }
    cache.remove('CM_TEACHER_LOGIN');
    const token = Utilities.getUuid()+Utilities.getUuid();
    const expiresAt = Date.now()+7200000;
    cache.put('CM_TEACHER:'+hash_(token),JSON.stringify({
      passwordHash:expected,expiresAt:expiresAt
    }),7200);
    return {teacherToken:token,expiresAt:expiresAt};
  });
}
function teacherLogout(p) {
  if (p && typeof p.teacherToken === 'string' &&
      p.teacherToken.length <= 100) {
    CacheService.getScriptCache()
      .remove('CM_TEACHER:'+hash_(p.teacherToken));
  }
  return {success:true};
}
function teacherFilters_(sheets) {
  const cfg=config_(),schools=[],seen=new Set(),scopes={};
  const ordered=cfg.rounds.slice().sort((a,b)=>Number(b.id===cfg.activeRound)-Number(a.id===cfg.activeRound));
  ordered.forEach(r=>r.schools.forEach(s=>{
    if(!seen.has(s.code)){schools.push({key:s.code,name:s.name,classes:[]});seen.add(s.code);}
    scopes[JSON.stringify([s.code,r.id])]={schoolKey:s.code,round:r.id,classes:s.classes.slice()};
  }));
  rankingInfo_(sheets).forEach(function(i) {
    const key = schoolKey_(i[1],i[2]);
    if (!seen.has(key)) {
      schools.push({key:key,name:i[2],classes:[]});
      seen.add(key);
    }
    const scopeKey = JSON.stringify([key,i[5]]);
    if (!scopes[scopeKey]) {
      scopes[scopeKey] = {schoolKey:key,round:i[5],classes:[]};
    }
    if (!scopes[scopeKey].classes.includes(i[3])) {
      scopes[scopeKey].classes.push(i[3]);
    }
  });
  return {
    schools:schools,
    scopes:Object.keys(scopes).map(function(k) {return scopes[k];}),
    round:cfg.activeRound
  };
}
function getTeacherFilters(p) {
  requireTeacher_(p);
  return locked_(function() {return teacherFilters_(sheets_());});
}
function getTeacherLeaderboard(p) {
  requireTeacher_(p);
  return locked_(function() {
    const sheets = sheets_(), filters = teacherFilters_(sheets);
    const school = filters.schools.find(function(s) {
      return s.key === p.schoolKey;
    });
    if (!school) {
      throw new Error('Trường/phân hiệu chưa có trong danh sách.');
    }
    const result = ranking_(sheets,p,school.key,school.name,true);
    result.filters = filters;
    return result;
  });
}
const REPORT_MARKER = 'CM_REPORT_v1.2';
const REPORT_ALL = 'Tất cả';
const REPORT_MODES = {
  'Lượt đầu':'luot_dau','Luyện tập':'luyen_tap','Thi đua':'thi_dua'
};
function reportName_(gameId) {return 'Bài '+gameId.slice(-2);}
function reportOwned_(sh) {
  return sh.getRange(1,13).getValue() === REPORT_MARKER;
}
function reportRecords_(sheets) {
  const results = new Map(rows_(sheets.result).map(function(r) {
    return [r[1],r];
  }));
  const infos = new Set(rows_(sheets.info).map(function(r) {
    return r[0];
  }));
  return rows_(sheets.journal).filter(function(r) {
    return r[3] === 'DONE' && results.has(r[0]) && infos.has(r[0]);
  }).map(function(r) {
    const a = JSON.parse(r[2]), m = a.meta;
    const result = results.get(r[0]);
    return {
      id:r[0],gameId:a.game.id,version:a.game.version,name:m.studentId,
      school:m.schoolCode+' · '+m.schoolName,
      cls:m.studentClass,round:m.round,mode:a.mode,
      score:Number(result[9]),correct:Number(result[7]),
      total:Number(result[8]),duration:a.duration,
      timingValid:a.timingValid,finishedAt:a.finishedAt
    };
  });
}
function reportChoices_(sh,row,col,values) {
  const cell = sh.getRange(row,col), old = cell.getValue();
  const choices = [REPORT_ALL].concat(
    Array.from(new Set(values)).sort()
  );
  cell.setDataValidation(
    SpreadsheetApp.newDataValidation()
      .requireValueInList(choices,true).setAllowInvalid(false).build()
  );
  cell.setValue(choices.includes(old) ? old : REPORT_ALL);
  return cell.getValue();
}
function refreshReport_(sh,gameId,records,cfg) {
  cfg=cfg||config_();
  if (!reportOwned_(sh)) {
    throw new Error('Trang '+sh.getName()+' không thuộc bộ báo cáo.');
  }
  const data = records.filter(function(r) {
    return r.gameId === gameId;
  });
  const fixed=cfg.rounds.flatMap(r=>r.schools.map(s=>s.code+' · '+s.name));
  const school=reportChoices_(sh,4,2,fixed.concat(data.map(r=>r.school)));
  const scoped=data.filter(r=>school===REPORT_ALL || r.school===school);
  const configRounds=cfg.rounds.filter(r=>school===REPORT_ALL || r.schools.some(s=>s.code+' · '+s.name===school)).map(r=>r.id);
  const round=reportChoices_(sh,5,2,configRounds.concat(scoped.map(r=>r.round)));
  const setupClasses=cfg.rounds.filter(r=>round===REPORT_ALL || r.id===round).flatMap(r=>r.schools.filter(s=>school===REPORT_ALL||s.code+' · '+s.name===school).flatMap(s=>s.classes));
  const cls=reportChoices_(sh,4,8,setupClasses.concat(scoped.filter(r=>round===REPORT_ALL||r.round===round).map(r=>r.cls)));
  const mode = reportChoices_(sh,5,8,Object.keys(REPORT_MODES));
  const version = reportChoices_(
    sh,6,2,data.map(function(r) {return r.version;})
  );
  const selected = scoped.filter(function(r) {
    return (cls === REPORT_ALL || r.cls === cls) &&
      (round === REPORT_ALL || r.round === round) &&
      (mode === REPORT_ALL || r.mode === REPORT_MODES[mode]) &&
      (version === REPORT_ALL || r.version === version);
  }).sort(function(a,b) {
    return b.finishedAt-a.finishedAt || a.id.localeCompare(b.id);
  });
  const needed = Math.max(20,selected.length+10);
  if (sh.getMaxRows() < needed) {
    sh.insertRowsAfter(sh.getMaxRows(),needed-sh.getMaxRows());
  }
  const last = sh.getLastRow();
  if (last >= 11) sh.getRange(11,1,last-10,11).clearContent();
  const modeLabel = {
    luot_dau:'Lượt đầu',luyen_tap:'Luyện tập',thi_dua:'Thi đua'
  };
  const values = selected.map(function(r,i) {
    return [
      i+1,r.name,r.school,r.cls,r.score,r.correct+'/'+r.total,
      r.timingValid ? r.duration/86400 : '',sheetSerial_(new Date(r.finishedAt),sh.getParent().getSpreadsheetTimeZone()),
      modeLabel[r.mode] || r.mode,r.round,r.version
    ].map(safeCell_);
  });
  if (values.length) {
    sh.getRange(11,1,values.length,11).setValues(values)
      .setWrap(true).setVerticalAlignment('middle');
    sh.getRange(11,5,values.length,1).setNumberFormat('0.0');
    sh.getRange(11,7,values.length,1).setNumberFormat('[m]:ss');
    sh.getRange(11,8,values.length,1)
      .setNumberFormat('dd/MM/yyyy HH:mm:ss');
  }
  sh.getRange(8,1).setValue('Số lượt: '+selected.length);
  const average = selected.length
    ? (selected.reduce(function(n,r) {
        return n+r.score;
      },0)/selected.length).toFixed(2) : '—';
  sh.getRange(8,5).setValue('Điểm TB: '+average);
  sh.getRange(9,1).setValue(selected.length
    ? 'Tất cả lượt đã lưu đầy đủ; mới nhất ở trên. Thời lượng trống: chưa hợp lí.'
    : 'Chưa có kết quả phù hợp bộ lọc.');
  sh.getRange(6,8).setValue(new Date())
    .setNumberFormat('dd/MM/yyyy HH:mm:ss');
}
function prepareReport_(ss,n) {
  const id = 'bai_'+('0'+n).slice(-2), name = reportName_(id);
  let sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name);
  if (sh.getMaxColumns() < 13) {
    sh.insertColumnsAfter(sh.getMaxColumns(),13-sh.getMaxColumns());
  }
  if (sh.getMaxRows() < 20) {
    sh.insertRowsAfter(sh.getMaxRows(),20-sh.getMaxRows());
  }
  sh.getRange(1,13).setValue(REPORT_MARKER);
  [
    [1,1,1,11],[2,1,1,11],[3,1,1,11],[4,2,1,5],
    [4,8,1,4],[5,2,1,5],[5,8,1,4],[6,2,1,5],
    [6,8,1,4],[8,1,1,4],[8,5,1,3],[9,1,1,11]
  ].forEach(function(a) {
    const range = sh.getRange.apply(sh,a);
    range.breakApart();
    range.merge();
  });
  sh.getRange(1,1).setValue(name+' · KẾT QUẢ TRÒ CHƠI')
    .setFontSize(18).setFontWeight('bold');
  sh.getRange(1,1,1,11)
    .setBackground('#ef8a23').setFontColor('#ffffff');
  sh.getRange(2,1).setValue(GAMES[id]
    ? GAMES[id].lesson : 'Chưa có nội dung trò chơi được duyệt.');
  sh.getRange(3,1).setValue(
    'Chọn các ô màu xanh để xem kết quả · © Cô Mến-KHTN'
  );
  [
    [4,1,'Trường'],[4,7,'Lớp'],[5,1,'Đợt'],
    [5,7,'Chế độ'],[6,1,'Phiên bản'],[6,7,'Cập nhật']
  ].forEach(function(a) {
    sh.getRange(a[0],a[1]).setValue(a[2]).setFontWeight('bold');
  });
  [
    [4,2,1,5],[4,8,1,4],[5,2,1,5],[5,8,1,4],[6,2,1,5]
  ].forEach(function(a) {
    sh.getRange.apply(sh,a).setBackground('#dcf3e7');
  });
  sh.getRange(10,1,1,11).setValues([[
    'STT','Họ và tên','Trường/phân hiệu','Lớp','Điểm',
    'Câu đúng','Thời lượng','Ngày nộp','Chế độ','Đợt','Phiên bản'
  ]]).setBackground('#24754f')
    .setFontColor('#ffffff').setFontWeight('bold');
  sh.getRange(1,1,10,11).setWrap(true).setVerticalAlignment('middle');
  sh.setColumnWidths(1,11,110);
  sh.setColumnWidth(1,65);
  sh.setColumnWidth(2,220);
  sh.setColumnWidth(3,330);
  sh.setColumnWidth(8,170);
  sh.setColumnWidth(10,175);
  sh.setRowHeight(1,38);
  sh.setFrozenRows(10);
  sh.setTabColor('#24754f');
  sh.hideColumns(13);
  return {sheet:sh,id:id};
}
function khoiTaoBaiDocLap_() {
  return locked_(function() {
    const ss = spreadsheet_();
    const name = reportName_(DEFAULT_GAME);
    const old = ss.getSheetByName(name);
    if (old && old.getLastRow() > 0 &&
        (old.getMaxColumns() < 13 || !reportOwned_(old))) {
      throw new Error(
        'Trang '+name+
        ' có dữ liệu riêng. Đổi tên trang đó rồi chạy lại; không xóa dữ liệu.'
      );
    }
    const raw = sheets_();
    const v = prepareReport_(ss,Number(DEFAULT_GAME.slice(-2)));
    refreshReport_(v.sheet,DEFAULT_GAME,reportRecords_(raw));

    [raw.result,raw.info,raw.journal].forEach(function(sh) {
      sh.getRange(1,1,1,sh.getLastColumn()).setFontWeight('bold')
        .setBackground('#dcf3e7').setWrap(true);
      sh.setFrozenRows(1);
      sh.setColumnWidths(1,sh.getLastColumn(),160);
    });
    raw.result.setColumnWidth(7,340);
    raw.result.setColumnWidth(11,420);
    SpreadsheetApp.flush();
    ss.setActiveSheet(v.sheet);
    [raw.result,raw.info,raw.journal].forEach(function(sh) {
      sh.hideSheet();
    });
    return 'Đã khởi tạo '+name+
      ' độc lập. Các bài khác được giữ nguyên.';
  });
}
function khoiTaoCacTrangBai_() {return khoiTaoBaiDocLap_();}
function capNhatCacTrangBai_() {
  return locked_(function() {
    const ss = spreadsheet_();
    const sh = ss.getSheetByName(reportName_(DEFAULT_GAME));
    if (!sh || !reportOwned_(sh)) {
      throw new Error('Hãy chạy khoiTaoBaiDocLap_ trước.');
    }
    refreshReport_(sh,DEFAULT_GAME,reportRecords_(sheets_()));
    SpreadsheetApp.flush();
    return 'Đã cập nhật '+sh.getName()+'.';
  });
}
function capNhatKhiDoiBoLoc_(e) {
  if (!e || !e.range || !e.source ||
      e.source.getId() !== SPREADSHEET_ID) return;
  const sh = e.range.getSheet();
  if (sh.getName() !== reportName_(DEFAULT_GAME) ||
      !reportOwned_(sh)) return;
  const r = e.range.getRow(), c = e.range.getColumn();
  const endR = r+e.range.getNumRows()-1;
  const endC = c+e.range.getNumColumns()-1;
  if (![[4,2],[4,8],[5,2],[5,8],[6,2]].some(function(a) {
    return r <= a[0] && endR >= a[0] &&
      c <= a[1] && endC >= a[1];
  })) return;
  locked_(function() {
    refreshReport_(sh,DEFAULT_GAME,reportRecords_(sheets_()));
    SpreadsheetApp.flush();
  });
}

// Chấm từng cá bằng khóa lượt làm hiện có. Không công bố đáp án trước xác nhận.
function fishingAttempt_(sheets,p) {
  const found = readAttempt_(sheets.journal,p), a = found.data;
  if (p.gameId !== a.game.id || p.version !== a.game.version) {
    throw new Error('Bài hoặc phiên bản không khớp lượt làm.');
  }
  if (a.answerPolicy !== 'first_confirm_v1') {
    throw new Error('Lượt cũ dùng cách chơi đoàn tàu. Hãy hoàn tất ở bản cũ hoặc bắt đầu lượt câu cá mới.');
  }
  return found;
}
function fishingState_(found) {
  const a = found.data;
  return {
    status:found.status,answerPolicy:a.answerPolicy,
    catches:a.fishAnswers.map(function(v,i) {
      return v === null ? null : {
        answer:v,correct:v === a.game.questions[i].correctIndex
      };
    })
  };
}
function getFishingState(p) {
  return locked_(function() {
    return fishingState_(fishingAttempt_(sheets_(),p));
  });
}
function gradeFishingAnswer(p) {
  return locked_(function() {
    const sheets = sheets_(), found = fishingAttempt_(sheets,p);
    const a = found.data, i = p.questionIndex, v = p.answer;
    if (!Number.isInteger(i) || i < 0 || i >= a.game.questions.length ||
        !Number.isInteger(v) || v < 0 || v >= a.game.questions[i].options.length) {
      throw new Error('Câu hỏi hoặc lựa chọn không hợp lệ.');
    }
    const old = a.fishAnswers[i];
    if (old !== null) {
      if (old !== v) throw new Error('Câu này đã chốt lần xác nhận đầu tiên. Không thể đổi đáp án.');
      return {questionIndex:i,answer:old,correct:old === a.game.questions[i].correctIndex,isDuplicate:true};
    }
    if (found.status !== 'STARTED' || a.finishedAt) throw new Error('Lượt làm đã chốt.');
    if (Date.now()-a.startedAt > 24*3600000) throw new Error('Lượt làm quá 24 giờ. Hãy bắt đầu lượt mới.');
    a.fishAnswers[i] = v;
    sheets.journal.getRange(found.row,3).setValue(JSON.stringify(a));
    SpreadsheetApp.flush();
    return {questionIndex:i,answer:v,correct:v === a.game.questions[i].correctIndex,isDuplicate:false};
  });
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
  PropertiesService.getScriptProperties().setProperty('CM_CONFIG_REPORT_REV_04',cfg.revision);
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
    if(PropertiesService.getScriptProperties().getProperty('CM_CONFIG_REPORT_REV_04')!==cfg.revision)refreshOwnConfigReport_(cfg);
  });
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

return {capNhatKhiDoiBoLoc_,doGet,dongBoCauHinhDinhKy_,getFishingState,getGameData,getLeaderboard,getSharedConfig,getTeacherFilters,getTeacherLeaderboard,gradeFishingAnswer,khoiTaoChuyenGiao_,saveSharedConfig,startGame,submitGame,teacherLogin,teacherLogout};
})();
const bank=SC_GAME4, allowed=new Set(["getGameData", "startGame", "submitGame", "checkGardenAnswer", "getFishingState", "gradeFishingAnswer", "checkAnswer", "checkMiningAnswer", "getMiningState", "getRunnerState", "answerRunner", "checkBubbleAnswer", "getBubbleState", "checkTreasureAnswer", "getTreasureState", "checkBellAnswer", "getBellState", "checkMillionAnswer", "getMillionState", "useMillionLifeline", "checkFarmAnswer", "getFarmState"]);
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
