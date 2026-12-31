/* Digital marketing landing page: all behaviour. No libraries, no build step. */
(function(){
/* case studies: slug, client, channel, figure, label */
const D=[
['ppc-grow','Grow','P','15X','Monthly lead generation through Google Ads'],
['vista-concepts','Vista Concepts','M','2X','New users and sessions doubled'],
['email-marketing-american-healthcare-academy','American Health Care Academy','C','4X','Email clickthroughs up 4X and opens doubled through automation'],
['content-writing-ukat','UKAT','C','60.2K','monthly organic search visits, backed by two new blogs a day'],
['digital-marketing-r-b-jewellery','R&B Jewellery','C','30K','Facebook followers and 20K+ monthly Pinterest views'],
['digital-marketing-dartmouth-associates','Dartmouth Associates','M','$1M','From zero to one million dollars'],
['tennis-work-limited-dm','Tennis Works','C','2X','Instagram audience, up from 1.3K to 2.6K followers'],
['need-for-nature','Need for Nature','C','+78%','Instagram reach and impressions'],
['grow-digital','Grow Digital','M','100%','On-time delivery across 10 client accounts with 4 hours of daily support'],
['intui-travel','Intui Travel','S','+128.55%','Organic traffic growth through SEO'],
['your-music-manager','Your Music Manager','C','3 in 5','Artists grew through ads, video promotion and landing pages'],
['kingsmill','Kingsmill Architectural Finishes','M','+117.5%','Increase in new website users'],
['3-keys-lock','3 Keys Lock','S','2X','Monthly murder mystery shows doubled through SEO and social media'],
['de-gezichtskliniek','De Gezichtskliniek','S','+162%','Organic search audience growth'],
['bee-cave-acupuncture','Bee Cave Acupuncture','M','1 → 3','Clinics in 17 months'],
['blushpix','BlushPix','S','+63%','Google search clicks in 3 months'],
['jolt-collective','Jolt Collective','S','45.8%','Of pageviews from organic search in a real estate SEO project'],
['solar-time-limited','Solar Time','P','14.5k','Purchases through Meta Ads in under three months'],
['ahca-case-study-v2','American Health Care Academy','P','900+','Monthly Google Ads conversions for an online healthcare training provider'],
['social-trinity','Social Trinity','C','2X','UGC sourcing coverage across client accounts'],
['wedding-suppliers','WeddingSuppliers.ie','S','20,000','Organic clicks with one year of SEO support'],
['accelerando-ltd','Accelerando','M','~3X','Turnover nearly tripled in one year'],
['bec-ugc','Australian UGC creator','C','+53%','Instagram following in five months'],
['ktg-enterprises','Market12','S','300','Product pages optimized for organic search'],
['habicare','That Watch Shop','S','+81.74%','Increase in organic sales'],
['jai-ho-advisory','Jai Ho Advisory','M','+164%','LinkedIn impression growth for the founder'],
['salestrail','Salestrail','M','€2.22','Average cost per lead through digital marketing'],
['clickpilot','Clickpilot optometry client','S','+69%','Organic sessions'],
['travels-of-the-world','Travels of the World','C','30K+','Instagram followers, up from 2.5K'],
['digital-marketing-spearhead-group','The Spearhead Group','C','+30%','Revenue through social media marketing in the post-COVID slowdown'],
['digital-marketing-hypex-digital','Hypex Digital','M','100%','Client retention as a local Melbourne agency went national'],
['digital-marketing-t3limited','T3Limited','P','+49%','Conversion surge and 30% ROAS growth through Google Ads'],
['digital-marketing-concept-care','Concept Care','M','800+','Caregiver network built through SEO and social media'],
['digital-marketing-green-piece','Green Piece','A','+21%','Revenue growth through Amazon listing optimization'],
['digital-marketing-quest-hardware','Quest Hardware','S','+80%','Sales growth through SEO optimization'],
['digital-marketing-railey-consultancy','Railey Consultancy','S','+250%','Organic traffic growth through end-to-end SEO'],
['digital-marketing-american-healthcare-academy','American Health Care Academy','M','14,900%','Sales surge through performance marketing'],
['digital-marketing-ifloortape','iFloortape','A','$500K+','Amazon revenue in 6 months through marketplace optimization'],
['digital-marketing-alpha4all','Alpha4All','P','1,200','Conversions and 30 million+ impressions'],
['digital-marketing-mbc','The MBC Group','M','+5,866%','Traffic growth through multi-channel digital marketing'],
['digital-marketing-sparkle-up','Sparkle Up Collection','M','+283%','More website visitors through social media and PPC'],
['digital-marketing-indiana-alarm','Indiana Alarm','P','1 in 6','Clicks turned into a lead through Google Ads'],
['digital-marketing-extreme-marquees','Extreme Marquees','M','+100.95%','Revenue growth from a PPC campaign'],
['digital-marketing-word-of-mouth','Word Of Mouth','C','5X','Engagement through social media management'],
['digital-marketing-psychotoons','Psychotoons','M','500+','Daily visitors through performance-driven marketing'],
['digital-marketing-jolt-collective','Jolt Collective','S','+1,528%','More clicks through local SEO and GMB optimization'],
['digital-marketing-bee-cave','Bee Cave Acupuncture','P','+40%','More conversions and 67% more new users with Google Ads'],
['digital-marketing-blu-ocean-innovation','Blue Ocean Innovations','P','85','Google Ads leads in three months, July to September 2023'],
['digital-marketing-cg-habitats','CG Habitats','M','$107K+','In sales in just 3 months'],
['digital-marketing-conversion-logix','Conversion Logix','P','500+','Google Ads accounts updated in 45 days'],
/* added from the updated case studies list; keep the order, the picture number is the position in this list */
['autociel-sa','Autociel SA','P','3.29K','Lead-form submissions through paid advertising'],
['concept-care','Concept Care','S','1,000+','Resume submissions through a new recruitment website'],
['video-mauritian-rummy-dm','Mauritian Rummy','P','909,060','Clicks for only 54.57 AUD'],
['century-caravans-web-story','Century Caravans','S','17.7K','Search clicks in the last 3 months, up from 13.8K'],
['into-university-partnerships','INTO University Partnerships','P','+517%','More Google Ads clicks at 69% lower cost per click'],
['seo-to-health-with-that','To Health With That','S','+61%','Brand visibility growth through SEO'],
['club-five-health','Club Five Health','C','+88%','Social media reach and impressions']
];
/* entries from this position on are the newest and lead their tab */
const NEWEST=D.findIndex(d=>d[0]==='autociel-sa');

/* ================= helpers ================= */
const CH={P:'Paid ads',S:'SEO',C:'Social & content',A:'Amazon',M:'Multi-channel'};
const PPC={'digital-marketing-cg-habitats':1,'digital-marketing-word-of-mouth':1};
const caseURL=i=>'https://www.virtualemployee.com'+(PPC[D[i][0]]?'/ppc/case-study/':'/case-study/')+D[i][0]+'/';
const IMG=i=>'img/'+String(i).padStart(2,'0')+'.webp';
const IX=s=>D.findIndex(d=>d[0]===s);
const $=id=>document.getElementById(id);
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const ease=t=>1-Math.pow(1-t,3);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* the arrows used by buttons and links */
const PATH_RIGHT='M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z';
const arrowSVG=(size,d=PATH_RIGHT,extra='')=>'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"'+extra+'><path d="'+d+'"/></svg>';
const roll=t=>'<span class="roll"><span>'+t+'</span><span aria-hidden="true">'+t+'</span></span>';
const slide=a=>'<span class="slide" aria-hidden="true"><span>'+a+a+'</span></span>';

/* a case study's figure and label: only a trailing % or + is raised; X, $ and the euro sign stay full size */
function ccontent(i){
  const d=D[i],m=d[3];let num=m,unit='';
  if(/[%+]$/.test(m)){num=m.slice(0,-1);unit=m.slice(-1);}
  const lab=/^(Instagram|Google|UGC|SEO|Amazon|Facebook|Meta|YouTube|LinkedIn)/.test(d[4])?d[4]:d[4].charAt(0).toLowerCase()+d[4].slice(1);
  return {aria:d[1]+': '+m+' '+lab,figure:'<b>'+num+'</b><span>'+unit+'</span>',lab};
}

/* ================= smooth wheel scrolling (lerp .05, wheel only, touch stays native) ================= */
const SM={on:false,cur:0,target:0,set:-99};
let raf=0,lastT=0;
function wake(){if(!raf)raf=requestAnimationFrame(loop);}
const maxScroll=()=>Math.max(0,document.documentElement.scrollHeight-innerHeight);
function smoothTo(y){
  if(SM.on){SM.target=clamp(y,0,maxScroll());wake();}
  else scrollTo({top:y,behavior:reduce?'auto':'smooth'});
}
function smoothStep(dt){
  if(!SM.on)return;
  const d=SM.target-SM.cur;
  if(Math.abs(d)<.05){if(SM.cur!==SM.target){SM.cur=SM.target;SM.set=SM.cur;scrollTo(0,SM.cur);}return;}
  SM.cur+=d*(1-Math.exp(-.05*60*dt));SM.set=SM.cur;scrollTo(0,SM.cur);
}
if(!reduce){
  SM.on=true;SM.cur=SM.target=scrollY;
  addEventListener('wheel',e=>{
    if(e.ctrlKey||e.defaultPrevented||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
    if(document.querySelector('dialog[open]')){e.preventDefault();return;}
    for(let n=e.target;n&&n!==document.body;n=n.parentElement){if(n.hasAttribute&&n.hasAttribute('data-lenis-prevent'))return;const t=n.tagName;if(t==='TEXTAREA'||t==='SELECT')return;}
    e.preventDefault();
    const m=e.deltaMode===1?16:e.deltaMode===2?innerHeight:1;
    SM.target=clamp(SM.target+e.deltaY*m,0,maxScroll());wake();
  },{passive:false});
  addEventListener('scroll',()=>{if(Math.abs(scrollY-SM.set)>2)SM.cur=SM.target=scrollY;},{passive:true});
  document.addEventListener('click',e=>{
    const a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a||a.getAttribute('href').length<2)return;
    const el=$(a.getAttribute('href').slice(1));if(!el)return;
    e.preventDefault();smoothTo(el.getBoundingClientRect().top+scrollY);
  });
}

/* ================= reviews: stacked panels driven by scroll ================= */
/* geometry is cached by measure(); call it again if section heights change. Frames run only when something moved. */
const G={};let dirty=true,lastP=-1;
const rvPanels=[...document.querySelectorAll('#rv .rvp')];
function measure(){
  G.vh=innerHeight;G.rvH=$('rv').clientHeight;
  const el=$('proof');let y=0,n=el;while(n){y+=n.offsetTop;n=n.offsetParent;}
  const k=getComputedStyle(el),a=parseFloat(k.paddingTop),b=parseFloat(k.paddingBottom);
  G.top=y+a;G.h=el.offsetHeight-a-b;
  dirty=true;wake();
}
function stack(p,panels,H){
  const n=panels.length,raw=p*(n-1),i0=Math.min(n-1,Math.floor(raw)),f0=raw-i0;
  const f=n-1===i0?0:ease(clamp((f0-.2)/.6)),gap=18,A=Math.max(0,H-f*(H+gap)),B=Math.max(0,f*(H+gap)-gap);
  panels.forEach((pn,i)=>{
    const inn=pn.firstChild;
    if(i===i0){pn.style.display='block';pn.style.top='0px';pn.style.height=A+'px';inn.style.height=H+'px';inn.style.top='0px';}
    else if(i===i0+1&&B>0){pn.style.display='block';pn.style.top=(H-B)+'px';pn.style.height=B+'px';inn.style.height=H+'px';inn.style.top=(B-H)+'px';}
    else pn.style.display='none';
  });
}
function loop(now){
  raf=0;
  const dt=lastT?clamp((now-lastT)/1000,.001,.05):.016;
  smoothStep(dt);
  const p=clamp((scrollY-G.top)/Math.max(1,G.h-G.vh));
  if(dirty||p!==lastP){lastP=p;stack(p,rvPanels,G.rvH);}
  dirty=false;
  if(SM.on&&SM.cur!==SM.target){lastT=now;wake();}else lastT=0;
}
addEventListener('scroll',wake,{passive:true});

/* ================= header, form, reveal, sticky mobile button ================= */
(function(){const n=$('nav');const f=()=>n.classList.toggle('sc',scrollY>8);addEventListener('scroll',f,{passive:true});f();})();
(function(){const w=document.querySelector('.cw'),b=$('callBtn');if(!w||!b)return;b.addEventListener('click',e=>{if(matchMedia('(hover:none)').matches){e.preventDefault();w.classList.toggle('open');}});document.addEventListener('click',e=>{if(!w.contains(e.target))w.classList.remove('open');});})();
$('lead').addEventListener('submit',e=>{e.preventDefault();$('thanks').textContent='Thanks. This is a design mockup, so nothing was sent.';});
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.style.opacity=1;e.target.style.transform='none';io.unobserve(e.target);}}),{rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('[data-rv]').forEach(el=>{el.style.opacity=0;el.style.transition='opacity 1s cubic-bezier(.2,.7,.2,1), transform 1.2s cubic-bezier(.2,.7,.2,1)';el.style.transform='translateY(40px)';io.observe(el);});
  const mb=$('mbar');let inHero=true,inForm=false;const upd=()=>mb.classList.toggle('on',!inHero&&!inForm);
  new IntersectionObserver(e=>{inHero=e[0].isIntersecting;upd();},{threshold:.35}).observe($('hero'));
  new IntersectionObserver(e=>{inForm=e[0].isIntersecting;upd();},{threshold:.05}).observe($('start'));
}

