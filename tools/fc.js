
/* ▼ 구글 Apps Script 웹 앱 URL을 여기에 붙여넣으세요 (가이드 참고) */
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyBiRDwexvKxuwRlPVmtLC34ztboHRl90d2Yo4PJ3OY3koG7-XQVXZIQSawPQySSP02BA/exec';

const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const C = {bg:'#1a1a20',p:'#ecebf3',l:'#2e2e38',a:'#b9a6ff',d:'#7c5cf0',m:'#5d5b6a'};

const ART = {
logo:`<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid meet">
  <defs><pattern id="g1" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="${C.l}" stroke-width=".6"/></pattern></defs>
  <rect width="400" height="250" fill="url(#g1)"/>
  <rect x="110" y="38" width="180" height="174" rx="4" fill="#111115" stroke="${C.l}"/>
  <path d="M158 72h44c38 0 60 22 60 53s-22 53-60 53h-44z" fill="${C.a}"/>
  <path d="M184 98h16c22 0 34 11 34 27s-12 27-34 27h-16z" fill="#111115"/>
  <circle cx="226" cy="125" r="6" fill="${C.d}"/>
  <g stroke="${C.p}" stroke-width="1.2" fill="none"><path d="M202 72c38 0 60 22 60 53" stroke-dasharray="3 3" opacity=".5"/><path d="M202 72h44M262 125v-40" /></g>
  <g fill="#111115" stroke="${C.p}" stroke-width="1.5"><rect x="154" y="68" width="8" height="8"/><rect x="198" y="68" width="8" height="8"/><rect x="258" y="121" width="8" height="8" fill="${C.p}"/><rect x="154" y="174" width="8" height="8"/></g>
  <circle cx="246" cy="72" r="4" fill="${C.p}"/><circle cx="262" cy="85" r="4" fill="${C.p}"/>
  <path d="M300 150l30 44-12 2 7 15-7 3-7-15-9 8z" fill="${C.p}" stroke="#111115" stroke-width="2" stroke-linejoin="round"/>
  <g transform="translate(110 222)"><rect width="22" height="12" rx="3" fill="${C.a}"/><rect x="28" width="22" height="12" rx="3" fill="${C.d}"/><rect x="56" width="22" height="12" rx="3" fill="${C.p}"/><rect x="84" width="22" height="12" rx="3" fill="#111115" stroke="${C.l}"/></g>
</svg>`,
web:`<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid meet">
  <rect x="48" y="34" width="304" height="200" rx="12" fill="#111115" stroke="${C.l}"/>
  <path d="M48 46a12 12 0 0 1 12-12h280a12 12 0 0 1 12 12v12H48z" fill="#202028"/>
  <g fill="${C.m}"><circle cx="64" cy="46" r="4"/><circle cx="78" cy="46" r="4"/><circle cx="92" cy="46" r="4"/></g>
  <rect x="120" y="40" width="160" height="12" rx="6" fill="#111115"/>
  <rect x="66" y="72" width="40" height="8" rx="4" fill="${C.p}"/>
  <g fill="${C.m}"><rect x="230" y="73" width="22" height="6" rx="3"/><rect x="260" y="73" width="22" height="6" rx="3"/><rect x="290" y="73" width="22" height="6" rx="3"/></g>
  <rect x="320" y="70" width="16" height="12" rx="6" fill="${C.a}"/>
  <rect x="66" y="96" width="268" height="72" rx="8" fill="${C.a}"/>
  <rect x="84" y="114" width="120" height="12" rx="3" fill="#111115"/><rect x="84" y="132" width="84" height="8" rx="3" fill="#111115" opacity=".5"/>
  <rect x="84" y="148" width="44" height="10" rx="5" fill="#111115"/>
  <circle cx="290" cy="132" r="22" fill="${C.d}"/><path d="M276 150l28-36" stroke="#111115" stroke-width="3"/>
  <g fill="#202028"><rect x="66" y="180" width="82" height="40" rx="6"/><rect x="159" y="180" width="82" height="40" rx="6"/><rect x="252" y="180" width="82" height="40" rx="6"/></g>
  <path d="M238 150l26 38-10 2 6 13-6 3-6-13-8 7z" fill="${C.p}" stroke="#111115" stroke-width="2" stroke-linejoin="round"/>
</svg>`,
detail:`<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid meet">
  <g opacity=".5"><rect x="44" y="70" width="80" height="150" rx="10" fill="#111115" stroke="${C.l}"/><rect x="54" y="82" width="60" height="44" rx="4" fill="#202028"/><rect x="54" y="134" width="44" height="6" rx="3" fill="${C.m}"/><rect x="54" y="146" width="56" height="6" rx="3" fill="${C.m}"/></g>
  <g opacity=".5"><rect x="276" y="70" width="80" height="150" rx="10" fill="#111115" stroke="${C.l}"/><rect x="286" y="82" width="60" height="60" rx="4" fill="#202028"/><rect x="286" y="150" width="50" height="6" rx="3" fill="${C.m}"/></g>
  <rect x="140" y="18" width="120" height="250" rx="18" fill="#111115" stroke="${C.p}" stroke-width="1.5"/>
  <rect x="182" y="26" width="36" height="6" rx="3" fill="${C.l}"/>
  <rect x="152" y="42" width="96" height="70" rx="6" fill="${C.a}"/>
  <circle cx="200" cy="80" r="18" fill="${C.d}"/><rect x="190" y="58" width="20" height="8" rx="2" fill="${C.d}"/>
  <rect x="152" y="122" width="74" height="9" rx="3" fill="${C.p}"/><rect x="152" y="137" width="96" height="5" rx="2.5" fill="${C.m}"/><rect x="152" y="147" width="80" height="5" rx="2.5" fill="${C.m}"/>
  <g fill="${C.a}">${[0,1,2,3,4].map(i=>`<path transform="translate(${152+i*13} 162)" d="M5 0l1.5 3.4 3.5.4-2.6 2.4.7 3.6L5 8 1.9 9.8l.7-3.6L0 3.8l3.5-.4z"/>`).join('')}</g>
  <rect x="152" y="180" width="45" height="34" rx="4" fill="#202028"/><rect x="203" y="180" width="45" height="34" rx="4" fill="#202028"/>
  <rect x="152" y="224" width="96" height="20" rx="10" fill="${C.p}"/><rect x="180" y="231" width="40" height="6" rx="3" fill="#111115"/>
  <rect x="268" y="40" width="3" height="80" rx="1.5" fill="${C.l}"/><rect x="268" y="52" width="3" height="26" rx="1.5" fill="${C.a}"/>
</svg>`,
youtube:`<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid meet">
  <rect x="40" y="44" width="100" height="128" rx="8" fill="#111115" stroke="${C.l}"/>
  <rect x="54" y="60" width="50" height="7" rx="3" fill="${C.p}"/>
  <g fill="${C.m}"><rect x="54" y="76" width="72" height="5" rx="2.5"/><rect x="54" y="88" width="62" height="5" rx="2.5"/><rect x="54" y="100" width="70" height="5" rx="2.5"/><rect x="54" y="112" width="48" height="5" rx="2.5"/></g>
  <rect x="54" y="128" width="72" height="5" rx="2.5" fill="${C.a}"/><rect x="54" y="140" width="56" height="5" rx="2.5" fill="${C.a}"/>
  <path d="M140 100c30 0 30-20 58-20" stroke="${C.a}" stroke-width="1.5" fill="none" stroke-dasharray="4 4"/>
  <g transform="translate(150 70)"><path d="M10 0c.6 5.4 4.6 9.4 10 10-5.4.6-9.4 4.6-10 10-.6-5.4-4.6-9.4-10-10C5.4 9.4 9.4 5.4 10 0z" fill="${C.a}"/></g>
  <rect x="198" y="40" width="166" height="104" rx="10" fill="${C.a}"/>
  <circle cx="281" cy="92" r="24" fill="#111115"/><path d="M274 80l20 12-20 12z" fill="${C.a}"/>
  <rect x="198" y="158" width="166" height="56" rx="8" fill="#111115" stroke="${C.l}"/>
  <g><rect x="208" y="168" width="40" height="14" rx="3" fill="${C.d}"/><rect x="252" y="168" width="58" height="14" rx="3" fill="${C.d}"/><rect x="314" y="168" width="40" height="14" rx="3" fill="${C.d}"/>
  <rect x="208" y="188" width="70" height="14" rx="3" fill="${C.p}" opacity=".85"/><rect x="282" y="188" width="72" height="14" rx="3" fill="${C.p}" opacity=".85"/></g>
  <rect x="276" y="162" width="2" height="46" fill="#ff6b7a"/><path d="M272 158h10l-5 6z" fill="#ff6b7a"/>
  <g transform="translate(56 192)" fill="none" stroke="${C.p}" stroke-width="2"><circle cx="16" cy="16" r="6"/><path d="M16 4v4M16 24v4M4 16h4M24 16h4M7.5 7.5l2.8 2.8M21.7 21.7l2.8 2.8M7.5 24.5l2.8-2.8M21.7 10.3l2.8-2.8"/></g>
  <g transform="translate(96 200)" fill="none" stroke="${C.m}" stroke-width="2"><circle cx="10" cy="10" r="4"/><path d="M10 2v3M10 15v3M2 10h3M15 10h3"/></g>
</svg>`
};

