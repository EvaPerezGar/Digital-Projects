(function(){
  var section=document.getElementById('circulo-mesa');
  if(!section || section.dataset.dinnerSliderReady==='true') return;
  section.dataset.dinnerSliderReady='true';
  var range=section.querySelector('#tlCircleDinnerRange');
  var count=section.querySelector('#tlCircleDinnerCount');
  var word=section.querySelector('#tlCircleDinnerWord');
  var resultCount=section.querySelector('#tlCircleDinnerResultCount');
  var resultLevel=section.querySelector('#tlCircleDinnerResultLevel');
  var resultText=section.querySelector('#tlCircleDinnerResultText');
  var levelCards=section.querySelectorAll('.tl-circle-info__level');
  var data=[
    ['Aún no eres miembro','Todavía no has compartido una cena. Tu primera experiencia será el comienzo.'],
    ['Invitado','Después de la cena recibes el epílogo de tu noche y acceso a la galería privada con las fotografías de la mesa.'],
    ['Invitado recurrente','Acceso anticipado a las nuevas ediciones, antes de que las plazas se abran al público.'],
    ['Invitado recurrente','Mantienes el acceso anticipado a las nuevas ediciones, antes de que las plazas se abran al público.'],
    ['Círculo de la mesa','Pistas en primicia, prioridad de reserva, posibilidad de invitar a un acompañante y acceso a encuentros privados.']
  ];
  function update(){
    var n=Number(range.value);
    var unit=n===1?'cena':'cenas';
    count.textContent=n;
    word.textContent=unit;
    resultCount.textContent=n+' '+unit;
    resultLevel.textContent=data[n][0];
    resultText.textContent=data[n][1];
    var selected=(n===0?-1:(n===1?0:(n<4?1:2)));
    levelCards.forEach(function(card,index){card.classList.toggle('is-selected',index===selected);});
    range.style.setProperty('--range-progress',(n/4*100)+'%');
  }
  range.addEventListener('input',update);
  update();
})();