/* ================= hero collage: rows of case study images drifting in opposite directions ================= */
(function(){
  const box=$('collage'),ROWS=8,N=12,src=n=>'img/hero/h'+String(n).padStart(2,'0')+'.webp';
  for(let r=0;r<ROWS;r++){
    const row=document.createElement('div');row.className='crow';
    let set='';for(let i=0;i<N;i++)set+='<img src="'+src((i+r*3)%N)+'" alt="" decoding="async" width="640" height="512">';
    row.innerHTML=set+set;box.appendChild(row);
  }
  if('IntersectionObserver' in window)new IntersectionObserver(e=>box.classList.toggle('off',!e[0].isIntersecting)).observe($('hero'));
})();

/* ================= services: one open white card and narrow black-and-white panels ================= */
/* name, case study, description, client logo */
const SV=[
 ['Pay-Per-Click (PPC)','solar-time-limited','A Google Ads and Meta Ads specialist who tests and tunes your campaigns until every click earns its place.','img/svc/solar-time-logo.png'],
 ['Search Engine Optimization (SEO)','de-gezichtskliniek','An SEO specialist who ranks you where your buyers already look, and turns visits into enquiries.','img/svc/logo-gezicht.png'],
 ['Social Media Marketing (SMM)','social-trinity','A specialist who plans, posts and manages content your audience follows, shares and buys from.','img/svc/social-trinity-logo.png'],
 ['Conversion Rate Optimization (CRO)','digital-marketing-bee-cave','A specialist who studies where visitors drop off, then tests pages so more of them act.','img/svc/bee-cave-logo.png'],
 ['Email Marketing','email-marketing-american-healthcare-academy','A specialist who plans campaigns and automation that get your emails opened and clicked.','img/logos/american-health-academy.png'],
 ['Amazon Marketing','digital-marketing-ifloortape','A marketplace specialist whose listings and ads win the shopper\u2019s eye, and the sale, on every search.','img/svc/ifloortape-logo.png'],
 ['Content Marketing','content-writing-ukat','A content specialist who writes the pages and articles that answer your buyers\u2019 questions.','img/svc/logo-ukat.png']
];
(function(){
  const box=$('s4row');if(!box)return;
  const arrow=arrowSVG(20);
  /* what each case study figure counts, shortened for the narrow panels */
  const COUNTS=['purchases','searches','UGC','conversions','clickthroughs','revenue','visits/mo'];
  const SHORT=['PPC','SEO','Social','CRO','Email','Amazon','Content'];
  const PHOTO=['ppc','seo','social','cro','email','amazon','content'];
  /* each list only restates what that service's description already says */
  const DOES=[['Google Ads','Meta Ads','Testing','Tuning'],['Search Rankings','Enquiries'],['Planning','Posting','Content Management'],['Drop-off Analysis','Page Testing'],['Campaigns','Automation'],['Listings','Ads'],['Pages','Articles']];
  const cards=SV.map((s,i)=>{
    const [name,slug,desc,logo]=s,k=IX(slug),cc=ccontent(k),client=D[k][1],cta='Start 2-week Free Trial';
    const alt=i===6?'UK Addiction Treatment Centres':client;
    const card=document.createElement('article');card.className='s4c';
    card.innerHTML='<button type="button" class="s4h" aria-expanded="false" aria-controls="s4b'+i+'"><span class="s4n">'+cc.figure+'</span><span class="s4k">'+COUNTS[i]+'</span><span class="s4s">'+SHORT[i]+'</span><span class="s4sr">'+name+'</span></button>'+
      '<div class="s4b" id="s4b'+i+'"><div class="s4in"><h3>'+name.replace(/\s*\([^)]*\)$/,'')+'</h3><p class="s4client">Case study: '+client+'</p><p class="s4d">'+desc+'</p>'+
      '<ul class="s4tags">'+DOES[i].map(t=>'<li>'+t+'</li>').join('')+'</ul>'+
      '<a class="mcta" href="#start">'+roll(cta)+slide(arrow)+'</a></div></div>';
    /* the photo carries the client logo at the top, the result and links at the bottom */
    const media=document.createElement('div');media.className='s4m';
    media.innerHTML='<img class="s4ph" loading="lazy" decoding="async" width="400" height="624" alt="'+client+' campaign" src="img/svc/card-'+PHOTO[i]+'.webp">'+
      '<div class="s4over"><div class="lg2"><img decoding="async" alt="'+alt+'" src="'+logo+'"></div>'+
      '<div class="s4res"><span class="s4n">'+cc.figure+'</span><span>'+cc.lab+'</span></div>'+
      '<div class="s4acts"><a class="s4l" href="'+caseURL(k)+'" target="_blank" rel="noopener">Read the Case Study '+arrow+'</a></div></div>';
    card.prepend(media);
    box.appendChild(card);
    return card;
  });
  function open(n){
    cards.forEach((c,i)=>{
      c.classList.toggle('on',i===n);
      c.querySelector('.s4h').setAttribute('aria-expanded',i===n);
      c.querySelector('.s4b').inert=i!==n;
    });
  }
  const fine=matchMedia('(hover:hover) and (pointer:fine) and (min-width:1025px)');
  cards.forEach((c,i)=>{
    let t;
    c.querySelector('.s4h').addEventListener('click',()=>open(i));
    c.addEventListener('pointerenter',()=>{if(fine.matches)t=setTimeout(()=>open(i),90);});
    c.addEventListener('pointerleave',()=>clearTimeout(t));
  });
  /* the open card's content keeps its final width while the card is still animating */
  function size(){
    const gap=parseFloat(getComputedStyle(box).columnGap)||0,n=cards.length;
    box.style.setProperty('--s4w',(box.clientWidth-gap*(n-1))*6.5/(6.5+n-1)+'px');
  }
  addEventListener('resize',size);size();open(0);
})();