/* ▼ 카드 이미지: img에 이미지 주소(또는 파일명)를 넣으면 그 이미지로 바뀝니다. 비워두면 기본 일러스트 */
const CLASSES = [
  {id:'logo', img:'img/fc-2.webp',  cat:'로고디자인',   title:'AI시대, 로고디자이너로 수익 만드는 방법', desc:'AI로 딸깍 만든 로고가 아니라, 고객에게 서비스할 수 있는 수준의 로고를 만드는 법.', tags:['11.29 (일) 저녁 9시','Zoom']},
  {id:'web', img:'img/fc-3.webp',   cat:'홈페이지 제작', title:'맡기고 싶어지는 홈페이지 만들기',          desc:'기획·디자인·제작까지, 병원·법무법인 홈페이지를 만들어 온 실무 흐름을 그대로.', tags:['일정 오픈 예정','Zoom']},
  {id:'detail', img:'img/fc-4.webp',cat:'상세페이지',   title:'끝까지 스크롤하게 만드는 상세페이지',       desc:'구매를 결정하게 만드는 구성과 디자인 포인트를 사례로 짚어봅니다.',            tags:['일정 오픈 예정','Zoom']},
  {id:'youtube', img:'img/fc-5.webp',cat:'유튜브 자동화',title:'Claude로 유튜브 기획·대본·편집 자동화',    desc:'채널을 처음 만드는 분도 AI로 기획부터 대본, 편집까지 한 번에 굴리는 방법.',     tags:['일정 오픈 예정','Zoom']}
];
const SOURCES = ['블로그','인스타그램','유튜브','스레드','황금지식카페','오픈카톡방','지인추천','기타'];

