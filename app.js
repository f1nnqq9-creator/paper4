/* Copyright (c) 2026 f1nnqq9-creator. Licensed under AGPL-3.0.
     SPDX-License-Identifier: AGPL-3.0-or-later */
"use strict";
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const main = $('#main'), dialog = $('#picker');
const paths = {
 print:'M6 9V3h12v6M6 18H3V9h18v9h-3M6 14h12v7H6zM17 11.5h1',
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
function banner(title,caption,tag='HKDSE ENGLISH LANGUAGE',art=false,action=''){
 return `<div class="hero ${art?'landscape':''}"><div><div class="eyebrow">${tag}</div><h1>${title}</h1><div class="desc">${caption}</div></div>${action}${art?'<img src="harbour.svg" alt="">':''}</div>`;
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

function paperButton(){
 return `<button class="qnav-btn paper-open" data-print-paper type="button" aria-haspopup="dialog">${ic('print',16)}列印 / PDF</button>`;
}
function topicsPage(){
 const rows=groupNames.map(g=>[g,all.filter(q=>q.group===g)]).sort((a,b)=>b[1].length-a[1].length);
 main.innerHTML=banner('分類練習','按可共用的論點和語料分類。選一個子題，集中練習相近的試題。','BY TOPIC',false,paperButton())+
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
 <p>英文題文保留原有用字及缺字註記。2012 至 2026 年各份試卷有配圖的題目均附上試卷原圖，僅保留必要的文字圖說。2024 年 1.2 及 7.3 有原檔註解。Part A 題目頁另設「中文逐行對照」按鍵，可一鍵顯示或隱藏對應的繁體中文翻譯。</p>
 <h2>怎樣練習</h2><p>可搜尋英文材料、個人回應題、中文主題詞或「2026 1.1」。隨機抽題只會從目前的篩選結果中抽取。每套試題歸入一個主題和一個子題，題型按主要討論任務歸類。分類練習的橫條以收錄最多的類別為基準。</p>
 <p>先用 10 分鐘閱讀材料和記關鍵字，再進行 8 分鐘小組討論（三人組用 6 分鐘）。在 Part B 可隨機抽一道問題，練習最多一分鐘的個人回應。可在「練習提示」查看建議；選取個人回應題會顯示相應的練習框架。時間分段僅供練習參考。</p>
 <p>在「練習提示」打開思路圖，依次審題、提出觀點、回應追問和試講。示範句可以改寫後存進<a href="#studio" class="link">武器庫</a>。按口試場景選實戰戰術，按題目找詞彙，或到<a class="link" href="#studio/library">素材庫</a>搜尋完整分類。在「我的句庫」列印或另存 PDF。下載備份可將句庫帶到另一部裝置或另一個網址，匯入時會合併相同內容。</p>
 <p>可從瀏覽器將本站加到主畫面。首次連線並完成快取後，可離線使用題庫、武器庫及考評報告。配圖在開啟相應題目時才載入及快取。</p>
 <p>個人句庫、收藏、待複習及已練習標記只會保存在目前瀏覽器。清除網站資料或使用私人瀏覽可能令紀錄消失。</p>
 <p>本站使用 Cloudflare Web Analytics 統計瀏覽量、造訪次數及載入效能。統計不使用 Cookie，也不會上傳你的句庫或練習紀錄。</p>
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
 const r=results(), navList=r.some(x=>x.id===q.id)?r:all;
 const idx=navList.findIndex(x=>x.id===q.id), prev=idx>0?navList[idx-1]:null, next=idx>=0&&idx<navList.length-1?navList[idx+1]:null;
 main.innerHTML=`<div class="trail"><a href="#${source}">${ic('back',17)}返回${({practice:'我的練習',notes:'考評報告',bank:'題庫'})[source]||'題庫'}</a>
 <div class="actions">${entries(flags).map(([k,v])=>`<button data-id="${q.id}" data-toggle="${k}" aria-pressed="${!!s[k]}">${ic(k,17)}<span>${k==='save'?'收藏':v}</span></button>`).join('')}</div></div>
 <div class="titleblock"><div class="eyebrow-row"><div class="eyebrow">${displayYear(q.year)}　/　${q.no}</div>
 <div class="qnav">${paperButton()}<button class="qnav-btn" data-go="${prev?prev.id:''}" ${prev?'':'disabled'} aria-label="上一題" title="上一題">${ic('back',16)}</button><button class="qnav-btn" data-go="${next?next.id:''}" ${next?'':'disabled'} aria-label="下一題" title="下一題">${ic('arrow',16)}</button></div></div><h1 lang="en">${esc(q.title)}</h1>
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
function bilingualPartA(q,translated=showZh){
 const aHtml=q.reading||q.a, pHtml=q.p;
 if(!translated||typeof ZH_TRANS==='undefined'||!ZH_TRANS[q.id])return `${aHtml}<section class="prompt">${pHtml}</section>`;
 const zh=ZH_TRANS[q.id], re=/<p[^>]*>[\s\S]*?<\/p>|<table[^>]*>[\s\S]*?<\/table>/g;
 const aBlocks=aHtml.match(re)||[], pBlocks=pHtml.match(re)||[];
 if(aBlocks.length+pBlocks.length!==zh.length)return `${aHtml}<section class="prompt">${pHtml}</section>`;
 let i=0;
 const interleave=blocks=>blocks.map(b=>{const w=b.startsWith('<table')?`<div class="scroll-table" tabindex="0">${b}</div>`:b;const t=zh[i++];return t?`${w}<div class="zh-line" lang="zh-HK">${t}</div>`:w;}).join('\n');
 return `${interleave(aBlocks)}<section class="prompt">${interleave(pBlocks)}</section>`;
}
// Place each scan beside its original paragraph after aligning bilingual text.
const paperPhotos={
 "2018-4.1":[["images/2018/4.1.webp","I would have to say that the industry",639,424,"right","音樂監製雷頌德坐在扶手椅上。"]],
 "2019-5.2":[["images/2019/5.2.webp","HKUST President Wei Shyy",581,329,"right","大學校園建築。"]],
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
 ],
 "2024-1.1":[["images/2024/1.1-a.webp", "Can't afford a trip to Paris", 516, 264, "left", "大批遊客在羅浮宮舉起手機拍攝《蒙娜麗莎》的照片。"], ["images/2024/1.1-b.webp", "With just a few mouse clicks,", 369, 306, "right", "線上網頁畫面「5 Things You Didn't Know About the Mona Lisa」截圖。"]],
 "2024-1.3":[["images/2024/1.3.webp", "In Hong Kong, the Cultural Centre", 399, 285, "right", "尖沙咀香港文化中心外觀照片（從維多利亞港方向拍攝）。"]],
 "2024-2.2":[["images/2024/2.2.webp", "The vehicle has a see-through top", 459, 372, "right", "概念雙層無人駕駛電車「Island」剖面設計圖，標示「See-through top」、「Wooden counters」及「Benches」。"]],
 "2024-3.3":[["images/2024/3.3-a.webp", "On Woosung Street in Jordan,", 234, 321, "left", "油麻地吳松街「Blue Fridge Project」社區雪櫃照片。"], ["images/2024/3.3-b.webp", "Food Angel is a food assistance programme", 357, 246, "right", "「惜食堂 Food Angel」食物援助計劃派發熱飯餐照片。"]],
 "2024-5.1":[["images/2024/5.1.webp", "Stars Academy is a reality show", 396, 549, "right", "《聲夢傳奇 STARS ACADEMY》節目宣傳海報。"]],
 "2024-6.1":[["images/2024/6.1-a.webp", "But does it matter? Some people think so.", 375, 219, "left", "英文藝術字「hello」手寫練習對比圖。"], ["images/2024/6.1-b.webp", "Then there are the more subjective arguments", 258, 342, "right", "中文毛筆書法「愛是蜜、生命是花」作品照片。"]],
 "2024-7.1":[["images/2024/7.1-a.webp", "The Hong Kong Science Museum features", 339, 234, "left", "香港科學館展覽設施照片。"], ["images/2024/7.1-b.webp", "Tai Kwun comprises 16 revitalised heritage buildings,", 348, 231, "right", "大館歷史建築群庭院照片。"], ["images/2024/7.1-c.webp", "Mai Po Nature Reserve in Yuen Long", 360, 168, "left", "米埔自然保護區濕地風景照片。"]],
 "2024-7.2":[["images/2024/7.2.webp", "The sleeping pods are a special type of chair", 513, 390, "right", "室內擺放的流線型午睡艙（sleeping pods）照片。"]],
 "2024-7.3":[["images/2024/7.3.webp", "The Cross Harbour Race is a popular Hong Kong", 813, 213, "block", "渡海泳吉祥物設計比賽三個候選卡通角色插畫。"]],
 "2024-8.1":[["images/2024/8.1.webp", "His creation 60 years ago this August", 405, 309, "right", "兩杯合味道杯麵照片，分別為 BIG 海鮮味（SEAFOOD）及咖哩味（CURRY）。"]],
 "2024-8.3":[["images/2024/8.3.webp", "Shopping on social media allows users", 468, 588, "right", "社交媒體購物介面截圖，顯示兩款波鞋商品與「Shop now」按鈕。"]],
 "2023-1.2":[["images/2023/1.2.webp", "While this is good news for movie streaming services,", 423, 321, "right", "電影院（MOVIE MOVIE）入口外觀照片。"]],
 "2023-2.1":[["images/2023/2.1.webp", "Associate professor Kristen Knutson", 390, 351, "right", "插圖「Early Birds VS. Night Owls」，左邊白天小鳥，右邊黑夜貓頭鷹。"]],
 "2023-2.3":[["images/2023/2.3-a.webp", "Scenic flights take off from the roof", 315, 264, "left", "直升機飛越香港高樓照片。"], ["images/2023/2.3-b.webp", "If hanging off rocks and flying over the water", 228, 240, "right", "一名女子進行高空滑索（zip-lining）的照片。"]],
 "2023-3.2":[["images/2023/3.2.webp", "During the entire cleaning time,", 477, 345, "right", "日本學生在走廊集體清潔（soji）的照片。", "Japanese students cleaning during the collective cleaning time, <em>soji</em>."]],
 "2023-3.3":[["images/2023/3.3.webp", "\"I was suffering from depression,", 516, 300, "right", "長者在園藝治療中打理植物的照片。", "Horticultural therapy, or gardening, as a way of healing, can benefit many people."]],
 "2023-5.2":[["images/2023/5.2.webp", "For decades, when newspapers dominated", 504, 369, "right", "Carousell 三位創辦人站在品牌標誌前的合照。"]],
 "2023-5.3":[["images/2023/5.3.webp", "From this month onwards, we are offering", 453, 306, "right", "一名女子在家中透過筆記型電腦進行線上瑜伽課的照片。"]],
 "2023-6.1":[["images/2023/6.1-a.webp", "The Super Bowl is the championship game", 354, 351, "right", "Doritos 超級碗廣告截圖，一名穿牛仔裝的小孩騎在大狗背上。"], ["images/2023/6.1-b.webp", "The winning ad showed how Super Bowl", 480, 342, "left", "Doritos 超級碗廣告另一個畫面，小孩用繩套住零食袋。"]],
 "2023-6.3":[["images/2023/6.3-a.webp", "Brother Plainview is an alternative rock band", 348, 228, "block", "Brother Plainview 搖滾樂隊表演合照。"], ["images/2023/6.3-b.webp", "Vivek is a Hong Kong stand-up comedian", 285, 228, "block", "棟篤笑藝人 Vivek Mahbubani 舞台演出照片。"], ["images/2023/6.3-c.webp", "Kwok's Lion Dance group performs", 339, 231, "block", "郭氏醒獅團發光舞獅表演照片。"]],
 "2023-7.1":[["images/2023/7.1.webp", "Psychologist Robert Levine analysed", 504, 324, "right", "辦公室忙碌緊張氣氛的插畫，老闆生氣指著下降的圖表，員工四處奔走。"]],
 "2023-8.3":[["images/2023/8.3.webp", "Day One: 18th November,", 453, 348, "left", "維多利亞港夜景下的戶外音樂會海報「MUSIC ON THE HARBOURSIDE, NOV 18–20 @ WEST KOWLOON」。"]],
 "2019-1.2":[["images/2019/1.2.webp", "1. Creative: Some photographers", 468, 321, "right", "兩張新人婚紗照示例。"]],
 "2019-1.3":[["images/2019/1.3.webp", "Scammers create false IDs", 426, 252, "right", "「TOP ONLINE SCAMS」網上詐騙警示圖示。"]],
 "2019-2.2":[["images/2019/2.2.webp", "Are your children always on their phones", 234, 234, "left", "Apple Screen Time Control 沙漏圖示。"]],
 "2019-4.1":[["images/2019/4.1.webp", "I disagree with Peter Lok's logic", 348, 240, "right", "升降機內「關門」按鈕特寫照片。"]],
 "2019-6.3":[["images/2019/6.3.webp", "The next time you are standing at the top", 435, 339, "left", "一名男子在懸崖邊自拍的剪影照片。"]],
 "2019-7.2":[["images/2019/7.2-a.webp", "E-payment is becoming ever more popular", 318, 219, "left", "傳統紙質利是封照片。","Old lai see"], ["images/2019/7.2-b.webp", "Although technology definitely enhances", 321, 216, "right", "手機電子利是介面照片。","New lai see"]],
 "2019-7.3":[["images/2019/7.3.webp", "Announcing the report, Leslie Tang", 819, 318, "block", "「Table 1 Gini co-efficient for five countries and regions」堅尼系數柱狀圖。"]],
 "2019-8.1":[["images/2019/8.1.webp", "Co-living is the latest trend", 330, 435, "left", "共居住宅大廈外觀照片。"]],
 "2019-8.2":[["images/2019/8.2.webp", "We all know that Hong Kong has a housing crisis,", 438, 297, "left", "無家者在快餐店內過夜睡覺的照片。"]],
 "2018-6.1":[["images/2018/6.1.webp", "Police were informed after his photos", 489, 318, "right", "警員在機場外展示檢獲無人機的照片。"]],
 "2018-7.1":[["images/2018/7.1.webp", "Taking a gong bath is easy.", 471, 297, "right", "銅鑼浴（gong bath）聲音療癒活動照片。"]],
 "2018-8.2":[["images/2018/8.2.webp", "All is needed is a QR code,", 267, 264, "left", "流動支付二維碼（QR code）掃描示範圖。"]],
 "2018-8.3":[["images/2018/8.3.webp", "Some of you guys probably know", 513, 384, "left", "城市高樓大廈背景前的一片城市農圃照片。"]],
 "2017-3.3":[["images/2017/3.3.webp", "Car companies and governments have been making advances", 723, 441, "right", "「Road Accidents per 1,000 vehicles」香港交通意外數字下降橫條圖。"]],
 "2017-6.2":[["images/2017/6.2.webp", "The goal of the study", 651, 420, "right", "「Average improvement in test scores for online gamers」成績提升橫條圖。"]],
 "2017-6.3":[["images/2017/6.3-a.webp", "Work on a sailing boat in the Whitsundays", 342, 225, "right", "在澳洲聖靈群島駕駛帆船出海的照片。"], ["images/2017/6.3-b.webp", "Farm Hand: There are few things", 324, 219, "left", "澳洲牧場騎馬放牧工作照片。"], ["images/2017/6.3-c.webp", "Fruit Picking: Picking fruit is a sweet way", 339, 177, "right", "在果園採摘新鮮水果的照片。"]],
 "2017-7.2":[["images/2017/7.2-a.webp", "1. Victoria Harbour,", 381, 240, "left", "維多利亞港與中環海濱天際線照片。"], ["images/2017/7.2-b.webp", "2. Hong Kong's Geopark,", 381, 237, "right", "香港地質公園火山岩柱海蝕景觀照片。"], ["images/2017/7.2-c.webp", "3. This mind-boggling image", 381, 261, "left", "仰視香港高聳密集住宅大廈群（天井式對稱構圖）。"], ["images/2017/7.2-d.webp", "4. One of Hong Kong's heritage attractions,", 423, 213, "right", "志蓮淨苑傳統唐代木構建築與荷花池照片。"], ["images/2017/7.2-e.webp", "5. Po Lin Monastery,", 420, 213, "left", "大嶼山寶蓮禪寺天壇大佛照片。"], ["images/2017/7.2-f.webp", "6. Always in motion,", 342, 213, "right", "香港街道霓虹招牌與電車夜景拼貼照片。"]],
 "2016-1.2":[["images/2016/1.2-a.webp", "Hong Kong apartments are well-known", 390, 264, "right", "Spacebox 儲物箱與收納物品示意圖。"], ["images/2016/1.2-b.webp", "With the click of a button,", 174, 234, "left", "Spacebox 上門收送貨車照片。"]],
 "2016-2.2":[["images/2016/2.2.webp", "In 2015 self-taught street artist Bao Ho", 534, 336, "right", "街頭藝術家 Bao Ho 站在壁畫前的照片。"]],
 "2016-3.3":[["images/2016/3.3.webp", "On a Sunday in May, a wild boar", 228, 174, "right", "香港野豬在郊野出現的照片。"]],
 "2016-5.1":[["images/2016/5.1.webp", "Buskers, or street musicians,", 381, 306, "right", "街頭音樂人在人群圍觀下彈結他演唱的照片。"]],
 "2016-6.3":[["images/2016/6.3.webp", "Adding to that list is the Great British Teddy Bear,", 267, 429, "right", "身穿英國警服的泰迪熊公仔照片。"]],
 "2016-9.1":[["images/2016/9.1.webp", "The short story vending machines deliver", 399, 267, "left", "法國街頭短篇故事自動販賣機照片。"]],
 "2016-9.3":[["images/2016/9.3-a.webp", "There's a \"culture of walking and texting\"", 423, 246, "left", "印有「TEXT WALKING LANE」的行人地面標誌照片。"], ["images/2016/9.3-b.webp", "National Geographic Museum drew similar lanes", 453, 354, "right", "大學校園內設於樓梯旁的低頭族專用通道照片。"]],
 "2015-1.1":[["images/2015/1.1-a.webp", "Ever dreamed of taking hands-free selfies?", 465, 120, "right", "Selfie Shutter 藍牙遙控自拍器與手機支架照片。"], ["images/2015/1.1-b.webp", "If you're looking to take group shots", 225, 213, "left", "伸縮自拍棍（Selfie Stick）照片。"], ["images/2015/1.1-c.webp", "The N1 Mini (HK$4,000)", 315, 207, "right", "配備旋轉鏡頭的 N1 Mini 智能手機照片。"]],
 "2015-2.3":[["images/2015/2.3.webp", "Alyssa Carson, a 13-year-old girl", 342, 255, "right", "穿著太空衣並手持頭盔的 Alyssa Carson 照片。"]],
 "2015-3.3":[["images/2015/3.3.webp", "The 'Endless City' project would see a giant 300m", 234, 594, "right", "300 米高空「無盡之城（Endless City）」摩天大樓剖面設計圖。"]],
 "2015-4.3":[["images/2015/4.3.webp", "From December 2013 to January 2014,", 324, 219, "right", "城大南極考察隊在雪地手持校旗的合照。"]],
 "2015-6.2":[["images/2015/6.2-a.webp", "old tyres → Chair", 174, 204, "left", "用舊輪胎升級再造而成的座椅照片。"], ["images/2015/6.2-b.webp", "old t-shirts → Cat tent", 306, 279, "right", "用舊 T 恤升級再造而成的貓咪帳篷照片。"], ["images/2015/6.2-c.webp", "old books → Book lamp stand", 213, 288, "left", "用舊書本升級再造而成的檯燈座照片。"]],
 "2015-6.3":[["images/2015/6.3.webp", "A recent survey has shown", 258, 147, "right", "女學生在實驗室進行科學實驗的照片。"]],
 "2015-7.1":[["images/2015/7.1.webp", "Take a cane and follow your blind guide", 375, 252, "right", "黑暗中對話體驗館活動照片。"]],
 "2015-9.2":[["images/2015/9.2.webp", "Many people know when they've been sitting", 219, 336, "right", "站立式書桌（standing desk）使用姿勢示意圖。", "A standing desk"]],
 "2014-1.2":[["images/2014/1.2.webp", "The Airport Ambassadors' duties include:", 267, 219, "right", "香港國際機場大使協助旅客的照片。"]],
 "2014-2.1":[["images/2014/2.1.webp", "\"We take pictures of things that are important", 504, 384, "right", "三名年輕人在餐廳座位用手機拍攝食物的照片。"]],
 "2014-2.2":[["images/2014/2.2.webp", "Street culture - seen in the likes of", 483, 297, "right", "一名年輕人在廣場跳街舞（breakdance）而旁人圍觀的照片。"]],
 "2014-2.3":[["images/2014/2.3.webp", "Switzerland is home to one of the world's", 357, 240, "right", "瑞士阿爾卑斯山區與湖泊風景照片。"]],
 "2014-3.3":[["images/2014/3.3.webp", "The government is going ahead", 333, 306, "right", "中環海濱摩天輪與維港高樓景觀照片。"]],
 "2014-4.2":[["images/2014/4.2.webp", "Using coupons has become very popular", 438, 201, "right", "一疊超市優惠券（coupons）照片。"]],
 "2014-6.2":[["images/2014/6.2.webp", "Pages identical to print textbook", 303, 177, "right", "平板電腦顯示電子課本頁面的照片。", "Save up to 60% with e-textbooks.<br>Save more with subscription packs."]],
 "2014-8.1":[["images/2014/8.1-a.webp", "If you thought that only the Americans", 309, 237, "left", "巨型日式料理（大盛 ohmori）照片 1。"], ["images/2014/8.1-b.webp", "One of Japan's largest web forums", 285, 237, "right", "巨型日式料理（大盛 ohmori）照片 2。"], ["images/2014/8.1-c.webp", "Many restaurants are now cashing in", 612, 249, "left", "巨型日式料理（大盛 ohmori）照片 3 及 4。"]],
 "2013-2.3":[["images/2013/2.3-a.webp", "Duck eggs are buried in clay,", 207, 186, "block", "皮蛋（Thousand-year-old eggs）照片。"], ["images/2013/2.3-b.webp", "These wrinkled, claw-like chicken feet", 315, 270, "block", "鳳爪（Chicken feet）照片。"], ["images/2013/2.3-c.webp", "You'd think sea slugs", 216, 222, "block", "海參（Sea slugs）照片。"], ["images/2013/2.3-d.webp", "Turtles are boiled for up to twelve hours,", 264, 147, "block", "龜苓膏（Turtle jelly）照片。"]],
 "2013-6.1":[["images/2013/6.1.webp", "The future is now. Robots to clean,", 270, 270, "right", "家用機械人使用吸塵機的插畫。"]],
 "2013-9.1":[["images/2013/9.1-a.webp", "Hong Kong street markets are a feast", 438, 300, "right", "設計師 Douglas Young 與街市紅燈罩設計展品合照。"], ["images/2013/9.1-b.webp", "Young's exhibition uses some of his designs", 285, 246, "left", "以傳統紅色街市燈罩為靈感的 UFO 造型燈飾。"]],
 "2013-9.3":[["images/2013/9.3.webp", "Paolo is a normal 13-year-old", 180, 285, "right", "《Hero on a Bicycle》英文小說封面。"]],
 "2013-10.1":[["images/2013/10.1-a.webp", "Too much work to do around the house?", 402, 318, "block", "嬰兒拖把爬行衣（The Baby Mop）照片。"], ["images/2013/10.1-b.webp", "Nice and simple - attach the mini-fan", 357, 336, "block", "筷子吹麵風扇（Chopstick Noodle Cooler）照片。"], ["images/2013/10.1-c.webp", "Getting wet because of a small umbrella", 243, 369, "block", "全身防護雨傘（Full Body Umbrella）照片。"]],
 "2012-1.3":[["images/2012/1.3.webp", "Japanese manga (comics) are becoming more popular", 390, 525, "right", "三名穿著動漫服裝的角色扮演者（cosplayers）在戶外合照。"]],
 "2012-2.2":[["images/2012/2.2-a.webp", "A 23cm-tall white bunny with a Hello Kitty-type face", 336, 396, "left", "白色兔子造型智能家居機械人 Karotz 照片。"], ["images/2012/2.2-b.webp", "This device allows you to put your personal files online", 393, 300, "left", "個人網絡儲存裝置 Pogoplug 照片。"]],
 "2012-3.3":[["images/2012/3.3-a.webp", "One-day sushi workshop taught by executive Sushi Chef,", 285, 180, "right", "壽司師傅製作壽司卷照片。"], ["images/2012/3.3-b.webp", "Japanese food is renowned for its elegant presentation.", 312, 213, "right", "日式造型便當與食物擺盤藝術照片。"], ["images/2012/3.3-c.webp", "The sushi conveyor belt is far from monotonous", 288, 195, "right", "迴轉壽司店內迴轉帶與壽司碟照片。"]],
 "2012pp-1.1":[["images/2012pp/1.1.webp", "I think that today's teenagers have a very casual attitude", 162, 162, "right", "藍色「BUY」購物按鈕圖示。"]],
 "2012pp-1.2":[["images/2012pp/1.2.webp", "Do you have a...", 96, 108, "right", "音符圖示。"]],
 "2012pp-1.3":[["images/2012pp/1.3.webp", "An American who claims that he was taken away by aliens", 162, 162, "right", "飛碟（UFO）彩色插畫圖示。"]]
};
function placePaperPhoto(q,root=document){
 const items=paperPhotos[q.id];
 if(!items)return;
 const captions=$$('.papertext > p.caption',root).filter(p=>/^\[Images?:[\s\S]*\]$/i.test(p.textContent.trim()));
 const tdCaps=$$('.papertext table td',root).filter(td=>/^\[Images?:[\s\S]*\]$/i.test(td.textContent.trim()));
 const normTxt=s=>s.replace(/[\u2018\u2019]/g,"'").replace(/[\u201C\u201D]/g,'"').replace(/\s+/g,' ').trim();
 const ps=$$('.papertext > p',root).filter(p=>!p.classList.contains('caption')&&!p.classList.contains('heading'));
 const tds=$$('.papertext table td',root);
 tdCaps.forEach(td=>{td.dataset.origCap=td.textContent;td.textContent=''});
 items.forEach(([file,start,width,height,side,altText,figCap],idx)=>{
  const nStart=normTxt(start);
  const paragraph=ps.find(p=>normTxt(p.textContent).startsWith(nStart));
  const td=!paragraph?tds.find(c=>normTxt(c.textContent).startsWith(nStart)):null;
  if(!paragraph&&!td)return;
  const cap=captions[idx]||null;
  const img=new Image(width,height);
  const cls='paper-photo'+(side==='left'?' left':side==='block'?' block':'')+(items.length>1?' clear':'');
  img.alt=altText||(cap?cap.textContent.replace(/^\[Images?:\s*|\]$/gi,''):'').trim();
  img.lang='zh-HK';
  img.decoding='async';
  img.loading=root===document?'lazy':'eager';
  let node=img;
  if(figCap){
   const fig=document.createElement('figure');
   fig.className=cls+' has-cap';
   const fc=document.createElement('figcaption');
   fc.className='photo-cap';
   fc.lang='en';
   fc.innerHTML=figCap;
   fig.append(img,fc);
   node=fig;
  }else{
   img.className=cls;
  }
  img.onerror=()=>{
   if(cap)node.replaceWith(cap);
   else{const p=document.createElement('p');p.className='caption';p.textContent=`[Image: ${img.alt}]`;node.replaceWith(p)}
  };
  img.src=file;
  if(cap)cap.remove();
  if(paragraph)paragraph.before(node);
  else if(tdCaps[idx])tdCaps[idx].append(node);
  else if(q.id==='2013-2.3')td.append(node);
  else td.prepend(node);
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
 }else if(d.go){location.hash='q/'+d.go}
 else if(b.hash==='#bank'&&page==='bank')browse({});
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
