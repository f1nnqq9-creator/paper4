"use strict";
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const main = $('#main'), dialog = $('#picker');
const paths = {
 map:'M2 9h6v6H2zM16 3h6v6h-6zM16 15h6v6h-6zM8 12h4V6h4m-4 6v6h4',
 book:'M12 6C9 4 6 4 2 4v15c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 2v15',
 case:'M4 7h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V9q0-2 2-2M8 7V4q0-1 1-1h6q1 0 1 1v3M2 12q10 4 20 0M12 13v3',
 cpu:'M6 5h12q1 0 1 1v12q0 1-1 1H6q-1 0-1-1V6q0-1 1-1M9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
 people:'M13 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M17 4a4 4 0 0 1 0 8m1 2a5 5 0 0 1 4 5v2',
 heart:'M12 21 4 13C-3 5 7 0 12 7c5-7 15-2 8 6zM3 12h5l2-3 3 7 2-4h6',
 bag:'M4 7h16l1 14H3zM8 10V6a4 4 0 0 1 8 0v4',
 film:'M3 4h18v16H3zM7 4v16M17 4v16M3 9h4m10 0h4M3 15h4m10 0h4M7 12h10',
 city:'M2 21h20M4 21V8h6m0 13V3h9v18m-6-14h2m-2 4h2m-2 4h2M7 12v1m0 3v1',
 scale:'M12 3v18M7 21h10M3 7l9-2 9 2M5 7l-4 9h8zm14 0-4 9h8zM1 16q4 5 8 0m6 0q4 5 8 0',
 leaf:'M5 18C-2 4 14 7 21 3c1 16-7 19-16 15ZM3 21l12-11',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 save:'M6 3h12q1 0 1 1v17l-7-5-7 5V4q0-1 1-1Z',
 moon:'M21 13A9 9 0 0 1 11 3a9.2 9.2 0 1 0 10 10Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0M16 16l5 5',
 shuffle:'M3 6h2c6 0 8 12 14 12h3m-4-4 4 4-4 4M3 18h2q2 0 4-3m6-6q2-3 4-3h3m-4-4 4 4-4 4',
 down:'m6 9 6 6 6-6', right:'m9 5 7 7-7 7', back:'M20 12H4m7 7-7-7 7-7', x:'m6 6 12 12M6 18 18 6',
 sort:'M8 20V4L4 8m4-4 4 4m4-4v16l-4-4m4 4 4-4',check:'m4 12 5 5 11-11',flag:'M5 22V4c5-4 10 4 15 0v11c-5 4-10-4-15 0',
 reset:'M3 11a9 9 0 1 1 1 6M3 4v7h7',play:'M6 4l14 8-14 8z', pause:'M8 5v14M16 5v14',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
 note:'M14 3H5v18h14V8zm0 0v5h5M9 12h6m-6 4h5', arrow:'M4 12h16m-6-6 6 6-6 6', plus:'M12 5v14M5 12h14'
};
function ic(key,size=18){return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key]}"/></svg>`}
const esc = s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const strip = s=>s.replace(/<[^>]+>/g,' ').replaceAll('&amp;','&');
const norm = s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘]/g,"'").replace(/[\s-]+/g,' ').trim();
const {topics,groups,questions}=BANK;
const groupNames=Object.keys(groups), entries=Object.entries;
const total=questions.length, irCount=questions.reduce((n,q)=>n+q.b.length,0);
const displayYear=y=>y==='2012pp'?'2012 PP':y;
const years=[...new Set(questions.map(q=>q.year))].reverse();
const tasks=Object.fromEntries(entries(TASKS).map(([k,v])=>[k,v[0]]));
const related = {ai:'dv wk tr',so:'pr dv',dv:'st so',pr:'ru so',ed:'ex st',tr:'ai hs',fd:'nt cu',nt:'fd hl',gr:'sh na',to:'cu ou',ca:'jo go',wk:'ca eq',na:'an gr',cu:'to fd',fa:'pe mh',go:'ca ou',mh:'hl pe',sh:'bu gr',jo:'ca fi',gm:'dv mv',lg:'rd st',an:'na to',mv:'mu ar',eq:'wk vo',cl:'vo ou'};
const prefs='paper4.v1';
let historyData={}, memoryOnly=false;
try{historyData=JSON.parse(localStorage.getItem(prefs))||{}}catch{memoryOnly=true}
let notice;
function toast(msg){
 $('#toast').textContent=msg; $('#toast').classList.add('visible');
 clearTimeout(notice);notice=setTimeout(()=>$('#toast').classList.remove('visible'),1950);
}
const state=id=>historyData[id]||{};
const flags={save:'已收藏',flag:'待複習',check:'已練習'};
const all=questions.slice().sort((a,b)=>years.indexOf(a.year)-years.indexOf(b.year));
for(const q of all){
 q.group=topics[q.topic].group;
 q.index=norm([q.year,displayYear(q.year),q.no,q.title,q.zh,q.group,topics[q.topic].name,tasks[q.task],strip(q.reading||q.a),strip(q.p),...q.b.map(strip)].join(' '));
}
function theme(){
 const dark=document.documentElement.dataset.theme==='dark';
 $('#theme').innerHTML=ic(dark?'sun':'moon',20);
 $('#theme').setAttribute('aria-label',dark?'淺色模式':'深色模式');
}
$('#theme').onclick=()=>{
 const choice=document.documentElement.dataset.theme==='dark'?'light':'dark';
 document.documentElement.dataset.theme=choice;
 try{localStorage.setItem('p4-theme',choice)}catch{}
 theme();
};
theme();
$('#practice').innerHTML=ic('save',17)+'我的練習';
function defaults(){return {group:'',topic:'',year:'',task:'',status:'',q:'',order:'new',page:1}}
let f=defaults(), current, source='bank', lastList='', listY=0, page='', activeTab='a', selectedB=-1, clock=null;
const size=20;
const filterLabels={year:'所有年份',task:'所有題型',status:'練習狀態',group:'全部主題'};
function select(key,data,label,value=''){
 return `<label class="select"><select name="${key}" aria-label="${label}">${(key==='year'?[['',label],...years.map(y=>[y,displayYear(y)])]:entries(data)).map(([k,v])=>`<option value="${esc(k)}" ${k===value?'selected':''}>${esc(v)}</option>`).join('')}</select>${ic('down',16)}</label>`;
}
const matches=q=> (!f.year||q.year===f.year)&&(!f.task||q.task===f.task)&&(!f.status||
 (f.status==='new'?!state(q.id).check:state(q.id)[f.status]))&&norm(f.q).split(' ').every(s=>q.index.includes(s));