/* ================= case studies: a photo with the result underneath, three to a row ================= */
(function(){
  const grid=$('bgrid'),seg=$('bseg'),more=$('bmore');
  if(!grid)return;
  const PAGE=6;let list=[],shown=0;
  const GO='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
  function card(i){
    const cc=ccontent(i),a=document.createElement('a');
    a.className='cs';a.href=caseURL(i);a.target='_blank';a.rel='noopener';a.setAttribute('aria-label',cc.aria);
    a.innerHTML='<div class="csi"><div class="csz"><img alt="" loading="lazy" decoding="async" width="596" height="447" src="'+IMG(i)+'"><span class="csa">'+GO+'</span></div></div><p class="csn">'+cc.figure+'</p><p class="csl">'+cc.lab+'</p><p class="csr">Read the Case Study '+arrowSVG(16,PATH_RIGHT,' style="vertical-align:-3px"')+'</p>';
    return a;
  }
  function add(){
    list.slice(shown,shown+PAGE).forEach(i=>grid.appendChild(card(i)));
    shown=Math.min(list.length,shown+PAGE);
    more.hidden=shown>=list.length;
  }
  function build(ch){
    /* clients shown with the services are left out here */
    list=D.map((d,i)=>i).filter(i=>D[i][2]===ch&&!SV.some(s=>s[1]===D[i][0]));
    list.sort((a,b)=>(b>=NEWEST)-(a>=NEWEST));
    /* Amazon has only one other case study, so iFloortape is repeated here */
    if(ch==='A')list=list.concat(IX('digital-marketing-ifloortape'));
    grid.classList.toggle('few',list.length<3);
    grid.innerHTML='';shown=0;add();
  }
  const TABS=Object.keys(CH);
  TABS.forEach((key,n)=>{
    const b=document.createElement('button');b.type='button';b.innerHTML=roll(CH[key]);b.setAttribute('role','tab');b.setAttribute('aria-selected',!n);if(!n)b.className='on';
    b.addEventListener('click',()=>{seg.querySelectorAll('button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-selected',x===b);});move();build(key);toTop();centre(b);});
    seg.appendChild(b);
  });
  /* a pill glides to the chosen tab; the movement itself is a CSS transition */
  const pill=document.createElement('div');pill.className='wpill';seg.prepend(pill);
  function move(snap){
    const b=seg.querySelector('button.on');if(!b)return;
    pill.style.transition=snap===true?'none':'';
    pill.style.left=b.offsetLeft+'px';pill.style.width=b.offsetWidth+'px';
  }
  move(true);addEventListener('resize',()=>move(true));
  if(document.fonts)document.fonts.ready.then(()=>move(true));
  /* when the tabs do not all fit, an arrow over a soft fade shows there are more on that side; tapping it moves along */
  const box=document.createElement('div');box.className='wbox';seg.replaceWith(box);box.appendChild(seg);
  const glide=left=>seg.scrollTo({left,behavior:reduce?'auto':'smooth'});
  function centre(b){glide(b.offsetLeft-(seg.clientWidth-b.offsetWidth)/2);}
  const hints=[[-1,'prev','Show Earlier Tabs'],[1,'next','Show More Tabs']].map(([dir,cls,label])=>{
    const h=document.createElement('button');h.type='button';h.className='whint '+cls;h.setAttribute('aria-label',label);h.hidden=true;
    h.innerHTML=arrowSVG(18);
    h.addEventListener('click',()=>glide(seg.scrollLeft+dir*seg.clientWidth*.6));
    box.appendChild(h);return h;
  });
  function hint(){
    const max=seg.scrollWidth-seg.clientWidth;
    hints[0].hidden=seg.scrollLeft<4;hints[1].hidden=seg.scrollLeft>max-4;
  }
  seg.addEventListener('scroll',hint,{passive:true});addEventListener('resize',hint);
  hint();if(document.fonts)document.fonts.ready.then(hint);

  /* the tab bar sticks just under the navbar; CSS sticky keeps it inside this section */
  const bar=seg.closest('.wtabs'),nav=$('nav');
  const top=()=>(nav?nav.offsetHeight:0)+12;
  const stick=()=>{bar.style.top=top()+'px';};
  stick();addEventListener('resize',stick);
  /* switching tabs from further down brings the new list back to its start */
  function toTop(){
    const y=grid.getBoundingClientRect().top-(top()+bar.offsetHeight+16);
    if(y<0)scrollTo({top:scrollY+y,behavior:'instant'});
  }
  /* same text roll as the "Get Started Now" button, without its arrow */
  more.classList.add('mcta');
  more.innerHTML=roll('Show More');
  more.addEventListener('click',add);
  build(TABS[0]);
})();

