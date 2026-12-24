// Khách mở bằng điện thoại: gửi link sang máy tính thay vì tải.
if(/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||(matchMedia('(hover:none) and (pointer:coarse)').matches))document.body.classList.add('dt');
const $=s=>document.querySelector(s),URL_TRANG=location.origin+location.pathname;
const bao=t=>{const e=$('#toast');e.textContent=t;e.classList.add('hien');setTimeout(()=>e.classList.remove('hien'),3000)};
const chep=async()=>{try{await navigator.clipboard.writeText(URL_TRANG);bao('Đã chép link. Dán vào Zalo hoặc email để mở trên máy tính.')}catch{prompt('Chép link này:',URL_TRANG)}};
$('#chepLink')?.addEventListener('click',chep);
$('#guiLink')?.addEventListener('click',async()=>{if(navigator.share){try{await navigator.share({title:'Monetax',text:'Mở trên máy tính để tải Monetax:',url:URL_TRANG});return}catch(e){if(e.name==='AbortError')return}}chep()});

// Umami: đếm các nút chính, giữ tên cũ để so được với trước.
const dem=(sel,ten)=>document.querySelectorAll(sel).forEach(e=>e.addEventListener('click',()=>window.umami?.track(ten)));
dem('a[href*="releases/latest"]','tai-macos');dem('a[href*="v2.0.1-beta"]','tai-windows');
dem('#guiLink','gui-link');dem('#chepLink','chep-link');dem('#datTruoc,[data-dem="giu-suat-founder"]','giu-suat-founder');

// Đi xuyên con số: bấm vào số để sang lớp sau. Tự chạy một lần khi vào tầm nhìn, dừng ngay khi khách bấm.
const X=$('#xuyen');
if(X){
  const lop=[...X.querySelectorAll('figure')],bac=[...X.querySelectorAll('.bac li')];let hen;
  const toi=i=>{lop.forEach((f,k)=>{f.classList.toggle('bat',k===i);f.classList.toggle('qua',k<i)});
    bac.forEach((b,k)=>{b.classList.toggle('roi',k<=i);const n=b.firstElementChild;k===i?n.setAttribute('aria-current','step'):n.removeAttribute('aria-current')})};
  const bam=i=>{clearTimeout(hen);hen=null;tuChay.disconnect();toi(i);window.umami?.track('di-xuyen-'+(i+1))};
  const chay=i=>{toi(i);if(i<lop.length-1)hen=setTimeout(()=>chay(i+1),2600)};
  const tuChay=new IntersectionObserver(es=>{if(es[0].isIntersecting){tuChay.disconnect();hen=setTimeout(()=>chay(1),2200)}},{threshold:.6});
  X.addEventListener('pointerover',()=>{clearTimeout(hen);tuChay.disconnect()},{once:true});X.addEventListener('focusin',()=>{clearTimeout(hen);tuChay.disconnect()},{once:true});
  lop.forEach((f,i)=>f.querySelector('button')?.addEventListener('click',()=>{bam(i+1);lop[i+1].querySelector('button')?.focus({preventScroll:true})}));
  bac.forEach((b,i)=>b.firstElementChild.addEventListener('click',()=>bam(i)));
  toi(0);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)tuChay.observe(X.querySelector('.lop'));
}