function results(list=all.filter(matches)){
 const out=list.filter(q=>(!f.group||q.group===f.group)&&(!f.topic||q.topic===f.topic));
 if(f.order==='old')out.sort((a,b)=>years.indexOf(b.year)-years.indexOf(a.year));
 if(f.order==='az')out.sort((a,b)=>a.title.localeCompare(b.title,'en'));
 return out;
}
function banner(title,caption,tag='HKDSE ENGLISH LANGUAGE',art=false){
 return `<div class="hero ${art?'landscape':''}"><div><div class="eyebrow">${tag}</div><h1>${title}</h1><div class="desc">${caption}</div></div>${art?'<img src="harbour.svg" alt="">':''}</div>`;
}
function bank(practice){
 const controls={year:{},task:tasks,status:{new:'未練習',...flags}};
 const tabs=practice?`<div class="tabs saved">${entries(flags).map(([k,v])=>`<button data-status="${k}" class="${k===f.status?'chosen':''}">${ic(k,16)} ${v} <small>${all.filter(q=>state(q.id)[k]).length}</small></button>`).join('')}</div>`:'';
 main.innerHTML=(practice?banner('我的練習','收藏、複習及練習進度儲存在此瀏覽器。','MY PRACTICE'):banner('口試題庫',`2012 – 2026 <i>·</i> ${total} 套試題 <i>·</i> ${irCount.toLocaleString('en')} 道個人回應題`,undefined,true))
 +tabs+`<div class="toolbar">
 <label class="search">${ic('search',21)}<input id="search" autocomplete="off" type="search" placeholder="搜尋題目、關鍵字或題號" aria-label="搜尋題目、關鍵字或題號" value="${esc(f.q)}"><kbd>/</kbd></label>
 <div class="compact">${select('group',{'':'全部主題',...Object.fromEntries(groupNames.map(g=>[g,g]))},'主題',f.group)}</div>
 ${entries(controls).filter(([k])=>!(practice&&k==='status')).map(([key,data])=>select(key,{'':filterLabels[key],...data},filterLabels[key],f[key])).join('')}
 <button class="primary" data-act="random">${ic('shuffle',18)}隨機抽題</button></div>
 <div class="layout"><aside id="side"></aside><section id="results"></section></div>`;
 $('#search').oninput=e=>{f.q=e.target.value;f.page=1;refresh()};
 refresh();
}
function bookmark(q){
 const yes=!!state(q.id).save;
 return `<button class="iconbtn mark" data-id="${q.id}" data-toggle="save" aria-label="${yes?'取消收藏':'收藏'} ${q.id}" title="${yes?'取消收藏':'收藏'}" aria-pressed="${yes}">${ic('save',19)}</button>`;
}
function row(q){
 const s=state(q.id);
 return `<div class="row">
 <a class="question" href="#q/${q.id}">
 <span class="paper"><b>${displayYear(q.year)}</b><span>${q.no}</span></span>
 <span class="text"><strong lang="en">${esc(q.title)}</strong><span class="meta">${topics[q.topic].name}<i>·</i>${tasks[q.task]}${s.check?`<em>${ic('check',14)}已練習</em>`:''}${s.flag?`<em>${ic('flag',13)}待複習</em>`:''}</span></span>
 </a>${bookmark(q)}<a class="chevron" href="#q/${q.id}" aria-hidden="true" tabindex="-1">${ic('right',16)}</a></div>`;
}
function refresh(){
 const pool=all.filter(matches), list=results(pool), limit=Math.max(1,Math.ceil(list.length/size));
 f.page=Math.max(1,Math.min(limit,f.page));
 const groupList=['',...groupNames].map(g=>`<button data-group="${g}" aria-pressed="${f.group===g}">${ic(groups[g]||'grid',18)}${g||'全部主題'}<span>${g?pool.filter(q=>q.group===g).length:pool.length}</span></button>`).join('');
 $('#side').innerHTML='<h3>按主題瀏覽</h3>'+groupList;
 const chips=f.group?`<div class="chips">${[['',{name:'全部'}],...entries(topics).filter(([,v])=>v.group===f.group)].map(([k,t])=>`<button data-topic="${k}" aria-pressed="${k===f.topic}">${t.name}</button>`).join('')}</div>`:'';
 const hasFilter=f.group||f.year||f.task||f.q||page==='bank'&&f.status;
 const clear=hasFilter?'<button class="link small" data-act="clear">清除篩選</button>':'';
 const p=f.page;
 const nums=Array.from({length:limit},(_,i)=>i+1).filter(i=>i===1||i===limit||Math.abs(i-p)<=1);
 const pages=limit>1?`<div class="pagination"><button data-page="${p-1}" ${p===1?'disabled':''}>‹</button>${nums.map((i,j)=>(i-nums[j-1]>1?'…':'')+`<button data-page="${i}" aria-pressed="${i===p}">${i}</button>`).join('')}<button data-page="${p+1}" ${p===limit?'disabled':''}>›</button></div>`:'';
 $('#results').innerHTML=`<div class="listtitle"><h2 aria-live="polite">${f.group|| (page==='practice'?flags[f.status]:'全部試題')} <small>${list.length}</small></h2>${clear}
 <label class="sort">${ic('sort',16)} ${select('order',{new:'年份由新至舊',old:'年份由舊至新',az:'標題 A – Z'},'排序',f.order)}</label></div>${chips}
 ${list.length?list.slice((p-1)*size,p*size).map(row).join('')+pages:`<div class="empty">${ic(hasFilter?'search':'save',32)}<h3>${hasFilter?'沒有符合條件的試題':'還沒有'+flags[f.status]+'的試題'}</h3>${hasFilter?'<button class="link" data-act="clear">顯示所有試題</button>':'<a class="link" href="#bank">前往題庫</a>'}</div>`}`;
 $('[data-act=random]').disabled=!list.length;
}

