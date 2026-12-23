'use strict'
const q=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
function toggle(key,act){
 const list=all('[data-'+key+']')
 list.forEach(b=>b.onclick=()=>{
  list.forEach(t=>t.setAttribute('aria-pressed',String(t===b)))
  act(b.dataset[key])
 })
}
toggle('day',d=>{
 const w=d==='3'
 q('#time').textContent=w?'7m 30s':'9m 31s'
 q('#cost').textContent=w?'24 crystals':'0 crystals'
 q('#verdict').textContent=w?'You save two minutes in the air but deliver later. Will the buyer still be waiting?':'You’ll spend longer in the air, but you’ll be home sooner.'
 const p=w?[[-113,-84],[17,81]]:[[-51,-131],[83,0]]
 q('#course').setAttribute('d','M-161 122L'+p[0].join(' ')+'L'+p[1].join(' ')+'Z')
 ;['spire','seers'].forEach((k,i)=>['x','y'].forEach((a,j)=>q('#'+k).setAttribute(a,p[i][j])))
})
const labels={stern:'Stern quarter',wings:'Wings from above',bow:'Foredeck fittings',profile:'Side profile'}
toggle('view',v=>{
 q('#shipview').src='assets/'+v+'.jpg'
 q('#shipview').alt='Tradewind • '+labels[v]
 q('#shipcap').textContent='Model study  /  '+labels[v]
})
const tiles=all('.grid button'),modal=q('dialog')
let active=tiles,pos=0
toggle('cat',k=>{
 tiles.forEach(t=>t.hidden=k!=='All'&&t.dataset.type!==k)
 active=tiles.filter(t=>!t.hidden)
})
function show(i){
 pos=(i+active.length)%active.length
 const b=active[pos],img=b.querySelector('img')
 q('#big').src=img.src
 q('#big').alt=img.alt
 q('#caption').textContent=b.querySelector('.title').textContent
 q('#type').textContent=b.querySelector('small').textContent
 if(!modal.open)modal.showModal()
}
tiles.forEach(t=>t.onclick=()=>show(active.indexOf(t)))
q('#prev').onclick=()=>show(pos-1)
q('#next').onclick=()=>show(pos+1)
q('#close').onclick=()=>modal.close()
modal.onkeydown=e=>{if(e.key==='ArrowLeft')show(pos-1);if(e.key==='ArrowRight')show(pos+1)}
modal.onclick=e=>{if(e.target===modal)modal.close()}
