const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const nav=$('#nav'),menu=$('#menu'),links=$('#links');
addEventListener('scroll',()=>nav.classList.toggle('solid',scrollY>30),{passive:true});
const setMenu=o=>{links.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>setMenu(!links.classList.contains('open'));
addEventListener('click',e=>{if(!nav.contains(e.target))setMenu(false)});
addEventListener('keydown',e=>{if(e.key=='Escape'&&links.classList.contains('open')){setMenu(false);menu.focus()}});
const s=$$('.slides img');let i=0;
if(s.length&&!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{s[i].classList.remove('on');i=(i+1)%s.length;s[i].classList.add('on')},5000);
let cat='Semua';
const filter=()=>{const q=$('#q').value.toLowerCase();let n=0;$$('.grid .card').forEach(c=>{c.hidden=!((cat=='Semua'||c.dataset.c==cat)&&c.dataset.n.includes(q));n+=!c.hidden});$('#none').hidden=n>0};
if($('#q')){$('#q').oninput=filter;$$('.filter button').forEach(b=>b.onclick=()=>{cat=b.dataset.f;$$('.filter button').forEach(x=>x.setAttribute('aria-pressed',x==b));filter()})}
const fmt=n=>n.toLocaleString('id-ID',{maximumFractionDigits:2});
const up=x=>Math.ceil(x-1e-9),fit=(W,H,w,h)=>Math.floor(W/w+1e-9)*Math.floor(H/h+1e-9);
const C={
biaya:v=>[`Rp ${fmt(v.qty*v.harga+v.desain)}`,v.qty&&v.harga],
potong:v=>{const k=Math.max(fit(v.W,v.H,v.w,v.h),fit(v.W,v.H,v.h,v.w));return[k?`${fmt(k)} per lembar, butuh ${fmt(up(v.n/k))} lembar`:'Hasil lebih besar dari kertas',v.W&&v.H&&v.w&&v.h&&v.n]},
nota:v=>[`${fmt(up(v.buku*v.set*v.ply/v.bagi*(1+v.spare/100)))} lembar`,v.buku&&v.set&&v.ply&&v.bagi],
banner:v=>[`${fmt(v.p*v.l*v.j/1e4)} m²`,v.p&&v.l&&v.j],
kalender:v=>[`${fmt(up(v.eks*v.lbr/v.up*(1+v.spare/100)))} lembar cetak`,v.eks&&v.lbr&&v.up],
map:v=>{const k=fit(v.W,v.H,2*v.w+v.gus,v.h+v.flap);return[k?`${fmt(k)} map per lembar, butuh ${fmt(up(v.n/k))} lembar induk`:'Bahan terbuka lebih besar dari kertas induk',v.n&&v.w&&v.h&&v.W&&v.H]},
ncr:v=>{const l=up(v.buku*v.set/v.bagi);return[`${fmt(l)} lembar per warna (${fmt(l/500)} rim), total ${fmt(l*v.ply)} lembar`,v.buku&&v.set&&v.ply&&v.bagi]},
huruf:v=>[`Muka ${fmt(v.j*v.t*v.l/1e4)} m², samping ${fmt(v.j*3*v.t*v.d/1e4)} m²`,v.j&&v.t&&v.l]};
$$('.tool').forEach(f=>{const out=f.querySelector('output'),send=f.querySelector('a.btn');
const calc=()=>{const v={},d=[];let bad=false;f.querySelectorAll('input').forEach(i=>{const n=Number(i.value);const e=i.validity.badInput||!Number.isFinite(n)||n<0||n>1e9||(/^(qty|n|j|buku|set|ply|bagi|eks|lbr|up)$/.test(i.name)&&!Number.isInteger(n));i.setAttribute('aria-invalid',e);bad=bad||e;v[i.name]=n;d.push(`${i.parentNode.firstChild.textContent}: ${i.value||0}`)});
const[r,ok]=C[f.dataset.t](v),good=!bad&&ok;out.textContent=bad?'Isi angka 0 sampai 1 miliar; jumlah harus bilangan bulat':ok?r:'Lengkapi angka di atas';
send.hidden=!good;send.href='https://wa.me/6287864922982?text='+encodeURIComponent(`Halo, saya ingin tanya (${f.querySelector('h2').textContent}). ${d.join(', ')}. Hasil: ${r}.`)};
f.oninput=calc;f.onsubmit=e=>e.preventDefault();f.onreset=()=>setTimeout(calc);calc()});
$$('[data-tab]').forEach(b=>b.onclick=()=>{$$('.tool').forEach(f=>f.hidden=f.dataset.t!=b.dataset.tab);$$('[data-tab]').forEach(x=>x.setAttribute('aria-pressed',x==b))});
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('wait');io.unobserve(e.target)}}));$$('main>section:not(.hero,.tools)').forEach(x=>{if(x.getBoundingClientRect().top>innerHeight){x.classList.add('wait');io.observe(x)}})}
