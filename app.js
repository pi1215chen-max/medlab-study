(()=>{'use strict'
const $=s=>document.querySelector(s), app=$('#app'), pop=$('#pop'), key='medlab-v1', sets={}, qs={}, abc='ABCDEFGH'
const h=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const art={
 logo:'M9 3h6M10 3v6l-6 9a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-9V3M7 14q3-2 5 0t5 0m-6 3h.2m3 1h.2',
 home:'M3 4q5-2 9 1 4-3 9-1v16q-5-2-9 1-4-3-9-1zM12 5v16',
 wrong:'M17 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6zM9.5 9l5 5m0-5-5 5',
 fav:'m12 3 2.9 5.85 6.45.94-4.68 4.56 1.1 6.43L12 17.74l-5.77 3.04 1.1-6.43-4.68-4.56 6.45-.94Z',
 record:'M4 20v-7m8 7V4m8 16V9',
 search:'M20.5 20.5 16 16M18 10.5a7.5 7.5 0 1 0-15 0 7.5 7.5 0 1 0 15 0',
 moon:'M20.6 14A9 9 0 1 1 10 3.4 7.5 7.5 0 0 0 20.6 14Z',
 sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
 mix:'M3 5h2c6 0 8 14 14 14h2m-4-3 4 3-4 3M3 19h2c2 0 3.5-1.7 5-4m4-6c1.5-2.3 3-4 5-4h2m-4-3 4 3-4 3',
 tick:'m4 12 5 5L20 6',close:'m6 6 12 12M6 18 18 6',go:'M7 5v14l12-7Z',
 list:'M4 6h.1M4 12h.1M4 18h.1M9 6h11M9 12h11M9 18h11',
 grid:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
 bulb:'M10 21h4M9 18c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM12 18v-7m-2-2 2 2 2-2',
 c0:'M8 11a5 5 0 1 0 7 7l4-4a5 5 0 0 0-7-7Zm-2 3H3m5 4-2 2m7 0v2M16 5V2m4 6 2-2m-2 7h2m-11 0h.1m4-3h.1M14 15h.1M3 8a2 2 0 1 0 0-4 2 2 0 1 0 0 4',
 c1:'m12 2 8 3v6c0 5-4 9-8 11-4-2-8-6-8-11V5zM12 15V8m-3.5 3.5h7',
 c2:'M9 5H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3M9 3h6v4H9zM8 12h8m-8 5h6',
 c4:'M2 8 12 3l10 5v1H2zM5 12v6m4.7-6v6m4.6-6v6m4.7-6v6M3 18h18M2 21h20',
 c5:'M3 4q5-2 9 1 4-3 9-1v15q-5-2-9 1-4-3-9-1zM12 5v15M6 8l3 .5M6 12l3 .5M15 8.5l3-.5M15 12.5l3-.5',
 c6:'M12 2c-2.8 4.1-7 8.2-7 12.4a7 7 0 0 0 14 0C19 10.2 14.8 6.1 12 2Zm-3.5 12.5A3.6 3.6 0 0 0 12 18',
 c3:'M12 21C-5 11 4-2 12 6c8-8 17 5 0 15ZM3 12h5l2-3 3 6 2-3h6'
}
const icon=(k,n=20)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${art[k]}"/></svg>`
BANK.forEach((c,ci)=>{
 c.ci=ci
 c.ids=c.sets.flatMap(s=>{
  s.ci=ci;sets[s.id]=s
  return s.ids=s.questions.map((q,i)=>{
   const id=s.id+'-'+i;qs[id]={...q,id,i,s};return id
  })
 })
})
const ids=Object.keys(qs), labels={home:'课程题库',wrong:'错题本',fav:'我的收藏',record:'学习记录'}
let db={sessions:{},log:{},fav:{},last:null,dark:false},page,part,session,pick='',filter=0,reviewFilter=0,timer
try{Object.assign(db,JSON.parse(localStorage.getItem(key)))}catch{}
function toast(t){$('#toast').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',2200)}
function save(){try{localStorage.setItem(key,JSON.stringify(db))}catch{toast('浏览器存储不可用，本次进度仅在当前页面有效')}}
const btn=(text,action,cl='secondary',attr='')=>`<button type="button" data-do="${action}" class="${cl}" ${attr}>${text}</button>`
const rate=(n,m)=>m?(Math.round(1000*n/m)/10)+'%':'0%'
const track=(n,m)=>`<div class="track"><i style="width:${m?100*n/m:0}%"></i></div>`
const done=list=>list.filter(id=>db.log[id]).length
const latest=id=>db.log[id]?.ok
const badge=i=>`<span class="badge c${i}">${icon('c'+i,32)}</span>`
const crumb=(text,route='home',back=labels.home)=>`<div class="crumb"><a href="#${route}">${h(back)}</a> <span>/</span> ${h(text)}</div>`
function top(){
 document.documentElement.classList.toggle('dark',db.dark)
 $('#bar').innerHTML=`<a class="brand" href="#home"><i>${icon('logo',25)}</i>检验习题室</a><nav>${Object.entries(labels).map(([k,n])=>`<a class="${(labels[page]?page:'home')===k?'active':''}" href="#${k}">${icon(k,19)}${n}</a>`).join('')}</nav><div class="tools">${btn(icon('search',18)+'<span>搜索题目</span><kbd>Ctrl K</kbd>','search','search','aria-label="搜索题目"')}${btn(icon(db.dark?'sun':'moon',21),'theme','plain','aria-label="切换明暗模式"')}</div>`
}
function unfinished(){return Object.entries(db.sessions).filter(([id,s])=>s.ids.every(k=>qs[k])&&Object.keys(s.answers).length<s.ids.length).sort((a,b)=>b[1].time-a[1].time)[0]?.[0]}
const courseGroup=ci=>BANK[ci]?.group??(ci>=4?3:ci===3?2:1)
const categories=['全部','专业课','基础课','公共课']
const groupTabs=(action,value)=>`<div class="tabs">${categories.map((t,i)=>btn(t,action+' '+i,i===value?'selected':'','aria-pressed="'+(i===value)+'"')).join('')}</div>`
const clinical=BANK[3], chapters=clinical.chapters, byChapter={}, cases=sets.case136
const sourceNames={new:'136 学时',all:'全部题库',old:'原有练习'}
const isNew=q=>q.s.id==='review136'||q.s.id==='case136'
function buildPractice(id,title,list,path){
 sets[id]={id,title,ids:list,ci:3,route:path,virtual:true}
 return sets[id]
}
for(const scope of Object.keys(sourceNames)){
 const sub=clinical.ids.filter(id=>scope==='all'||isNew(qs[id])===(scope==='new'))
 byChapter[scope]=Object.entries(chapters).map(([key,name])=>{
  const group=sub.filter(id=>qs[id].ch===key)
  return buildPractice('ch-'+scope+'-'+key,sourceNames[scope]+' · '+name,group,'course/3/'+scope)
 }).filter(s=>s.ids.length)
}
const caseGroups=cases.caseTitles.map((title,i)=>buildPractice('case-'+(i+1),'案例 '+(i+1)+' · '+title,cases.ids.slice(i*3,i*3+3),'course/3/cases'))
const mapTitle=q=>q.caseNo?'案例 '+q.caseNo+' · 第 '+q.sub+' 问':'第 '+(q.i+1)+' 题'
const clinicalRoute=s=>s?.route||(s===cases?'course/3/cases':'course/3/papers')
function clinicalPage(c){
 const tab=location.hash.split('/')[2]||'new',asCases=tab==='cases',papers=tab==='papers'
 const scope=Object.keys(sourceNames).includes(tab)?tab:'new'
 const list=asCases?caseGroups:papers?[sets.review136,...c.sets.slice(0,4)]:byChapter[scope]
 const total=list.reduce((n,s)=>n+s.ids.length,0)
 const choice=(key,title,selected)=>`<a href="#course/3/${key}" ${selected?'class="selected" aria-current="page"':''}>${title}</a>`
 const menu=`<div class="tabs clinical-tabs">${choice('new','按章节',!asCases&&!papers)}${choice('papers','按套题',papers)}${choice('cases','案例分析',asCases)}</div>`
 const scopeFilter=`<div class="scope">${['new','old','all'].map(k=>choice(k,sourceNames[k],scope===k)).join('')}</div>`
 const info=asCases?'10 个案例，每例 3 问。写下答案或先口答，再对照要点自评。':papers?'136 学时复习题保留原题号和选项顺序，部分题目已补充条件或修订选项。':scope==='old'?'保留原套题进度。仅显示有原题的章节，编号与全部题库一致。':'按临床系统与学科分类。136 学时单选题已打乱选项，套题中可查看原顺序。'
 return crumb(c.name)+`<section class="course panel c3"><div class="row">${badge(3)}<div><h2>${c.name}</h2><div class="meta">${Object.keys(chapters).length} 个章节　共 ${c.ids.length} 题</div></div></div>${btn(icon('mix')+'随机练习','random 3','primary')}</section>
 <div class="clinical-menu">${menu}${asCases?btn('整套练习','set case136','secondary'):!papers?scopeFilter:''}</div>
 <p class="clinical-info">${info}</p>
 ${!papers&&!asCases?`<div class="line summary"><b>${sourceNames[scope]} · ${list.length} 章</b><span>${total} 题</span></div>`:''}
 <div class="clinical-list">${list.map((s,j)=>{
   const name=asCases?cases.caseTitles[j]:papers?s.title:chapters[qs[s.ids[0]].ch]
   const n=s.ids.length,answered=Object.keys(db.sessions[s.id]?.answers||{}).length
   const shorts=s.ids.filter(id=>qs[id].model).length
   const sub=asCases?chapters[qs[s.ids[0]].ch]+' · 3 问':papers?(s.id==='review136'?'136 学时 · ':'原有练习 · ')+n+' 题':[(n-shorts)?(n-shorts)+' 道选择题':'',shorts?shorts+' 道简答题':''].filter(Boolean).join(' · ')
   const tag=asCases?'案例 '+(j+1):papers?'':String(Object.keys(chapters).indexOf(qs[s.ids[0]].ch)+1).padStart(2,'0')
   return `<section class="panel chap"><div class="chap-top">${tag?`<span class="chap-num">${tag}</span>`:''}<strong>${h(name)}</strong></div><div class="meta">${sub}</div>
   <div class="line"><span class="meta">已答 ${answered} / ${n}</span><div class="row">${answered?btn('重练','reset '+s.id,'plain'):''}${btn(answered===n?'查看结果':answered?'继续练习':'开始练习','set '+s.id,answered?'secondary':'primary')}</div></div>${track(answered,n)}</section>`
 }).join('')}</div><p class="hint">选择题自动判分，简答题由你对照参考要点自评。各练习分别记录进度，错题和收藏按原题汇总。内容仅供课程复习。</p>`
}
// Sections reuse the original IDs for search, favorites and mistakes.
const sectionRuns={}
const maxPoints=s=>s.questions.reduce((sum,q)=>sum+q.points,0)
for(const c of BANK)for(const paper of c.sets){
 if(!paper.sections)continue
 sectionRuns[paper.id]=Object.entries(paper.sections).map(([kind,name])=>{
  const id=paper.id+'-'+kind
  const list=paper.ids.filter(k=>qs[k].kind===kind)
  return sets[id]={id,ids:list,ci:c.ci,kind,name,virtual:true,title:paper.title+' · '+kind+' '+name,questions:list.map(k=>qs[k])}
 })
}
function sectionList(paper){
 return `<h3 class="section">按题型练习</h3><div class="clinical-list">${sectionRuns[paper.id].map(s=>{
  const count=Object.keys(db.sessions[s.id]?.answers||{}).length,n=s.ids.length
  const first=s.questions[0],last=s.questions[n-1]
  return `<section class="panel chap"><div class="chap-top"><span class="chap-num">${h(s.kind)}</span><strong>${h(s.name)}</strong></div>
  <div class="meta">第 ${first.n}–${last.n} 题 · 每题 ${first.points} 分 · 共 ${maxPoints(s)} 分</div>
  <div class="line"><span class="meta">已答 ${count} / ${n}</span><div class="row">${count?btn('重练','reset '+s.id,'plain'):''}${btn(count===n?'查看结果':count?'继续练习':'开始练习','set '+s.id,count?'secondary':'primary')}</div></div>${track(count,n)}</section>`
 }).join('')}</div><p class="hint">整卷和分题型练习分别保存进度，共用错题本和收藏。答案按教材和检验标准整理，部分题目补充了判定条件，仅供复习。</p>`
}
function home(){
 const resume=unfinished()
 return `<section class="hero"><img class="art" alt="" src="hero.svg"><div><h1>我的题库</h1>
 <p><b>${BANK.length}</b> 门课程<i></i><b>${BANK.reduce((n,c)=>n+c.sets.length,0)}</b> 套练习<i></i><b>${ids.length}</b> 道题目</p><div class="row">${resume?btn(icon('go',17)+'继续练习','resume','primary'):''}${btn(icon('mix',19)+'随机练习','random all',resume?'secondary':'primary')}</div></div></section>
 <div class="line section"><h2>课程模块</h2>${groupTabs('filter',filter)}</div>
 <div class="cards">${BANK.slice().sort((a,b)=>courseGroup(a.ci)-courseGroup(b.ci)).map(({name,ci,sets,ids})=>{
 if(filter&&filter!==courseGroup(ci))return ''
 const n=done(ids)
 return `<a href="#course/${ci}" class="card panel c${ci}"><div class="row">${badge(ci)}<div><h3>${name}</h3><div class="meta">${ci===3?Object.keys(chapters).length+' 个章节':ci===4?'10 章 · 1 套测验':sets[0]?.sections?'期中卷 · 6 种题型':sets.length+' 套练习'} <span>·</span> ${ids.length} 道题</div></div><span class="tag">${categories[courseGroup(ci)]}</span></div>
 <div class="line prog"><span>已完成 ${n} / ${ids.length}</span><strong>${rate(n,ids.length)}</strong></div>${track(n,ids.length)}</a>`
 }).join('')}</div>`
}
function course(c){
 if(c===clinical)return clinicalPage(c)
 let src=''
 const hist=c.ci===4,stage=location.hash==='#course/4/stage'
 const chooser=hist?`<div class="line hist-menu"><div class="tabs"><a class="${stage?'':'selected'}" href="#course/4">章节练习</a><a class="${stage?'selected':''}" href="#course/4/stage">阶段性测验</a></div><small>每套满分 100 分</small></div>`:''
 return crumb(c.name)+`<section class="course panel c${c.ci}"><div class="row">${badge(c.ci)}<div><h2>${c.name}</h2><div class="meta">${c.sets.length} 套练习　共 ${c.ids.length} 道题</div></div></div>${btn(icon('mix')+'随机练习','random '+c.ci,'primary')}</section>`+
 chooser+(c.ci===5?[...c.sets].sort((a,b)=>Number(!!b.exam)-Number(!!a.exam)):c.sets).filter(s=>!hist||(s.id==='hist11')===stage).map(s=>{
 let count=Object.keys(db.sessions[s.id]?.answers||{}).length,total=s.ids.length
 const group=hist||src===s.source?'':`<h3 class="section">${h(s.source)}</h3>`;src=s.source
 const singles=s.questions.filter(q=>!q.multi&&!q.model).length
 const multi=s.questions.filter(q=>q.multi).length
 const written=s.questions.filter(q=>q.model&&!q.vignette).length
 const detail=s.sections?`${total} 题 · ${maxPoints(s)} 分 · 原卷 ${s.minutes} 分钟<br>${singles} 单选 · ${multi} 多选`:s.exam?`${total} 题 · 100 分<br>${singles} 单选 · ${multi} 多选 · ${written} 简答 · ${total-singles-multi-written} 材料分析`:s.questions[0].points?`${singles} 单选 · ${multi} 多选`:total+' 题'
 return group+`<div class="line panel paper${s.exam||s.sections?' exam-paper':''}"><div><strong>${h(s.title)}</strong><div class="meta">${detail}　已答 ${count} 题</div></div><div class="row">${count?btn('重练','reset '+s.id,'plain'):''}${btn(count===total?'查看结果':count?'继续练习':s.sections?'整卷练习':'开始练习','set '+s.id,s.sections?'primary':'secondary')}</div></div>`+(s.sections?sectionList(s):'')
 }).join('')
}
const active=()=>qs[session.ids[session.i]]
function answerGrid(){
 return `<div class="line"><h3>答题卡</h3><small>已答 ${Object.keys(session.answers).length} / ${session.ids.length}</small></div><div class="nums">${session.ids.map((id,i)=>{
 const a=session.answers[id]
 return btn(i+1,'jump '+i,(a?a===qs[id].a?'yes':'no':'')+(i===session.i&&page==='quiz'?' here':''))
 }).join('')}</div><div class="row legend"><i class="yes"></i>正确<i class="no"></i>错误<i></i>未答</div>`
}
function optionOrder(q){
 if(!q.sequence||part===q.s.id)return abc.slice(0,q.o.length)
 return q.sequence
}
function gradeBox(q,given){
 if(given)return `<div role="status" class="feedback ${given==='+'?'yes':'no'}">自评 ${session.grades[q.id]} / ${q.points} 分${given==='+'?' · 已掌握':' · 已加入错题本'}</div>`
 return `<p class="hint">对照参考答案自评，未满分的题目会加入错题本。</p>
 <div class="row assess"><select id="grade" aria-label="自评分数"><option value="">选择分数</option>${Array.from({length:q.points+1},(_,i)=>`<option value="${q.points-i}">${q.points-i} 分</option>`).join('')}</select>${btn('确认自评','grade','primary')}</div>`
}
function writtenAnswer(q,given,refs){
 const response=session.notes?.[q.id]||''
 const revealed=given||session.shown?.[q.id]
 if(!revealed)return `<div class="written"><label for="response">我的作答<small>可先口答</small></label><textarea id="response" maxlength="1400" placeholder="写下答题要点，或直接查看参考答案。${q.caseNo?'请勿填写真实患者信息。':''}">${h(response)}</textarea>${btn('查看参考答案','reveal','primary')}</div>`
 return `<div class="case-key">${response?`<div class="my-note"><b>我的作答</b><p>${h(response)}</p></div>`:''}
 <section class="model"><strong>参考答案</strong><p>${h(q.model)}</p></section>
 <div class="why"><strong>${icon('bulb')}答案解析</strong><p>${h(q.e)}</p>${refs?`<details><summary>本题参考资料</summary>${refs}</details>`:''}</div>
 ${q.points?gradeBox(q,given):given?`<div role="status" class="feedback ${given==='+'?'yes':'no'}">自评 · ${given==='+'?'已掌握':'待复习，已加入错题本'}</div>`:`<p class="hint">对照要点自评，选择后记为已答。</p><div class="row assess">${btn('还需复习','assess -','secondary')}${btn('已掌握','assess +','primary')}</div>`}</div>`
}
function quiz(){
 const {id,q,o,a,e,multi,s,img,i}=active(), given=session.answers[id],ok=given===a,ready=!!given
 const c=BANK[s.ci],n=session.ids.length,idx=session.i,fav=db.fav[id],remaining=n-Object.keys(session.answers).length
 const item=active(),order=optionOrder(item),paper=sets[part],self=!!item.model
 const letter=answer=>[...answer].map(k=>abc[order.indexOf(k)]).sort().join('')
 const route=paper?.ci===3?clinicalRoute(paper):'course/'+s.ci+(s.id==='hist11'?'/stage':'')
 const refs=(item.refs||s.referenceGroups?.[item.refGroup]||s.refs)?.map(([title,url])=>/^https?:/.test(url)?`<a href="${h(url)}" target="_blank" rel="noopener noreferrer">${h(title)}</a>`:'').join('')
 const star=btn(icon('fav',19)+(fav?'已收藏':'收藏'),'star '+id,'plain star'+(fav?' gold':''))
 const feedback=self?writtenAnswer(item,given,refs):ready?`<div class="feedback ${ok?'yes':'no'}" role="status">
 <div class="row">${icon(ok?'tick':'close')}<b>${ok?'回答正确':'回答错误'}</b><span>正确答案 <strong>${letter(a)}</strong></span>${ok?'':`<span>你的答案 ${letter(given)}</span>`}</div></div>
 <div class="why"><strong>${icon('bulb')}答案解析</strong><p>${h(e)}</p>${refs?`<details><summary>${item.refs?'本题参考资料':'本套参考资料'}</summary>${refs}</details>`:''}</div>`:''
 const last=idx===n-1
 return crumb(session.title,session.back||route,session.back?(labels[session.back]||'课程题库'):c.name)+`<div class="layout">
 <article class="panel test"><div class="line"><div class="row"><b class="type">${self?(s.exam&&item.vignette?'材料分析题':'简答题'):multi?'多选题':o.length===2&&o.includes('正确')?'判断题':'单选题'}</b><b>${idx+1} <small>/ ${n}</small></b>${paper&&(item.points||item.marks)?`<small>${item.points||item.marks} 分</small>`:''}</div>${star}</div>
 ${s.sections?`<div class="meta qsource">${h(item.kind)} 型题 · 原卷第 ${item.n} 题${item.kind==='B1'?' · '+h(item.shared):''}</div>`:s.ci===3?`<div class="meta qsource">${chapters[item.ch]} · ${h(s.title)} · ${mapTitle(item)}${item.sequence&&s.id!==part?' · 选项已打乱':''}</div>`:session.back?`<div class="meta">${c.name} · ${h(s.title)} · 第 ${i+1} 题</div>`:''}
 ${item.vignette?`<div class="vignette"><b>${s.exam?(item.n===35?'材料一':'材料二'):item.shared?h(item.shared):'病例资料'}</b>${h(item.vignette)}</div>`:''}
 <h2>${h(q)}</h2>${img?`<button class="picture" data-do="img" aria-label="放大题图"><img src="${img}" alt="心电图，点击放大"></button>`:''}
 ${multi&&!ready?'<p class="hint">选出所有符合题意的选项，再提交答案。</p>':''}
 <div class="options">${[...order].map((orig,j)=>{
 const t=o[abc.indexOf(orig)],k=abc[j],good=ready&&a.includes(orig),bad=ready&&!good&&given.includes(orig)
 return btn(`<span>${k}</span><div>${h(t)}</div>${good||bad?icon(good?'tick':'close'):''}`,'opt '+k,'opt '+(good?'yes':bad?'no':!ready&&pick.includes(k)?'chosen':''),ready?'disabled':'aria-pressed="'+pick.includes(k)+'"')
 }).join('')}</div>
 ${feedback}
 <div class="line bottom">${btn('上一题','prev','secondary',idx?'':'disabled')}${btn(icon('grid',17)+'答题卡','sheet','plain mobile')}${multi&&!ready?btn('提交答案','submit','primary',pick?'':'disabled'):btn(!remaining?'查看结果':last?'继续未答题':ready?'下一题':'跳过本题','next',ready?'primary':'secondary',remaining===1&&!ready&&last?'disabled':'')}</div></article>
 <aside class="panel">${answerGrid()}</aside></div>`
}
function result(){
 const total=session.ids.length,right=session.ids.filter(id=>qs[id].a===session.answers[id]).length
 const paper=sets[part], scored=paper?.questions?.every(q=>q.points>0), written=session.ids.some(id=>qs[id].model)
 const points=scored?session.ids.reduce((a,id)=>a+(session.grades?.[id]??(qs[id].a===session.answers[id]?qs[id].points:0)),0):0
 const selfPoints=Object.values(session.grades||{}).reduce((a,b)=>a+b,0)
 const summary=paper?.exam?`<p>选择题 ${points-selfPoints} / 40 分　主观题自评 ${selfPoints} / 60 分</p><p class="hint">共 ${total} 题，${total-right} 题未得满分。总分包含自评分数。</p>`:''
 return (paper?crumb(session.title,paper.ci===3?clinicalRoute(paper):'course/'+paper.ci+(part==='hist11'?'/stage':''),BANK[paper.ci].name):crumb(session.title))+`<section class="panel results"><h2>本次练习完成</h2><h1>${scored?points+(paper.sections||paper.kind?' / '+maxPoints(paper):'')+' 分':rate(right,total)}</h1>${summary||`<p>${scored?'正确率 '+rate(right,total)+'　':''}${written?'通过':'答对'} ${right} 题　${written?'待复习':'答错'} ${total-right} 题</p>${written?'<p class="hint">主观题按自评结果计入统计。</p>':''}`}<div class="row">${total!==right?btn('重练错题','mistakes','primary'):''}${btn('再练一次','again')}${btn('返回题库','home')}</div>${answerGrid()}</section>`
}
function matches(list){
 return list.map(id=>{
 const q=qs[id]
 return btn(`<span>${BANK[q.s.ci].name} · ${h(q.s.title)} · ${mapTitle(q)}</span><div>${h(q.q)}</div>`,'one '+id,'match')
 }).join('')
}
const marked=type=>ids.filter(id=>(!reviewFilter||courseGroup(qs[id].s.ci)===reviewFilter)&&(type==='wrong'?latest(id)===false:db.fav[id])).sort((a,b)=>type==='wrong'?db.log[b].time-db.log[a].time:db.fav[b]-db.fav[a])
function review(){
 const list=marked(page)
 return `<div class="line section"><h2>${labels[page]} <small>${list.length} 题</small></h2>${list.length?btn(reviewFilter?'练习所选':'全部练习','review','primary'):''}</div><div class="review-tabs">${groupTabs('rfilter',reviewFilter)}</div>${page==='wrong'?'<p class="hint">答错的题会自动收录，重新答对后自动移出。</p>':''}<div class="panel">${list.length?matches(list):`<div class="empty">${icon(page,36)}<h3>${page==='wrong'?'还没有错题':'还没有收藏题目'}</h3>${btn('去练习','home')}</div>`}</div>`
}
function record(){
 const n=done(ids),right=ids.filter(latest).length
 const history=Object.entries(db.sessions).sort((a,b)=>b[1].time-a[1].time)
 return `<h2 class="section">学习记录</h2><div class="panel stats">${[[n,'已练题数'],[right,'已答对'],[n-right,'待订正'],[n?rate(right,n):'—','正确率']].map(([n,l])=>`<div><h2>${n}</h2>${l}</div>`).join('')}</div>
 <p class="hint">按每道题的最近一次作答统计。各套练习保留最近一轮记录。</p>
 <h3 class="section">最近练习</h3>${history.map(([id,s])=>`<div class="panel line paper"><div><b>${h(s.title)}</b><div class="meta">${new Date(s.time).toLocaleDateString()}　已答 ${Object.keys(s.answers).length} / ${s.ids.length}</div></div>${btn(s.ids.length===Object.keys(s.answers).length?'查看结果':'继续练习','open '+id)}</div>`).join('')||'<div class="panel empty">还没有练习记录</div>'}`
}
function go(path){if(location.hash==='#'+path)render();else location.hash=path}
function render(){
 if(pop.open)pop.close()
 ;[page,part]=(location.hash.slice(1)||'home').split('/')
 pick=''
 if(page==='quiz'||page==='result'){
  session=db.sessions[part]
  if(!session||!session.ids.every(id=>qs[id]))return go('home')
  if(page==='result'&&Object.keys(session.answers).length!==session.ids.length)return go('quiz/'+part)
  db.last=part;session.time=Date.now();save()
 }
 top()
 app.innerHTML=page==='course'&&BANK[part]?course(BANK[part]):page==='quiz'?quiz():page==='result'?result():page==='fav'||page==='wrong'?review():page==='record'?record():home()
 scrollTo(0,0)
}
function show(content,wide=false){
 pop.className=wide?'wide':''
 pop.innerHTML=btn(icon('close'),'close','plain x','aria-label="关闭"')+content
 if(!pop.open)pop.showModal()
}
function start(id,title,list,back){
 db.sessions[id]={title,ids:list,answers:{},i:0,back,time:Date.now()}
 db.last=id;save();go('quiz/'+id)
}
function openRun(id){
 const s=db.sessions[id]
 go((s.ids.length===Object.keys(s.answers).length?'result/':'quiz/')+id)
}
function submit(){
 const q=active()
 if(!pick||session.answers[q.id])return
 session.answers[q.id]=q.model?pick:[...pick].map(ch=>optionOrder(q)[abc.indexOf(ch)]).sort().join('')
 db.log[q.id]={ok:session.answers[q.id]===q.a,time:Date.now()}
 session.time=Date.now();pick='';save()
 app.innerHTML=quiz()
 $('.bottom').scrollIntoView({block:'nearest',behavior:'smooth'})
}
function jump(i){
 if(i<0||i>=session.ids.length)return
 session.i=i;save();go('quiz/'+part)
}
const poolFor=v=>v==='all'?ids:v==='med'?ids.filter(id=>courseGroup(qs[id].s.ci)!==3):BANK[v].ids
const poolName=v=>v==='all'?'全部课程':v==='med'?'医学课程':BANK[v].name
function act(cmd){
 const [op,v,w]=cmd.split(' '),s=sets[v]
 switch(op){
 case 'home':go('home');break
 case 'filter':filter=+v;app.innerHTML=home();break
 case 'rfilter':reviewFilter=+v;app.innerHTML=review();break
 case 'theme':db.dark=!db.dark;save();top();break
 case 'close':pop.close();break
 case 'random':{
  const pools=v==='all'?['med',...BANK.filter(c=>courseGroup(c.ci)===3).map(c=>c.ci),'all']:[v]
  show('<h3>随机练习</h3>'+pools.map(key=>{
   const n=poolFor(key).length
   return `<p>${poolName(key)} · ${n} 道题</p><div class="row draw">${[10,20,50].filter(k=>k<=n).map(k=>btn(k+' 题','draw '+key+' '+k)).join('')}</div>`
  }).join(''))
  break}
 case 'draw':{
  const pool=[...poolFor(v)]
  for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
  start('rand'+v,'随机练习 · '+poolName(v),pool.slice(0,+w),'home');break}
 case 'resume':openRun(unfinished());break
 case 'open':openRun(v);break
 case 'set':if(db.sessions[v])openRun(v);else start(v,s.title,s.ids);break
 case 'reset':show(`<h3>重新练习这套题？</h3><p>本套答题卡和本轮作答笔记会重置。已收藏的题目和历史作答统计会保留。</p><div class="row">${btn('取消','close')}${btn('重新练习','restart '+v,'primary')}</div>`);break
 case 'restart':start(v,s.title,s.ids);break
 case 'again':start(part,session.title,session.ids,session.back);break
 case 'mistakes':start('fix','重练错题',session.ids.filter(id=>qs[id].a!==session.answers[id]),'wrong');break
 case 'one':start('single',qs[v].s.title+' · '+mapTitle(qs[v]),[v],['wrong','fav'].includes(page)?page:'home');break
 case 'review':start(page,labels[page],marked(page),page);break
 case 'sheet':show('<div class="sheet">'+answerGrid()+'</div>');break
 case 'img':show('<img class="zoom" alt="心电图" src="'+active().img+'">',true);break
 case 'star':
  if(db.fav[v])delete db.fav[v];else db.fav[v]=Date.now()
  save();app.innerHTML=quiz();break
 case 'jump':jump(+v);break
 case 'prev':jump(session.i-1);break
 case 'next':{
  if(Object.keys(session.answers).length===session.ids.length)go('result/'+part)
  else if(session.i<session.ids.length-1)jump(session.i+1)
  else{
   const next=session.ids.findIndex(id=>!session.answers[id])
   if(next===-1)go('result/'+part);else jump(next)
  }break}
 case 'reveal':{
  const q=active()
  if(!q.model||session.answers[q.id])return
  ;(session.shown??={})[q.id]=true
  save();app.innerHTML=quiz();$('.model').scrollIntoView({block:'nearest'});break}
 case 'grade':{
  const q=active(),field=$('#grade')
  if(!q.model||!q.points||!session.shown?.[q.id]||session.answers[q.id]||!field)return
  if(field.value===''){toast('请先选择自评分数');field.focus();return}
  const score=Number(field.value)
  if(!Number.isInteger(score)||score<0||score>q.points)return
  ;(session.grades??={})[q.id]=score
  pick=score===q.points?'+':'-';submit();break}
 case 'assess':{
  const q=active()
  if(!q.model||q.points||!session.shown?.[q.id]||session.answers[q.id]||!['+','-'].includes(v))return
  pick=v;submit();break}
 case 'opt':{
  const q=active()
  if(session.answers[q.id]||abc.indexOf(v)>=q.o.length)return
  if(!q.multi){pick=v;submit()}
  else{pick=pick.includes(v)?pick.replace(v,''):[...pick,v].sort().join('');app.innerHTML=quiz()}
  break}
 case 'submit':submit();break
 case 'search':
  show(`<h3>搜索题目</h3><input type="search" placeholder="输入题干、选项或专题关键词" aria-label="搜索题目"><div id="hits"></div>`)
  pop.querySelector('input').focus()
  pop.querySelector('input').oninput=e=>{
   const term=e.target.value.toLowerCase().trim(), found=term?ids.filter(id=>[qs[id].q,qs[id].vignette,qs[id].kind,qs[id].s.sections?.[qs[id].kind],chapters[qs[id].ch],...qs[id].o,qs[id].s.title,BANK[qs[id].s.ci].name,BANK[qs[id].s.ci].alias].join(' ').toLowerCase().includes(term)):[]
   $('#hits').innerHTML=term?`<p>找到 ${found.length} 道题</p>${matches(found)}`:''
  }
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-do]')
 if(b&&!b.disabled)act(b.dataset.do)
 if(e.target===pop){const r=pop.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)pop.close()}
})
document.addEventListener('input',e=>{
 if(page!=='quiz'||e.target.id!=='response')return
 ;(session.notes??={})[active().id]=e.target.value;save()
})
document.addEventListener('keydown',e=>{
 if(['TEXTAREA','SELECT'].includes(e.target.tagName))return
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();act('search');return}
 if(pop.open||e.ctrlKey||e.metaKey||e.altKey||page!=='quiz'||e.repeat)return
 if(/^[a-h]$/i.test(e.key))act('opt '+e.key.toUpperCase())
 if(e.key==='ArrowLeft')act('prev')
 if(e.key==='ArrowRight'&&session.answers[active().id])act('next')
 if(e.key==='Enter'&&e.target===document.body){if(session.answers[active().id])act('next');else if(pick)submit()}
})
addEventListener('hashchange',render);render()
})();
