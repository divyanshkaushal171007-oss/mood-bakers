const B='https://moodbaker.com/cdn/shop/files/',$=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s),
I=n=>`${B}${n}.png?width=533`,
items=[
{n:'Kaju Barfi',p:1250,c:'mithai',i:I('KajuKatli')},
{n:'Mewa Bites',p:1450,c:'mithai',i:I('MewaBite')},
{n:'Baina Box Platinum',p:900,c:'gift',i:I('BainaBhajiPremium')},
{n:'Kaju Roasted Masala',p:225,c:'mithai',i:I('MaslaKaju')},
{n:'Wedding Delicate Rose Cake',p:4400,c:'cakes',i:I('RoseCake')},
{n:'Eggless Fruit Dry Cake 250g',p:250,c:'cakes',i:I('TuttiFruitCake')},
{n:'Choco Chunk Cookies',p:120,c:'cookies',i:I('DarkChocoChipCookies')},
{n:'Atta Biscuit',p:140,c:'cookies',i:I('AttaCookies')}],
moods={khush:[0,'Khushi double karni hai? Kaju barfi se behtar kya.'],
tension:[6,'Stress ka ilaaj: dark chocolate chunks. Doctor ne nahi kaha, par kaam karta hai.'],
cosy:[7,'Chai ke saath ek atta biscuit, aur din set.'],
party:[4,'Shaadi, anniversary ya surprise: yeh cake room ka mood bana dega.']},
rs=n=>'Rs. '+n.toLocaleString('en-IN');
function pick(m){document.body.dataset.mood=m;const[x,l]=moods[m],it=items[x];
$('#pimg').src=it.i;$('#pimg').alt=it.n;$('#pname').textContent=it.n;$('#pline').textContent=l;$('#pprice').textContent=rs(it.p);
$$('#mood .chip').forEach(b=>b.classList.toggle('on',b.dataset.m===m))}
$$('#mood .chip').forEach(b=>b.onclick=()=>pick(b.dataset.m));pick('khush');
function draw(f){$('#grid').innerHTML=items.filter(i=>f=='all'||i.c==f).map(i=>`<article class="card"><img loading="lazy" src="${i.i}" alt="${i.n}"><h3>${i.n}</h3><p>${rs(i.p)}</p></article>`).join('');
$$('.card').forEach(c=>{c.onmousemove=e=>{const r=c.getBoundingClientRect();c.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*14+'deg');c.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*14+'deg')};c.onmouseleave=()=>{c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')}})}
$$('#filters .chip').forEach(b=>b.onclick=()=>{$$('#filters .chip').forEach(x=>x.classList.toggle('on',x==b));draw(b.dataset.f)});draw('all');
const h=$('.hero');
h.onmousemove=e=>{h.style.setProperty('--mx',e.clientX/innerWidth-.5);h.style.setProperty('--my',e.clientY/innerHeight-.5)};
addEventListener('scroll',()=>h.style.setProperty('--sy',Math.min(scrollY/innerHeight,1)),{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const n=e.target,t=+n.dataset.n;let v=0;const s=setInterval(()=>{v+=Math.ceil(t/30);if(v>=t){v=t;clearInterval(s)}n.textContent=v},30);io.unobserve(n)}));
$$('[data-n]').forEach(n=>io.observe(n));
$('#form').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target),n=d.get('n').trim(),p=d.get('p').trim();
if(!n||!/^[0-9+ ]{10,14}$/.test(p)){$('#err').textContent='Naam aur sahi phone number daaliye (10 digits).';return}
$('#err').textContent='';const t=`Hello Mood Bakers! Main ${n} (${p}). Mujhe chahiye: ${d.get('i')}. ${d.get('m')}`;
open('https://wa.me/917703000866?text='+encodeURIComponent(t),'_blank')};
