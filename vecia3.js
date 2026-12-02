(function(){
  var d=document,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var b=d.getElementById('burger'),s=d.getElementById('sheet');
  function close(){b.setAttribute('aria-expanded','false');s.classList.remove('open');b.setAttribute('aria-label','Abrir menú')}
  b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);s.classList.toggle('open',o);b.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú')});
  s.querySelectorAll('a').forEach(function(a){a.addEventListener('click',close)});
  d.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
  var rv=[].slice.call(d.querySelectorAll('.rv'));
  if('IntersectionObserver' in window&&!reduce){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});rv.forEach(function(el){io.observe(el)})}else rv.forEach(function(el){el.classList.add('in')});
  setTimeout(function(){rv.forEach(function(el){el.classList.add('in')})},6000);
  var bq=d.getElementById('bq'),words=[];
  if(bq){var txt=bq.textContent.trim().split(/\s+/);bq.textContent='';txt.forEach(function(w){var sp=d.createElement('span');sp.className='t';sp.textContent=w;bq.appendChild(sp);bq.appendChild(d.createTextNode(' '));words.push(sp)})}
  var prog=d.getElementById('prog'),hd=d.getElementById('top-bar'),foto=d.getElementById('foto'),last=0,tick=false;
  function upd(){
    var y=scrollY,h=d.documentElement.scrollHeight-innerHeight;
    prog.style.transform='scaleX('+(h>0?y/h:0)+')';
    hd.classList.toggle('hide',y>last&&y>240&&!s.classList.contains('open'));last=y;
    if(bq){var r=bq.getBoundingClientRect(),p=(innerHeight*.85-r.top)/(r.height+innerHeight*.35);p=Math.max(0,Math.min(1,p));
      var n=reduce?words.length:Math.round(p*words.length);words.forEach(function(w,i){w.classList.toggle('on',i<n)})}
    if(!reduce&&foto&&y<innerHeight*1.2)foto.style.transform='scale(1.15) translateY('+(y*.04)+'px)';
    tick=false;
  }
  addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});upd();
  if(!reduce&&matchMedia('(hover:hover)').matches){d.querySelectorAll('.card').forEach(function(c){c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='translateY(-8px) perspective(800px) rotateY('+x*6+'deg) rotateX('+(-y*6)+'deg)'});c.addEventListener('mouseleave',function(){c.style.transform=''})})}
})();
