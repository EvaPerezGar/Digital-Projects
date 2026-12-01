(function(){
  const root=document.querySelector('[data-about-carousel]');
  if(!root || root.dataset.ready==='true') return;
  root.dataset.ready='true';
  const slides=[
    {
      number:'01',
      kicker:'EL ESPACIO',
      title:'Espacios <em>con historia.</em>',
      text:'Buscamos lugares singulares que aporten carácter a la experiencia. Su arquitectura, su historia y su atmósfera forman parte de lo que sucede en la mesa.',
      side:'El espacio',
      photo:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAmcAAANECAIAAAB6nx9qAAEAAElEQVR42mz9SZMkWZImiPHH/EREVc3MzXyJNTMyszIrqwrTjQbREAACYQCcQbgBZ/xA4AQc54BLYyF0Txdmprq
