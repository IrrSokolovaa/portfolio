const menu=document.querySelector('.menu');menu?.addEventListener('click',()=>{const open=document.querySelector('nav').classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.innerHTML='<svg class="ui-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"><path d="'+(open?'M5 5l14 14M5 19 19 5':'M4 6h16M4 12h16M4 18h16')+'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';menu.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню')});
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('selected',x===b));document.querySelectorAll('[data-category]').forEach(c=>c.hidden=b.dataset.filter!=='all'&&c.dataset.category!==b.dataset.filter)}));
const dialog=document.querySelector('#lightbox');document.querySelectorAll('[data-image]').forEach(b=>b.addEventListener('click',()=>{dialog.querySelector('img').src=b.dataset.image;dialog.querySelector('img').alt=b.querySelector('img')?.alt||b.closest('.mockup-frame')?.querySelector('img')?.alt||'Увеличенное изображение работы';dialog.showModal()}));dialog.querySelector('button').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
document.querySelector('#copy-brief')?.addEventListener('click',async()=>{const text=document.querySelector('#brief-text').textContent;try{await navigator.clipboard.writeText(text);document.querySelector('#copy-status').textContent='Шаблон скопирован. Вставьте его в сообщение.'}catch{document.querySelector('#copy-status').textContent='Выделите и скопируйте текст шаблона выше.'}});

document.querySelectorAll('.calendar-carousel').forEach(carousel=>{
 const slides=[...carousel.querySelectorAll('[data-calendar-slide]')];
 const choices=[...carousel.querySelectorAll('[data-calendar-choice]')];
 let current=0;
 const show=index=>{
  current=(index+slides.length)%slides.length;
  slides.forEach((slide,i)=>slide.hidden=i!==current);
  choices.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===current)));
  carousel.querySelector('.calendar-count').textContent=String(current+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0');
 };
 choices.forEach((button,i)=>button.addEventListener('click',()=>show(i)));
 carousel.querySelectorAll('[data-calendar-step]').forEach(button=>button.addEventListener('click',()=>show(current+Number(button.dataset.calendarStep))));
 carousel.addEventListener('keydown',event=>{
  if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();show(current+(event.key==='ArrowRight'?1:-1));}
 });
});
