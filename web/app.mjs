import {$,node,button,json,options,copy,csv,readable,sources,selectRecord,trouble} from './ui.mjs'
import {filter,bins,subset,itinerary} from './model.mjs'
async function start(){
 const [rows,cfg]=await Promise.all([json('services'),json('settings')])
 $('reviewed').textContent=readable(cfg.reviewed)
 const unique=k=>[...new Set(rows.map(r=>r[k]))].sort()
 options('kind',unique('outcome'),'Any change')
 options('cat',unique('section'),'Any type')
 let trail=null,year='',matches=[],chosen=null
 const box=$('detail')
 function show(r,go=false){
  box.replaceChildren();chosen=r
  history.replaceState(null,'',r?'#service='+r.id+(trail?'&trail='+trail.id:''):location.pathname)
  if(!r){box.append(node('h2','No results'),node('p','Try a shorter search or clear the filters.'));$('ticker').textContent='NO MATCH';return}
  $('ticker').textContent=r.outcome.toUpperCase()+' / '+r.date.slice(0,4)
  const line=node('div',null,'row')
  line.append(node('b',r.outcome,'badge'),node('span',readable(r.date),'mono'))
  const after=node('div',null,'after')
  after.append(node('h3','What survived?'),node('p',r.after))
  if(r.section==='Games'){
   const game=node('a',r.id==='xbox360'?'What changed for Halo Wars on Xbox 360? →':'Check play options for individual games →')
   game.href='./stillplayable/'+(r.id==='xbox360'?'#record=halo-wars-xbox-360':'')
   after.append(game)
  }
  const act=node('div',null,'actions')
  const idx=matches.indexOf(r)
  if(matches.length>1)act.append(button('← Previous',()=>show(matches[(idx+matches.length-1)%matches.length],true)),button('Next →',()=>show(matches[(idx+1)%matches.length],true)))
  act.append(copy(),button('↑ Search',()=>$('q').focus(),'back'))
  box.append(line,node('h2',r.name),node('div',r.section+' / '+r.scope,'mono'),node('p',r.change),after,node('h3','Read the record'),sources(r),act)
  const related=cfg.trails.filter(t=>t.services.includes(r.id)&&t!==trail)
  if(trail||related.length){
   const links=node('div',null,'continuation')
   if(trail){
    links.append(node('b',trail.title+' · '+(idx+1)+' of '+matches.length))
    if(idx+1<matches.length){
     const next=matches[idx+1]
     links.append(button('Next in story · '+next.name+' →',()=>show(next,true)))
    }else links.append(button('Return to full archive',()=>reset(r.id,true)))
   }
   for(const t of related)links.append(button('Explore '+t.title+' →',()=>openPath(t,r.id,true)))
   box.append(links)
  }
  selectRecord(r.id,go)
 }
 function render(id,go=false){
  for(const b of $('paths').children)b.setAttribute('aria-pressed',String((trail?.id||'')===b.dataset.path))
  $('pathnote').textContent=trail?trail.note:'Choose a theme to browse related changes in date order.'
  const found=filter(itinerary(rows,trail),$('q').value,$('kind').value,$('cat').value)
  const groups=bins(rows,found)
  const high=Math.max(1,...groups.map(g=>g[1]))
  $('years').replaceChildren(...groups.map(([y,n])=>{
    const b=button(String(n),()=>{year=year===y?'':y;render();$('years').querySelector('[data-year="'+y+'"]').focus({preventScroll:true})})
    b.dataset.year=y;b.disabled=!n
    b.setAttribute('aria-label',y+' · '+n+' changes');b.setAttribute('aria-pressed',String(year===y))
    const i=node('i');i.style.height=n/high*100+'%'
    b.append(i,node('span',y));return b
  }))
  $('period').textContent=year?'Showing '+year:groups[0][0]+' – '+groups.at(-1)[0]
  matches=trail?found.filter(r=>r.date.startsWith(year)):subset(found,year)
  $('count').textContent=matches.length+' of '+rows.length+' records'
  $('jump').disabled=$('csv').disabled=$('random').disabled=!matches.length
  $('items').replaceChildren(...matches.map(r=>{
    const b=button(r.name,()=>show(r,true))
    b.dataset.id=r.id;b.append(node('small',r.date.slice(0,4)+' · '+r.outcome+' · '+r.section));return b
  }))
  show(matches.find(r=>r.id===id)||matches[0],go)
 }
 function reset(id,go=false){openPath(null,id||cfg.opening,go)}
 function openPath(path,id,go=false){
   trail=path
   $('kind').value=$('cat').value=$('q').value=year=''
   render(id,go)
 }
 $('q').oninput=$('kind').onchange=$('cat').onchange=()=>{year='';render()}
 $('reset').onclick=()=>reset()
 $('jump').onclick=()=>selectRecord(chosen.id,true)
 $('random').onclick=()=>{const a=matches.filter(r=>r!==chosen);show(a[Math.floor(Math.random()*a.length)]||chosen,true)}
 $('csv').onclick=()=>csv('internet-graveyard',matches,['name','date','section','outcome','scope','change','after','sources'])
 document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>reset(b.dataset.open,true))
 for(const path of [null,...cfg.trails]){
   const b=button(path?.title||'All records',()=>openPath(path,path?null:chosen?.id))
   b.dataset.path=path?.id||''
   $('paths').append(b)
 }
 function read(){
  const hash=new URLSearchParams(location.hash.slice(1))
  const path=cfg.trails.find(t=>t.id===hash.get('trail'))
  const id=hash.get('service')
  if(path)openPath(path,id)
  else if(id||!location.hash)reset(id)
  else if(!chosen)reset()
 }
 addEventListener('hashchange',read);read()
}
start().catch(e=>{trouble();console.error(e)})
