(() => {
  const form = document.querySelector('#request');
  const ar = document.documentElement.lang === 'ar';
  const date = form.elements.when;
  const wa = 'https://wa.me/971504509366?text=';
  const mail = 'mailto:info@b3yond.ae?subject=Photo%20booth%20availability&body=';
  const format = new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Dubai'});
  date.min = format.format(new Date());
  document.querySelectorAll('[data-pick]').forEach(button=>button.addEventListener('click',()=>{
    form.elements.setup.value = button.dataset.pick;
  }));
  form.addEventListener('submit',e=>{
    e.preventDefault();
    date.min = format.format(new Date());
    if(!form.reportValidity())return;
    const pick = name => form.elements[name].selectedOptions[0].textContent.trim();
    const details = [
      ar?'مرحباً بيوند، هل يمكن تأكيد توفّر فوتو بوث لهذه الفعالية وإرسال عرض سعر؟':'Hi B3YOND, could you check photo booth availability and send a quote?',
      pick('city') + ' · ' + date.value,
      form.elements.venue.value.trim(),
      pick('setup') + ' · ' + pick('experience'),
      form.elements.guests.value + (ar?' ضيفاً':' guests'),
      form.elements.hours.value.trim(),
      location.origin + location.pathname
    ].filter(Boolean).join('\n');
    const email = e.submitter?.value === 'email';
    window.location.href = (email?mail:wa) + encodeURIComponent(details);
  });
  const video = document.querySelector('video');
  const play = document.querySelector('#play');
  if(video && play){
    const restore = ()=>{play.hidden=false;video.controls=false};
    play.hidden=false;
    video.controls=false;
    play.addEventListener('click',async()=>{
      video.controls=true;
      play.hidden=true;
      try {await video.play()} catch {restore();video.controls=true}
    });
    video.addEventListener('ended',restore);
  }
})();
