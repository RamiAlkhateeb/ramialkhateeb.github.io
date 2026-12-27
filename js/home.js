// Home page (index.html only): renders the app blocks from RAMI_PROJECTS, the countries and jobs from RAMI_EXPERIENCE and one quote from RAMI_RECOMMENDATIONS,
// and maps old deep links to today's sections. The guide covers come from renderGuides() in site.js.
// window.renderHome() is called by applyLanguage() on every language switch, so it must stay idempotent.
(()=>{
const appsRoot=document.getElementById('apps');if(!appsRoot)return;
const ALIAS={card:'top',info:'top',hello:'top',about:'experience',impact:'experience',skills:'experience',stack:'experience',products:'apps',courses:'apps','management-books':'guides',more:'contact',blog:'contact',videos:'contact',share:'contact'};
// One field from item[language], falling back to item.en, so a half-translated object never shows "undefined".
const pick=(item,k)=>{const o=(item&&item[language])||{};return o[k]!=null?o[k]:(item&&item.en?item.en[k]:undefined)};

function renderApps(){
  appsRoot.innerHTML=(window.RAMI_PROJECTS||[]).filter(p=>p.home).map(p=>{
    const h=p.home,title=pick(p,'title'),[w,hh]=p.shotSize||[591,1280],shot=h.shot&&localized(h.shot);
    const open=p.tryUrl?`<a href="${esc(p.tryUrl)}" target="_blank" rel="noopener">${esc(t('project.open'))}</a>`:esc(t('project.comingSoon'));
    return `<article id="app-${esc(p.slug)}" style="--field:${esc(h.field||'#0A5A51')};--lift:${esc(h.lift||'0')}"><div><h2>${esc(title)}</h2><p>${esc(pick(h,'pitch'))}</p><div class="links">${open}</div></div><div class="phone">${shot?`<img src="${esc(shot)}" alt="${esc(title)} — ${esc(t('product.screenshot'))}" width="${w}" height="${hh}" loading="lazy">`:''}</div></article>`}).join('');
}

function renderJobs(){
  const ol=document.getElementById('jobs');if(!ol||!window.RAMI_EXPERIENCE)return;
  ol.innerHTML=RAMI_EXPERIENCE.map(c=>`<li style="--n:${c.jobs.length}"${c.end?'':' class="now"'}><div><h3>${esc(pick(c,'place'))}</h3><p><bdi>${esc(c.start)} – ${esc(c.end||t('exp.now'))}</bdi></p></div><ul>${c.jobs.map(j=>`<li><b><bdi>${esc(j.company)}</bdi></b><span><bdi dir="ltr">${esc(j.stat)}</bdi> ${esc(localized(j))}</span></li>`).join('')}</ul></li>`).join('');
}

// The quote stays in English in every language.
function renderQuote(){
  const box=document.getElementById('quote'),r=(window.RAMI_RECOMMENDATIONS||[]).find(x=>x.line);if(!box)return;box.hidden=!r;if(!r)return;
  box.innerHTML=`<blockquote>“${esc(r.line)}”</blockquote><figcaption><a href="${esc(r.linkedin)}" target="_blank" rel="noopener">${esc(r.name)}, ${esc(r.role.en.split(' · ')[0])}</a></figcaption>`;
}

function applyHash(){
  const raw=decodeURIComponent(location.hash.slice(1)).toLowerCase();if(!raw)return;
  const id=ALIAS[raw]||raw;const el=document.getElementById(id);if(!el)return;
  if(id!==raw){try{history.replaceState(null,'','#'+id)}catch(e){}}
  el.scrollIntoView();
}
addEventListener('hashchange',applyHash);
// Runs after site.js's DOMContentLoaded handler (which renders the sections), so app-* and guide-* targets exist by now.
document.addEventListener('DOMContentLoaded',()=>{if(location.hash)requestAnimationFrame(applyHash)});

window.renderHome=()=>{renderApps();renderJobs();renderQuote()};
})();