/* ================= "Want Similar Results Like These?" people carousel ================= */
/* To add a real person, fill in name and photo (e.g. photo:'img/team/ppc.webp', about 620x860).
   Empty name shows the role; empty photo shows a placeholder. */
(function(){
  /* DUMMY names, profiles and years of experience: replace with each person's real details before the page goes live */
  const TEAM=[
    {name:'Manish',role:'PPC Specialist',exp:6,does:'Google and Meta ads',service:'Pay-Per-Click (PPC)'},
    {name:'Rahul',role:'SEO Specialist',exp:7,does:'Search rankings and leads',service:'Search Engine Optimization (SEO)'},
    {name:'Priya',role:'Social Media Specialist',exp:5,does:'Posts and community',service:'Social Media Marketing (SMM)'},
    {name:'Ankit',role:'Content Specialist',exp:4,does:'Blogs and pages',service:'Content Marketing'},
    {name:'Neha',role:'Email Specialist',exp:5,does:'Campaigns and automation',service:'Email Marketing'},
    {name:'Vikram',role:'CRO Specialist',exp:6,does:'Landing page testing',service:'Conversion Rate Optimization (CRO)'},
    {name:'Arjun',role:'Amazon Specialist',exp:7,does:'Listings and ads',service:'Amazon Marketing'}
  ].map((t,i)=>Object.assign(t,{photo:'img/team/specialist-'+(i+1)}));
  const track=$('tcar'),bar=$('tbar'),prev=$('tprev'),next=$('tnext');
  const person='<svg class="ph" viewBox="0 0 64 89" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="32" cy="36" r="13"/><path d="M5 89c0-20 12-32 27-32s27 12 27 32z"/></svg>';
  const arrow=arrowSVG(20);
  TEAM.forEach(t=>{
    const c=document.createElement('article');c.className='tc';c.tabIndex=0;
    c.innerHTML=(t.photo?'<img loading="lazy" decoding="async" draggable="false" width="620" height="860" alt="'+(t.name||t.role)+'" sizes="(min-width:1101px) 22vw, 330px" srcset="'+t.photo+'-s.webp 480w, '+t.photo+'.webp 620w" src="'+t.photo+'.webp">':person+'<span class="soon">Photo to come</span>')
      /* two separate pieces: a name tag that rests bottom left, and a detail panel shown on hover or focus */
      +'<span class="tag" aria-hidden="true">'+t.name+'</span>'
      +'<div class="tp"><h3>'+t.name+'</h3><p>'+t.role+' · '+t.does+'<br><b>'+t.exp+'+ years of experience</b></p><a class="mcta" href="#start" draggable="false">'+roll('Start Free Trial with '+t.name)+slide(arrow)+'</a></div>';
    /* carry the chosen service into the form */
    c.querySelector('a').addEventListener('click',()=>{const s=$('f-goal');if(s&&t.service)s.value=t.service;});
    track.appendChild(c);
  });
  const end=document.createElement('article');end.className='tc end';
  const diag=arrowSVG(18,'M16.0037 9.41421L7.39712 18.0208L5.98291 16.6066L14.5895 8H7.00373V6H18.0037V17H16.0037V9.41421Z');
  /* 200+ was supplied for this card: confirm the figure before the page goes live */
  end.innerHTML='<img class="art" loading="lazy" decoding="async" draggable="false" width="620" height="860" alt="" src="img/team/talents.webp"><b>200+</b><p>digital marketing experts ready to join your team.</p>'
    +'<a class="mcta" href="https://trials.virtualemployee.com/" draggable="false">'+roll('Browse All Talent')+slide(diag)+'</a>';
  track.appendChild(end);

  const max=()=>track.scrollWidth-track.clientWidth;
  function sync(){
    const m=max(),w=m>0?track.clientWidth/track.scrollWidth:1,p=m>0?track.scrollLeft/m:0;
    bar.style.width=(w*100)+'%';bar.style.left=(p*(1-w)*100)+'%';
    bar.closest('.tnav').hidden=m<=0;
    prev.disabled=track.scrollLeft<2;next.disabled=track.scrollLeft>m-2;
  }
  const step=d=>track.scrollBy({left:d*(track.children[0].offsetWidth+20),behavior:reduce?'auto':'smooth'});
  prev.addEventListener('click',()=>step(-1));next.addEventListener('click',()=>step(1));
  track.addEventListener('scroll',sync,{passive:true});addEventListener('resize',sync);sync();

  /* mouse drag; touch scrolls natively */
  let x0=null,s0=0,moved=false;
  track.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;x0=e.clientX;s0=track.scrollLeft;moved=false;});
  addEventListener('pointermove',e=>{if(x0===null)return;const d=e.clientX-x0;if(Math.abs(d)>5){moved=true;track.classList.add('drag');}if(moved)track.scrollLeft=s0-d;});
  addEventListener('pointerup',()=>{x0=null;track.classList.remove('drag');});
  track.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false;}},true);
})();