const $ = s => R.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

$('#grid').innerHTML = CLASSES.map((c,i)=>`
  <article class="card">
    <div class="art">${c.img ? `<img src="${esc(c.img)}" alt="${esc(c.cat)}" loading="lazy">` : ART[c.id]}</div>
    <div class="body">
      <h3>${esc(c.cat)}</h3>
      <button class="wait" type="button" data-open="${c.id}">특강 대기하기 ${ARROW}</button>
    </div>
  </article>`).join('');

$('#src').innerHTML = SOURCES.map((s,i)=>`<input type="radio" name="source" id="s${i}" value="${esc(s)}"><label for="s${i}">${esc(s)}</label>`).join('');

const md = $('#md'), fm = $('#fm'), sheet = md.querySelector('.sheet');
let lastFocus = null;

function openModal(id){
  const c = CLASSES.find(x=>x.id===id); if(!c) return;
  lastFocus = R.activeElement || document.activeElement;
  $('#course').value = c.id;
  $('#mCat').textContent = c.cat + ' 무료특강 · 대기신청';
  $('#mTitle').textContent = c.title;
  md.classList.remove('ok');
  fm.querySelectorAll('.err').forEach(e=>e.classList.remove('err'));
  md.hidden = false; md.classList.add('open');
  document.body.style.overflow = 'hidden';
  sheet.scrollTop = 0;
  setTimeout(()=>{ if(matchMedia('(min-width:641px)').matches) $('#iName').focus(); else md.querySelector('.x').focus(); }, 60);
}
function closeModal(){
  md.classList.remove('open'); md.hidden = true;
  document.body.style.overflow = '';
  if(md.classList.contains('ok')){ fm.reset(); $('#etc').style.display='none'; }
  lastFocus && lastFocus.focus();
}
R.addEventListener('click', e=>{
  const o = e.target.closest('[data-open]'); if(o){ openModal(o.dataset.open); return; }
  if(e.target.closest('[data-close]')) closeModal();
});
document.addEventListener('keydown', e=>{
  if(!md.classList.contains('open')) return;
  if(e.key==='Escape') closeModal();
  if(e.key==='Tab'){
    const f=[...sheet.querySelectorAll('a[href],button,input:not([type=hidden]):not([tabindex="-1"]),summary')].filter(el=>el.offsetParent!==null);
    if(!f.length) return;
    if(e.shiftKey && R.activeElement===f[0]){ e.preventDefault(); f[f.length-1].focus(); }
    else if(!e.shiftKey && R.activeElement===f[f.length-1]){ e.preventDefault(); f[0].focus(); }
  }
});

