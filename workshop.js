/* Copyright (c) 2026 f1nnqq9-creator. Licensed under AGPL-3.0.
     SPDX-License-Identifier: AGPL-3.0-or-later */
"use strict";
const studio=(()=>{
 const {cards,guides}=LESSONS, key='paper4.workshop.1';
 const scenes=[...new Set(cards.map(c=>c.scene).filter(Boolean))];
 const box=document.getElementById('workbox');
 const picker=document.getElementById('importFile');
 const kinds={line:'實戰戰術',word:'主題詞彙',library:'素材庫',mine:'我的句庫'};
 let saved=[], tab='line',scene='',group='',topic='',query='';
 let edit=null, mapStep=0, lastId='', noteDraft='';
 let shelf='',section='',limit=24;
 const extra=EXPRESSIONS.map(([shelf,section,text,note,alt])=>{
  const topic=['常用搭配','話題詞彙'].includes(shelf)?Object.keys(BANK.topics).find(k=>BANK.topics[k].name===section):'';
  return {kind:topic?'word':'line',text,scene:scenes.includes(section)?section:'',note:note||section,example:alt?'≈ '+alt:'',topic,shelf,section};
 });
 const asOpts=a=>[...new Set(a)].map(v=>[v,v]);
 const uid=()=>crypto.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
 const sample=c=>{let i=0;return c.fills?c.text.replace(/…/g,()=>c.fills[i++]):c.example||''};
 const fingerprint=c=>JSON.stringify([c.kind,c.text.trim(),c.topic||'',c.scene||'',c.note||'',c.example||'']);
 function cleanCard(c){
  if(!c||!['line','word'].includes(c.kind)||typeof c.text!=='string'||!c.text.trim())throw Error();
  for(const [field,limit] of [['text',1500],['note',800],['example',1500]])if(c[field]!=null&&(typeof c[field]!=='string'||c[field].length>limit))throw Error();
  if(c.topic&&!Object.hasOwn(topics,c.topic)||c.kind==='word'&&!c.topic)throw Error();
  if(c.scene&&!scenes.includes(c.scene))throw Error();
  return {kind:c.kind,text:c.text.trim(),note:c.note||'',example:c.example||'',topic:c.topic||'',scene:c.scene||'',id:typeof c.id==='string'&&/^[a-z0-9-]{8,60}$/.test(String(c.id))?String(c.id):uid()};
 }
 function restore(){
  try{saved=JSON.parse(localStorage.getItem(key)||'[]').map(cleanCard)}
  catch{toast('未能讀取句庫，請檢查瀏覽器的儲存設定。')}
 }
 function storeCards(items){
  try{localStorage.setItem(key,JSON.stringify(items))}
  catch{alert('未能儲存，請檢查瀏覽器空間及私隱設定。');return false}
  saved=items;return true;
 }
 function makeOpts(arr,value,blank=''){
  return (blank?`<option value="">${blank}</option>`:'')+arr.map(([k,v])=>`<option value="${esc(k)}" ${k===value?'selected':''}>${esc(v)}</option>`).join('');
 }
 const sceneOpts=()=>scenes.map(s=>[s,s]);
 const topicOpts=(g='')=>entries(topics).filter(([,v])=>!g||v.group===g).map(([k,v])=>[k,v.name]);
 const cat=c=>c.shelf?c.shelf+' · '+c.section:[c.scene,topics[c.topic]?.name].filter(Boolean).join(' · ')||'自訂';
 const words=k=>cards.filter(c=>c.topic===k);
 const tpl=s=>esc(s).replace(/\.\.\.|…/g,'<span class="slot">…</span>');
 const modalHead=t=>`<div class="dialogTop"><h2 id="boxTitle">${esc(t)}</h2><button class="iconbtn" data-w="close" aria-label="關閉" type="button">${ic('x',20)}</button></div>`;
 function row(c,own=false,compact=false){
  const idx=own?c.id:c.shelf?'e'+extra.indexOf(c):cards.indexOf(c),isWord=c.kind==='word',example=sample(c);
  const has=!own&&saved.some(x=>fingerprint(x)===fingerprint({...c,example}));
  const data=`data-key="${idx}" data-own="${own?'1':''}"`;
  return `<section class="phrase ${compact?'mini':''}">
   <div class="rowInfo">${!compact?`<small>${esc(cat(c))}</small>`:''}
   <h3 lang="en">${tpl(c.text)}</h3>
   ${c.note?`<p class="gloss">${esc(c.note)}</p>`:''}
   ${example?`<p class="usage" lang="en">${esc(example)}</p>`:''}</div>
   <div class="rowActs">
   ${own?`<button data-w="remove" ${data}>移除</button>`:`<button data-w="star" ${data} aria-pressed="${has}">${ic('save',16)}${has?'已收藏':'收藏'}</button>`}
   <button data-w="edit" ${data}>${own?'編輯':isWord?'寫例句':'改寫'}${ic('right',14)}</button></div></section>`;
 }
 function pageView(mode,t){
  tab=Object.hasOwn(kinds,mode)?mode:'line';
  topic=t&&Object.hasOwn(topics,t)?t:'';
  group=topic?topics[topic].group:'';
  shelf=section=scene=query='';limit=24;
  main.innerHTML=banner('武器庫','選一句，用自己的例子說一遍，再存入句庫。','SPEAKING ARSENAL')+
  `<div class="workshop"><div class="worktabs">${entries(kinds).map(([id,v])=>`<a class="${tab===id?'chosen':''}" href="#studio/${id}">${v}${id==='mine'?` <small id="myCount">${saved.length}</small>`:''}</a>`).join('')}
  <button class="primary" data-w="new">${ic('plus',16)}新增</button></div>
  <div id="workFilters"></div><div id="workRows"></div>
  <p class="muted small">個人句庫只儲存在此瀏覽器及此網址。換裝置或切換網站前，請到「我的句庫」下載備份。</p></div>`;
  filters();draw();
 }
 function filters(){
  const dropdown=(id,items,val,title)=>`<label class="select"><select aria-label="${title}" name="${id}">${makeOpts(items,val,title)}</select>${ic('down',16)}</label>`;
  $('#workFilters').innerHTML=`<div class="workFilter">
  <label class="search">${ic('search',18)}<input id="cardQuery" type="search" aria-label="搜尋句庫" value="${esc(query)}" placeholder="搜尋英文、中文或例句"></label>
  ${tab==='library'?dropdown('shelf',asOpts(extra.map(x=>x.shelf)),shelf,'所有素材')+dropdown('section',asOpts(extra.filter(x=>!shelf||x.shelf===shelf).map(x=>x.section)),section,'所有分類'):tab!=='word'?dropdown('sceneFilter',sceneOpts(),scene,'所有場景'):''}
  ${tab!=='line'&&tab!=='library'?dropdown('groupFilter',groupNames.map(s=>[s,s]),group,'所有主題')+dropdown('topicFilter',topicOpts(group),topic,'所有子題'):''}
  </div>`;
 }
 function match(){
  const pool=tab==='mine'?saved:tab==='library'?extra:tab==='word'?[...cards,...extra].filter(c=>c.kind==='word'):[...cards,...extra].filter(c=>c.kind==='line'&&c.scene);
  return pool.filter(c=>(!shelf||c.shelf===shelf)&&(!section||c.section===section)&&(!scene||c.scene===scene)&&(!group||topics[c.topic]?.group===group)&&(!topic||c.topic===topic)&&
    (!query||norm([cat(c),c.note,c.text,sample(c),topics[c.topic]?.group].join(' ')).includes(norm(query))));
 }
 function draw(){
  if(!$('#workRows'))return;
  $('#myCount').textContent=saved.length;
  const list=match(),own=tab==='mine';
  const actions=own?`<div class="myActions"><button data-w="pdf" ${list.length?'':'disabled'}>${ic('note',16)}列印 / PDF</button>
  <button data-w="backup" ${saved.length?'':'disabled'}>備份全部</button><button data-w="import">匯入</button></div>`:'';
  $('#workRows').innerHTML=`<div class="workMeta"><span>${list.length} ${tab==='word'?'個詞組':'項'}</span>${actions}
   ${tab==='word'&&topic?`<button class="link" data-browse="${topic}">練習同一子題 ${ic('arrow',15)}</button>`:''}</div>
  ${list.length?`${tab==='library'?'<p class="sourceInfo">可按用途或分類搜尋。筆記含書面語、學生錯例及練習情境，請按語境改寫，引用資料前先核實。</p>':''}<div class="cardList">${list.slice(0,limit).map(c=>row(c,own)).join('')}</div>${list.length>limit?`<button class="soft" data-w="more">再看 ${Math.min(list.length-limit,24)} 項</button>`:''}`:
   `<div class="blankList">${own&&!saved.length?'<h2>把想再用的句子留在這裏</h2><p>可以收藏句型、改寫例句，也可以新增自己的說法。</p><a class="link" href="#studio/line">挑選一句開始 →</a>':'找不到相符項目。<button class="link" data-w="reset">清除篩選</button>'}</div>`}`;
 }
 function refresh(){
  if(page==='studio')draw();
  if(current&&activeTab==='tips'&&$('#toUse'))$('#toUse').innerHTML=toolsFor(current);
 }
 function commit(c){
  const dupe=saved.find(x=>x.id!==c.id&&fingerprint(x)===fingerprint(c));
  if(dupe){if($('#editWarn')&&box.open)$('#editWarn').textContent='句庫已有相同內容。';else toast('句庫已有相同內容');return}
  const existing=saved.some(x=>x.id===c.id);
  if(!storeCards(existing?saved.map(x=>x.id===c.id?c:x):[c,...saved]))return;
  if(box.open)box.close();
  if(page==='studio'&&tab==='mine'&&!match().includes(c)){scene=group=topic=query='';filters()}
  refresh();toast(existing?'已更新句庫':'已加入我的句庫');
 }

 function openEditor(c={},own=false){
  const mode=c.kind||(page==='studio'&&tab==='word'?'word':'line');
  edit={...c,id:own?c.id:uid()};
  const active=own?c.topic:c.topic||current?.topic||(page==='studio'?topic:'');
  box.className='editor';
  box.innerHTML=modalHead(own?'編輯收藏':c.text?'改寫並收藏':'新增到句庫')+
   `<form id="editCard"><div class="editGrid"><label>種類<select name="kind">${makeOpts([['line','句型 / 句子'],['word','詞彙']],mode)}</select></label>
   <label id="sceneField">場景<select name="scene">${makeOpts(sceneOpts(),own?c.scene:c.scene||(page==='studio'?scene:''),'不限場景')}</select></label>
   <label>關聯子題<select name="topic">${makeOpts(topicOpts(),active,'所有題目通用')}</select></label></div>
   <label><span id="textLabel"></span><textarea autofocus name="sentence" rows="3" maxlength="1500" required placeholder="輸入整句，或用 ... 留空位">${esc(c.text||'')}</textarea></label>
   <div id="builder"></div>
   <label>中文意思或提示<input name="note" maxlength="800" value="${esc(c.note||'')}" placeholder="例如，先回應建議再提出限制"></label>
   <label>例句（選填）<textarea name="example" maxlength="1500" rows="2">${esc(sample(c))}</textarea></label>
   <div id="editWarn" role="alert"></div><div class="editBottom"><button data-w="close" type="button">取消</button><button class="primary">儲存</button></div></form>`;
  const form=$('#editCard'), fields=form.elements;
  fields.kind.onchange=fields.sentence.oninput=()=>builder();
  form.onsubmit=e=>{
   e.preventDefault();
   const kind=fields.kind.value, k=fields.topic.value;
   const text=($$('#builder input').some(input=>input.value.trim())?preview():fields.sentence.value).trim();
   if(text.length>1500){$('#editWarn').textContent='請把句子縮短至 1,500 字元以內。';return}
   if(!text||kind==='word'&&!k){
    $('#editWarn').textContent=text?'請為詞彙選擇關聯子題。':'請輸入句子或詞彙。';return
   }
   commit(cleanCard({id:edit.id,kind,topic:k,scene:kind==='line'?fields.scene.value:'',text,note:fields.note.value.trim(),example:fields.example.value.trim()}));
  };
  builder();box.showModal();box.scrollTop=0;
 }
 function builder(){
  const fields=$('#editCard').elements, s=fields.sentence.value, word=fields.kind.value==='word';
  $('#sceneField').hidden=word;
  $('#textLabel').textContent=word?'詞彙 / 搭配':'英文句子　用 ... 留空位';
  const blanks=word?0:(s.match(/\.\.\.|…/g)||[]).length;
  const old=$$('#builder input').map(x=>x.value);
  $('#builder').innerHTML=!blanks?'':`<div class="slotPanel">
   <div>填入自己的內容</div>
   ${Array.from({length:Math.min(blanks,12)},(_,i)=>`<input class="piece" maxlength="200" value="${esc(old[i]||'')}" aria-label="空位 ${i+1}" placeholder="${i+1}. ${esc(edit.fills?.[i]||'…')}">`).join('')}
   <p id="preview" lang="en"></p><button class="link" type="button" data-w="fill">套用到句子</button> · <button class="link" type="button" data-w="eg">套用到例句</button></div>`;
  if(blanks){$('#builder').oninput=preview;preview()}
 }
 function preview(){
  const fields=$('#editCard').elements;
  let i=0;
  const parts=$$('#builder input').map(x=>x.value.trim());
  const filled=fields.sentence.value.replace(/\.\.\.|…/g,()=>parts[i++]||'…');
  $('#preview').textContent=filled;
  return filled;
 }
 function backup(){
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([JSON.stringify({version:1,cards:saved},null,2)],{type:'application/json'}));
  a.download='paper4-phrases.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
 }
 picker.onchange=async()=>{
  const file=picker.files[0];picker.value='';
  if(!file)return;
  try{
   if(file.size>5e6)throw Error();
   const data=JSON.parse(await file.text());
   if(data.version!==1||!Array.isArray(data.cards))throw Error();
   const known=new Set(saved.map(fingerprint)), add=[];
   for(const val of data.cards){
    const c=cleanCard(val),f=fingerprint(c);
    if(!known.has(f)){known.add(f);add.push({...c,id:uid()})}
   }
   if(!add.length)return toast('沒有新的收藏');
   if(storeCards([...add,...saved])){pageView('mine');toast('已合併 '+add.length+' 項')}
  }catch{toast('請選擇武器庫的 JSON 備份檔')}
 };
 function paper(){
  const list=match();if(!list.length)return;
  const print=$('#printDeck');
  print.innerHTML=`<p>HKDSE ENGLISH LANGUAGE　 /　 PAPER 4</p><h1>我的口試句庫</h1>
  <p>${[group,topics[topic]?.name,scene,query].filter(Boolean).map(esc).join(' · ')}　${list.length} 項</p>
  ${list.map(c=>`<section><small>${esc(cat(c))}</small><h2>${esc(c.text)}</h2><p>${esc(c.note)}</p><p lang="en">${esc(c.example)}</p></section>`).join('')}`;
  document.body.classList.add('printingDeck');window.print();
 }
 window.addEventListener('afterprint',()=>{document.body.classList.remove('printingDeck');$('#printDeck').replaceChildren()});
 function toolsFor(q){
  const personal=saved.filter(c=>!c.topic||c.topic===q.topic).sort((a,b)=>Number(!!b.topic)-Number(!!a.topic));
  return `<h3>練習用語 <a class="link small" href="#studio/word/${q.topic}">同題詞彙 ${ic('arrow',14)}</a></h3>
   ${words(q.topic).map(c=>row(c,false,true)).join('')}
   <details ${personal.length>0&&personal.length<=3?'open':''}><summary>我的句庫 · 本題可用 ${personal.length} ${ic('down',15)}</summary>
   ${personal.map(c=>row(c,true,true)).join('')||'<p class="muted">通用句和這個子題的收藏會在此出現。</p>'}
   <button class="link" data-w="new">＋ 新增自己的句子</button>　<a class="link" href="#studio/mine">管理句庫</a></details>`;
 }

 function ideas(items){
  return `<ol class="ideas">${items.map(x=>{
   const i=x.indexOf(':');
   return `<li><strong>${esc(x.slice(0,i))}</strong><span>${esc(x.slice(i+1).trim())}</span></li>`
  }).join('')}</ol>`
 }
 function answer(parts,a=false){
  const names=a?['回應','主旨','解釋','舉例','扣題','交棒']:['主旨','解釋','舉例','扣題'];
  return `<div class="spoken">${parts.map((p,i)=>`<div><small>${names[i]}</small><span lang="en">${esc(p)}</span></div>`).join('')}</div>
   <small class="disclose">示範情境屬虛構，試講時請換成自己的經歷。</small>`;
 }
 function individual(q,i){
  const a=ANSWERS[q.id]?.[6+i];
  if(!a)return '';
  return `<section class="irGuide"><h4>三個方向 · 選一個說深一點</h4>
  ${ideas([a[0]+':'+a[1],a[4],a[5]])}
  <details><summary>英文範答 · Sample answer ${ic('down',16)}</summary>
  ${answer(a.slice(0,4))}<button class="link small" data-w="sample" data-n="${i}">改寫並收藏 ${ic('right',14)}</button></details></section>`;
 }
 function discussion(q){
  const a=ANSWERS[q.id];
  return a?`<p class="muted small">先比較三個方向，再選一個延伸。留意題目指定的角色和立場。</p>
   ${ideas(a[0])}<details class="moreGuide"><summary>逐點構思 · 每題三個方向 ${ic('down',16)}</summary><div class="mapPrompt">${unpack(q)}</div></details>
   <details class="moreGuide"><summary>示範發言 · 由接話到交棒 ${ic('down',16)}</summary>${answer(a[5],true)}<button class="link small" data-w="speech">改寫並收藏 ${ic('right',14)}</button></details>`:'';
 }

 function topicVocab(q){
  const list=typeof TOPIC_VOCAB!=='undefined'&&TOPIC_VOCAB[q.id];
  if(!list||!list.length)return '';
  return `<details class="moreGuide" open><summary>Topic Vocab ${ic('down',16)}</summary>
   <div class="spoken">${list.map(([w,zh])=>`<div><small>詞彙</small><span lang="en"><strong>${esc(w)}</strong> — ${esc(zh)}</span></div>`).join('')}</div></details>`;
 }
 function tips(q){
  const [angle,example]=guides[q.id];
  return `<div class="guideTitle"><h2>本題拆解</h2><button class="soft" data-w="map">${ic('map',18)}思路圖</button></div>
   ${discussion(q)}<details class="moreGuide" ${ANSWERS[q.id]?'':'open'}><summary>從一個情境切入 ${ic("down",15)}</summary><p class="muted small">${esc(q.zh)}　/　${tasks[q.task]}　·　以下是練習方向，可另選立場。</p>
   <p class="angle">${esc(angle)}</p>
   <blockquote class="worked"><span lang="en">${esc(example)}</span><button class="link small" data-w="adapt">改寫並收藏 ${ic('right',14)}</button></blockquote></details>
   ${topicVocab(q)}
   <details class="moreGuide"><summary>展開答題步驟與句型 ${ic('down',16)}</summary>
   <p>${TASKS[q.task][1]}</p><p>${topics[q.topic].tip}</p>
   <blockquote lang="en">${TASKS[q.task][2]}</blockquote>
   <button class="link small" data-w="useFrame">套用句型 ${ic('right',14)}</button></details>
   <div id="toUse">${toolsFor(q)}</div>`;
 }
 // Let the original wording determine the kind of reasoning to practise.
 const promptMoves=[
  [/arguments? (in favour|for)/i,'正方','先界定辯題的範圍。說明一個受惠對象、具體轉變，以及為何需要辯題中的做法。','The strongest reason to support the motion is …'],
  [/arguments? against|argue against/i,'反方','找出對方論證必須成立的一個前提，舉出不符合這個前提的情境。','That argument only works if …'],
  [/which side/i,'選邊','兩邊各試講一個理由。哪一邊有較具體的證據，又較容易回應質疑？','I think we can make a stronger case for …'],
  [/promot|rais(e|ing) awareness|advertis(e|ing) (your|the event)|attract (more|new)|persuad|convinc/i,'說服對象','選一個有保留的人，先回應他的顧慮，再給他一個容易做到的第一步。','To reach people who …, we could …'],
  [/benefits? and (problems|challenges)|pros and cons|advantages and disadvantages|positive and negative/i,'權衡','用同一個例子指出好處和代價。甚麼條件會令你的結論改變？','We could gain …, but we might lose …'],
  [/what questions|questions (you|to)|ask (him|her)/i,'設計訪問','避免問資料已有的答案。從一個轉折點追問當時怎樣決定、事後有何改變。','What made you decide to …?'],
  [/problems?|disadvantages?|dangers?|negative|challenges?|concerns?|risks?|difficult|limitations?|drawbacks?/i,'預想困難','把做法放到最忙或資源最少的一天。哪一步會先出問題？誰最受影響？','One difficulty we might run into is …'],
  [/which|best|most suitable|most important|criteria|recommend|prefer/i,'比較選擇','先提出兩個準則，用同一準則比較選項。交代你願意為首選放棄甚麼。','If … matters most, I would choose … over …'],
  [/^whether|should |would (you|it)|agree or disagree/i,'作出判斷','直接交代立場，配一個實際情境。再想一個你會接受例外的情況。','I would support that, provided that …'],
  [/^why|reasons?|motivates?|causes?/i,'解釋成因','追問「為甚麼會這樣做」。把外在條件、個人動機和最後的行為連起來。','When people …, they are more likely to …'],
  [/advantages?|benefit|positive|importance|important|effects?|impacts?/i,'說明影響','選一個人，比較改變前後的一天。除了眼前的好處，長遠還有甚麼影響？','For someone who …, this could mean …'],
  [/activities|events?|organis|workshop|exhibition/i,'安排行動','從目標參加者出發，交代誰帶領、怎樣參與，以及活動後能帶走甚麼。','We could invite … to show us how to …'],
  [/skills|qualities|characteristics/i,'提出準則','選一項能力，設計一次必須用上它的任務。從甚麼行為可以看出有沒有這項能力？','You would need … when …'],
  [/^how|ways|steps|measures|suggestions|advice|improvements?|could (be|do)/i,'設計做法','說出由誰先做甚麼，預想一個執行障礙，再提出檢驗成效的方法。','We could start by … and then check whether …'],
  [/information|include|content|features?|ideas/i,'選取內容','想像讀者只記得一件事。先選最能傳達這個重點的內容，再說明取捨。','I would include … because it shows …'],
  [/./,'舉例說明','先用自己的話直接回答，再補一個有地點、人物和具體行動的例子。','One example that comes to mind is …']
 ];
 function unpack(q){
  const el=document.createElement('div');
  el.innerHTML=q.p;
  $$('.bullet',el).slice(0,ANSWERS[q.id]?4:3).forEach((p,i)=>{
   const [,label,tip,stem]=promptMoves.find(([re])=>re.test(p.textContent));
   const d=document.createElement('details');
   d.innerHTML=`<summary><span>${i+1}</span><span lang="en">${p.innerHTML}</span>${ic('down',15)}</summary><div>${ANSWERS[q.id]?ideas(ANSWERS[q.id][1+i]):''}<strong>${label}</strong>　${tip}<p lang="en">${stem}</p></div>`;
   p.replaceWith(d);
  });
  return el.innerHTML;
 }

 const steps=['比較立場','逐點構思','接話示範','開口試講'];
 function map(q){
  mapStep=0;if(lastId!==q.id){lastId=q.id;noteDraft=''}
  box.className='mind';
  box.innerHTML=modalHead('思路圖')+`<div class="mindBody"><div class="tree">
  <div class="trunk"><small>${displayYear(q.year)} · ${q.no}</small><strong>${esc(q.zh)}</strong></div>
  <div class="branches">${steps.map((s,i)=>`<div><button type="button" data-w="step" data-n="${i}"><span>0${i+1}</span>${s}</button></div>`).join('')}</div></div>
  <section id="branchText" aria-live="polite"></section></div>`;
  branch(q);box.showModal();box.scrollTop=0;
 }
 function branch(q){
  const [angle,example]=guides[q.id],t=topics[q.topic];
  const content=[
   `<p>${TASKS[q.task][1]}</p>${ANSWERS[q.id]?ideas(ANSWERS[q.id][0]):`<p>${t.tip}</p><p>${esc(angle)}</p>`}`,
   `<div class="mapPrompt"><small>點開討論要點，練習逐點回應。</small>${unpack(q)}</div>`,
   `<p>參考下面的接話示範，先回應組員重點，再提出自己的觀點與交棒問題。</p>
   ${ANSWERS[q.id]?answer(ANSWERS[q.id][5],true):`<p lang="en">${esc(example)}</p>`}<h4>可以試用</h4><p lang="en">${esc(t.phrase)}</p>`,
   `<p>看着關鍵詞試講一次。說明原因，舉一個例子，最後把話題交給組員。</p><div class="cueWords">${words(q.topic).map(c=>`<span lang="en">${esc(c.text)}</span>`).join('')}</div>
   <label>寫低一句想再用的說法<textarea id="draft" rows="3" maxlength="1500" placeholder="Your turn…">${esc(noteDraft)}</textarea></label>`
  ];
  $$('.branches button').forEach((b,i)=>b.setAttribute('aria-pressed',mapStep===i));
  $('#branchText').innerHTML=`<div class="eyebrow">0${mapStep+1}　/　04</div><h3>${steps[mapStep]}</h3>${content[mapStep]}
  <div class="stepActions">${mapStep?'<button data-w="prev">上一步</button>':''}
  ${mapStep===3?`<button class="primary" data-w="draft" ${noteDraft.trim()?'':'disabled'}>儲存句子</button>`:`<button class="link" data-w="next">${steps[mapStep+1]} ${ic('arrow',16)}</button>`}</div>`;
  $('#branchText').scrollTop=0;
  if($('#draft'))$('#draft').oninput=e=>{noteDraft=e.target.value;$('[data-w="draft"]').disabled=!noteDraft.trim()};
 }
 document.addEventListener('input',e=>{
  if(e.target.id==='cardQuery'){query=e.target.value;limit=24;draw()}
 });
 document.addEventListener('change',e=>{
  if(!e.target.matches('#workFilters select'))return;
  const {name,value}=e.target;
  limit=24;
  if(name==='shelf'){shelf=value;section='';filters()}
  if(name==='section'){section=value;filters()}
  if(name==='sceneFilter')scene=value;
  if(name==='groupFilter'){group=value;topic='';filters()}
  if(name==='topicFilter'){topic=value;if(value)group=topics[value].group;filters()}
  draw();
 });
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-w]');if(!b)return;
  const {w,key:i,own,n}=b.dataset;
  const c=own?saved.find(x=>x.id===i):i?.startsWith('e')?extra[+i.slice(1)]:cards[i];
  const q=current;
  switch(w){
   case 'close':box.close();break;
   case 'new':openEditor();break;
   case 'edit':openEditor(c,!!own);break;
   case 'star':if(b.getAttribute('aria-pressed')==='true'){
    openEditor(saved.find(x=>fingerprint(x)===fingerprint({...c,example:sample(c)})),true)
   }else commit(cleanCard({...c,example:sample(c)}));break;
   case 'remove':if(confirm('從我的句庫移除這一項？')&&storeCards(saved.filter(x=>x.id!==i))){refresh();toast('已移除')}break;
   case 'eg':$('#editCard').elements.example.value=preview().slice(0,1500);$$('#builder input').forEach(x=>x.value='');preview();break;
   case 'fill':$('#editCard').elements.sentence.value=preview().slice(0,1500);builder();break;
   case 'pdf':paper();break;
   case 'backup':backup();break;
   case 'import':picker.click();break;
   case 'more':limit+=24;draw();break;
   case 'reset':shelf=section=topic=group=query=scene='';filters();draw();break;
   case 'map':map(q);break;
   case 'step':case 'prev':case 'next':mapStep=w==='step'?+n:mapStep+(w==='prev'?-1:1);branch(q);box.scrollTop=0;break;
   case 'draft':openEditor({text:noteDraft,topic:q.topic,note:q.zh,scene:'接話延伸'});break;
   case 'sample':openEditor({text:ANSWERS[q.id][6+(+n)].slice(0,4).join(' '),topic:q.topic,note:strip(q.b[+n]),scene:'個人回應'});break;
   case 'speech':openEditor({text:ANSWERS[q.id][5].join(' '),topic:q.topic,note:q.zh,scene:'接話延伸'});break;
   case 'adapt':openEditor({text:guides[q.id][1],topic:q.topic,note:q.zh,scene:'舉例論證'});break;
   case 'useFrame':openEditor({text:TASKS[q.task][2],topic:q.topic,note:q.zh,scene:'接話延伸'});break;
  }
 });
 window.addEventListener('storage',e=>{if(e.key===key){restore();refresh()}});
 return {individual,pageView,tips,restore,close(){if(box.open)box.close()}};
})();