/* ================= case study popup ================= */
(function(){
  if(!window.HTMLDialogElement)return;   // very old browsers keep the new-tab link
  const SITE='https://www.virtualemployee.com';
  const pop=document.createElement('dialog');
  pop.className='cspop';pop.setAttribute('aria-labelledby','cspopt');
  pop.innerHTML='<div class="cspop-bar"><p id="cspopt"></p><button type="button" class="cspop-x" aria-label="Close"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="cspop-body"></div>';
  document.body.appendChild(pop);
  const title=pop.querySelector('#cspopt'),body=pop.querySelector('.cspop-body');
  document.addEventListener('click',e=>{
    const a=e.target.closest&&e.target.closest('a.cs,a.s4l');
    if(!a||e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    const d=D.find(x=>a.href.endsWith('/'+x[0]+'/'));
    title.textContent=d?d[1]+' Case Study':'Case Study';
    // the site only lets its own pages frame it (X-Frame-Options: SAMEORIGIN)
    // on this machine, .claude/serve.js relays the page under /__case so it can be framed
    const local=location.hostname==='localhost'||location.hostname==='127.0.0.1';
    if(location.origin===SITE||local){
      const f=document.createElement('iframe');f.src=local?'/__case'+new URL(a.href).pathname:a.href;f.title=title.textContent;
      body.replaceChildren(f);
    }else{
      body.innerHTML='<div class="cspop-msg"><p>This case study can only be shown here when this page is on virtualemployee.com.</p><a class="cspop-go" target="_blank" rel="noopener">Open Case Study</a></div>';
      body.querySelector('a').href=a.href;
    }
    SM.target=SM.cur=scrollY;
    pop.showModal();
  });
  pop.querySelector('.cspop-x').addEventListener('click',()=>pop.close());
  pop.addEventListener('click',e=>{if(e.target===pop)pop.close();});   // backdrop
  pop.addEventListener('close',()=>body.replaceChildren());
})();

/* ================= start ================= */
measure();
if('ResizeObserver' in window)new ResizeObserver(measure).observe(document.body);else addEventListener('resize',measure);
addEventListener('load',measure);
if(document.fonts)document.fonts.ready.then(measure);
})();
