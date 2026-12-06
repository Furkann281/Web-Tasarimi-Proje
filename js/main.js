// 1) Logo dosyası yoksa yazılı KTÜ rozetini göster
document.querySelectorAll('img.logo').forEach(img=>{
  const fallback=()=>{const m=document.createElement('span');m.className='mark';m.textContent='KTÜ';img.replaceWith(m)};
  if(img.complete&&img.naturalWidth===0)fallback();
  img.addEventListener('error',fallback);
});

// 2) Mobil menü: butona basınca menüyü aç/kapat
const btn=document.querySelector('.menu-btn'),nav=document.getElementById('nav');
btn.addEventListener('click',()=>{const o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o)});

// 3) Sekmeler (Öğrenci Hayatı sayfası): butonun data-tab değeri panelin id'siyle aynıdır
const tabs=document.querySelectorAll('[data-tab]');
function showTab(id){
  if(!document.getElementById(id))return;
  tabs.forEach(t=>t.classList.toggle('active',t.dataset.tab===id));
  document.querySelectorAll('.panel').forEach(p=>p.hidden=(p.id!==id));
}
if(tabs.length){
  tabs.forEach(t=>t.addEventListener('click',()=>{showTab(t.dataset.tab);history.replaceState(null,'','#'+t.dataset.tab)}));
  showTab(location.hash.slice(1)||'takvim');
  window.addEventListener('hashchange',()=>showTab(location.hash.slice(1)));
}

// 3b) Haber filtreleme (Haberler sayfası): butonun data-filter değeri haberin data-cat değeriyle eşleşir
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('[data-filter]').forEach(x=>x.classList.remove('active'));b.classList.add('active');
  const f=b.dataset.filter;
  document.querySelectorAll('.news-card').forEach(c=>{c.hidden=!(f==='all'||c.dataset.cat===f)});
}));

// 4) Sayılar: ekrana gelince 0'dan gerçek değere sayar
const nums=document.querySelectorAll('[data-count]');
if(nums.length&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);
    const end=+e.target.dataset.count,t0=performance.now();
    const step=t=>{const p=Math.min((t-t0)/1200,1);
      e.target.textContent=Math.round(end*p).toLocaleString('tr-TR');
      if(p<1)requestAnimationFrame(step)};
    requestAnimationFrame(step)}),{threshold:.5});
  nums.forEach(n=>io.observe(n));
}

// 5) İletişim formu: sunucu yok; alanları kontrol edip teşekkür mesajı gösterir
const form=document.getElementById('contact');
if(form)form.addEventListener('submit',e=>{e.preventDefault();
  const m=document.getElementById('form-msg');
  if(!form.checkValidity()){m.textContent='Lütfen ad, geçerli e-posta ve mesaj alanlarını doldurun.';return}
  m.textContent='Mesajınız alındı. Teşekkürler!';form.reset();
});
