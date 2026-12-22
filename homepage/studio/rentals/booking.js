(() => {
  const form = document.querySelector('#request');
  const ar = document.documentElement.lang === 'ar';
  const date = form.elements.when;
  const wa = 'https://wa.me/971504509366?text=';
  const mail = 'mailto:info@b3yond.ae?subject=Photo%20booth%20availability&body=';
  // Only include known directory names in editable enquiry drafts.
  // Never copy raw query values or referring URLs into a message.
  let directory = '';
  try {
    const host = document.referrer ? new URL(document.referrer).hostname : '';
    if (['finditinuae.com','www.finditinuae.com'].includes(host)) directory = 'Find It In UAE';
    else if (['amphi.cc','www.amphi.cc'].includes(host) ||
      new URLSearchParams(location.search).get('utm_source') === 'amphi_marketplace') directory = 'Amphi';
  } catch { /* An unavailable referrer must not prevent a booking. */ }
  const referral = directory ? (ar ? 'المصدر · ' : 'Referred by ') + directory : '';
  if (referral) {
    const whatsapp = document.querySelector('a.float');
    if (whatsapp?.href.startsWith(wa)) whatsapp.href += encodeURIComponent('\n' + referral);
    const email = document.querySelector('.contact a[href="mailto:info@b3yond.ae"]');
    if (email) email.href = mail + encodeURIComponent('\n\n' + referral + '\n' + location.origin + location.pathname);
  }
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
      form.dataset?.comparison || '',
      referral,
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

// Reuse the published quote engine. The illustrative three-hour slot is never reserved.
(async () => {
  const $ = id=>document.querySelector('#'+id);
  if (!$('controls')) return;
  const form=$('request'), fields=form.elements, area=$('area'), count=$('count'), effect=$('effect');
  const ar=document.documentElement.lang==='ar';
  const t=(en,arabic)=>ar?arabic:en;
  const money=n=>t('AED ','')+n.toLocaleString('en-US',{maximumFractionDigits:2})+t('',' درهم');
  let rates;
  try {rates=await import('/quote-studio/photo-booth/model.js')} catch {return}
  const valid=()=>count.value!=='' && count.validity.valid;
  const options=[...document.querySelectorAll('[data-pick]')];
  let prices=[];
  const selected=e=>e.selectedOptions[0]?.textContent.trim()||'';
  function totals(){
    const n=Number(count.value), ai=effect.value==='1';
    const when=new Date(Date.now()+86400000).toISOString().slice(0,10);
    const base={venue:area.value,venueEmirate:area.value,expectedGuests:n,startDate:when,endDate:when,startTime:'18:00',endTime:'21:00',experience:ai?'aiPhoto':'frame'};
    const scope=$('scope');
    if(!valid()){
      scope.textContent=t('Enter a whole number of guests, starting at 1.','أدخل عدداً صحيحاً من الضيوف بدءاً من 1.');
      prices=[];
      for (const id of ['mirror','stand']){$(id+'Total').textContent='—';$(id+'Note').textContent=''}
      return;
    }
    const place=selected(area);
    scope.textContent=place+' · '+selected(effect)+' · '+n+t(' guests',' ضيف')+(ai && n>240?t(' · Allow extra time or booths for more than 240 sessions.',' · لأكثر من 240 جلسة، خصّص وقتاً إضافياً أو أجهزة أخرى.'):'');
    prices=['classic','mirror'].map((type,i)=>{
      const unit={...rates.createUnit(type,'preview'),...base};
      if(!i)unit.addons=['qr'];
      const q=rates.priceQuote([unit]);
      const id=i?'mirror':'stand';
      const price=q.requiresReview||q.total==null?t('Request a quote','اطلب عرض سعر'):money(q.total);
      $(id+'Total').textContent=price;
      const note=i?t('Mirror, printer & email','مرآة وطابعة وبريد إلكتروني'):t('Stand & QR','منصة ورمز QR');
      const aiAmount=ai?rates.generationInfo(unit).amount:0;
      $(id+'Note').textContent=note+' '+money(q.subtotal-aiAmount)+(ai?' + '+money(aiAmount)+t(' for AI',' للذكاء الاصطناعي'):'')+' + '+money(q.travelTotal)+t(' transport',' للنقل');
      return price;
    });
  }
  const hide=()=>{$('picked').hidden=true;delete form.dataset.comparison};
  const sync=()=>{
    totals(); hide();
    fields.city.value=String(area.selectedIndex);
    fields.guests.value=valid()?count.value:'';
    fields.experience.value=effect.value;
  };
  totals();$('controls').hidden=false;
  for(const el of [area,effect,count])el.addEventListener('input',sync);
  for(const el of [fields.guests,fields.city,fields.setup,fields.experience,fields.hours])el.addEventListener('input',hide);
  options.forEach(a=>a.addEventListener('click',e=>{
    if (!valid()){e.preventDefault();count.required=true;count.reportValidity();return}
    sync();
    fields.setup.value=a.dataset.pick;
    const line=$('picked');
    line.textContent=selected(fields.setup)+' · '+selected(area)+' · '+prices[Number(a.dataset.pick)-1]+t(' for 3 hours before VAT.',' لمدة 3 ساعات قبل الضريبة.');
    line.hidden=false; form.dataset.comparison=line.textContent;
  }));
})();
