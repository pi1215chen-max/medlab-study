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
const courseGroup=ci=>ci>=4?3:ci===3?2:1
const categories=['全部','专业课','基础课','公共课']
const groupTabs=(action,value)=>`<div class="tabs">${categories.map((t,i)=>btn(t,action+' '+i,i===value?'selected':'','aria-pressed="'+(i===value)+'"')).join('')}</div>`
function home(){
 const resume=unfinished()
 return `<section class="hero"><img class="art" alt="" src="hero.svg"><div><h1>我的题库</h1>
 <p><b>${BANK.length}</b> 门课程<i></i><b>${Object.keys(sets).length}</b> 套练习<i></i><b>${ids.length}</b> 道题目</p><div class="row">${resume?btn(icon('go',17)+'继续练习','resume','primary'):''}${btn(icon('mix',19)+'随机练习','random all',resume?'secondary':'primary')}</div></div></section>
 <div class="line section"><h2>课程模块</h2>${groupTabs('filter',filter)}</div>
 <div class="cards">${BANK.map(({name,ci,sets,ids})=>{
 if(filter&&filter!==courseGroup(ci))return ''
 const n=done(ids)
 return `<a href="#course/${ci}" class="card panel c${ci}"><div class="row">${badge(ci)}<div><h3>${name}</h3><div class="meta">${ci===4?'10 章 · 1 套测验':sets.length+' 套练习'} <span>·</span> ${ids.length} 道题</div></div><span class="tag">${categories[courseGroup(ci)]}</span></div>
 <div class="line prog"><span>已完成 ${n} / ${ids.length}</span><strong>${rate(n,ids.length)}</strong></div>${track(n,ids.length)}</a>`
 }).join('')}</div>`
}
function course(c){
 let src=''
 const hist=c.ci===4,stage=location.hash==='#course/4/stage'
 const chooser=hist?`<div class="line hist-menu"><div class="tabs"><a class="${stage?'':'selected'}" href="#course/4">章节练习</a><a class="${stage?'selected':''}" href="#course/4/stage">阶段性测验</a></div><small>每套满分 100 分</small></div>`:''
 return crumb(c.name)+`<section class="course panel c${c.ci}"><div class="row">${badge(c.ci)}<div><h2>${c.name}</h2><div class="meta">${c.sets.length} 套练习　共 ${c.ids.length} 道题</div></div></div>${btn(icon('mix')+'随机练习','random '+c.ci,'primary')}</section>`+
 chooser+c.sets.filter(s=>!hist||(s.id==='hist11')===stage).map(s=>{
 let count=Object.keys(db.sessions[s.id]?.answers||{}).length,total=s.ids.length
 const group=hist||src===s.source?'':`<h3 class="section">${h(s.source)}</h3>`;src=s.source
 const singles=s.questions.filter(q=>!q.multi).length
 const detail=s.questions[0].points?`${singles} 单选 · ${total-singles} 多选`:total+' 题'
 return group+`<div class="line panel paper"><div><strong>${h(s.title)}</strong><div class="meta">${detail}　已答 ${count} 题</div></div><div class="row">${count?btn('重练','reset '+s.id,'plain'):''}${btn(count===total?'查看结果':count?'继续练习':'开始练习','set '+s.id)}</div></div>`
 }).join('')
}
const active=()=>qs[session.ids[session.i]]
function answerGrid(){
 return `<div class="line"><h3>答题卡</h3><small>已答 ${Object.keys(session.answers).length} / ${session.ids.length}</small></div><div class="nums">${session.ids.map((id,i)=>{
 const a=session.answers[id]
 return btn(i+1,'jump '+i,(a?a===qs[id].a?'yes':'no':'')+(i===session.i&&page==='quiz'?' here':''))
 }).join('')}</div><div class="row legend"><i class="yes"></i>正确<i class="no"></i>错误<i></i>未答</div>`
}
function quiz(){
 const {id,q,o,a,e,multi,s,img,i}=active(), given=session.answers[id],ok=given===a,ready=!!given
 const c=BANK[s.ci],n=session.ids.length,idx=session.i,fav=db.fav[id],remaining=n-Object.keys(session.answers).length
 const refs=s.refs?.map(([title,url])=>/^https?:/.test(url)?`<a href="${h(url)}" target="_blank" rel="noopener noreferrer">${h(title)}</a>`:'').join('')
 const star=btn(icon('fav',19)+(fav?'已收藏':'收藏'),'star '+id,'plain star'+(fav?' gold':''))
 const feedback=ready?`<div class="feedback ${ok?'yes':'no'}" role="status">
 <div class="row">${icon(ok?'tick':'close')}<b>${ok?'回答正确':'回答错误'}</b><span>正确答案 <strong>${a}</strong></span>${ok?'':`<span>你的答案 ${given}</span>`}</div></div>
 <div class="why"><strong>${icon('bulb')}答案解析</strong><p>${h(e)}</p>${refs?`<details><summary>本套参考资料</summary>${refs}</details>`:''}</div>`:''
 const last=idx===n-1
 return crumb(session.title,session.back||'course/'+s.ci+(s.id==='hist11'?'/stage':''),session.back?(labels[session.back]||'课程题库'):c.name)+`<div class="layout">
 <article class="panel test"><div class="line"><div class="row"><b class="type">${multi?'多选题':o.length===2&&o.includes('正确')?'判断题':'单选题'}</b><b>${idx+1} <small>/ ${n}</small></b>${sets[part]&&qs[id].points?`<small>${qs[id].points} 分</small>`:''}</div>${star}</div>
 ${session.back?`<div class="meta">${c.name} · ${h(s.title)} · 第 ${i+1} 题</div>`:''}
 <h2>${h(q)}</h2>${img?`<button class="picture" data-do="img" aria-label="放大题图"><img src="${img}" alt="心电图，点击放大"></button>`:''}
 ${multi&&!ready?'<p class="hint">选出所有符合题意的选项，再提交答案。</p>':''}
 <div class="options">${o.map((t,j)=>{
 const k=abc[j],good=ready&&a.includes(k),bad=ready&&!good&&given.includes(k)
 return btn(`<span>${k}</span><div>${h(t)}</div>${good||bad?icon(good?'tick':'close'):''}`,'opt '+k,'opt '+(good?'yes':bad?'no':!ready&&pick.includes(k)?'chosen':''),ready?'disabled':'aria-pressed="'+pick.includes(k)+'"')
 }).join('')}</div>
 ${feedback}
 <div class="line bottom">${btn('上一题','prev','secondary',idx?'':'disabled')}${btn(icon('grid',17)+'答题卡','sheet','plain mobile')}${multi&&!ready?btn('提交答案','submit','primary',pick?'':'disabled'):btn(!remaining?'查看结果':last?'继续未答题':ready?'下一题':'跳过本题','next',ready?'primary':'secondary',remaining===1&&!ready&&last?'disabled':'')}</div></article>
 <aside class="panel">${answerGrid()}</aside></div>`
}
function result(){
 const total=session.ids.length,right=session.ids.filter(id=>qs[id].a===session.answers[id]).length
 const paper=sets[part], scored=paper?.questions.every(q=>q.points>0)
 const points=scored?session.ids.reduce((a,id)=>a+(qs[id].a===session.answers[id]?qs[id].points:0),0):0
 return (paper?crumb(session.title,'course/'+paper.ci+(part==='hist11'?'/stage':''),BANK[paper.ci].name):crumb(session.title))+`<section class="panel results"><h2>本次练习完成</h2><h1>${scored?points+' 分':rate(right,total)}</h1><p>${scored?'正确率 '+rate(right,total)+'　':''}答对 ${right} 题　答错 ${total-right} 题</p><div class="row">${total!==right?btn('重练错题','mistakes','primary'):''}${btn('再练一次','again')}${btn('返回题库','home')}</div>${answerGrid()}</section>`
}
function matches(list){
 return list.map(id=>{
 const q=qs[id]
 return btn(`<span>${BANK[q.s.ci].name} · ${h(q.s.title)} · 第 ${q.i+1} 题</span><div>${h(q.q)}</div>`,'one '+id,'match')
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
 session.answers[q.id]=pick
 db.log[q.id]={ok:pick===q.a,time:Date.now()}
 session.time=Date.now();pick='';save()
 app.innerHTML=quiz()
 $('.feedback').parentElement.querySelector('.bottom').scrollIntoView({block:'nearest',behavior:'smooth'})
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
 case 'reset':show(`<h3>重新练习这套题？</h3><p>本套答题卡会重置。已收藏的题目和历史作答统计会保留。</p><div class="row">${btn('取消','close')}${btn('重新练习','restart '+v,'primary')}</div>`);break
 case 'restart':start(v,s.title,s.ids);break
 case 'again':start(part,session.title,session.ids,session.back);break
 case 'mistakes':start('fix','重练错题',session.ids.filter(id=>qs[id].a!==session.answers[id]),'wrong');break
 case 'one':start('single',qs[v].s.title+' · 第 '+(qs[v].i+1)+' 题',[v],['wrong','fav'].includes(page)?page:'home');break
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
   const term=e.target.value.toLowerCase().trim(), found=term?ids.filter(id=>[qs[id].q,...qs[id].o,qs[id].s.title,BANK[qs[id].s.ci].name].join(' ').toLowerCase().includes(term)):[]
   $('#hits').innerHTML=term?`<p>找到 ${found.length} 道题</p>${matches(found)}`:''
  }
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-do]')
 if(b&&!b.disabled)act(b.dataset.do)
 if(e.target===pop){const r=pop.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)pop.close()}
})
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();act('search');return}
 if(pop.open||e.ctrlKey||e.metaKey||e.altKey||page!=='quiz'||e.repeat)return
 if(/^[a-h]$/i.test(e.key))act('opt '+e.key.toUpperCase())
 if(e.key==='ArrowLeft')act('prev')
 if(e.key==='ArrowRight'&&session.answers[active().id])act('next')
 if(e.key==='Enter'&&e.target===document.body){if(session.answers[active().id])act('next');else if(pick)submit()}
})
addEventListener('hashchange',render);render()
})();
