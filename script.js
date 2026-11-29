(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
addEventListener('load',()=>setTimeout(()=>$('#loader').classList.add('done'),300));
$('#yr').textContent=new Date().getFullYear();
// tema
const root=document.documentElement;
try{if(localStorage.getItem('ao-theme')==='light')root.classList.add('light')}catch(e){}
$('#theme').onclick=()=>{root.classList.toggle('light');try{localStorage.setItem('ao-theme',root.classList.contains('light')?'light':'dark')}catch(e){}};
// menu
const menu=$('#menu'),burger=$('#burger');
burger.onclick=()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)};
$$('#menu a').forEach(a=>a.onclick=()=>{menu.classList.remove('open');burger.setAttribute('aria-expanded',false)});
// share
$('#share').href='https://wa.me/?text='+encodeURIComponent('Kendalikan Dirimu Sebelum Judi Mengendalikan Hidupmu. Pelajari bahaya judi online: '+location.href);
// mitos
$$('.flip').forEach(c=>c.onclick=()=>{const on=c.classList.toggle('on');c.setAttribute('aria-pressed',on)});
// scroll: progress, navbar, top, pinned
const steps=$$('.step'),pin=$('.pin'),coin=$('.coin'),cnt=$('#pin-count');let cur=-1;
function onScroll(){
 const y=scrollY,max=document.documentElement.scrollHeight-innerHeight;
 $('#progress').style.width=(max>0?y/max*100:0)+'%';
 $('#nav').classList.toggle('solid',y>40);
 $('#top').classList.toggle('show',y>600);
 const r=pin.getBoundingClientRect(),p=Math.min(.999,Math.max(0,-r.top/(r.height-innerHeight)));
 const i=Math.floor(p*steps.length);
 if(i!==cur){cur=i;steps.forEach((s,k)=>s.classList.toggle('on',k===i));cnt.textContent=(i+1)+' / '+steps.length;coin.style.transform='rotate('+i*90+'deg) scale('+(1+i*.12)+')'}
}
addEventListener('scroll',onScroll,{passive:true});onScroll();
$('#top').onclick=()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'});
// GSAP: parallax + horizontal
if(window.gsap&&window.ScrollTrigger&&!reduce){
 gsap.registerPlugin(ScrollTrigger);
 $$('.layer').forEach(l=>gsap.to(l,{yPercent:+l.dataset.speed*25,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}}));
 gsap.from('.hero-in > *',{y:30,opacity:0,stagger:.12,duration:.8,delay:.4});
 ScrollTrigger.matchMedia({'(min-width: 821px)':()=>{
  const t=$('.hz-track');t.classList.add('pinned');
  const d=()=>t.scrollWidth-innerWidth;
  gsap.to(t,{x:()=>-d(),ease:'none',scrollTrigger:{trigger:'.hz',start:'top top',end:()=>'+='+d(),pin:true,scrub:.6,invalidateOnRefresh:true,onUpdate:s=>$('#hz-bar').style.width=s.progress*100+'%'}});
  return()=>t.classList.remove('pinned');
 }});
}
$('.hz-track').addEventListener('scroll',e=>{const t=e.target;if(!t.classList.contains('pinned'))$('#hz-bar').style.width=(t.scrollLeft/(t.scrollWidth-t.clientWidth||1)*100)+'%'},{passive:true});
// kuis
const Q=[
['Apa arti RNG dalam permainan online?',['Sistem pembuat hasil acak','Rumus pasti menang','Jam hoki'],0,'RNG menghasilkan hasil acak dan tidak menjamin kemenangan siapa pun.'],
['Jika sudah kalah lima kali, apakah menang berikutnya lebih dekat?',['Ya, pasti','Tidak, hasil sebelumnya tidak menentukan','Ya, jika main malam'],1,'Setiap putaran berdiri sendiri. Anggapan sebaliknya disebut gambler’s fallacy.'],
['Apa itu house edge?',['Bonus untuk pemain','Keuntungan matematis operator','Jenis permainan baru'],1,'House edge membuat operator unggul dalam jangka panjang.'],
['Apakah ada jam khusus yang menjamin menang?',['Ada, tengah malam','Ada, saat sepi','Tidak ada'],2,'Tidak ada jam, pola, atau rumus yang menjamin kemenangan.'],
['Bonus besar dari situs judi biasanya bertujuan…',['Membantu pemain','Menarik dan menahan pemain','Memberi uang gratis'],1,'Bonus biasanya disertai syarat yang mendorong pemain terus bermain.'],
['Apa yang sebaiknya dilakukan setelah kalah?',['Menambah setoran untuk balik modal','Berhenti dan cerita ke orang terpercaya','Mencoba situs lain'],1,'Mengejar kekalahan memperbesar kerugian.'],
['Bisakah pemain memeriksa sistem internal platform?',['Umumnya tidak','Selalu bisa','Bisa lewat aplikasi'],0,'Karena tidak transparan, pemain tidak bisa memastikan kejujuran sistem.'],
['Jika perjudian mulai mengganggu hidup, langkah terbaik?',['Disembunyikan','Mencari bantuan orang terpercaya atau profesional','Menunggu sendiri'],1,'Dukungan dini membantu pemulihan lebih cepat.']];
const box=$('#quiz');let n=0,sc=0;
function render(){
 if(n>=Q.length){const pct=Math.round(sc/Q.length*100);box.innerHTML='<h3>Skor kamu: '+sc+' dari '+Q.length+' ('+pct+'%)</h3><p>'+(sc>=6?'Pemahamanmu sudah baik. Bagikan ke teman agar mereka ikut waspada.':'Pelajari lagi bagian sistem judi dan mitos, lalu coba ulang.')+'</p><br><button class="btn red" id="again">Ulangi kuis</button>';$('#again').onclick=()=>{n=0;sc=0;render()};return}
 const q=Q[n];box.innerHTML='<p class="meta">Pertanyaan '+(n+1)+' dari '+Q.length+'</p><h3>'+q[0]+'</h3>'+q[1].map((o,i)=>'<button class="opt" data-i="'+i+'">'+o+'</button>').join('')+'<p class="exp" hidden></p><button class="btn" id="next" hidden>'+(n===Q.length-1?'Lihat hasil':'Lanjut')+'</button>';
 $$('.opt',box).forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i===q[2])sc++;$$('.opt',box).forEach((x,k)=>{x.disabled=true;if(k===q[2])x.classList.add('ok')});if(i!==q[2])b.classList.add('no');const e=$('.exp',box);e.textContent=(i===q[2]?'Benar. ':'Kurang tepat. ')+q[3];e.hidden=false;$('#next').hidden=false;$('#next').focus()});
 $('#next',box).onclick=()=>{n++;render()};
}
render();
})();
