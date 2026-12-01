(function(){
  var VIEWS=['inicio','reservar','preguntas','sobre-nosotros'];

  /* Vistas por hash (nombres simples) */
  function route(){
    var h=(location.hash||'#inicio').slice(1);
    if(VIEWS.indexOf(h)===-1) h='inicio';
    document.querySelectorAll('.view').forEach(function(v){ v.classList.toggle('active', v.getAttribute('data-view')===h); });
    document.querySelectorAll('[data-nav]').forEach(function(a){ a.classList.toggle('on', a.getAttribute('data-nav')===h); });
    document.querySelectorAll('[data-tab]').forEach(function(a){ a.classList.toggle('on', a.getAttribute('data-tab')===h); });
    window.scrollTo(0,0);
    setTimeout(observeFades,0);
  }
  window.addEventListener('hashchange',route);

  /* Aparición suave */
  var io=null;
  function observeFades(){
    var items=document.querySelectorAll('.view.active .fade:not(.in)');
    if(!('IntersectionObserver' in window)){ items.forEach(function(el){ el.classList.add('in'); }); return; }
    if(!io){
      io=new IntersectionObserver(function(es){
        es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
      },{threshold:.12,rootMargin:'0px 0px -30px 0px'});
    }
    items.forEach(function(el){ io.observe(el); });
  }

  /* Sobre: el sello se parte y la carta sube con la primera pista escrita */
  var sobre=document.getElementById('sobre');
  var sealBtn=document.getElementById('sealBtn');
  var pista=document.getElementById('pista');
  var idle=document.getElementById('idle');
  function reset(){
    sobre.classList.remove('open');
    pista.hidden=true; idle.hidden=false;
    sobre.scrollIntoView({behavior:'smooth',block:'center'});
  }
  sealBtn.addEventListener('click',function(){
    if(sobre.classList.contains('open')) return;
    pista.hidden=false; idle.hidden=true;
    sobre.classList.add('open');
  });
  document.getElementById('resetBtn').addEventListener('click',reset);

  /* Preguntas: envío local con confirmación */
  var qSend=document.getElementById('qSend');
  if(qSend){
    qSend.addEventListener('click',function(){
      var q=(document.getElementById('qText').value||'').trim();
      var m=(document.getElementById('qMail').value||'').trim();
      var ok=document.getElementById('qOk');
      if(!q){ ok.textContent='Escribe tu pregunta.'; return; }
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)){ ok.textContent='Introduce un correo válido para responderte.'; return; }
      ok.textContent='Gracias. Te respondemos por correo en menos de un día.';
      document.getElementById('qText').value='';
    });
  }

  /* Carrusel de lugares */
  var track=document.getElementById('track');
  if(track){
    var slides=track.children.length, cnt=document.getElementById('count');
    function step(){ return track.firstElementChild.offsetWidth+16; }
    function upd(){ var i=Math.round(track.scrollLeft/step())+1; cnt.textContent='0'+Math.min(i,slides)+' / 0'+slides; }
    track.addEventListener('scroll',upd,{passive:true});
    document.getElementById('prev').addEventListener('click',function(){ track.scrollBy({left:-step(),behavior:'smooth'}); });
    document.getElementById('next').addEventListener('click',function(){ track.scrollBy({left:step(),behavior:'smooth'}); });
  }

  /* Botones que bajan a una sección de la misma vista */
  document.addEventListener('click',function(e){
    var a=e.target.closest('a[data-scroll]'); if(!a) return;
    e.preventDefault();
    var el=document.getElementById(a.getAttribute('data-scroll'));
    if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
  });

  /* Reserva por pasos */
  var flow=document.getElementById('flow');
  var boxes=flow.querySelectorAll('.stepbox');
  var bars=flow.querySelectorAll('.progress i');
  var cur=1, qty=2, PRICE=135;
  function show(n){
    cur=n;
    boxes.forEach(function(b){ b.classList.toggle('active', +b.getAttribute('data-step')===n); });
    bars.forEach(function(b,i){ b.classList.toggle('on', i<Math.min(n,4)); });
    if(n===4){ document.getElementById('sumQty').textContent=qty; document.getElementById('sumTotal').textContent=(qty*PRICE)+' €'; }
  }
  var out=document.getElementById('qty');
  function setQty(v){ qty=Math.max(1,Math.min(4,v)); out.textContent=qty; }
  document.getElementById('plus').addEventListener('click',function(){ setQty(qty+1); });
  document.getElementById('minus').addEventListener('click',function(){ setQty(qty-1); });
  flow.addEventListener('click',function(e){
    var t=e.target.closest('button');
    if(!t) return;
    if(t.hasAttribute('data-next')){
      if(cur===3){
        var name=document.getElementById('name').value.trim();
        var mail=document.getElementById('email').value.trim();
        var terms=document.getElementById('terms').checked;
        var err=document.getElementById('formErr');
        if(!name){ err.textContent='Escribe tu nombre para continuar.'; return; }
        if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)){ err.textContent='Introduce un correo válido.'; return; }
        if(!terms){ err.textContent='Acepta las condiciones de cancelación para continuar.'; return; }
        err.textContent='';
      }
      show(Math.min(cur+1,4));
    }
    if(t.hasAttribute('data-prev')) show(Math.max(cur-1,1));
    if(t.id==='confirmBtn') show(5);
  });

  /* Boletín: confirmación visual */
  var mailBtn=document.getElementById('mailBtn');
  var mail=document.getElementById('mail');
  var mailOk=document.getElementById('mailOk');
  mailBtn.addEventListener('click',function(){
    var v=(mail.value||'').trim();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){ mailOk.textContent='Introduce un correo válido.'; return; }
    mailOk.textContent='Gracias. Te avisaremos antes que a nadie.';
    mail.value='';
  });

  route();
})();
