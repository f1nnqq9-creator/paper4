/* Copyright (c) 2026 f1nnqq9-creator. Licensed under AGPL-3.0.
     SPDX-License-Identifier: AGPL-3.0-or-later */
'use strict';
(()=>{
 const box=document.createElement('dialog');
 box.id='paperOptions';
 box.setAttribute('aria-labelledby','paperTitle');
 const pageStyle=document.createElement('style');
 pageStyle.textContent='@page{size:A4 portrait;margin:13mm}';
 const output=document.createElement('div');
 output.id='paperOutput';
 document.body.append(box,output);
 let job=0,oldTitle='';
 const pick=(name,title)=>`<label class="select"><select name="${name}" aria-label="${title}"></select>${ic('down',15)}</label>`;
 const choices=(name,items)=>`<div class="paper-choices">${items.map(([value,label,info],i)=>
  `<label><input type="radio" name="${name}" value="${value}" ${i?'':'checked'}><span>${label}${info?`<small>${info}</small>`:''}</span></label>`).join('')}</div>`;
 const yearList=y=>questions.filter(q=>q.year===y).sort((a,b)=>a.no.localeCompare(b.no,'en',{numeric:true}));
 // The browser adds the .pdf extension when saving the print job.
 function paperTitle(list,{scope,topic,exam,zh,guide,original}){
  const first=list[0],last=list[list.length-1];
  const year=displayYear(first.year);
  let label;
  if(scope==='topic')label=`${topic} ${list.length}套`;
  else if(scope==='year')label=`${year} 全年 ${list.length}套`;
  else if(list.length===1)label=`${year} ${first.no} ${first.zh||first.title}`;
  else label=`${year} ${first.no}–${last.no}`;
  const parts=[label,`DSE P4 ${exam?'考官卷':'考生卷'}`,original&&'原卷排版',zh&&'中英對照',guide&&'附題解'];
  return parts.filter(Boolean).join(' - ').replace(/[\\/:*?"<>|\u0000-\u001f]/g,' ').replace(/\s+/g,' ').trim();
 }
 function openPaper(q){
  cleanup();
  const scopes=q?[['one','目前題目'],['range','題號範圍'],['year','全年'],['topic','按主題']]:
   [['topic','按主題'],['range','題號範圍'],['year','全年']];
  box.innerHTML=`<form>
   <div class="dialogTop"><h2 id="paperTitle">列印試題</h2><button type="button" class="iconbtn" aria-label="關閉">${ic('x',20)}</button></div>
   <div class="paper-name"><span aria-live="polite"></span><button type="button" class="paper-copy" title="複製檔名" aria-live="polite">複製檔名</button></div>
   <fieldset><legend>列印範圍</legend>
    ${choices('scope',scopes)}
    <div class="paper-fields" hidden>${pick('paperYear','年份')}${pick('fromNo','起始題號')}<span>至</span>${pick('toNo','結束題號')}</div>
    <div class="paper-topics" hidden>
     ${pick('printGroup','主題')}${pick('printTopic','子題')}
     <details><summary>查看所選題目</summary><div></div></details>
    </div>
   </fieldset>
   <fieldset><legend>試卷內容</legend>
    ${choices('edition',[['exam','考官卷','Part A + B'],['student','考生卷','Part A']])}
   </fieldset>
   <fieldset class="paper-format"><legend>排版</legend>
    ${choices('layout',[['practice','練習版'],['original','原卷版']])}
   </fieldset>
   <label class="paper-extra"><input type="checkbox" name="bilingual">Part A 中文逐行對照</label>
   <p class="paper-scan" hidden>保留 Part A 原卷圖文，重排頁首及 Part B。練習版可加中文。</p>
   <label class="paper-extra"><input type="checkbox" name="guided">附上題解與方向</label>
   <p class="paper-note" hidden></p>
   <div class="paper-bottom"><strong role="status"></strong>
    <button class="primary" type="submit">${ic('print')}列印 / PDF</button></div>
   <p class="paper-help">在列印視窗選「另存為 PDF」。建議使用 A4，關閉頁首和頁尾。</p>
  </form>`;
  const subtitle=$('.paper-name span',box),copy=$('.paper-copy',box),topicFields=$('.paper-topics',box);
  let copyTimer;
  copy.onclick=async()=>{
   const filename=subtitle.textContent;
   try{
    await navigator.clipboard.writeText(filename);
    if(filename!==subtitle.textContent)return;
    copy.textContent='已複製';
    clearTimeout(copyTimer);
    copyTimer=setTimeout(()=>copy.textContent='複製檔名',1600);
   }catch{
    const range=document.createRange();
    range.selectNodeContents(subtitle);
    const selection=window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copy.textContent='請手動複製';
   }
  };
  const form=$('form',box),c=form.elements,summary=$('[role=status]',form),fields=$('.paper-fields',form);
  const submit=$('[type=submit]',form);
  c.paperYear.replaceChildren(...years.map(y=>new Option(displayYear(y),y)));
  c.paperYear.value=q?.year||years[0];
  c.printGroup.replaceChildren(new Option('選擇主題',''),...groupNames.map(g=>new Option(g,g)));
  c.printGroup.value=q?.group||f.group||'';
  function loadTopics(initial=''){
   const group=c.printGroup.value;
   const items=entries(topics).filter(([,t])=>t.group===group);
   c.printTopic.replaceChildren(new Option('全部子題',''),...items.map(([k,t])=>new Option(t.name,k)));
   if(items.some(([k])=>k===initial))c.printTopic.value=initial;
   c.printTopic.parentElement.hidden=!group;
  }
  const settings=()=>({
   scope:c.scope.value,topic:topics[c.printTopic.value]?.name||c.printGroup.value,
   exam:c.edition.value==='exam',original:c.layout.value==='original',
   zh:c.layout.value==='practice'&&c.bilingual.checked,guide:c.guided.checked
  });
  loadTopics(q?.topic||f.topic);
  function loadYear(){
   const list=yearList(c.paperYear.value);
   for(const select of [c.fromNo,c.toNo])select.replaceChildren(...list.map((x,i)=>new Option(x.no,i)));
   c.toNo.selectedIndex=list.length-1;
  }
  function selection(){
   if(c.scope.value==='topic'){
    const g=c.printGroup.value,k=c.printTopic.value;
    return all.filter(x=>x.group===g&&(!k||x.topic===k));
   }
   const list=yearList(c.paperYear.value);
   if(c.scope.value==='one')return [q];
   if(c.scope.value==='year')return list;
   return list.slice(+c.fromNo.value,+c.toNo.value+1);
  }
  function update(){
   const byTopic=c.scope.value==='topic',opt=settings();
   c.bilingual.parentElement.hidden=opt.original;
   $('.paper-scan',form).hidden=!opt.original;
   $('.paper-scan',form).textContent=(opt.exam?'保留 Part A 原卷圖文，重排頁首及 Part B。':'保留原卷 Part A 圖文，另附考生指示。')+'練習版可加中文。';
   fields.hidden=byTopic||c.scope.value==='one';
   topicFields.hidden=!byTopic;
   fields.classList.toggle('range',c.scope.value==='range');
   $('.paper-note',form).hidden=!c.guided.checked;
   const list=selection();
   const details=$('details',topicFields);
   details.hidden=!byTopic||!list.length;
   if(byTopic){
    $('summary',details).textContent=`查看所選題目（${list.length} 套）`;
    $('div',details).innerHTML=list.map(x=>`<p><span>${displayYear(x.year)} · ${x.no}</span>${esc(x.zh)}</p>`).join('');
   }
   subtitle.textContent=list.length?paperTitle(list,opt)+'.pdf':'按主題選取歷屆試題，由新至舊排列。';
   copy.hidden=!list.length;
   copy.textContent='複製檔名';
   $('.paper-note',form).textContent=c.edition.value==='exam'?'每套試題後緊接 Part A 構思及 Part B 八題範答。':'每套試題後緊接 Part A 構思及示範發言，不含 Part B。';
   summary.textContent=list.length?`${byTopic?'歷屆':displayYear(list[0].year)} · ${list.length} 套試題`:'請先選擇主題';
   submit.disabled=!list.length;
  }
  loadYear();
  update();
  form.onchange=e=>{
   if(e.target===c.paperYear)loadYear();
   if(e.target===c.printGroup)loadTopics();
   if(+c.fromNo.value>+c.toNo.value){
    if(e.target===c.fromNo)c.toNo.value=c.fromNo.value;
    else c.fromNo.value=c.toNo.value;
   }
   update();
  };
  $('.iconbtn',box).onclick=()=>box.close();
  form.onsubmit=async e=>{
   e.preventDefault();
   const list=selection();
   if(!list.length||submit.disabled)return;
   const options=settings();
   const ticket=++job;
   const lock=busy=>{for(const x of $$('input,select,button[type=submit]',form))x.disabled=busy};
   lock(true);
   summary.textContent='正在排版…';
   try{
    await prepare(list,options,ticket,n=>{
     if(ticket===job)summary.textContent=`載入原卷 ${n} / ${list.length}`;
    });
    if(ticket!==job||!box.open)return;
    oldTitle=document.title;
    document.title=paperTitle(list,options);
    // Let the browser receive the new tab title before it captures the print job.
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
    if(ticket!==job||!box.open)return;
    box.close();
    document.head.append(pageStyle);
    document.body.classList.add('printingPaper');
    window.print();
   }catch(err){
    if(ticket!==job)return;
    cleanup();
    if(!box.open)box.showModal();
    lock(false);
    summary.textContent=options.original?'未能載入原卷，請重試或選練習版。':'未能載入試題，請檢查網絡後重試。';
    console.error(err);
   }
  };
  box.showModal();
 }
 function cleanup(){
  ++job;
  if(oldTitle)document.title=oldTitle;
  oldTitle='';
  pageStyle.remove();
  output.replaceChildren();
  document.body.classList.remove('printingPaper');
 }
 box.addEventListener('close',()=>{if(!document.body.classList.contains('printingPaper')&&!box.open)cleanup()});
 box.addEventListener('click',e=>{
  if(e.target===box){
   const r=box.getBoundingClientRect();
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close();
  }
 });
 window.addEventListener('afterprint',cleanup);
 window.addEventListener('hashchange',()=>{if(box.open)box.close();if(oldTitle){oldTitle='';cleanup()}});
 document.addEventListener('keydown',e=>{
  if((page==='q'||page==='topics')&&(e.ctrlKey||e.metaKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==='p'&&!$('dialog[open]')){
   e.preventDefault();
   openPaper(current);
  }
 });
 document.addEventListener('click',e=>{if(e.target.closest('[data-print-paper]'))openPaper(current)});

 function topicLine(q){
  return `<span class="paper-topic" lang="zh-HK">${esc(q.group)}　›　${esc(topics[q.topic].name)}</span>`;
 }
 function sheet(q,kind,label){
  const el=document.createElement('section');
  el.className='exam-sheet '+kind;
  el.dataset.question=q.id;
  el.lang='en';
  el.innerHTML=`<div class="exam-head"><div><b>HKDSE P4</b>　${topicLine(q)}</div><span>${label}</span><strong>${displayYear(q.year)}　${q.no}</strong></div>`;
  return el;
 }
 function originalSheet(q,opt){
  const el=document.createElement('section');
  el.className='exam-sheet exam-question original-sheet';
  el.dataset.question=q.id;
  el.lang='en';
  const year=displayYear(q.year);
  el.innerHTML=`<div class="original-header">
   <div class="original-code">${year}<br>ENG LANG<br>PAPER 4<strong>${q.no}</strong></div>
   <div class="original-role"><span>${opt.exam?'EXAMINER':'CANDIDATE'}</span></div>
   <div class="original-title">HONG KONG DIPLOMA OF SECONDARY EDUCATION<br>EXAMINATION　${year}
    <b>ENGLISH LANGUAGE　 PAPER 4</b>${topicLine(q)}</div>
  </div>
  <div class="original-content">
   ${opt.exam?'':`<div class="original-instructions"><b>GENERAL INSTRUCTIONS</b>
    <p>You have 10 minutes to prepare for Part A. The discussion lasts 8 minutes for a group of four or 6 minutes for a group of three. You may make notes on a separate sheet of paper.</p></div>`}
   <img class="original-scan" alt="${esc(q.partA)} — ${esc(q.title)}">
   ${opt.exam?`<div class="exam-b"><h2>${esc(q.partB)}</h2><ol>${q.b.map(s=>`<li>${s}</li>`).join('')}</ol></div>`:
   `<div class="original-instructions"><b>${esc(q.partB)}</b><p>The examiner will ask you one or more questions based on Part A. You will have up to 1 minute to respond.</p></div>`}
  </div>
  <div class="original-foot">HKDSE　${year}　·　${q.no}<span>PRACTICE COPY</span></div>`;
  return el;
 }
 // Only the selected Part A pages are requested, in small batches.
 async function loadOriginals(list,pages,ticket,progress){
  let cursor=0,done=0;
  async function load(){
   while(cursor<list.length&&ticket===job){
    const i=cursor++,q=list[i],img=$('.original-scan',pages[i]);
    img.src=`facsimile/${q.year}/${q.no}.webp`;
    await img.decode();
    if(!img.naturalWidth)throw new Error(q.id);
    progress(++done);
   }
  }
  await Promise.all(Array.from({length:Math.min(4,list.length)},load));
 }
 function question(q,opt){
  const el=sheet(q,'exam-question',opt.exam?'EXAMINER':'CANDIDATE');
  el.insertAdjacentHTML('beforeend',`<div class="papertext"><h2>${esc(q.partA)}</h2>${bilingualPartA(q,opt.zh)}</div>
   ${opt.exam?`<div class="exam-b"><h2>${esc(q.partB)}</h2><ol>${q.b.map(s=>`<li>${s}</li>`).join('')}</ol></div>`:''}`);
  placePaperPhoto(q,el);
  if(q.id==='2014-6.2')el.classList.add('ebook-ad');
  // The four short survey tables sit side by side beneath the wider first table.
  if(q.id==='2013-8.1'){
   const titles=$$('.papertext > .heading',el).slice(1);
   const grid=document.createElement('div');
   grid.className='survey-tables';
   titles[0].before(grid);
   for(const title of titles){
    const group=document.createElement('div');
    const block=[title];
    for(let n=title.nextElementSibling;n&&!n.matches('.heading,.prompt');n=n.nextElementSibling)block.push(n);
    group.append(...block);
    grid.append(group);
   }
  }
  // A second floated photo must never drift to a later paragraph.
  for(const img of $$('.papertext > img.clear',el)){
   const text=img.nextElementSibling;
   if(!text?.matches('p'))continue;
   const zh=text.nextElementSibling;
   const pair=document.createElement('div');
   pair.className='exam-pair';
   img.before(pair);
   pair.append(img,text);
   if(zh?.matches('.zh-line'))pair.append(zh);
  }
  for(const cap of $$('.papertext > p.caption',el)){
   const numbered=cap.textContent.match(/^\[Image (\d+):/i);
   if(numbered&&$$('img.paper-photo',el)[Number(numbered[1])-1])cap.remove();
  }
  // Keep photo comparisons in source order, including their individual captions.
  if(['2017-7.2','2015-6.2','2024-7.1'].includes(q.id)){
   const pairs=$$('.exam-pair',el);
   const grid=document.createElement('div');
   grid.className='exam-photos';
   pairs[0]?.before(grid);
   for(const pair of pairs){
    grid.append(pair);
    $('p',pair).classList.remove('bullet');
   }
  }
  if(q.id==='2014-8.1'||q.id==='2019-7.2'){
   const photos=$$('.papertext > figure,.exam-pair img',el);
   const row=document.createElement('div');
   row.className='exam-strip';
   const first=$('.exam-pair,.papertext > figure',el);
   if(q.id==='2014-8.1')first.after(row);
   else first.before(row);
   row.append(...photos);
  }
  if(q.id==='2013-10.1'){
   const table=$('.scroll-table table',el);
   // The gadget names are captions directly under the photographs.
   const heading=table.rows[0],photos=table.rows[1];
   heading.before(photos);
  }
  // Compact runs of short contents entries or survey results, preserving reading order.
  if(!opt.zh){
   for(const first of $$('.papertext > .bullet',el)){
    if(first.parentNode.classList.contains('exam-list'))continue;
    const run=[];
    for(let n=first;n?.matches('.bullet')&&n.textContent.length<48&&!n.querySelector('strong')&&n.className===first.className;n=n.nextElementSibling)run.push(n);
    if(run.length<3||q.id==='2014-6.2')continue;
    const cols=document.createElement('div');
    cols.className='exam-list';
    first.before(cols);
    cols.append(...run);
   }
  }
  return el;
 }
 const point=str=>{
  const pos=str.search(/[:：]/);
  if(pos<1)return esc(str);
  return `<strong>${esc(str.slice(0,pos))}</strong> — ${esc(str.slice(pos+1).trim())}`;
 };
 const points=lines=>`<ul>${lines.map(x=>`<li>${point(x)}</li>`).join('')}</ul>`;
 function guidance(q,opt){
  const data=ANSWERS[q.id];
  const title=`<h2>${esc(q.title)}</h2>`;
  const a=sheet(q,'exam-guide','PART A　/　題解');
  const p=document.createElement('div');
  p.innerHTML=q.p;
  const bullets=$$('.bullet',p);
  a.insertAdjacentHTML('beforeend',title+`<div lang="zh-HK">${points(data[0])}</div>
   ${bullets.map((bullet,i)=>`<div class="exam-idea"><h3>${i+1}. ${bullet.innerHTML}</h3>${points(data[i+1])}</div>`).join('')}
   <div class="exam-idea"><h3>示範發言</h3><p>${esc(data[5].join(' '))}</p></div>
   <small>示範情境供練習參考，請換成自己的經歷。</small>`);
  const pages=[a];
  if(opt.exam){
   for(let start=0;start<q.b.length;start+=4){
    const b=sheet(q,'exam-guide','PART B　/　題解 '+(start+1)+'–'+Math.min(start+4,q.b.length));
    b.insertAdjacentHTML('beforeend',title+q.b.slice(start,start+4).map((text,i)=>{
     const row=data[start+i+6];
     return `<div class="exam-idea"><h3>${start+i+1}. ${text}</h3>
      <p><b>示範</b>　${esc(row.slice(0,4).join(' '))}</p>
      ${points(row.slice(4))}</div>`;
    }).join('')+'<small>每題包含一個示範方向和兩個延伸方向。示範情境供練習參考。</small>');
    pages.push(b);
   }
  }
  return pages;
 }
// Measure at the A4 printable width before the native print dialog opens.
 // Never clip a long passage. Let the browser flow it if it cannot fit.
 function sizePage(el,limit,min,max){
  for(let pt=max;pt>=min;pt-=.5){
   el.style.fontSize=pt+'pt';
   if(el.offsetHeight<=limit)return true;
  }
  return false;
 }
 function paginate(el,limit){
  if(el.classList.contains('original-sheet')){
   const content=$('.original-content',el);
   const room=limit-$('.original-header',el).offsetHeight-$('.original-foot',el).offsetHeight-8;
   for(let width=164;width>=136;width-=2){
    content.style.width=width+'mm';
    content.style.fontSize=(width/164*10.8)+'pt';
    if(content.offsetHeight<=room)break;
   }
   return;
  }
  if(el.classList.contains('exam-guide')){
   sizePage(el,limit,10,12);
   return;
  }
  if(sizePage(el,limit,10.5,12.5))return;
  const prompt=$('.prompt',el),partB=$('.exam-b',el);
  const next=el.cloneNode(false);
  const head=$('.exam-head',el).cloneNode(true);
  next.append(head);
  next.insertAdjacentHTML('beforeend','<div class="papertext"><h2>PART A　/　Continued</h2></div>');
  const dest=$('.papertext',next);
  dest.append(prompt);
  if(partB)next.append(partB);
  el.after(next);
  // Keep each translation with its original and each photo with its paragraph.
  const source=$('.papertext',el);
  const minSize=source.querySelector(".survey-tables")?10:10.5;
  while(!sizePage(el,limit,minSize,12)&&source.children.length>2){
   const last=source.lastElementChild;
   let start=last;
   if(start.matches('.zh-line'))start=start.previousElementSibling;
   while(start.previousElementSibling?.matches('.paper-photo'))start=start.previousElementSibling;
   if(!start||start.matches('h2'))break;
   const block=[];
   for(let n=start;n;n=n.nextElementSibling)block.push(n);
   dest.children[0].after(...block);
  }
  sizePage(next,limit,10,12);
 }
 async function prepare(list,opt,ticket,progress){
  const questionsOnly=list.map(q=>opt.original?originalSheet(q,opt):question(q,opt));
  if(opt.original){
   await loadOriginals(list,questionsOnly,ticket,progress);
   if(ticket!==job)return;
  }
  // paginate() inserts continuation pages immediately after their own question.
  const pages=opt.guide?list.flatMap((q,i)=>[questionsOnly[i],...guidance(q,opt)]):questionsOnly;
  const ruler=document.createElement('div');
  ruler.style.height='267mm';
  output.replaceChildren(ruler,...pages);
  const photos=opt.original?[]:$$('img',output);
  await Promise.all([document.fonts.ready,...photos.map(img=>img.decode().catch(error=>{if(!img.naturalWidth)throw error}))]);
  if(ticket!==job)return;
  const limit=ruler.offsetHeight;
  ruler.remove();
  pages.forEach(el=>paginate(el,limit));
 }
})();
