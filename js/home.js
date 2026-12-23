// Home page (index.html only): renders the app sections from RAMI_PROJECTS, the job list from RAMI_EXPERIENCE, recommendations from RAMI_RECOMMENDATIONS
// and the guide sections from RAMI_GUIDES; runs the Germany clock; maps the old work-card deep links to sections.
// window.renderHome() is called by applyLanguage() on every language switch, so it must stay idempotent.
(()=>{
const appsRoot=document.getElementById('app-sections');if(!appsRoot)return;
const ALIAS={card:'top',impact:'about',stack:'skills',info:'hello',share:'contact',products:'apps',courses:'apps',videos:'more'};
const still=matchMedia('(prefers-reduced-motion:reduce)');
// One field from item[language], falling back to item.en, so a half-translated object never shows "undefined".
const pick=(item,k)=>{const o=(item&&item[language])||{};return o[k]!=null?o[k]:(item&&item.en?item.en[k]:undefined)};
const num=i=>String(i+1).padStart(2,'0');
const check='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>';

function appMedia(p,title){
  if(p.video)return `<div class="win bob"><div class="win-bar" aria-hidden="true"><span></span><span></span><span></span><b>${esc(p.slug)}</b></div><video src="${esc(p.video)}" poster="${esc(p.poster||'')}" muted loop playsinline preload="metadata"${still.matches?' controls':' autoplay'} aria-label="${esc(title)} — ${esc(t('apps.video'))}"></video></div>`;
  const shots=p.screenshots||[];const [w,h]=p.shotSize||[591,1280];const size=`width="${w}" height="${h}"`;const shape=`style="--shot:${w}/${h}"`;
  const back=shots[1]?`<div class="mock-back px" ${shape} aria-hidden="true"><div><img src="${esc(shots[1])}" alt="" ${size} loading="lazy"></div></div>`:'';
  const screen=shots[0]?`<img src="${esc(shots[0])}" alt="${esc(title)} — ${esc(t('product.screenshot'))}" ${size} loading="lazy">`:`<div class="mock-empty"><img src="${esc(p.logo)}" alt="" width="80" height="80" loading="lazy"><span>${esc(title)}</span></div>`;
  return `${back}<div class="mock bob" ${shape}><div>${screen}</div></div>`;
}

function renderApps(){
  const list=window.RAMI_PROJECTS||[];
  appsRoot.innerHTML=list.map((p,i)=>{
    const h=p.home||{};const title=localized(p).title||p.en.title;const blurb=pick(h,'blurb')||localized(p).short||'';const feats=pick(h,'features')||[];
    const open=p.tryUrl?`<a class="btn btn-ink" href="${esc(p.tryUrl)}" target="_blank" rel="noopener">${esc(t('project.open'))}</a>`:`<span class="status-chip mono">${esc(t('apps.private'))}</span>`;
    const study=`<a class="btn btn-outline" href="product.html?slug=${encodeURIComponent(p.slug)}">${esc(t('product.caseStudy'))}</a>`;
    return `<section id="app-${esc(p.slug)}" class="panel feature${i%2?' is-flip':''}" style="--ink:${esc(h.ink||'#5EEAD4')}" aria-labelledby="app-${esc(p.slug)}-t"><span class="wm" aria-hidden="true">${num(i)}</span><div class="feature-row"><div class="feature-copy rv"><div class="feature-head"><img class="feature-icon bob" src="${esc(p.logo)}" alt="" width="72" height="72" loading="lazy"><span class="ink-chip mono">${num(i)} / ${esc(t('purpose.'+(p.purpose||'creators')))}</span></div><h3 class="feature-name" id="app-${esc(p.slug)}-t">${esc(title)}</h3><p class="feature-pitch">${esc(pick(h,'pitch')||'')}</p><p class="feature-text">${esc(blurb)}</p><ul class="ticks">${feats.map(f=>`<li><span class="tick">${check}</span>${esc(f)}</li>`).join('')}</ul><div class="feature-actions">${open}${study}</div></div><div class="feature-media rv${p.video?' is-wide':''}"><div class="glow" aria-hidden="true"></div>${appMedia(p,title)}</div></div></section>`}).join('');
}

function renderJobs(){
  const ol=document.getElementById('jobs');if(!ol||!window.RAMI_EXPERIENCE)return;
  ol.innerHTML=RAMI_EXPERIENCE.map(j=>{const years=`${j.start} – ${j.end||t('exp.now')}`;return `<li class="job rv" style="--ink:${esc(j.ink)}"><span class="job-ini mono" aria-hidden="true">${esc(j.ini)}</span><div class="job-body"><h3 class="job-co">${esc(j.company)}</h3><span class="job-where">${esc(pick(j,'place'))} · ${esc(pick(j,'role'))}</span><span class="job-years mono">${esc(years)}</span><p class="job-result">${esc(pick(j,'result'))}</p></div></li>`}).join('');
}

function renderGuides(){
  const root=document.getElementById('guide-sections');if(!root||!window.RAMI_GUIDES)return;
  root.innerHTML=RAMI_GUIDES.map((g,i)=>{
    const meta=pick(g,'meta')||[];const chapters=pick(g,'chapters')||[];
    const actions=g.pdf?`<a class="btn btn-ink" href="${esc(g.pdf)}" download>${esc(t('guides.pdf'))}</a><a class="btn btn-outline" href="guides.html">${esc(t('guides.all'))}</a>`:`<span class="status-chip mono">${esc(t('project.comingSoon'))}</span>`;
    return `<section id="${esc(g.id)}" class="panel feature guide${i%2?'':' is-flip'}" style="--ink:${esc(g.ink)}" aria-labelledby="${esc(g.id)}-t"><span class="wm" aria-hidden="true">G${i+1}</span><div class="feature-row"><div class="feature-copy rv"><div class="feature-head"><span class="ink-chip mono">G${i+1} / ${esc(pick(g,'tag'))}</span>${meta.map(m=>`<span class="meta-chip mono">${esc(m)}</span>`).join('')}</div><h3 class="feature-name guide-title" id="${esc(g.id)}-t" lang="ar" dir="rtl">${esc(g.title)}</h3><p class="feature-pitch">${esc(pick(g,'sub'))}</p><p class="feature-text">${esc(pick(g,'text'))}</p><ol class="ticks">${chapters.map((c,k)=>`<li><span class="tick mono">${num(k)}</span>${esc(c)}</li>`).join('')}</ol><div class="feature-actions">${actions}</div></div><div class="feature-media book-wrap rv"><div class="glow" aria-hidden="true"></div><div class="bob"><div class="book" aria-hidden="true"><div class="cover"><svg class="cover-art" viewBox="0 0 100 100"><g fill="none" stroke="currentColor" stroke-width=".5"><rect x="22" y="22" width="56" height="56"/><rect x="22" y="22" width="56" height="56" transform="rotate(45 50 50)"/><circle cx="50" cy="50" r="14"/><circle cx="50" cy="50" r="44"/></g></svg><div class="cover-pad"><span class="cover-series">${esc(g.series)}</span><div class="cover-title" lang="ar" dir="rtl"><b>${esc(g.title)}</b><span>${esc(g.coverSub)}</span></div><div class="cover-foot"><span class="cover-series">${esc(g.pdf?meta[0]||'':t('project.comingSoon'))}</span><span lang="ar">رامي الخطيب</span></div></div></div></div></div></div></div></section>`}).join('');
}

// Recommendations strip under the job list; quotes are clamped with a "Read more" toggle.
function renderReco(){
  const box=document.getElementById('reco'),grid=document.getElementById('reco-grid');if(!box||!grid)return;
  const list=window.RAMI_RECOMMENDATIONS||[];box.hidden=!list.length;
  grid.innerHTML=list.map((r,i)=>{const q=r.quote[language];const quote=q||r.quote.en;const role=(r.role&&(r.role[language]||r.role.en))||'';const fallback=q?'':(language==='en'?'':' lang="en" dir="ltr"');
    return `<figure class="reco-card hl"><blockquote id="reco-q${i}"${fallback}>${esc(quote)}</blockquote><button type="button" class="reco-more mono" aria-expanded="false" aria-controls="reco-q${i}">${esc(t('reco.more'))}</button><figcaption><b>${esc(r.name)}</b><span${r.role&&r.role[language]?'':fallback}>${esc(role)}</span>${r.linkedin?`<a href="${esc(r.linkedin)}" target="_blank" rel="noopener">${esc(t('reco.linkedin'))}</a>`:''}</figcaption></figure>`}).join('');
}
document.addEventListener('click',e=>{const b=e.target.closest('.reco-more');if(!b)return;const card=b.closest('.reco-card');const open=card.classList.toggle('is-open');b.setAttribute('aria-expanded',String(open));b.textContent=t(open?'reco.less':'reco.more')});

// Reem Kufi and Aref Ruqaa only decorate a few Arabic words outside Arabic mode (watermark, signature, route, book covers),
// so load just those characters; the full fonts load once someone switches to Arabic.
const AR_FONTS='https://fonts.googleapis.com/css2?family=Reem+Kufi:wght@500;700&family=Aref+Ruqaa:wght@700&display=swap';
let arFull=false,arSubset='';
function loadArabicFonts(){
  const add=href=>{const l=document.createElement('link');l.rel='stylesheet';l.href=href;document.head.appendChild(l)};
  if(language==='ar'){if(!arFull){arFull=true;add(AR_FONTS)}return}
  if(arFull)return;
  const chars=[...new Set([...document.querySelectorAll('.hero-wm,.sign-ar,.stop-ar,.cover-title b')].map(e=>e.textContent).join('').replace(/\s/g,''))].sort().join('');
  if(chars&&chars!==arSubset){arSubset=chars;add(AR_FONTS+'&text='+encodeURIComponent(chars))}
}

// Germany clock: local time in Europe/Berlin and what Rami is probably doing.
const clockFmt=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Berlin',hour:'2-digit',minute:'2-digit',weekday:'short',hourCycle:'h23'});
function tick(){
  const time=document.getElementById('clock-time'),status=document.getElementById('clock-status');if(!time||!status)return;
  const parts=clockFmt.formatToParts(new Date());const part=k=>(parts.find(x=>x.type===k)||{}).value||'';
  const hh=parseInt(part('hour'),10);const weekend=part('weekday')==='Sat'||part('weekday')==='Sun';
  const state=hh>=23||hh<7?'sleep':weekend?'weekend':hh>=9&&hh<17?'work':hh>=17?'evening':'morning';
  time.textContent=part('hour')+':'+part('minute');status.textContent=t('clock.'+state);status.closest('.clock').dataset.state=state;
}
setInterval(tick,30000);

// Old work-card deep links (#impact, #stack, #info, #share, #products) land on the matching section.
function applyHash(){
  const raw=decodeURIComponent(location.hash.slice(1)).toLowerCase();if(!raw)return;
  const id=ALIAS[raw]||raw;const el=document.getElementById(id);if(!el)return;
  if(id!==raw){try{history.replaceState(null,'','#'+id)}catch(e){}}
  el.scrollIntoView();
}
addEventListener('hashchange',applyHash);
// Runs after site.js's DOMContentLoaded handler (which renders the sections), so app-* and guide-* targets exist by now.
document.addEventListener('DOMContentLoaded',()=>{if(location.hash)requestAnimationFrame(applyHash)});

window.renderHome=()=>{renderApps();renderJobs();renderReco();renderGuides();loadArabicFonts();tick()};
})();
