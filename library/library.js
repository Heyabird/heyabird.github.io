if(window.self!==window.top)document.documentElement.classList.add('embedded');

(()=>{
const root=document.getElementById('folio26'),q=s=>root.querySelector(s)
let images=["covers/00.jpg", "covers/01.jpg", "covers/02.jpg", "covers/03.jpg", "covers/04.jpg", "covers/05.jpg", "covers/06.jpg", "covers/07.jpg", "covers/08.jpg", "covers/09.jpg", "covers/10.jpg", "covers/11.jpg", "covers/12.jpg", "covers/13.jpg", "covers/14.jpg", "covers/15.jpg", "covers/16.jpg", "covers/17.jpg", "covers/18.jpg", "covers/19.jpg", "covers/20.jpg", "covers/21.jpg", "covers/22.jpg", "covers/23.jpg", "covers/24.jpg", "covers/25.jpg", "covers/26.jpg", "covers/27.jpg", "covers/28.jpg", "covers/29.jpg", "covers/30.jpg", "covers/31.jpg", "covers/32.jpg", "covers/33.jpg", "covers/34.jpg", "covers/35.jpg", "covers/36.jpg", "covers/37.jpg", "covers/38.jpg", "covers/39.jpg", "covers/40.jpg", "covers/41.jpg", "covers/42.jpg", "covers/43.jpg", "covers/44.jpg"];
let data=`Madagascar|11|Helsinki||Eric Darnell & Tom McGrath|English|Animated comedy|United States|Friendship, freedom, instinct|2005|
The Burnout Society|1|Helsinki|English|Byung-Chul Han|German|Non-fiction, philosophy|Germany|Fatigue, burnout, capitalism|2010|
Atlas of AI|1|Helsinki||Kate Crawford|English|Non-fiction, technology, philosophy|United States|Artificial intelligence, politics, extraction|2021|
Winter in Sokcho|2|Helsinki||Koya Kamura|Korean, French|Romance, drama|France, South Korea|Identity, cultural displacement|2024|
Blackbird Blackbird Blueberry|2|Helsinki||Elene Naveriani|Georgian|Romantic drama|Georgia, Switzerland|Independence, desire, aging|2023|
Against Progress|3|Helsinki||Slavoj Žižek|English|Non-fiction, philosophy, essays|United Kingdom|Capitalism, progress, ideology|2024|
Climax|3|Helsinki|French|Gaspar Noé|French, English|Psychological horror, dance|France, Belgium|Collective panic, bodily control, violence|2018|
8월의 크리스마스 (Christmas in August)|4|Airplane||Hur Jin-ho|Korean|Romantic drama|South Korea|Mortality, memory, unspoken love|1998|
소공녀 (Microhabitat)|4|Airplane||Jeon Go-woon|Korean|Comedy, drama|South Korea|Housing insecurity, friendship, autonomy|2018|
The Perks of Being a Wallflower|4|Airplane||Stephen Chbosky|English|Coming-of-age, romantic tragicomedy|United States|Trauma, mental health, friendship, sexuality|2012|
동물원 옆 미술관|11|Seoul, Korea||Lee Jeong-hyang|Korean|Romantic comedy|South Korea|Shared space, storytelling, mismatched expectations|1998|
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
const defaults=['Life is beautiful','Bojack Horseman','Obsession','Certain Women','Triangle of Sadness','가능한 사랑']
const favoriteKey=document.createElement('span')
favoriteKey.className='favorite-key'
q('.line span').append('　',favoriteKey)
function updateFavoriteKey(){
 const count=data.filter(d=>favorites.has(d.a[0])).length
 favoriteKey.textContent=count+(count===1?' favorite':' favorites')
}
const heart=document.createElement('span')
heart.textContent=' ♥'
heart.style.cssText='font:22px/1 sans-serif;color:#e11936;pointer-events:none'
heart.setAttribute('role','img')
heart.setAttribute('aria-label','Favorite')
let favorites=new Set(defaults)
function mark(b,d){
 const active=favorites.has(d.a[0])
 b.classList.toggle('favorite',active)
 b.setAttribute('aria-label',d.t+' ✧ '+d.a[0]+(active?' ✧ Favorite':''))
}
let journalDefaults={
  "Blackbird Blackbird Blueberry": "잔잔한 힘이 있는 영화. Georgia의 배경을 보여줘서 더 좋았던.",
  "The Burnout Society": "Atlas of AI와 같이 논문 연구하면서 읽은 책인데, 요즘 zeitgeist를 보여주는 인상 깊은 책이었다.",
  "Climax": "작년부터 보게 된 호러라는 장르. 이런 댄스 호러 영화는 처음이라 너무 신선했다. 좀 색다른 영화를 볼 사람에게 추천해야겠다.",
  "The Fall": "참 기발하다!",
  "Life is beautiful": "아빠가 추천해서 보게 된 유일한 영화. 아빠도 생각이 많이 나고, 슬픔과 유쾌함을 동시에 이런 식으로 보여주는 영화는 처음이었다. 오래 기억에 남을 것 같다.",
  "Ladybird": "역시, 또 봐도 좋아.",
  "골목의 조": "핀란드에 지내면서 만난 작가분이 직접 선물해 주신 소설. 정말 오랜만에 한글로 소설을 읽는데 여행을 하는 기분이었다.",
  "Bojack Horseman": "힘들 때 봐서 그런가, 많은 위로가 된 TV 시리즈. 원래 TV 시리즈는 잘 보는데, 이건 정말 하나의 긴 영화 같았다. LA에서 살아본 경험이 있어서 그런지 더 와닿았다.",
  "Little Women": "별 기대 없이 봤는데, 역시 스토리가 너무 탄탄해서 끊임없이 몰입하며 봤다.",
  "Obsession": "올해의 가장 기억에 남는 영화가 아닐까 싶다. 특히 저예산이라는 걸 알고 나니 더 대단한 영화.",
  "Boyhood": "사실 10년 전 즈음에 봤을 때 최애 영화였어서 오랜만에 다시 봤다. 이번엔 그 정도 임팩트가 있었던 것은 아니지만,, 그래도 오랜 시간 동안 같은 인물들을 찍었다는 건 여전히 굉장하다.",
  "New Group": "Helsinki 영화 페스티벌에서 본 건데, 꽤나 엽기적이었던 호러물. 페스티벌 감성이 들어가 있다랄까.",
  "The Library of Babel (and other short stories)": "이 사람... 글 왜 이렇게 잘 쓰나! 영어로 읽어도 이렇게 놀라운데 원어 (스페인어)로 읽으면 또 어떨까. 스페인어를 배우면 다시 읽어봐야지.",
  "Bee Movie": "이 영화가 이렇게 웃긴 영화였어?ㅋㅋ",
  "Certain Women": "엄청 잔잔한데 머릿속을 계속 맴돈다. 등장인물들이 너무 매력 있어...고",
  "Stay True": "읽는 동안 눈물이 핑 돌았다. 친구를 애도하며 쓴 에세이. 동시에, 여러 가지 사회적 문제들을 잘 어우르고 있다.",
  "Triangle of Sadness": "이런 사회를 신랄하게 그리고 유쾌하게 비꼬는 영화는 너무 환영이지. 토하는 장면이 가장 인상 깊었음.",
  "가능한 사랑": "'밀양'이 많이 생각나는 영화. 그래서 좋았다. 전도연의 연기는 정말 치밀하고 자연스럽다...",
  "Lady Susan": "이틀 만에 끝낸 책. 오랜만에 읽기 쉬운 책 읽어서 좋았당 헤헤",
  "괴테는 모든 것을 말했다": "그 반면에 읽기가 좀 어려웠던 책. 그래도 Academia Fiction을 좋아하는 편이라, 학자의 삶에 대한 내용이 재밌었다."
}
const thought=q('.thought'),noteError=q('.note-error');let notes=new Map()
function noteKey(title){return 'library-2026-thought:'+title}
thought.addEventListener('input',()=>{
 if(current===null)return
 const title=data[current].a[0],value=thought.value
 notes.set(title,value)
 try{
  localStorage.setItem(noteKey(title),value)
  noteError.hidden=true
 }catch{
  noteError.textContent='Couldn’t save to this browser. Copy your note before closing.'
  noteError.hidden=false
 }
})
function show(){
if(popup.open)scroller.scrollTop=0
q('article').classList.toggle('empty',current===null)
if(current===null){
 rack.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed','false'))
 return
}
let d=data[current],{a,t}=d
if(!notes.has(a[0])){
 try{
  const key=noteKey(a[0])
  let saved=localStorage.getItem(key)
  // Restore a previously blank note once. Later clears still persist.
  if(['Stay True','Blackbird Blackbird Blueberry'].includes(a[0]) && !localStorage.getItem(key+':restored')){
   if(saved!==null && !saved.trim()){
    saved=journalDefaults[a[0]]
    localStorage.setItem(key,saved)
   }
   localStorage.setItem(key+':restored','1')
  }
  notes.set(a[0],saved)
 }catch{}
}
thought.value=(notes.get(a[0])??journalDefaults[a[0]]??'').replace(/^(?:[ \t]*\r?\n)+/,'')
thought.scrollTop=0
thought.setAttribute('aria-label','My thoughts on '+a[0])
q('.copy').scrollTop=0
draw(q('article img'),d,true)
const verb=t==='Book'?'Read':'Watched'
const when=verb+(a[10]?' on ':' in ')+months[+a[1]]+(a[10]?' '+a[10]:'')
const place=a[2]==='Helsinki'?'Helsinki, Finland':a[2]
const where=place?(place==='Airplane'?' on an airplane':' in '+place):''
q('small').textContent=(d.kind||t)+' ✧ '+when+where
q('h1').textContent=a[0]
if(favorites.has(a[0]))q('h1').append(heart)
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
function save(){try{localStorage.setItem('library-2026-favorites-v2',JSON.stringify([...favorites]))}catch{}}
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
// Use the same detail panel and note storage in both layouts.
const panel=q('article'), spread=q('.spread'), popup=document.createElement('dialog')
popup.className='work-modal'
panel.querySelector('h1').id='work-title'
popup.setAttribute('aria-labelledby','work-title')
popup.innerHTML='<button class="dismiss" aria-label="Close details" autofocus>×</button><div class="work-scroll"></div>'
root.append(popup)
const scroller=q('.work-scroll')
let mobile=false, cleanup=()=>{}
function dismissWork(){
 if(!popup.open)return
 popup.close()
 cleanup()
 current=null
 show()
}
q('.dismiss').onclick=dismissWork
popup.oncancel=e=>{e.preventDefault();dismissWork()}
popup.onclick=e=>{if(e.target===popup)dismissWork()}
function openWork(){
 // The auto-sized embed can be taller than the visible host page.
 const frame=window.frameElement
 const host=frame?window.parent:window
 const viewport=host.visualViewport||host
 const page=host.document.documentElement
 const previous=page.style.overflow
 function position(){
  const top=viewport.offsetTop||0
  const height=viewport.height||host.innerHeight
  const offset=frame?frame.getBoundingClientRect().top:0
  const start=Math.max(0,top-offset)
  const end=Math.min(window.innerHeight,top+height-offset)
  popup.style.setProperty('--visible',Math.max(1,end-start)+'px')
  popup.style.top=(start+end)/2+'px'
 }
 position()
 page.style.overflow='hidden'
 viewport.addEventListener('resize',position)
 viewport.addEventListener('scroll',position)
 host.addEventListener('scroll',position)
 cleanup=()=>{
  page.style.overflow=previous
  viewport.removeEventListener('resize',position)
  viewport.removeEventListener('scroll',position)
  host.removeEventListener('scroll',position)
 }
 popup.showModal()
 scroller.scrollTop=0
 position()
}
function syncLayout(){
 const narrow=root.getBoundingClientRect().width<=670
 if(narrow===mobile)return
 mobile=narrow
 if(mobile){scroller.append(panel);current=null}
 else{
  if(popup.open){popup.close();cleanup()}
  spread.append(panel)
  if(current===null)current=1
 }
 show()
}
function build(){
updateFavoriteKey()
rack.replaceChildren();order=[]
for(let j of [1,2,3,4,5,6,7,8,9,10,11,12]){
let group=data.filter(d=>+d.a[1]===j)
if(j===11){const moved=group.shift();group.splice(2,0,group.shift());group.push(moved)}
if(j===12)group.unshift(group.splice(group.findIndex(d=>d.i===44),1)[0])
let sec=document.createElement('section');
sec.innerHTML='<h3>'+months[j]+' ('+group.length+')</h3><div class="items"></div>'
rack.append(sec)
for(let d of group){
order.push(d);let b=document.createElement('button');b.title=d.a[0];b.value=d.i;b.className='volume cursor-interaction '+d.t.toLowerCase();mark(b,d);b.addEventListener('pointerenter',hoverArtwork);b.innerHTML='<img alt="">';sec.lastChild.append(b);draw(b.firstChild,d,false);b.onclick=()=>{current=mobile?d.i:(current===d.i?null:d.i);show();if(mobile)openWork();save()}
}}
show()}

root.querySelectorAll('footer button').forEach((b,i)=>b.onclick=()=>{current=order[(order.indexOf(data[current])+order.length-1+2*i)%order.length].i;show();save()})
try{const stored=JSON.parse(localStorage.getItem('library-2026-favorites-v2'));if(Array.isArray(stored))favorites=new Set(stored);else{const old=JSON.parse(localStorage.getItem('library-2026-favorites'));if(Array.isArray(old))old.forEach(title=>favorites.add(title))}}catch{}
const heading=q('h2')
heading.innerHTML=heading.innerHTML.replace(' / 2026<span lang="ko">','<span lang="ko"><span class="divider"> / </span>2026')
build()


syncLayout()
new ResizeObserver(syncLayout).observe(root)
})()
