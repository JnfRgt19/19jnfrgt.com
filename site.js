// メニューの開閉
(function(){
  var b=document.querySelector('.menu-toggle'),m=document.getElementById('menu');
  function set(o){m.classList.toggle('open',o);b.setAttribute('aria-expanded',o)}
  b.addEventListener('click',function(){set(!m.classList.contains('open'))});
  m.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
})();

// 写真の拡大。[data-viewer] の中の画像リンクを順に表示する
(function(){
  var box=document.querySelector('[data-viewer]');
  if(!box||!window.HTMLDialogElement)return;
  var links=[].slice.call(box.querySelectorAll('a')),cur=0;
  var d=document.createElement('dialog');
  d.className='viewer';d.setAttribute('aria-label','写真の拡大表示');
  d.innerHTML='<img alt=""><div class="bar"><button type="button" class="prev">前へ</button><span class="count" aria-live="polite"></span><button type="button" class="next">次へ</button><button type="button" class="close">閉じる</button></div>';
  document.body.appendChild(d);
  var img=d.querySelector('img'),count=d.querySelector('.count');
  function show(i){
    cur=(i+links.length)%links.length;
    img.src=links[cur].href;img.alt=links[cur].querySelector('img').alt;
    count.textContent=(cur+1)+' / '+links.length;
  }
  links.forEach(function(a,i){a.addEventListener('click',function(e){
    if(e.ctrlKey||e.metaKey||e.shiftKey)return;
    e.preventDefault();show(i);d.showModal();d.querySelector('.next').focus();document.documentElement.style.overflow='hidden';
  })});
  d.querySelector('.prev').addEventListener('click',function(){show(cur-1)});
  d.querySelector('.next').addEventListener('click',function(){show(cur+1)});
  d.querySelector('.close').addEventListener('click',function(){d.close()});
  d.addEventListener('click',function(e){if(e.target===d)d.close()});
  d.addEventListener('close',function(){document.documentElement.style.overflow='';links[cur].focus()});
  d.addEventListener('keydown',function(e){
    if(e.key==='ArrowRight')show(cur+1);
    if(e.key==='ArrowLeft')show(cur-1);
  });
})();