function topicsPage(){
 const rows=groupNames.map(g=>[g,all.filter(q=>q.group===g)]).sort((a,b)=>b[1].length-a[1].length);
 main.innerHTML=banner('分類練習','按可共用的論點和語料分類。選一個子題，集中練習相近的試題。','BY TOPIC')+
 `<div class="indexgrid">${rows.map(([g,set])=>`<section class="panel"><button class="wide" data-browse="${g}">${ic(groups[g],21)}${g}<span>${set.length} 套 ${ic('right',14)}</span></button><div class="bar"><div style="width:${100*set.length/rows[0][1].length}%"></div></div>${entries(topics).filter(([,t])=>t.group===g).map(([k,t])=>`<button data-browse="${k}">${t.name}<span>${set.filter(q=>q.topic===k).length}</span></button>`).join('')}</section>`).join('')}</div>`;
}
function report(year){
 const [a,b]=REPORTS[year];
 return `<div class="note"><h4>Part A <span>小組討論</span></h4><p>${a}</p><h4>Part B <span>個人回應</span></h4><p>${b}</p></div>`;
}
const reportYears=Object.keys(FULL_REPORTS).reverse();
let reportScroll=0, expandedYears=[];
function original(year){
 return `<a class="original soft" href="#report/${year}" aria-label="${year} 年考評報告原文">${ic('book',16)}原文</a>`;
}
function notesPage(){
 main.innerHTML=banner('考評報告','按年份閱讀英文原文，或先看小組討論和個人回應的中文摘要。','EXAMINERS’ REPORTS')+
 `<div class="reading annual">${reportYears.map(year=>{
 const linked=all.filter(q=>q.year===year&&CITED[q.id]);
 return `<section class="yearrow"><div><h2>${year}</h2>${original(year)}</div>
 <div>${REPORTS[year]?report(year):'<h3>校本評核 SBA</h3><p>本年公開口試取消，報告只收錄校本評核的個人短講、小組互動及建議。</p>'}
 ${linked.length?`<details data-examples="${year}" ${expandedYears.includes(year)?'open':''}><summary>${linked.length} 個試題例子 ${ic('down',16)}</summary>${linked.map(q=>`<div class="cite"><a class="link" href="#q/${q.id}">${q.no}　${esc(q.title)} ${ic('arrow',15)}</a><p>${CITED[q.id]}</p></div>`).join('')}</details>`:''}
 ${REPORTS[year]?`<button class="link" data-year="${year}">練習 ${year} 年試題 ${ic('arrow',16)}</button>`:''}</div></section>`}).join('')}</div>`;
}
function reader(year){
 const {headings,body,pages}=FULL_REPORTS[year];
 const label=title=>title.startsWith('School-based')?'SBA · 校本評核':title==='Paper 4'?'Paper 4 · 口試':esc(title);
 const back=`<a href="#notes">${ic('back',16)}考評報告</a>`;
 main.innerHTML=`<div class="trail">${back}<label>年份 <select name="reportYear">${reportYears.map(y=>`<option ${y===year?'selected':''}>${y}</option>`).join('')}</select></label></div>
 <div class="readerTitle"><div class="eyebrow">HKDSE ENGLISH LANGUAGE</div><h1>${year} 考評報告</h1>
 <div class="desc">${REPORTS[year]?'Paper 4 口試及校本評核':'本年口試取消，僅收錄校本評核'} · 原報告第 ${pages} 頁</div></div>
 <div class="reader"><aside aria-label="報告目錄">
 <div class="outline">${headings.map(([level,title],i)=>`<button class="level${level}" data-jump="${i}">${label(title)}</button>`).join('')}
 <a class="link" href="#notes">${ic('back',15)}返回年度列表</a></div>
 <div class="compactNav">${back}<select aria-label="跳至章節" name="jump"><option value="">跳至章節</option>${headings.map(([level,title],i)=>`<option value="${i}">${level===2?'':'　'}${label(title)}</option>`).join('')}</select></div></aside>
 <article lang="en">${body}
 <div class="readerEnd" lang="zh-HK"><p>本文由掃描版轉錄及排版，保留報告所列的錯誤示例。個別字詞及符號可能有辨識誤差。</p>
 <div class="trail">${back}${REPORTS[year]?`<button class="link" data-year="${year}">練習 ${year} 年試題 ${ic('arrow',16)}</button>`:''}</div></div></article></div>`;
}
function jumpToPart(id){
 const target=document.getElementById('part-'+id);
 if(target){target.focus({preventScroll:true});target.scrollIntoView()}
}
function aboutPage(){
 main.innerHTML=banner('資料來源與使用說明','HKDSE English Language · Paper 4 Speaking','ABOUT')+
 `<div class="reading copy"><h2>試題範圍</h2><p>2012 至 2019 年及 2023 至 2026 年共 ${total-3} 套，另有 2012 PP 三套練習卷。根據所提供的考評報告，2020 至 2022 年口試取消。</p>
 <p>英文題文保留原有用字及缺字註記。2025 及 2026 年有配圖的題目附上試卷原圖，其餘年份保留文字圖說。2024 年 1.2 及 7.3 有原檔註解。Part A 題目頁另設「中文逐行對照」按鍵，可一鍵顯示或隱藏對應的繁體中文翻譯。</p>
 <h2>怎樣練習</h2><p>可搜尋英文材料、個人回應題、中文主題詞或「2026 1.1」。隨機抽題只會從目前的篩選結果中抽取。每套試題歸入一個主題和一個子題，題型按主要討論任務歸類。分類練習的橫條以收錄最多的類別為基準。</p>
 <p>先用 10 分鐘閱讀材料和記關鍵字，再進行 8 分鐘小組討論（三人組用 6 分鐘）。在 Part B 可隨機抽一道問題，練習最多一分鐘的個人回應。可在「練習提示」查看建議；選取個人回應題會顯示相應的練習框架。時間分段僅供練習參考。</p>
 <p>在「練習提示」打開思路圖，依次審題、提出觀點、回應追問和試講。示範句可以改寫後存進<a href="#studio" class="link">武器庫</a>。按口試場景選實戰戰術，按題目找詞彙，或到<a class="link" href="#studio/library">素材庫</a>搜尋完整分類。在「我的句庫」列印或另存 PDF。下載備份可將句庫帶到另一部裝置或另一個網址，匯入時會合併相同內容。</p>
 <p>可從瀏覽器將本站加到主畫面。首次連線並完成快取後，可離線使用題庫、武器庫及考評報告。配圖在開啟相應題目時才載入及快取。</p>
 <p>個人句庫、收藏、待複習及已練習標記只會保存在目前瀏覽器。清除網站資料或使用私人瀏覽可能令紀錄消失。</p>
 <h2>資料與編輯</h2><p>本站為獨立練習工具，與考評局沒有隸屬關係。考評報告英文原文按年從掃描本轉錄，保留發音和語法錯誤示例。個別字詞和符號可能有辨識誤差。中文摘要供快速查閱。「本題例子」只採用報告有明確對應題號的內容。分類、中文檢索詞、練習提示與英文示例由本站編寫，並非官方評分準則或標準答案。原題及報告權利歸各自權利人所有。</p>
 <div class="chips"><a href="#notes">考評報告</a></div></div>`;
}
const stages={prep:['準備',600],four:['四人討論',480],three:['三人討論',360],ir:['個人回應',60]};
function newClock(mode){
 const duration=stages[mode][1]*1000;
 clock={mode,duration,left:duration,end:0};
}
function timeString(){
 const s=Math.ceil(clock.left/1000);
 return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
}
function tick(){
 if(!clock||!clock.end)return;
 clock.left=Math.max(0,clock.end-Date.now());
 if(!clock.left){clock.end=0;toast('時間到');renderClock();return}
 if($('#time')){$('#time').textContent=timeString();$('#line').style.width=clock.left/clock.duration*100+'%'}
}
setInterval(tick,200);
function renderClock(){
 const data=Object.fromEntries(entries(stages).map(([k,[v,d]])=>[k,v+' · '+d/60+' 分鐘']));
 $('#timer').innerHTML=`<div class="timing">${ic('clock',18)}${select('mode',data,'計時階段',clock.mode)}</div><div id="time" role="timer">${timeString()}</div>
 <div class="bar"><div id="line" style="width:${clock.left*100/clock.duration}%"></div></div>
 <div class="clockButtons"><button class="primary" data-act="play">${ic(clock.end?'pause':'play',15)}${clock.end?'暫停':!clock.left?'再練一次':clock.left===clock.duration?'開始計時':'繼續'}</button>
 <button class="border" data-act="reset" aria-label="重設計時器" title="重設計時器">${ic('reset')}</button></div>`;
}
function detail(q){
 current=q;activeTab='a';selectedB=-1;newClock('prep');
 const topic=topics[q.topic], s=state(q.id);
 main.innerHTML=`<div class="trail"><a href="#${source}">${ic('back',17)}返回${({practice:'我的練習',notes:'考評報告',bank:'題庫'})[source]||'題庫'}</a>
 <div class="actions">${entries(flags).map(([k,v])=>`<button data-id="${q.id}" data-toggle="${k}" aria-pressed="${!!s[k]}">${ic(k,17)}<span>${k==='save'?'收藏':v}</span></button>`).join('')}</div></div>
 <div class="titleblock"><div class="eyebrow">${displayYear(q.year)}　/　${q.no}</div><h1 lang="en">${esc(q.title)}</h1>
 <div class="desc">${q.zh}<i>·</i><button data-browse="${q.topic}">${topic.name}</button><i>·</i>${tasks[q.task]}</div></div>
 <div class="detail"><article><div class="tabs">${[['a','Part A','小組討論'],['b','Part B','個人回應'],['tips','','練習提示']].map(([k,v,n])=>`<button data-tab="${k}">${v}${v?' ':''}<span>${n}</span></button>`).join('')}</div>
 <div id="article"></div></article>
 <aside class="tools"><div class="panel" id="timer"></div>
 <div class="more"><h3>同一子題</h3>${all.filter(x=>x.topic===q.topic&&x!==q).slice(0,3).map(x=>`<a href="#q/${x.id}"><small>${displayYear(x.year)} · ${x.no}</small>${esc(x.title)}</a>`).join('')}
 <button class="link" data-browse="${q.topic}">查看全部 ${topic.name} ${ic('arrow',15)}</button></div></aside></div>`;
 renderClock();renderTab();
}
function model(question){
 if(ANSWERS[current.id])return studio.individual(current,selectedB);
 const [,kind,...steps]=IR.find(([re])=>re.test(strip(question)));
 return `<div class="model"><h4>${kind}題 · 60 秒練習建議</h4>${steps.map((v,i)=>`<p><b>${['0–10s','10–45s','45–60s'][i]}</b>${v}</p>`).join('')}</div>`;
}
let showZh=false;
function bilingualPartA(q){
 const aHtml=q.reading||q.a, pHtml=q.p;
 if(!showZh||typeof ZH_TRANS==='undefined'||!ZH_TRANS[q.id])return `${aHtml}<section class="prompt">${pHtml}</section>`;
 const zh=ZH_TRANS[q.id], re=/<p[^>]*>[\s\S]*?<\/p>|<table[^>]*>[\s\S]*?<\/table>/g;
 const aBlocks=aHtml.match(re)||[], pBlocks=pHtml.match(re)||[];
 if(aBlocks.length+pBlocks.length!==zh.length)return `${aHtml}<section class="prompt">${pHtml}</section>`;
 let i=0;
 const interleave=blocks=>blocks.map(b=>{const t=zh[i++];return t?`${b}<div class="zh-line" lang="zh-HK">${t}</div>`:b;}).join('\n');
 return `${interleave(aBlocks)}<section class="prompt">${interleave(pBlocks)}</section>`;
}
// Place each scan beside its original paragraph after aligning bilingual text.
const paperPhotos={
 '2026-1.1':[['images/2026/1.1.webp','Two years ago,',454,264,'right','']],
 '2026-2.1':[['images/2026/2.1.webp','The matcha revolution',387,260,'right','']],
 '2026-5.3':[['images/2026/5.3.webp','A desk in the co-working space',554,353,'right','']],
 '2025-1.1':[['images/2025/1.1.webp','How many years must a fencer train',567,379,'left','兩名劍擊運動員在比賽中交鋒的照片（右側選手褲腿印有「ITA」字樣）。']],
 '2025-1.3':[['images/2025/1.3.webp','During the 1990s, as personal computers',550,310,'right','桌面電腦與智能手機對比圖示（PC vs Smartphone）。']],
 '2025-2.1':[['images/2025/2.1.webp','Many will have noted the growing trend',549,443,'right','滿載日用品及食品的超市購物車在貨架通道推行的照片。']],
 '2025-4.1':[['images/2025/4.1.webp','The story follows an ordinary 10-year-old girl,',601,297,'left','動畫電影《千與千尋》劇照，顯示無臉男、千尋及白龍。']],
 '2025-4.3':[['images/2025/4.3.webp','Inclusion is an important principle of Scouting.',551,414,'right','一群童軍在樹林營地帳篷前席地圍坐進行活動的照片。']],
 '2025-5.1':[['images/2025/5.1.webp','Scaffolders perched on bamboo frames',531,360,'right','搭棚工人在高樓外圍及「押」字招牌旁的竹棚上工作。']],
 '2025-6.1':[['images/2025/6.1.webp','Redress, an NGO promoting sustainability',562,319,'left','二手服裝快閃店內顧客選購衣物及陳列展示的照片。']],
 '2025-6.3':[
  ['images/2025/6.3-a.webp','Swim with turtles in Australia',513,332,'left','潛水員在海中與海龜一同游泳的照片。'],
  ['images/2025/6.3-b.webp','Visit a volcanic cave in Iceland',345,480,'right','探險者垂降進入冰島火山洞穴的照片。'],
  ['images/2025/6.3-c.webp','See the starry night in Morocco',440,400,'left','摩洛哥沙漠夜空中閃耀的繁星與銀河照片。']
 ],
 '2025-7.1':[['images/2025/7.1.webp','Thousands have taken up urban beekeeping',520,280,'right','養蜂人在城市高樓天台穿著防護裝備檢查蜂箱的照片。']],
 '2025-7.2':[['images/2025/7.2.webp','These are words that are shown on the bottom',487,409,'right','電影截圖，畫面下方顯示英文字幕「I don\'t know, but whoever he is, he\'s richer than he was」。']],
 '2025-8.1':[['images/2025/8.1.webp','Carrying three lenses, two cameras',369,545,'left','堅尼地城海旁街道景觀照片，可見雙層巴士、商店招牌及維多利亞港與對岸山景。']],
 '2025-8.2':[
  ['images/2025/8.2-a.webp','In 1985, a little Italian plumber',504,432,'left','經典電子遊戲《Super Mario Bros》第一關（WORLD 1-1）遊戲畫面截圖。'],
  ['images/2025/8.2-b.webp','At the time, video games were usually created',392,473,'right','跳躍中的瑪利歐（Mario）立體人物插畫。']
 ]
};
function placePaperPhoto(q){
 const items=paperPhotos[q.id];
 if(!items)return;
 const captions=$$('.papertext > p.caption').filter(p=>/^\[Images?:[\s\S]*\]$/i.test(p.textContent.trim()));
 const normTxt=s=>s.replace(/[\u2018\u2019]/g,"'").replace(/[\u201C\u201D]/g,'"').replace(/\s+/g,' ').trim();
 const ps=$$('.papertext > p').filter(p=>!p.classList.contains('caption')&&!p.classList.contains('heading'));
 items.forEach(([file,start,width,height,side,altText],idx)=>{
  const paragraph=ps.find(p=>normTxt(p.textContent).startsWith(normTxt(start)));
  if(!paragraph)return;
  const cap=captions[idx]||null;
  const img=new Image(width,height);
  img.className='paper-photo'+(side==='left'?' left':'')+(items.length>1?' clear':'');
  img.alt=altText||(cap?cap.textContent.replace(/^\[Images?:\s*|\]$/gi,''):'').trim();
  img.lang='zh-HK';
  img.decoding='async';
  img.loading='lazy';
  img.onerror=()=>{
   if(cap)img.replaceWith(cap);
   else{const p=document.createElement('p');p.className='caption';p.textContent=`[Image: ${img.alt}]`;img.replaceWith(p)}
  };
  img.src=file;
  if(cap)cap.remove();
  paragraph.before(img);
 });
}
function renderTab(){
 const q=current,t=topics[q.topic], [kind,tip,line]=TASKS[q.task];
 $$('[data-tab]').forEach(b=>b.classList.toggle('chosen',activeTab===b.dataset.tab));
 const next=`<button data-tab="b" class="link next">Part B 個人回應 ${ic('arrow',17)}</button>`;
 if(activeTab==='a'){
 const hasZh=typeof ZH_TRANS!=='undefined'&&ZH_TRANS[q.id];
 $('#article').innerHTML=`<div class="papertext" lang="en"><div class="partHead partAHead" lang="zh-HK"><h2>${q.partA}</h2>${hasZh?`<button class="soft" data-act="toggle-zh" aria-pressed="${showZh}">${ic('book',16)}${showZh?'隱藏中文對照':'中文逐行對照'}</button>`:''}</div>${q.reading?'<p class="edited" lang="zh-HK">原稿有缺字，帶虛線的文字為推補內容。</p>':''}${bilingualPartA(q)}</div><div class="partHead"><button data-open-guide class="link next">本題拆解 · 思路圖 ${ic('map',17)}</button>${next}</div>`;
 placePaperPhoto(q);
 }else if(activeTab==='b'){
 $('#article').innerHTML=`<div class="partHead"><h2>${q.partB}</h2><button class="soft" data-act="draw">${ic('shuffle',16)}抽一題</button></div>
 ${selectedB<0?'<p class="muted hint">選一道題查看答題思路，或抽一題限時練習。</p>':''}
 <div class="ir">${q.b.map((b,i)=>`<div class="irq ${i===selectedB?'selected':''}"><button data-ir="${i}" aria-expanded="${i===selectedB}"><b>${i+1}.</b><span lang="en">${b}</span>${ic('down',16)}</button>${i===selectedB?model(b):''}</div>`).join('')}</div>`;
 }else{
 const other=(related[q.topic]||entries(topics).filter(([k,v])=>v.group===q.group&&k!==q.topic).map(([k])=>k).join(' ')).split(' ').slice(0,2);
 $('#article').innerHTML=`<div class="copy">${studio.tips(q)}
 ${CITED[q.id]?`<div class="focus"><h3>考評報告 · 本題例子</h3><p>${CITED[q.id]}</p></div>`:''}
 ${REPORTS[q.year]?`<h2>${q.year} 考評報告 · 年度觀察</h2>${report(q.year)}${original(q.year)}`:'<p>2012 PP 為練習卷，所附報告沒有這套練習卷的評語。</p>'}
 <h3>延伸主題</h3><div class="chips">${other.map(k=>`<button data-browse="${k}">${topics[k].name}</button>`).join('')}</div>${next}</div>`;
 }
}
function changeTab(tab){
 activeTab=tab;
 if((tab==='b'&&clock.mode!=='ir')||(tab==='a'&&clock.mode==='ir')){
  if(!clock.end){newClock(tab==='b'?'ir':'prep');renderClock()}
 }
 renderTab();
 const bar=$('.detail');
 if(bar.getBoundingClientRect().top<0)bar.scrollIntoView();
}
function chooseIR(i,random=false){
 selectedB=i;
 if(i>=0&&(random||clock.mode!=='ir'||!clock.end)){newClock('ir');renderClock()}
 renderTab();
 if(random){
  const timer=$('#timer');
  dialog.innerHTML=`<div class="dialogTop"><div class="eyebrow">PART B　 /　 ${i+1} OF ${current.b.length}</div><button class="iconbtn" data-act="close" aria-label="關閉">${ic('x',20)}</button></div><h2 lang="en">${current.b[i]}</h2>
  <div id="popupClock"></div><button data-act="draw" class="link">${ic('shuffle',16)}再抽一題</button>`;
  $('#popupClock').append(timer);
  if(!dialog.open)dialog.showModal();
 }
}
dialog.onclose=()=>{if($('#popupClock #timer')&&$('.tools'))$('.tools').prepend($('#timer'))};
dialog.onclick=e=>{
 if(e.target!==dialog)return;
 const box=dialog.getBoundingClientRect();
 if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dialog.close();
};

