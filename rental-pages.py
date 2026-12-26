"""Run python3 rental-pages.py from the production checkout to regenerate the static rental pages."""
from pathlib import Path
from html import escape
from urllib.parse import quote
import json
out=Path(__file__).parent/'homepage'
base='https://b3yond.ae'
quote_url='/quote-studio/photo-booth/'
assets=quote_url+'assets/'
field='/studio/field/'
def t(en,ar):
    return ar if arabic else en
cities={'dubai':('Dubai','دبي',200),'abu-dhabi':('Abu Dhabi','أبوظبي',500),'ajman':('Ajman','عجمان',150),'sharjah':('Sharjah','الشارقة',175)}
keys=['home',*cities,'ai','corporate','wedding']
def path(key,ar):
    return ('/ar' if ar else '')+('/photo-booth/' if key=='home' else '/photo-booth/'+key+'/' if key in cities else '/ai-photo-booth/rental/' if key=='ai' else '/'+key+'-photo-booth/')
def link(k):return path(k,arabic)
def city(k):return cities[k][int(arabic)]
# Each entry has its own headline, introduction, field note and event-planning question.
def content():
    return {
    'home':[
    ('Photo booth rental','تأجير فوتو بوث'),('in the UAE','في الإمارات'),
    ('Choose a mirror booth or a compact stand for your event in Dubai, Abu Dhabi, Ajman or Sharjah. Give guests a branded print, a QR download or a personalised AI portrait.','اختر مرآة تفاعلية أو منصة تصوير لفعاليتك في دبي أو أبوظبي أو عجمان أو الشارقة. يمكن لضيوفك طباعة صورهم أو تحميلها عبر رمز QR أو الحصول على بورتريه بالذكاء الاصطناعي.'),
    ('From camera to keepsake','من عدسة الكاميرا إلى صورة تذكارية'),
    ('For Ajman Civil Defence, guests chose an illustrated style in Arabic or English and posed for their portrait. They could take home a print or save the picture to their phone. We can build that same choice into your event.','في فعالية الدفاع المدني بعجمان، اختار الضيوف أسلوب الرسم بالعربية أو الإنجليزية والتقطوا صورهم. بعدها حصلوا على نسخة مطبوعة أو حفظوا الصورة على الهاتف. يمكننا توفير الخيارين في فعاليتك.'),
    ('Which booth should I book?','أي جهاز يناسب فعاليتي؟'),
    ('Choose the mirror for full-length photos and group prints. The 24-inch stand suits a smaller footprint and digital delivery. Tell us the busiest hour of your event so we can help size the setup.','اختر المرآة للصور الجماعية والكاملة والطباعة. تناسب منصة 24 بوصة المساحات الصغيرة وتسليم الصور رقمياً. أخبرنا بساعة الذروة لنقترح عدد الأجهزة المناسب.')],
    'dubai':[
    ('Photo booth rental','تأجير فوتو بوث'),('in Dubai','في دبي'),
    ('Planning a mall activation, exhibition or hotel reception in Dubai? Compare a compact digital stand with a full-length mirror and get a quote for your event dates.','لفعاليات المراكز التجارية والمعارض وحفلات الاستقبال في دبي، قارن بين منصة التصوير الرقمية والمرآة التفاعلية واطلب عرض سعر حسب موعد فعاليتك.'),
    ('Two seasons at Wafi Mall','مناسبتان في وافي مول'),
    ('For UAE National Day, visitors at Wafi Mall chose a design and took a photo at our AI mirror booth. They could scan a QR code to save their portrait. At Christmas, the booth experience switched to short videos with a festive reveal.','في عيد الاتحاد، اختار زوّار وافي مول تصميماً والتقطوا صورهم أمام المرآة التفاعلية. ثم مسحوا رمز QR لحفظ صورهم التي صمّمها الذكاء الاصطناعي. وفي عيد الميلاد، قدّمنا لهم تجربة فيديو قصيرة بمشهد شتوي مفاجئ.'),
    ('What should I check with my Dubai venue?','ماذا أرتّب مع موقع الفعالية في دبي؟'),
    ('Ask when the loading bay opens, whether the mall or hotel requires a contractor pass and where guests can queue. For exhibitions, include the hall and stand number with your date.','تأكد من موعد دخول فريق التركيب، وتصاريح المقاولين في المركز التجاري أو الفندق، ومساحة الانتظار. للمعارض أرسل رقم القاعة والجناح مع التاريخ.')],
    'abu-dhabi':[
    ('Photo booth rental','تأجير فوتو بوث'),('in Abu Dhabi','في أبوظبي'),
    ('Create a portrait experience for a corporate celebration, a mall or a private gathering in Abu Dhabi. Pick a local backdrop and let guests collect a print or a digital copy.','صمّم تجربة تصوير لاحتفال شركتك أو لفعالية في مركز تجاري أو مناسبة خاصة في أبوظبي. اختر خلفية محلية مع إمكانية الطباعة أو تحميل نسخة رقمية.'),
    ('The Corniche or the souq?','الكورنيش أم السوق؟'),
    ('At Marina Mall Abu Dhabi, guests could appear in National Day scenes inspired by the Corniche and the souq. At Cleveland Clinic Abu Dhabi, the hospital itself became part of the portrait. A recognisable place gives guests a reason to keep the picture.','في مارينا مول أبوظبي، ظهر الضيوف في مشاهد لعيد الاتحاد مستوحاة من الكورنيش والسوق. وفي كليفلاند كلينك أبوظبي، أصبح مبنى المستشفى جزءاً من البورتريه.'),
    ('Can our team review the portrait design?','هل يمكن لفريقنا مراجعة التصميم؟'),
    ('Send the venue image, logo files and any brand requirements when requesting a quote. Ask for a design review before the event and allow time for your communications team to approve the artwork.','أرفق صورة الموقع والشعار وإرشادات الهوية عند طلب عرض السعر. اطلب مراجعة التصميم قبل الفعالية وخصص وقتاً لاعتماد فريق الاتصال له.')],
    'ajman':[
    ('Photo booth rental','تأجير فوتو بوث'),('in Ajman','في عجمان'),
    ('Our Al Jurf team builds photo booths for Ajman weddings, school celebrations and public events. Choose Arabic and English screens, instant prints or QR downloads.','يجهّز فريقنا في الجرف أكشاك تصوير للأعراس والاحتفالات المدرسية والفعاليات العامة في عجمان. اختر شاشات بالعربية والإنجليزية وطباعة فورية أو تحميلاً عبر رمز QR.'),
    ('Portraits for Ajman Civil Defence','صور للدفاع المدني بعجمان'),
    ('For Eid Al Etihad we built a bilingual portrait booth for Ajman Civil Defence. Each guest selected a look before the camera opened. The custom illustration appeared on a branded print or a phone download.','بمناسبة عيد الاتحاد جهّزنا للدفاع المدني بعجمان منصة تصوير باللغتين. اختار كل ضيف نمط الرسم قبل التقاط الصورة ثم حصل عليها مطبوعة بهوية الفعالية أو حمّلها على هاتفه.'),
    ('Is delivery included for events near Al Jurf?','هل يشمل السعر التوصيل بالقرب من الجرف؟'),
    ('Transport is quoted separately even for Ajman venues. The current single-day transport rate is AED 150. Give us the hall entrance and access time so the crew can plan the setup.','تُحسب رسوم النقل بشكل منفصل حتى داخل عجمان. تبلغ تكلفة النقل لفعالية يوم واحد حالياً 150 درهماً. حدّد مدخل القاعة وموعد الدخول لترتيب التجهيز.')],
    'sharjah':[
    ('Photo booth rental','تأجير فوتو بوث'),('in Sharjah','في الشارقة'),
    ('For Sharjah graduations, family gatherings and exhibitions, choose a printed souvenir or a digital portrait. We can prepare a bilingual layout with your school or event identity.','لحفلات التخرج واللقاءات العائلية والمعارض في الشارقة، اختر صورة مطبوعة أو بورتريه رقمياً. يمكننا تجهيز تصميم ثنائي اللغة بهوية المدرسة أو الفعالية.'),
    ('Plan for the graduation rush','استعدّ لوقت الذروة في حفل التخرج'),
    ('If a whole class arrives after the ceremony, let guests collect their photos at a second screen while the next group takes a turn. A printed frame can carry the school colours and graduation year. Send us the class sizes and ceremony times.','عندما يصل طلاب الصف معاً بعد الحفل، يمكنهم استلام صورهم من شاشة ثانية بينما تتصور المجموعة التالية. نضيف ألوان المدرسة وسنة التخرج على إطار الطباعة. أرسل أعداد الطلاب ومواعيد الحفلات.'),
    ('What if the school hall has limited Wi-Fi?','ماذا لو كانت شبكة الإنترنت ضعيفة في القاعة؟'),
    ('A branded frame with on-site printing can work offline. For QR delivery, email or AI portraits, arrange a reliable connection with the venue and test it at the booth position.','يمكن التقاط الصور بإطار مخصص وطباعتها دون إنترنت. لتسليم الصور عبر رمز QR أو البريد الإلكتروني أو لتوليد صور الذكاء الاصطناعي، جهّز اتصالاً مستقراً واختبره في موقع الجهاز.')],
    'ai':[
    ('AI photo booth','فوتو بوث بالذكاء الاصطناعي'),('rental in the UAE','للإيجار في الإمارات'),
    ('Turn a guest photo into an illustrated portrait inspired by your brand. Choose the scenery and styling, then offer a printed keepsake or a download by QR code.','حوّل صورة الضيف إلى بورتريه مرسوم مستوحى من علامتك. اختر المشهد والأسلوب ثم قدّم نسخة مطبوعة أو رابط تحميل عبر رمز QR.'),
    ('One camera, several looks','كاميرا واحدة وخيارات متعددة'),
    ('For Special Olympics UAE, we created storybook and collage portraits for Unified Champion Schools. For your event we can start with a campaign image, a venue or a local landmark and design a choice of looks around it.','صمّمنا للأولمبياد الخاص الإماراتي صوراً بأسلوب القصص المصوّرة والكولاج للمدارس الموحّدة الأبطال. يمكن أن ننطلق في فعاليتك من صورة الحملة أو الموقع أو معلم محلي لنصمّم عدة خيارات.'),
    ('What does AI add to the quote?','كيف تُحسب تكلفة صور الذكاء الاصطناعي؟'),
    ('The current rate is AED 0.50 per digital AI photo or AED 1.50 per AI photo with one print. Hire, printer setup where required, custom artwork and transport are separate. Use the estimator to compare session counts.','تبلغ تكلفة الصورة الرقمية 0.50 درهم أو 1.50 درهم للصورة مع طبعة واحدة. يُحسب إيجار الجهاز وتجهيز الطابعة عند الحاجة والتصميم المخصص والنقل بشكل منفصل.')],
    'corporate':[
    ('Corporate photo booths','فوتو بوث للشركات'),('for UAE events','في الإمارات'),
    ('Give delegates a branded headshot, a personalised illustration or a short AI video at your next conference, awards night or product launch.','قدّم لضيوف المؤتمر أو حفل التكريم أو إطلاق المنتج صورة احترافية بشعاركم أو بورتريه مرسوماً أو فيديو قصيراً بالذكاء الاصطناعي.'),
    ('Keep the queue moving','تنظيم حركة الضيوف'),
    ('During a short conference break, the busiest 20 minutes matter more than total attendance. Share the agenda and expected arrivals per break. We can quote a separate collection screen, queue barriers and a promoter for peak hours.','خلال استراحة المؤتمر تهمنا أعداد الحضور في وقت الذروة. أرسل جدول الفعالية وعدد الضيوف في كل استراحة لنسعّر شاشة استلام منفصلة وحواجز تنظيم ومشرفاً للساعات المزدحمة.'),
    ('What should our agency send for a quote?','ما الذي ترسله الوكالة لطلب عرض سعر؟'),
    ('Include dates, opening hours, venue access, daily attendance, brand guidelines and the number of artwork variations. Specify who will staff each shift and whether the booth can stay on site overnight.','أرسل التواريخ وساعات التشغيل ومواعيد الدخول والحضور اليومي وإرشادات الهوية وعدد التصاميم. حدّد من يدير الجهاز في كل وردية وإمكانية بقائه في الموقع ليلاً.')],
    'wedding':[
    ('Wedding photo booths','فوتو بوث للأعراس'),('in the UAE','في الإمارات'),
    ('Bring a full-length mirror to your reception or choose a compact stand for the welcome area. Personalise the photo frame with your names and wedding date.','اختر مرآة تصوير كاملة لقاعة الزفاف أو منصة صغيرة لمنطقة الاستقبال. نضيف الاسمين وتاريخ الزفاف على إطار الصور.'),
    ('A print that matches the invitation','صورة تذكارية بتصميم الدعوة'),
    ('Send a detail from your invitation, the colours and the exact spelling of both names. A simple frame leaves room for group photos. Place the booth away from the entrance so arriving families can stop for a picture.','أرسل جزءاً من تصميم الدعوة والألوان والكتابة الصحيحة للاسمين. يترك الإطار البسيط مساحة للصور الجماعية. اختر مكاناً بعيداً عن المدخل ليتمكّن الضيوف من التصوير دون تعطيل حركة الدخول.'),
    ('Can we offer printed photos only?','هل يمكن الاكتفاء بالصور المطبوعة؟'),
    ('Yes. Ask for a print-only setup and specify any photography or privacy requirements in advance. We will confirm the delivery settings and venue arrangements with you before booking.','نعم. اطلب خيار الطباعة فقط وحدّد مسبقاً متطلبات الخصوصية والتصوير. نؤكد معك إعدادات استلام الصور وترتيبات القاعة قبل الحجز.')]
    }
