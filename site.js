const $ = selector => document.querySelector(selector)
const ta = new URLSearchParams(location.search).get('lang') === 'ta'
const t = (en, tamil) => ta ? tamil : en
const form = $('form')
const modal = $('dialog')
const nav = $('nav')
const grade = n => t('Class '+n, n+'ஆம் வகுப்பு')
const translations = {
  'Home':'முகப்பு','Courses':'வகுப்புகள்','About SARA':'SARA பற்றி','FAQs':'கேள்விகள்',
  'Enquire now':'விசாரிக்க','Explore courses':'வகுப்புகளைக் காண',
  'Online and classroom tuition in Nagercoil for Classes 10, 11 & 12. Tamil Nadu State Board and CBSE.':'10, 11, 12ஆம் வகுப்புகளுக்கு நாகர்கோவிலில் நேரடியாகவும் ஆன்லைனிலும் டியூஷன். தமிழ்நாடு மாநிலப் பாடத்திட்டம் மற்றும் CBSE.',
  'Choose your class':'உங்கள் வகுப்பைத் தேர்ந்தெடுக்கவும்',
  'SARA offers tuition online and in Nagercoil, Tamil Nadu. We help students work through the topics they find difficult and prepare for school and board exams.':'SARA நாகர்கோவிலில் நேரடியாகவும் ஆன்லைனிலும் டியூஷன் வழங்குகிறது. கடினமான பாடங்களைப் புரிந்துகொள்ளவும் பள்ளித் தேர்வுகளுக்கும் பொதுத் தேர்வுகளுக்கும் தயாராகவும் மாணவர்களுக்கு உதவுகிறோம்.',
  'We teach Maths, English, Tamil and Science, including Physics, Chemistry, Botany, Zoology and Biology.':'கணிதம், ஆங்கிலம், தமிழ் மற்றும் அறிவியல் பாடங்களைக் கற்பிக்கிறோம். அறிவியலில் இயற்பியல், வேதியியல், தாவரவியல், விலங்கியல் மற்றும் உயிரியல் ஆகியவை அடங்கும்.',
  'Frequently asked':'அடிக்கடி கேட்கப்படும்','questions':'கேள்விகள்',
  'Which boards does SARA cover?':'எந்தப் பாடத்திட்டங்களுக்குப் பயிற்சி அளிக்கிறீர்கள்?',
  'We cover the Tamil Nadu State Board (Samacheer Kalvi) and CBSE syllabuses for Classes 10, 11 and 12.':'10, 11, 12ஆம் வகுப்புகளுக்குத் தமிழ்நாடு மாநிலப் பாடத்திட்டம் (சமச்சீர் கல்வி) மற்றும் CBSE பாடத்திட்டத்தில் பயிற்சி அளிக்கிறோம்.',
  'Which class should I choose?':'எந்த வகுப்பைத் தேர்ந்தெடுப்பது?',
  'Choose the class you need tuition for. If you’ve just finished Class 10 and are preparing for the next academic year, select Class 11.':'உங்களுக்குப் பயிற்சி தேவைப்படும் வகுப்பைத் தேர்ந்தெடுக்கவும். இப்போது 10ஆம் வகுப்பு முடித்து அடுத்த கல்வியாண்டுக்குத் தயாராகிறீர்கள் என்றால் 11ஆம் வகுப்பைத் தேர்ந்தெடுக்கவும்.',
  'How can I check fees and batch timings?':'கட்டணம் மற்றும் வகுப்பு நேரங்களை எப்படி அறியலாம்?',
  'Select your class and board in the':'உங்கள் வகுப்பு மற்றும் பாடத்திட்டத்தை','enquiry form':'விசாரணைப் படிவத்தில்',
  'and include the subjects you need and your preferred time.':'தேர்ந்தெடுத்து, தேவையான பாடங்களையும் விரும்பும் நேரத்தையும் குறிப்பிடவும்.',
  'Contact SARA':'தொடர்புக்கு','Nagercoil, Tamil Nadu':'நாகர்கோவில், தமிழ்நாடு','Back to top ↑':'மேலே செல்ல ↑',
  'Course enquiry':'வகுப்பு விவரங்கள்','Class':'வகுப்பு','Board':'பாடத்திட்டம்','Mode':'வகுப்பு முறை',
  'Classroom in Nagercoil':'நாகர்கோவிலில் நேரடி வகுப்பு','Online':'ஆன்லைன்','Tamil Nadu State Board':'தமிழ்நாடு மாநிலப் பாடத்திட்டம்',
  'Subjects or questions':'பாடங்கள் அல்லது கேள்விகள்','Copy enquiry':'நகலெடுக்கவும்',
  'Class 10':grade(10),'Class 11':grade(11),'Class 12':grade(12)
}
if(ta){
  document.documentElement.lang='ta'
  document.title='SARA டியூஷன் | நாகர்கோவில்'
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
  while(walker.nextNode()){
    const node=walker.currentNode, key=node.data.trim()
    if(Object.hasOwn(translations,key)) node.data=node.data.replace(key,translations[key])
  }
  $('h1').innerHTML='நன்றாகக் கற்போம்.<br>அதிக மதிப்பெண்<br>பெறுவோம்.'
  $('#language').textContent='English'
  $('#language').lang='en'
  $('textarea').placeholder='எந்தப் பாடங்களில் உதவி தேவை?'
  $('.hero img').alt='இரு மாணவர்கள் சேர்ந்து படிக்கின்றனர்'
  $('#close').ariaLabel='மூடு'
  $('.menu').ariaLabel='பட்டி'
  nav.ariaLabel='முதன்மை'
}
$('#language').onclick=()=>location.search=ta?'':'lang=ta'
function toggleMenu(open){
  nav.classList.toggle('open',open)
  $('.menu').ariaExpanded=String(open)
}
$('.menu').onclick=()=>toggleMenu(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('.menu'))toggleMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)})
const art=[
  '<path fill="#578cff" d="M17 21h50v59H17z"/><path fill="white" d="M22 15h48v58H22z"/><path fill="#fff" d="M29 31h30m-30 9h20m-20 9h13"/><path fill="#ff7657" d="M41 69l4-15 30-36 10 8-29 37z"/><path d="M45 54l11 9M68 27l10 8"/>',
  '<path fill="white" d="M37 14v26L14 73q-4 9 6 9h56q10 0 5-9L57 40V14z"/><path fill="#68cc9a" d="M28 54q10-7 20 0t19 0l14 19q5 9-5 9H20q-10 0-6-9z"/><rect x="32" y="9" width="30" height="8" rx="4" fill="#fff"/><circle cx="37" cy="67" r="4" fill="white"/><circle cx="71" cy="31" r="5" fill="white"/><circle cx="80" cy="14" r="3"/>',
  '<path fill="#ffce37" d="M17 34v31q30 22 60 0V34z"/><path fill="#5978f7" d="M3 32L47 12l44 20-44 21z"/><path d="M47 32l35 10v23"/><path fill="#ffce37" d="M82 60l-7 19h14z"/><ellipse cx="47" cy="32" rx="5" ry="3"/>'
]
$('.classes').innerHTML=art.map((drawing,i)=>`
<article class="course">
<button aria-expanded="false" aria-controls="details${i}">
<div class="row"><h3>${grade(i+10)}</h3><svg aria-hidden="true" class="art" viewBox="0 0 96 96" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${drawing}</svg></div>
${t('State Board & CBSE','மாநிலப் பாடத்திட்டம் & CBSE')}
<span>${t('Subjects','பாடங்கள்')}<svg class="icon" viewBox="0 0 24 24"><path d="M3 12h18M12 3v18"/></svg></span>
</button>
<div class="info" id="details${i}" hidden>
<p>${t('Maths, English, Tamil, ','கணிதம், ஆங்கிலம், தமிழ், ')}${i?t('Physics, Chemistry, Biology, Botany and Zoology','இயற்பியல், வேதியியல், உயிரியல், தாவரவியல், விலங்கியல்'):t('Science','அறிவியல்')}</p>
<button class="btn" data-enquire="${i}">${t('Enquire now','விசாரிக்க')}</button></div></article>`).join('')
document.querySelectorAll('.course>button').forEach(button=>button.onclick=()=>{
  const info=button.nextElementSibling
  info.hidden=!info.hidden
  button.ariaExpanded=String(!info.hidden)
})
$('#notice').textContent=t('Contact details are placeholders. You can copy your enquiry for later. Nothing will be sent.','தொடர்பு விவரங்கள் இன்னும் சேர்க்கப்படவில்லை. உங்கள் செய்தியை நகலெடுத்து வைத்துக்கொள்ளலாம். செய்தி அனுப்பப்படாது.')
document.querySelectorAll('[data-enquire]').forEach(button=>button.onclick=()=>{
  if(button.dataset.enquire)form.elements.grade.selectedIndex=Number(button.dataset.enquire)
  $('output').textContent=''
  modal.showModal()
})
$('#close').onclick=()=>modal.close()
form.oninput=()=>$('output').textContent=''
form.onsubmit=async e=>{
  e.preventDefault()
  const data=new FormData(form)
  const message=[t('Hello SARA, please share fees and timings for','வணக்கம் SARA, கட்டணமும் வகுப்பு நேரமும் தெரிவிக்கவும்.'),data.get('grade'),data.get('board'),data.get('mode'),data.get('note')].join('\n')
  try{
    await navigator.clipboard.writeText(message)
    $('output').textContent=t('Enquiry copied.','செய்தி நகலெடுக்கப்பட்டது.')
  }catch{
    $('output').textContent=message
  }
}