function mark(id,key,button){
 const s=historyData[id]??={};
 s[key]=!s[key];
 try{localStorage.setItem(prefs,JSON.stringify(historyData))}catch{memoryOnly=true}
 toast(memoryOnly?'目前只能暫存於本頁':s[key]?flags[key]:'已取消'+({save:'收藏',flag:'待複習',check:'已練習'})[key]);
 if(current)button.setAttribute('aria-pressed',s[key]);
 else if(page==='practice')bank(true);
 else refresh();
}
function browse(options){
 f={...defaults(),...options};source='bank';listY=0;lastList='bank';
 if(location.hash==='#bank')route();else location.hash='bank';
}
document.addEventListener('change',e=>{
 if(e.target.closest('#workbox'))return;
 const {name,value}=e.target;
 if(name==='reportYear'){location.hash='report/'+value;return}
 if(name==='jump'){if(value)jumpToPart(value);e.target.value='';return}
 if(name==='mode'){newClock(value);renderClock();return}
 if(!(name in f))return;
 f[name]=value;f.page=1;
 if(name==='group')f.topic='';
 refresh();
});
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');
 if(!b)return;
 const d=b.dataset;
 if('jump' in d)jumpToPart(d.jump);
 else if('browse' in d){
  const k=d.browse;
  browse(topics[k]?{group:topics[k].group,topic:k}:{group:k});
 }else if('year'in d)browse({year:d.year});
 else if('status'in d){f={...defaults(),status:d.status};bank(true)}
 else if('topic'in d||'group'in d){
  if('group'in d){f.group=d.group;f.topic=''}else f.topic=d.topic;
  f.page=1;refresh();
  if($('.toolbar').getBoundingClientRect().top<0)$('.toolbar').scrollIntoView();
 }else if(d.page){f.page=Number(d.page);refresh();$('.toolbar').scrollIntoView()}
 else if(d.toggle)mark(d.id,d.toggle,b);
 else if("openGuide" in d)changeTab("tips");
 else if(d.tab)changeTab(d.tab);
 else if('ir'in d)chooseIR(selectedB===+d.ir?-1:+d.ir);
 else if(d.act==='draw'){
  const ids=current.b.map((_,i)=>i).filter(i=>i!==selectedB);
  chooseIR(ids[Math.floor(Math.random()*ids.length)],true);
 }else if(d.act==='toggle-zh'){showZh=!showZh;renderTab()}
 else if(d.act==='close')dialog.close();
 else if(d.act==='random'){
  const list=results();
  if(list.length)location.hash='q/'+list[Math.floor(Math.random()*list.length)].id;
 }else if(d.act==='clear'){f={...defaults(),status:page==='practice'?f.status:''};bank(page==='practice')}
 else if(d.act==='reset'){newClock(clock.mode);renderClock()}
 else if(d.act==='play'){
  if(clock.end){tick();clock.end=0}
  else {if(!clock.left)clock.left=clock.duration;clock.end=Date.now()+clock.left}
  renderClock();
 }else if(b.hash==='#bank'&&page==='bank')browse({});
});
document.addEventListener('keydown',e=>{
 if(e.key==='/'&&$('#search')&&!/input|select/i.test(e.target.tagName)&&!e.metaKey&&!e.ctrlKey){
  e.preventDefault();$('#search').focus();
 }
});
history.scrollRestoration='manual';
let returnQuestion=null;
function route(){
 studio.close();
 const [dest,id,sub]=location.hash.slice(1).split('/');
 if(dialog.open)dialog.close();
 const old=page;
 if(old==='notes'){
  reportScroll=scrollY;
  expandedYears=$$('details[open]').map(el=>el.dataset.examples);
 }
 page=['q','studio','report','topics','notes','practice','about'].includes(dest)?dest:'bank';
 if(page==='report'&&!reportYears.includes(id))page='notes';
 const q=page==='q'&&all.find(q=>q.id===id);
 if(page==='q'&&!q)page='bank';
 if((old==='bank'||old==='practice')&&page==='q'){source=old;listY=scrollY}
 else if(old==='notes'&&page==='q')source='notes';
 if(page==='q'&&!old)source='bank';
 let y=0;
 if(['studio','report'].includes(page)){
  if(old==='q')returnQuestion={id:current.id,tab:activeTab,b:selectedB,y:scrollY,clock};
  else if(old!=='studio'&&old!=='report')returnQuestion=null;
 }
 current=null;clock=null;
 if(q){
  detail(q);
  if((old==='studio'||old==='report')&&returnQuestion?.id===q.id){
   activeTab=returnQuestion.tab;selectedB=returnQuestion.b;clock=returnQuestion.clock;
   tick();renderClock();renderTab();y=returnQuestion.y;
  }
 }
 else if(page==='topics')topicsPage();
 else if(page==='notes'){notesPage();if(old==='report'||old==='q'&&source==='notes')y=reportScroll}
 else if(page==='report')reader(id);
 else if(page==='studio')studio.pageView(id,sub);
 else if(page==='about')aboutPage();
 else{
  if(page!==lastList)f={...defaults(),status:page==='practice'?'save':''};
  else if(old==='q'&&page===source)y=listY;
  lastList=page;
  bank(page==='practice');
 }
 if(returnQuestion&&['report','studio'].includes(page)){
  const ref=all.find(it=>it.id===returnQuestion.id);
  main.insertAdjacentHTML('afterbegin',`<div class="trail"><a href="#q/${ref.id}">${ic('back',16)}返回 ${displayYear(ref.year)} · ${ref.no}　${esc(ref.zh)}</a></div>`);
 }
 document.title=(q?displayYear(q.year)+' '+q.no+' '+q.title:$('h1').textContent)+' · Paper 4';
 $$('header a:not(.logo)').forEach(el=>el.classList.toggle('active',el.hash==='#'+(q?source:page==='report'?'notes':page)));
 window.scrollTo(0,y);
}
studio.restore();
window.addEventListener('hashchange',route);
route();


if('serviceWorker' in navigator && ['http:','https:'].includes(location.protocol)){
 window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
}