def page(k):
    title,place,description,headline,body,q,a=[t(*item) for item in content()[k]]
    url=base+link(k)
    h=title+' '+place
    tab=h+' | B3YOND'
    if k=='home':tab=t('Photo Booth Rental UAE | Dubai, Abu Dhabi, Ajman & Sharjah | B3YOND','تأجير فوتو بوث في دبي وأبوظبي وعجمان والشارقة | B3YOND')
    alt=''.join(f'<link rel="alternate" hreflang="{lang}" href="{base+path(k,flag)}">\n' for lang,flag in [('en-AE',False),('ar-AE',True),('x-default',False)])
    nav=''.join(f'<a href="{link(key)}"'+(' aria-current="page"' if key==k else '')+f'>{city(key)}</a>' for key in cities)
    extra={'home':t('All booths','كل الأجهزة'),'ai':t('AI photo booths','الذكاء الاصطناعي'),'wedding':t('Weddings','الأعراس'),'corporate':t('Corporate events','فعاليات الشركات')}
    footer=''.join(f'<a href="{link(key)}">{name}</a>' for key,name in extra.items() if key!=k)
    language=t("en","ar")
    ask=t('Check availability','طلب التوفر')
    calc=t('Get an estimate','احسب التكلفة')
    names=[t('Help me choose','ساعدني في الاختيار'),t('Digital stand','منصة رقمية'),t('Mirror booth','مرآة تفاعلية')]
    looks=[t('Branded frame','إطار مخصص'),t('AI portrait','بورتريه بالذكاء الاصطناعي'),t('AI video','فيديو بالذكاء الاصطناعي'),t('Help me choose','ساعدني في الاختيار')]
    intent={'wedding':t('a wedding booth','فوتو بوث للعرس'),'corporate':t('a corporate photo booth','فوتو بوث للشركة'),'ai':t('an AI photo booth','فوتو بوث بالذكاء الاصطناعي')}.get(k,t('a photo booth','فوتو بوث'))
    msg=t(f'Hi B3YOND, could you check availability for {intent}'+(' in '+city(k) if k in cities else '')+'?',f'مرحباً بيوند، أود الاستفسار عن حجز {intent}'+(' في '+city(k) if k in cities else '')+'.')
    wa='https://wa.me/971504509366?text='+quote(msg+'\n'+url,safe='')
    def options(items,chosen=-1):
        return ''.join(f'<option value="{i}"'+(' selected' if i==chosen else '')+f'>{x}</option>' for i,x in enumerate(items))
    service={'@context':'https://schema.org','@type':'Service','name':h,'serviceType':title,'description':description,'url':url,
      'image':base+field+'portrait-camera.webp','provider':{'@type':'Organization','@id':base+'/#organization','name':'B3YOND','url':base+'/','logo':base+'/studio/b3yond-white.png','telephone':'+971504509366','email':'info@b3yond.ae','sameAs':['https://www.instagram.com/b3yond.ae/']},
      'areaServed':[{'@type':'City','name':city(key)} for key in ([k] if k in cities else cities)]}
    where=t('Choose your emirate','اختر الإمارة')
    towns=[city(x) for x in cities]+[t('Other UAE location','إمارة أخرى')]
    city_options=('<option value="" disabled selected>'+where+'</option>' if k not in cities else '')+options(towns,list(cities).index(k) if k in cities else -1)
    visual='ajman-portraits' if k in ('ajman','home') else 'portrait-print'
    caption=t('Illustrated Eid Al Etihad portraits for Ajman Civil Defence','نماذج بورتريه عيد الاتحاد للدفاع المدني بعجمان') if visual=='ajman-portraits' else t('A guest collecting a photo print','استلام صورة مطبوعة من الجهاز')
    area=k if k in cities else 'dubai'
    portrait=k=='ai'
    journey=t('Mirror prints or digital photos? Compare both for your event in seconds.','صورة مطبوعة من المرآة أم صورة رقمية؟ قارن الخيارين لفعاليتك في ثوانٍ.')
    if k in cities:
        journey={
            'dubai':t('Compare a compact stand for exhibition booths with a full-length mirror for hotel receptions.','قارن بين منصة مدمجة لجناحك في المعرض ومرآة تفاعلية لحفل استقبالك في الفندق.'),
            'abu-dhabi':t('Put guests in a Corniche scene or feature your own venue. Offer prints or QR downloads.','اختر خلفية من الكورنيش أو من موقع فعاليتك، وقدّم لضيوفك صوراً مطبوعة أو رقمية عبر رمز QR.'),
            'ajman':t('Our Al Jurf team sets up bilingual booths for weddings, school celebrations and public events.','يجهّز فريقنا في الجرف فوتو بوث بالعربية والإنجليزية للأعراس والحفلات المدرسية والفعاليات العامة.'),
            'sharjah':t('Give graduation guests a print in your school colours or a digital portrait to share with family.','قدّم لضيوف حفل التخرج صورة مطبوعة بألوان المدرسة أو صورة رقمية لمشاركتها مع العائلة.')
        }[k]
    if k=='ai':journey=t('Turn a guest photo into an illustrated portrait. Choose a QR download or a printed keepsake.','حوّل صورة ضيفك إلى بورتريه مرسوم ليحمّله برمز QR أو يأخذه مطبوعاً.')
    if k=='wedding':journey=t('Give guests a printed portrait or a digital copy with your names and wedding date.','قدّم لضيوفك صورة مطبوعة أو رقمية تحمل اسميكما وتاريخ العرس.')
    if k=='corporate':journey=t('Create branded portraits for your exhibition, conference or product launch.','قدّم صوراً بهوية علامتك في معرض أو مؤتمر أو حفل إطلاق منتج.')
    estimator_cities="".join(f'<option value="{v[0]}"'+(' selected' if key==area else '')+'>'+city(key)+'</option>' for key,v in cities.items())
    initial=[1050+cities[area][2]+(50 if portrait else 0),1800+cities[area][2]+(150 if portrait else 0)]
    def money(n):return t(f'AED {n:,}',f'{n:,} درهم')
    from_label=t('Stand from AED 950 · Mirror from AED 1,800','المنصة من 950 درهم · المرآة من 1,800 درهم')
    base_note=t('Base hire before transport, extras and VAT.','سعر الإيجار قبل النقل والإضافات والضريبة.')
    film='portrait-print' if k in ('sharjah','wedding') else 'portrait-camera'
    feature=t('Watch the booth','شاهد التجربة')
    photos=[('frame-poster','',looks[0],t('Keep the original photo and add your logo, event date or wedding monogram.','احتفظ بالصورة الأصلية وأضف شعارك أو تاريخ الفعالية أو الحرفين الأولين للعروسين.')),
     ('photo-poster','portrait',looks[1],t('Give guests a choice of scenes based on your campaign, venue or celebration.','امنح الضيوف خيارات من مشاهد مستوحاة من حملتك أو موقعك أو مناسبتك.')),
     ('ai-video-event-poster','',looks[2],t('Turn one photo into a 5, 10 or 15-second clip to download on a phone.','حوّل صورة واحدة إلى فيديو مدته 5 أو 10 أو 15 ثانية يمكن تحميله على الهاتف.'))]
    samples=''.join(f'<article class="sample"><img src="{assets}{src}.webp" class="{cl}" loading="lazy" alt="{nm}"><div><h3>{nm}</h3><p>{desc}</p></div></article>' for src,cl,nm,desc in photos)
    questions=[(q,a),(t('When is my date confirmed?','متى يتأكد الحجز؟'),t('Send the date, venue, operating hours and expected guest count. Our team checks availability and confirms the quote and booking with you. An estimate alone does not reserve equipment.','أرسل التاريخ والموقع وساعات التشغيل وعدد الضيوف. يتحقق فريقنا من التوفر ويؤكد معك عرض السعر والحجز. لا يحجز التقدير المبدئي الجهاز تلقائياً.')),
    (t('What does the venue need to provide?','ما المطلوب من موقع الفعالية؟'),t('Plan for power and access two hours before opening. AI, QR and email delivery require reliable Wi-Fi. You can arrange your own host or request a B3YOND promoter.','نحتاج إلى الكهرباء وإمكانية الدخول قبل الافتتاح بساعتين. يتطلب الذكاء الاصطناعي والتحميل برمز QR والإرسال بالبريد اتصال إنترنت مستقراً. يمكنكم توفير مشرف أو طلب مشرف من فريقنا.'))]
    faq=''.join(f'<details><summary>{question}</summary><p class="answer">{answer}</p></details>' for question,answer in questions)
    btn='<span class="arrow" aria-hidden="true">↗</span>'
    ajman_gallery=('ajman-civil-defence',t('See the Ajman Civil Defence portraits','شاهد صور الدفاع المدني بعجمان'))
    gallery={
        'home':ajman_gallery,
        'ajman':ajman_gallery,
        'abu-dhabi':('marina-mall',t('See the Marina Mall portraits','شاهد صور مارينا مول')),
        'ai':('special-olympics',t('See the Special Olympics UAE portraits','شاهد صور الأولمبياد الخاص الإماراتي')),
        'corporate':('cleveland-clinic',t('See the Cleveland Clinic Abu Dhabi portraits','شاهد صور كليفلاند كلينك أبوظبي'))
    }.get(k)
    gallery_link=f'<a href="/ai-photo-booth/#{gallery[0]}">{gallery[1]} {btn}</a>' if gallery else ''
    if k=='dubai':
        case_path=('/ar' if arabic else '')+'/work/wafi-mall-dubai/'
        case_label=t('Explore the Wafi Mall photo and video booths','اكتشف تجربتَي الصور والفيديو في وافي مول')
        gallery_link=f'<a href="{case_path}">{case_label} {btn}</a>'


    projects={
        'abu-dhabi':('marina-mall-abu-dhabi',t('Inside the Marina Mall AI booth','تجربة التصوير بالذكاء الاصطناعي في مارينا مول')),
        'ajman':('ajman-civil-defence',t('The mirror booth at Ajman Civil Defence','مرآة التصوير في فعالية الدفاع المدني بعجمان'))
    }
    project_link=''
    if k in projects:
        slug,label=projects[k]
        prefix='/ar' if arabic else ''
        project_link=f'<a class="link" href="{prefix}/work/{slug}/">{label} {btn}</a>'
    return f"""<!doctype html>
<html lang="{language}" dir="{t('ltr','rtl')}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{tab}</title>
<meta name="description" content="{escape(description)}">
<link rel="canonical" href="{url}">
{alt}<link rel="icon" href="/studio/gate.png">
<meta name="theme-color" content="#111214">
<meta property="og:title" content="{tab}"><meta property="og:description" content="{escape(description)}">
<meta property="og:url" content="{url}"><meta property="og:type" content="website">
<meta property="og:image" content="{base+field+film}.webp"><meta name="twitter:card" content="summary_large_image">
<link rel="preload" as="image" href="{field+film}.webp">
<link rel="stylesheet" href="/studio/rentals/style.css?rev=3">
<script type="application/ld+json">{json.dumps(service,ensure_ascii=False)}</script>
<script defer src="/studio/rentals/booking.js?rev=3"></script>
</head>
<body>
<header class="wrap"><a href="/" class="logo"><img src="/studio/b3yond-white.png" width="500" height="174" alt="B3YOND"></a>
<nav aria-label="{t('Photo booths','التصوير')}"><a class="sub" href="{link('home')}">{extra['home']}</a><a class="sub" href="#booths">{t('Pricing','الأسعار')}</a><a class="sub" href="#faq">{t('FAQ','الأسئلة')}</a>
<a lang="{t('ar','en')}" href="{path(k,not arabic)}">{t('العربية','English')}</a><a href="#book" class="button small">{ask}</a></nav></header>
<main>
<div class="wrap">
<section class="hero">
<div><h1>{title} <em>{place}</em></h1><p class="lede">{journey}</p>
<div class="base">{from_label}</div><small>{base_note}</small>
<div class="actions"><a class="button" href="#booths">{t('Compare prices','قارن الأسعار')} <span aria-hidden="true">↓</span></a><a class="button outline" href="#book">{ask}</a>{project_link}</div></div>
<div class="screen"><video controls muted playsinline preload="none" aria-label="{feature}" poster="{field+film}.webp" src="{field+film}.mp4"></video>
<button hidden id="play"><span aria-hidden="true">▶</span>{feature}</button></div>
</section>
</div>
<section class="section paper" id="booths"><div class="wrap">
<div class="bar"><h2>{t('What will it cost?','كم تبلغ التكلفة؟')}</h2><a class="link" href="{quote_url}">{t('Longer event or AI video?','فعالية أطول أو فيديو بالذكاء الاصطناعي؟')} {btn}</a></div>
<p class="intro">{t('Compare a three-hour event with your own host. Both estimates include transport and setup, before VAT.','قارن تكلفة ثلاث ساعات مع مشرف من طرفكم. يشمل التقديران النقل والتركيب قبل ضريبة القيمة المضافة.')}</p>
<div class="price-inputs" id="controls" hidden>
<label>{t('Event location','موقع الفعالية')}<select id="area">{estimator_cities}</select></label>
<label>{t('Photo style','نوع الصورة')}<select id="effect">{options(looks[:2],int(portrait))}</select></label>
<label>{t('Guests','عدد الضيوف')}<input id="count" type="number" value="100" min="1" max="999999" inputmode="numeric"></label>
</div>
<p class="calc-note" id="scope" aria-live="polite">{t(f'Example for 100 guests in {city(area)} · {looks[int(portrait)]}',f'مثال لـ100 ضيف في {city(area)} · {looks[int(portrait)]}')}</p>
<div class="duo">
<article class="card"><img class="stand" alt="{names[1]}" src="{assets}classic.webp" loading="lazy">
<div class="cardbody"><div class="tag">{t('QR downloads','تحميل برمز QR')}</div>
<h3>{names[1]}</h3><strong id="standTotal">{money(initial[0])}</strong>
<p>{t('24″ touchscreen. Guests scan a code to save their photo on their phone. No printer required.','شاشة لمس 24 بوصة. يمسح الضيف رمز QR لحفظ الصورة على هاتفه دون طابعة.')}</p>
<small id="standNote">{t('Includes QR setup and transport.','يشمل تجهيز رمز QR والنقل.')}</small>
<a class="pick" href="#book" data-pick="1">{t('Choose the stand','اختر المنصة')} {btn}</a></div></article>
<article class="card"><img src="{assets}mirror-wide.webp" alt="{names[2]}" loading="lazy">
<div class="cardbody"><div class="tag">{t('Prints and email','طباعة وبريد إلكتروني')}</div>
<h3>{names[2]}</h3><strong id="mirrorTotal">{money(initial[1])}</strong>
<p>{t('Full-length mirror for groups and formal outfits. Guests can collect a print and get a copy by email.','مرآة بطول كامل للصور الجماعية والإطلالات الرسمية. يستلم الضيوف نسخة مطبوعة وأخرى عبر البريد الإلكتروني.')}</p>
<small id="mirrorNote">{t('Includes printer, email setup and transport.','يشمل الطابعة وتجهيز البريد الإلكتروني والنقل.')}</small>
<a class="pick" href="#book" data-pick="2">{t('Choose the mirror','اختر المرآة')} {btn}</a></div></article>
</div>
<div class="note">{t('Custom artwork and extra staff are priced separately. For multiple dates, video or different hours, use','يُحسب التصميم الخاص والطاقم الإضافي بشكل منفصل. لتواريخ متعددة أو فيديو أو عدد ساعات مختلف، استخدم')} <a href="{quote_url}">{t('Quote Studio','حاسبة الأسعار بالإنجليزية')}</a>.</div>
</div></section>
<section class="section wrap"><div class="bar"><h2>{t('What guests take home','ما يحصل عليه ضيوفك')}</h2><a class="link" href="{assets}ai-video-event-sample.mp4">{t('Watch a sample AI video','شاهد نموذج فيديو')} {btn}</a></div>
<div class="samples">{samples}</div></section>
<div class="wrap territory"><span>{t("Event locations","مواقع الفعاليات")}</span>{nav}</div><section class="paper section"><div class="story wrap">
<img src="{field+visual}.webp" alt="{caption}" loading="lazy">
<div><div class="tag">{t('Event planning','تخطيط الفعالية')}</div><h2>{headline}</h2><p>{body}</p>
<div class="project-links">{gallery_link}<a href="/ai-events.pdf?v=46c97d">{t('View our event portfolio (PDF)','شاهد أعمالنا (PDF)')} {btn}</a></div></div></div></section>
<section id="book" class="booking section wrap">
<div><div class="tag">{t('Booking enquiries','استفسارات الحجز')}</div><h2>{t('Is your date available?','هل موعدك متاح؟')}</h2>
<p class="book-copy">{t('Share your event details. We’ll check the date and confirm the price with you before you book.','أرسل تفاصيل الفعالية لنتحقق من التوفر ونؤكد معك السعر قبل الحجز.')}</p>
<div class="contact"><a dir="ltr" href="tel:+971504509366">+971 50 450 9366</a><a dir="ltr" href="mailto:info@b3yond.ae">info@b3yond.ae</a></div>
<a class="link" href="{quote_url}">{t('Build a detailed quote','احسب التكلفة بالتفصيل (بالإنجليزية)')} {btn}</a></div>
<form id="request" action="#book" autocomplete="off">
<label>{t('Emirate','الإمارة')}<select name="city" required>{city_options}</select></label>
<label>{t('Event date','تاريخ الفعالية')}<input type="date" name="when" required></label>
<label>{t('Venue (optional)','الموقع (اختياري)')}<input name="venue" maxlength="100" placeholder="{t('Venue or area','اسم الموقع أو المنطقة')}"></label>
<label>{t('Expected guests','عدد الضيوف المتوقع')}<input name="guests" type="number" min="1" max="999999" inputmode="numeric" placeholder="100" required></label>
<label>{t('Booth','الجهاز')}<select name="setup">{options(names,2 if k=='wedding' else 0)}</select></label>
<label>{t('Experience','التجربة')}<select name="experience">{options(looks,1 if k=='ai' else 0 if k=='wedding' else 3)}</select></label>
<label style="grid-column:1/-1">{t('Hours and notes (optional)','الساعات والملاحظات (اختياري)')}<input name="hours" maxlength="220" placeholder="{t('6–9 pm, printed photos, two evenings','من ٦ إلى ٩ مساءً، صور مطبوعة، ليلتان')}"></label>
<small id="picked" hidden></small><small>{t('Review the message in WhatsApp or your email app, then press send. Your date is reserved only after confirmation.','راجع الرسالة في واتساب أو تطبيق البريد واضغط إرسال. يثبت الحجز بعد تأكيد فريقنا فقط.')}</small>
<div class="actions"><button type="submit" class="button" value="whatsapp">{t('Open WhatsApp','افتح واتساب')} {btn}</button><button type="submit" class="button outline" value="email">{t('Email us','راسلنا بالبريد')}</button></div>
<noscript><style>#request .actions{{display:none}}</style><a href="{wa}">{t('Contact us on WhatsApp','تواصل عبر واتساب')}</a></noscript>
</form></section>
<section class="section paper" id="faq"><div class="wrap questions"><h2>{t('Before you book','قبل الحجز')}</h2><div>{faq}</div></div></section>
</main>
<footer class="wrap"><a href="/" class="logo"><img src="/studio/b3yond-white.png" loading="lazy" width="500" height="174" alt="B3YOND"></a><div class="links"><a href="/ai-photo-booth/">{t('Booth portfolio','معرض الصور والفيديو')}</a>{footer}<a href="{quote_url}">{calc} {btn}</a></div></footer>
<a class="float" href="{wa}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M21.5 11.5a9.5 9.5 0 0 1-14 8.5L2 21.5 3.5 16A9.5 9.5 0 1 1 21.5 11.5Z"/><path d="M8 8c0 4 4 8 8 8M7 9l2-2 1 3-1 1m5 3 2-1 1 2-2 1" stroke-linecap="round" stroke-linejoin="round"/></svg>{t('WhatsApp','واتساب')}</a>
</body></html>"""

urls=['/','/quote-studio/','/ai-photo-booth/']
for arabic in [False,True]:
    for key in keys:
        urls.append(link(key))
        folder=out/link(key).strip('/')
        folder.mkdir(exist_ok=True,parents=True)
        (folder/'index.html').write_text(page(key))
urls.extend(['/work/wafi-mall-dubai/','/ar/work/wafi-mall-dubai/'])
for slug in ('marina-mall-abu-dhabi','ajman-civil-defence'):
    urls.extend([f'/work/{slug}/',f'/ar/work/{slug}/'])
(out/'sitemap-0.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>{base+url}</loc></url>\n' for url in urls)+'</urlset>\n')