/* 연락처 자동 하이픈 */
$('#iPhone').addEventListener('input', e=>{
  const d = e.target.value.replace(/\D/g,'').slice(0,11);
  e.target.value = d.length<4 ? d : d.length<8 ? d.slice(0,3)+'-'+d.slice(3) : d.slice(0,3)+'-'+d.slice(3,d.length-4)+'-'+d.slice(-4);
});
fm.addEventListener('change', e=>{
  if(e.target.name==='source'){ const on = e.target.value==='기타'; $('#etc').style.display = on?'block':'none'; if(on) $('#etc').focus(); }
  const f = e.target.closest('[data-f]'); f && f.classList.remove('err');
});
fm.addEventListener('input', e=>{ const f=e.target.closest('[data-f]'); f && f.classList.remove('err'); });

function validate(){
  const v = Object.fromEntries(new FormData(fm));
  const bad = [];
  if(!(v.name||'').trim()) bad.push('name');
  if(!/^01[016789]-?\d{3,4}-?\d{4}$/.test(v.phone||'')) bad.push('phone');
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((v.email||'').trim())) bad.push('email');
  if(!v.source) bad.push('source');
  if(!v.copyright) bad.push('copy');
  if(!v.privacy) bad.push('privacy');
  bad.forEach(k=>fm.querySelector(`[data-f="${k}"]`).classList.add('err'));
  if(bad.length){ const el = fm.querySelector(`[data-f="${bad[0]}"]`); el.scrollIntoView({block:'center',behavior:'smooth'}); const i=el.querySelector('input:not([type=radio])'); i && i.type!=='checkbox' && i.focus({preventScroll:true}); }
  return bad.length ? null : v;
}
function toast(msg){ const t=$('#toast'); t.textContent=msg; t.classList.add('on'); setTimeout(()=>t.classList.remove('on'),3200); }

fm.addEventListener('submit', async e=>{
  e.preventDefault();
  const v = validate(); if(!v) return;
  if(v.website) return;                          // 스팸봇 차단
  const c = CLASSES.find(x=>x.id===v.course);
  const data = new URLSearchParams({
    course: v.course, courseName: c ? c.cat : '',
    name: v.name.trim(), phone: v.phone, email: v.email.trim(),
    source: v.source==='기타' && (v.sourceEtc||'').trim() ? '기타: '+v.sourceEtc.trim() : v.source,
    copyright: v.copyright, privacy: v.privacy, page: location.href
  });
  const sb = $('#sb'); sb.disabled = true; $('#sbt').textContent = '신청하는 중…';
  try{
    if(SCRIPT_URL){
      await fetch(SCRIPT_URL, {method:'POST', mode:'no-cors', body:data});
    } else {
      await new Promise(r=>setTimeout(r,700));
      console.warn('SCRIPT_URL이 비어 있어 미리보기 모드로 동작합니다. 데이터는 저장되지 않았습니다.', Object.fromEntries(data));
    }
    md.classList.add('ok'); sheet.scrollTop = 0;
  }catch(err){
    toast('네트워크 오류로 신청되지 않았어요. 잠시 후 다시 시도해 주세요.');
  }finally{
    sb.disabled = false; $('#sbt').textContent = '대기 신청 완료하기';
  }
});

const W=R.querySelector('img.src').src;R.querySelectorAll('[data-witch]').forEach(i=>i.src=W);
