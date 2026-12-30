if(window.self!==window.top)document.documentElement.classList.add('embedded');

(()=>{
const root=document.getElementById('folio26'),q=s=>root.querySelector(s)
const images=["covers/00.jpg", "covers/01.jpg", "covers/02.jpg", "covers/03.jpg", "covers/04.jpg", "covers/05.jpg", "covers/06.jpg", "covers/07.jpg", "covers/08.jpg", "covers/09.jpg", "covers/10.jpg", "covers/11.jpg", "covers/12.jpg", "covers/13.jpg", "covers/14.jpg", "covers/15.jpg", "covers/16.jpg", "covers/17.jpg", "covers/18.jpg", "covers/19.jpg", "covers/20.jpg", "covers/21.jpg", "covers/22.jpg", "covers/23.jpg", "covers/24.jpg", "covers/25.jpg", "covers/26.jpg", "covers/27.jpg", "covers/28.jpg", "covers/29.jpg", "covers/30.jpg", "covers/31.jpg", "covers/32.jpg", "covers/33.jpg", "covers/34.jpg", "covers/35.jpg", "covers/36.jpg", "covers/37.jpg", "covers/38.jpg", "covers/39.jpg", "covers/40.jpg", "covers/41.jpg", "covers/42.jpg", "covers/43.jpg", "covers/44.jpg"];
const data=`Madagascar|11|Helsinki||Eric Darnell & Tom McGrath|English|Animated comedy|United States|Friendship, freedom, instinct|2005|
The Burnout Society|1|Helsinki|English|Byung-Chul Han|German|Non-fiction, philosophy|Germany|Fatigue, burnout, capitalism|2010|
Atlas of AI|1|Helsinki||Kate Crawford|English|Non-fiction, technology, philosophy|United States|Artificial intelligence, politics, extraction|2021|
Winter in Sokcho|2|Helsinki||Koya Kamura|Korean, French|Romance, drama|France, South Korea|Identity, cultural displacement|2024|
Blackbird Blackbird Blueberry|2|Helsinki||Elene Naveriani|Georgian|Romantic drama|Georgia, Switzerland|Independence, desire, aging|2023|
Against Progress|3|Helsinki||Slavoj Žižek|English|Non-fiction, philosophy, essays|United Kingdom|Capitalism, progress, ideology|2024|
Climax|3|Helsinki|French|Gaspar Noé|French, English|Psychological horror, dance|France, Belgium|Collective panic, bodily control, violence|2018|
8월의 크리스마스 (Christmas in August)|4|Airplane||Hur Jin-ho|Korean|Romantic drama|South Korea|Mortality, memory, unspoken love|1998|
소공녀 (Microhabitat)|4|Airplane||Jeon Go-woon|Korean|Comedy, drama|South Korea|Housing insecurity, friendship, autonomy|2018|
The Perks of Being a Wallflower|4|Airplane||Stephen Chbosky|English|Coming-of-age, romantic tragicomedy|United States|Trauma, mental health, friendship, sexuality|2012|
동물원 옆 미술관|4|Seoul, Korea||Lee Jeong-hyang|Korean|Romantic comedy|South Korea|Shared space, storytelling, mismatched expectations|1998|
Dying|4|Helsinki||Matthias Glasner|German|Family drama, black comedy|Germany|Estrangement, caregiving, mortality|2024|
The Fall|5|Helsinki|English|Tarsem Singh|English, Romanian|Fantasy, adventure, drama|United States, South Africa, India|Storytelling, grief, imagination|2006|
Life is beautiful|5|Helsinki||Roberto Benigni|Italian, German|Historical tragicomedy|Italy|The Holocaust, fatherhood, imagination|1997|
Pavane|6|Airplane||Lee Jong-pil|Korean|Romantic drama|South Korea|Loneliness, beauty standards, belonging|2026|
Ladybird|6|Berkeley, CA, USA||Greta Gerwig|English|Coming-of-age comedy-drama|United States|Motherhood, class, independence|2017|
Saltburn|6|Berkeley, CA, USA||Emerald Fennell|English|Psychological thriller, black comedy|United Kingdom, United States|Class, obsession, privilege|2023|
골목의 조|6|Berkeley, CA, USA||송섬|Korean|Young adult fiction|South Korea|Refuge, companionship, belonging|2022|
Bojack Horseman|7|Berkeley, CA, USA||Raphael Bob-Waksberg|English|Animated comedy-drama, satire|United States|Fame, addiction, accountability|2014–2020|
A man called Otto|7|Redwood City, CA, USA||Marc Forster|English|Comedy-drama|United States|Grief, community, second chances|2022|
Little Women|7|Redwood City, CA, USA||Greta Gerwig|English|Period drama|United States|Sisterhood, artistic ambition, economic independence|2019|
Little Miss Sunshine|7|Redwood City, CA, USA||Jonathan Dayton & Valerie Faris|English|Road movie, comedy-drama|United States|Family, failure, competition|2006|
Marriage Story|7|Newark, NJ, USA||Noah Baumbach|English|Drama|United States|Divorce, parenthood, compromise|2019|
Frances Ha|7|Newark, NJ, USA||Noah Baumbach|English|Comedy-drama|United States|Friendship, artistic ambition, adulthood|2012|
Obsession|8|New York, NY, USA||Curry Barker|English|Supernatural horror|United States|Desire, consent, possession|2025|
Boyhood|8|Airplane||Richard Linklater|English|Coming-of-age drama|United States|Time, family, identity|2014|
Happy as Lazzarro|8|Helsinki||Alice Rohrwacher|Italian|Magical realism, drama|Italy, Switzerland, France, Germany|Exploitation, innocence, class|2018|
War Dogs|8|Tornio, Finland||Todd Phillips|English|Crime, black comedy|United States|Arms dealing, greed, loyalty|2016|
Lazarillo of Tormes|8|Tornio, Finland||Anonymous|Spanish|Picaresque novel, satire|Spain|Hunger, survival, hypocrisy|1554|
Parable of the Sower|9|Espoo, Finland||Octavia E. Butler|English|Speculative fiction, dystopia|United States|Climate crisis, faith, community|1993|
New Group|9|Helsinki||Yuta Shimotsu|Japanese|Comedy, horror|Japan|Conformity, peer pressure, individuality|2025|
Grave of the Fireflies|10|Espoo, Finland||Isao Takahata|Japanese|Animated war drama|Japan|Sibling bonds, hunger, civilian loss|1988|
Bee Movie|10|Espoo, Finland||Simon J. Smith & Steve Hickner|English|Animated comedy|United States|Work, interdependence, ecology|2007|
Certain Women|10|Espoo, Finland||Kelly Reichardt|English|Drama, anthology|United States|Isolation, labor, missed connections|2016|
El Pico|11|Espoo, Finland||Eloy de la Iglesia|Spanish|Crime drama, cine quinqui|Spain|Addiction, politics, family loyalty|1983|
Je m'apelle Agnette|11|Espoo, Finland||Johanna Runevad|Swedish, French|Comedy-drama|Sweden|Reinvention, aging, desire|2026|
Stay True|11|Espoo, Finland||Hua Hsu|English|Memoir|United States|Friendship, grief, Asian American identity|2022|
Triangle of Sadness|11|Espoo, Finland||Ruben Östlund|English|Satire, black comedy|Sweden, Germany, France, Turkey, Greece, Denmark, United Kingdom, United States|Wealth, power, social hierarchy|2022|
가능한 사랑|12|Seoul, Korea||Lee Chang-dong|Korean|Drama|South Korea|Marriage, labor, desire|2026|
세계의 주인|12|Seoul, Korea||Yoon Ga-eun|Korean|Coming-of-age drama|South Korea|Trauma, agency, social judgment|2025|
시|12|Seoul, Korea||Lee Chang-dong|Korean|Drama|South Korea|Memory, moral responsibility, beauty|2010|
Lady Susan|12|Seoul, Korea||Jane Austen|English|Epistolary novella, satire|United Kingdom|Marriage, reputation, manipulation|1871|
괴테는 모든 것을 말했다|12|Seoul, Korea||스즈키 유이 (鈴木結生)|Japanese|Literary fiction|Japan|Authorship, scholarship, quotation|2025|
The Library of Babel (and other short stories)|9|Seoul, Korea||Jorge Luis Borges|Spanish|Philosophical fiction, short stories|Argentina|Infinity, knowledge, chance|1941|
The Devil’s Plan — Season 3|12|||Jeong Jong-yeon|Korean|Reality competition|South Korea|Strategy, trust, alliances|2026|6`.split(String.fromCharCode(10)).map((s,i)=>({a:s.split('|').map(x=>x.trim()),i,t:[1,2,5,17,28,29,36,41,42,43].includes(i)?'Book':[18,44].includes(i)?'TV':'Film'}))
const months=' Jan Feb Mar Apr May Jun Jul Aug Sept Oct Nov Dec'.split(' '),rack=q('.rack')

let current=1,order=[]
function draw(el,d,big){
 el.src=images[d.i]
 el.alt=big?d.a[0]:''
}
const defaults=[]
let favorites=new Set(defaults)
function mark(b,d){
 const active=favorites.has(d.a[0])
 b.classList.toggle('favorite',active)
 b.setAttribute('aria-label',d.t+' ✧ '+d.a[0]+(active?' ✧ Favorite':''))
}
const thought=q('.thought'),noteError=q('.note-error'),notes=new Map()
function noteKey(title){return 'library-2026-thought:'+title}
thought.addEventListener('input',()=>{
 if(current===null)return
 const title=data[current].a[0],value=thought.value
 notes.set(title,value)
 try{
  if(value)localStorage.setItem(noteKey(title),value)
  else localStorage.removeItem(noteKey(title))
  noteError.hidden=true
 }catch{
  noteError.textContent='Couldn’t save to this browser. Copy your note before closing.'
  noteError.hidden=false
 }
})
function show(){
q('article').classList.toggle('empty',current===null)
if(current===null){
 rack.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed','false'))
 return
}
let d=data[current],{a,t}=d
if(!notes.has(a[0])){
 try{notes.set(a[0],localStorage.getItem(noteKey(a[0]))??'')}catch{}
}
thought.value=notes.get(a[0])??''
thought.setAttribute('aria-label','My thoughts on '+a[0])
q('.copy').scrollTop=0
draw(q('article img'),d,true)
const verb=t==='Book'?'Read':'Watched'
const when=verb+(a[10]?' on ':' in ')+months[+a[1]]+(a[10]?' '+a[10]+',':'')+' 2026'
const place=a[2]==='Helsinki'?'Helsinki, Finland':a[2]
const where=place?(place==='Airplane'?' on an airplane':' in '+place):''
q('small').textContent=t+' ✧ '+when+where
q('h1').textContent=a[0]
q('h1').classList.toggle('long',a[0].length>34)
q('.meta').scrollTop=0
q('.meta').replaceChildren()
const role=t==='Book'?'Author':t==='Film'?'Director':'Creator'
const dateLabel=current===43?'Title story':current===42?'Book edition':current===44?'Season 3':current===18?'Series run':t==='Book'?'Published':'First release'
for(const [k,label] of [[4,role],[5,'Original language'],[9,dateLabel],[6,'Genre'],[7,'Country'],[8,'Themes']]){
 if(!a[k])continue
 const row=document.createElement('div'),key=document.createElement('strong')
 key.textContent=label+' '
 row.append(key,a[k]);q('.meta').append(row)
}
q('footer span').textContent=String(order.indexOf(d)+1).padStart(2,'0')+' / '+order.length
rack.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.value===current))
}
function save(){try{localStorage.setItem('library-2026-favorites',JSON.stringify([...favorites]))}catch{}}
function popBurst(event,book){
 const box=event.currentTarget.getBoundingClientRect()
 for(let i=0;i<12;i++){
  const kernel=document.createElement('span'),size=11+Math.floor(Math.random()*7)
  kernel.className=book?'pop-letter':'pop-kernel'
  if(book){
   const letters=i%2?'ABCDEFGHIJKLMNOPQRSTUVWXYZ':'가나다라마바사아자차카타파하한글책봄꿈별빛'
   kernel.textContent=letters[Math.floor(Math.random()*letters.length)]
  }
  kernel.setAttribute('aria-hidden','true')
  Object.assign(kernel.style,{width:size+'px',height:size+'px',left:(box.left+box.width/2-size/2)+'px',top:(box.top+6)+'px'})
  document.body.append(kernel)
  const dx=(i-5.5)*16+Math.random()*12,peak=45+Math.random()*55,spin=(Math.random()-.5)*620
  const frames=Array.from({length:25},(_,j)=>{
   const t=j/24
   return {transform:'translate('+dx*t+'px,'+(4*peak*t*(t-1)+32*t*t)+'px) rotate('+spin*t+'deg)',opacity:Math.min(1,(1-t)*4)}
  })
  const motion=kernel.animate(frames,{duration:620+Math.random()*240,delay:Math.random()*100})
  kernel.style.opacity='0'
  motion.onfinish=motion.oncancel=()=>kernel.remove()
 }
}
function hoverArtwork(event){
 const el=event.currentTarget
 const type=data[el.tagName==='IMG'?current:el.value]?.t
 if(!type||event.pointerType==='touch'||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 if(type==='Film'||type==='Book')return popBurst(event,type==='Book')
 const box=el.getBoundingClientRect()
 const width=Math.min(box.width,box.height*.72)
 for(let i=0;i<22;i++){
  const bit=document.createElement('span')
  bit.className='rgb-static'
  bit.setAttribute('aria-hidden','true')
  const x=box.left+box.width/2,y=box.top
  bit.style.left=x+'px'
  bit.style.top=(y+Math.random()*box.height)+'px'
  document.body.append(bit)
   bit.style.width=(3+Math.random()*width*.5)+'px'
   const frames=Array.from({length:9},(_,j)=>({
    opacity:j===8?0:Math.random() > .32 ? .9 : 0,
    transform:'translate('+Math.round((Math.random()-.65)*(width+26))+'px,'+Math.round(Math.random()*12-8)+'px)'
   }))
   const options={duration:410,delay:Math.random()*85,easing:'steps(8,end)'}
  const motion=bit.animate(frames,options)
  motion.onfinish=motion.oncancel=()=>bit.remove()
 }
}
q('.art img').addEventListener('pointerenter',hoverArtwork)
function build(){
rack.replaceChildren();order=[]
for(let j of [1,2,3,4,5,6,7,8,9,10,11,12]){
let group=data.filter(d=>+d.a[1]===j)
if(j===11)group.splice(2,0,group.shift())
if(j===12)group.unshift(group.splice(group.findIndex(d=>d.i===44),1)[0])
let sec=document.createElement('section');
sec.innerHTML='<h3>'+months[j]+' ('+group.length+')</h3><div class="items"></div>'
rack.append(sec)
for(let d of group){
order.push(d);let b=document.createElement('button');b.value=d.i;b.className='volume cursor-interaction '+d.t.toLowerCase();mark(b,d);b.addEventListener('pointerenter',hoverArtwork);b.innerHTML='<img alt="">';sec.lastChild.append(b);draw(b.firstChild,d,false);b.onclick=()=>{current=current===d.i?null:d.i;show();save()}
}}
show()}

root.querySelectorAll('footer button').forEach((b,i)=>b.onclick=()=>{current=order[(order.indexOf(data[current])+order.length-1+2*i)%order.length].i;show();save()})
try{const stored=JSON.parse(localStorage.getItem('library-2026-favorites'));if(Array.isArray(stored))favorites=new Set(stored)}catch{}
build()
})()
