(function(){
  function syncEditionPhoto(){
    var top=document.querySelector('#edicion .current__top');
    if(!top) return;
    var img=top.querySelector('.current__img');
    var details=top.querySelector('.current__details');
    if(!img||!details) return;
    if(window.innerWidth>760){
      img.style.setProperty('height',details.getBoundingClientRect().height+'px','important');
    }else{
      img.style.removeProperty('height');
    }
  }
  window.addEventListener('load',syncEditionPhoto);
  window.addEventListener('resize',syncEditionPhoto);
  if(document.fonts&&document.fonts.ready){document.fonts.ready.then(syncEditionPhoto);}
  if(window.ResizeObserver){
    var d=document.querySelector('#edicion .current__details');
    if(d){new ResizeObserver(syncEditionPhoto).observe(d);}
  }
  setTimeout(syncEditionPhoto,250);
})();
