/* ---------- Iconos (SVG inline, trazo limpio) ---------- */
const I = {
  info:'<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.2" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="8" r="1.15" fill="currentColor"/><path d="M12 11v6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  back:'<svg viewBox="0 0 24 24" fill="none"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  chevron:'<svg viewBox="0 0 24 24" fill="none"><path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  chevdown:'<svg viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  people:'<svg viewBox="0 0 24 24" fill="none"><circle cx="9" cy="8" r="3.3" stroke="currentColor" stroke-width="1.7"/><path d="M3.5 19.5c0-3 2.5-5 5.5-5s5.5 2 5.5 5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M16 6.2c1.6.3 2.8 1.7 2.8 3.4 0 1-.4 1.9-1.1 2.5M17 14.8c2.2.4 3.8 2.3 3.8 4.7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  slider:'<svg viewBox="0 0 24 24" fill="none"><path d="M4 8h9M17 8h3M4 16h3M11 16h9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="15" cy="8" r="2.3" stroke="currentColor" stroke-width="1.8"/><circle cx="9" cy="16" r="2.3" stroke="currentColor" stroke-width="1.8"/></svg>',
  book:'<svg viewBox="0 0 24 24" fill="none"><path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v15H5.5c-.8 0-1.5.4-1.5 1.2V5.5z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M20 5.5c0-.8-.7-1.5-1.5-1.5H13v15h5.5c.8 0 1.5.4 1.5 1.2V5.5z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  eye:'<svg viewBox="0 0 24 24" fill="none"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="2.6" stroke="currentColor" stroke-width="1.7"/></svg>',
  scalpel:'<svg viewBox="0 0 24 24" fill="none"><path d="M4 20l8.5-8.5M14 10l5-5c1-1 1-2.5 0-2.5s-7 4-9 6l4 1.5z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="5" cy="19" r="1.6" fill="currentColor"/></svg>',
  rays:'<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3.2" stroke="currentColor" stroke-width="1.7"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  pill:'<svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="8.5" width="17" height="7" rx="3.5" stroke="currentColor" stroke-width="1.7"/><path d="M12 8.7v6.6" stroke="currentColor" stroke-width="1.7"/></svg>',
  molecule:'<svg viewBox="0 0 24 24" fill="none"><circle cx="6" cy="7" r="2.2" stroke="currentColor" stroke-width="1.6"/><circle cx="18" cy="8" r="2.2" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="17" r="2.2" stroke="currentColor" stroke-width="1.6"/><path d="M7.6 8.6l3 6.8M16.6 9.6l-3.2 5.6M8 7.4l8 .4" stroke="currentColor" stroke-width="1.6"/></svg>',
  lab:'<svg viewBox="0 0 24 24" fill="none"><path d="M9 3v6L4.5 17c-.7 1.3.2 3 1.8 3h11.4c1.6 0 2.5-1.7 1.8-3L15 9V3" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M8 3h8M7.5 14h9" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  scan:'<svg viewBox="0 0 24 24" fill="none"><path d="M4 8V6a2 2 0 012-2h2M16 4h2a2 2 0 012 2v2M20 16v2a2 2 0 01-2 2h-2M8 20H6a2 2 0 01-2-2v-2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.7"/></svg>',
  calendar:'<svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="5" width="17" height="16" rx="2.5" stroke="currentColor" stroke-width="1.7"/><path d="M3.5 9.5h17M8 3v3.5M16 3v3.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  staging:'<svg viewBox="0 0 24 24" fill="none"><path d="M5 19V9M12 19V5M19 19v-7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>'
};

/* ---------- Escala de riesgo ---------- */
const TIERS = [
  { key:'bajo',   label:'Bajo riesgo',   short:'Bajo',   var:'--r-bajo',   idx:0 },
  { key:'interm', label:'Riesgo intermedio', short:'Intermedio', var:'--r-interm', idx:1 },
  { key:'alto',   label:'Alto riesgo',   short:'Alto',   var:'--r-alto',   idx:2 },
  { key:'meta',   label:'Enfermedad metastásica', short:'Metastásico', var:'--r-meta', idx:3 }
];
const cssVar = (v)=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();

/* Estadios cT con rango para el umbral ≥T2c */
const CT = [
  {v:'cT1c', rank:1}, {v:'cT2a', rank:2}, {v:'cT2b', rank:3},
  {v:'cT2c', rank:4}, {v:'cT3a', rank:5}, {v:'cT3b', rank:6}, {v:'cT4', rank:7}
];
const ctRank = (s)=>(CT.find(c=>c.v===s)||{rank:1}).rank;

const ISUP = [
  {g:1, gleason:'3+3 (6)'},
  {g:2, gleason:'3+4 (7)'},
  {g:3, gleason:'4+3 (7)'},
  {g:4, gleason:'4+4 · 3+5 · 5+3 (8)'},
  {g:5, gleason:'4+5 · 5+4 · 5+5 (9–10)'}
];
const gleasonOf = (g)=>(ISUP.find(i=>i.g===g)||{}).gleason||'';

/* Motor de estratificación: esquema clásico tipo D'Amico (3 niveles)
   + estado metastásico si M1. Ilustrativo. */
function stratify({psa, isup, cT, m}){
  if(m==='M1'){
    return tierResult('meta', ['Enfermedad a distancia (M1)']);
  }
  const reasons=[];
  const highPSA = psa>20, highG = isup>=4, highT = ctRank(cT)>=4;
  if(highPSA) reasons.push('PSA &gt; 20 ng/mL');
  if(highG)   reasons.push('ISUP 4–5 (Gleason 8–10)');
  if(highT)   reasons.push('Estadio ≥ cT2c');
  if(highPSA||highG||highT) return tierResult('alto', reasons);

  if(psa<10 && isup<=1 && ctRank(cT)<=2){
    return tierResult('bajo', ['PSA &lt; 10 ng/mL', 'ISUP 1 (Gleason 6)', 'Estadio cT1–cT2a']);
  }
  const r=[];
  if(psa>=10) r.push('PSA 10–20 ng/mL');
  if(isup===2||isup===3) r.push('ISUP 2–3 (Gleason 7)');
  if(ctRank(cT)===3) r.push('Estadio cT2b');
  if(!r.length) r.push('Combinación de factores intermedios');
  return tierResult('interm', r);
}
function tierResult(key, reasons){
  const t = TIERS.find(x=>x.key===key);
  return { ...t, color:cssVar(t.var), reasons };
}

/* Tratamientos sugeridos por nivel (ilustrativo) */
const RECS = {
  bajo:   ['va'],
  interm: ['rt','cir'],
  alto:   ['rt','adt','cir'],
  meta:   ['adt','sis']
};

const TX = [
  { id:'va', name:'Vigilancia activa', tag:'Monitorización sin tratamiento inmediato', icon:'eye', color:'#34c759',
    body:'Seguimiento estructurado con PSA seriado, resonancia y biopsias de control, reservando el tratamiento radical para signos de progresión. Orientado a enfermedad de bajo riesgo y baja carga tumoral.',
    consid:['Requiere adherencia al protocolo de seguimiento','Conversación sobre preferencias y expectativas del paciente','Reclasificación si cambia ISUP, PSA o hallazgos de imagen'] },
  { id:'cir', name:'Prostatectomía radical', tag:'Tratamiento quirúrgico con intención curativa', icon:'scalpel', color:'#0a84ff',
    body:'Extirpación de la próstata y vesículas seminales, con linfadenectomía pélvica según el riesgo. Permite estadificación patológica y, en casos seleccionados, preservación neurovascular.',
    consid:['Valorar continencia y función eréctil posterior','Linfadenectomía ampliada en riesgo intermedio-alto/alto','Posible tratamiento adyuvante según patología'] },
  { id:'rt', name:'Radioterapia', tag:'RT externa y/o braquiterapia', icon:'rays', color:'#0e9aa7',
    body:'Tratamiento con intención curativa mediante radioterapia externa, con esquemas de fraccionamiento variables y posibilidad de sobreimpresión con braquiterapia. Frecuentemente combinada con privación androgénica según el riesgo.',
    consid:['Duración de ADT asociada según nivel de riesgo','Toxicidad urinaria, intestinal y sexual a vigilar','Planificación con imagen y control de órganos de riesgo'] },
  { id:'adt', name:'Privación androgénica (ADT)', tag:'Supresión hormonal', icon:'pill', color:'#ff9f0a',
    body:'Reducción de los niveles de testosterona como base del tratamiento en enfermedad de alto riesgo, localmente avanzada o metastásica. La duración y la combinación dependen del escenario clínico.',
    consid:['Vigilancia metabólica, ósea y cardiovascular','Duración corta vs. prolongada según contexto','Base sobre la que se añade intensificación en avanzada'] },
  { id:'sis', name:'Terapia sistémica avanzada', tag:'Intensificación en enfermedad avanzada', icon:'molecule', color:'#ff6b35',
    body:'En enfermedad metastásica o de alto volumen, intensificación del tratamiento sobre la ADT con inhibidores de la vía del receptor de andrógenos (ARPI) y/o quimioterapia, según carga de enfermedad y perfil del paciente.',
    consid:['Decisión guiada por volumen y momento de la enfermedad','Perfil de toxicidad e interacciones','Reevaluación periódica de respuesta (PSA e imagen)'] }
];
const txById = (id)=>TX.find(t=>t.id===id);

/* ---------- Pacientes ficticios (demostración) ---------- */
const AV = ['linear-gradient(135deg,#5ac8fa,#0a84ff)','linear-gradient(135deg,#30d0c6,#0e9aa7)',
            'linear-gradient(135deg,#b18cf0,#7a5cf0)','linear-gradient(135deg,#ffb37a,#ff8a4c)'];

let PATIENTS = [
  { id:'p1', name:'Miguel Á. Torres', age:64, initials:'MT', av:AV[0],
    psa:6.2, isup:1, cT:'cT1c', m:'M0', pirads:'PI-RADS 3',
    imaging:'RM multiparamétrica: lesión PI-RADS 3 en zona periférica. Sin signos de extensión extracapsular.',
    tnm:'cT1c N0 M0', plan:'va', nextVisit:'PSA + visita · 5 meses',
    series:[{t:'-18m',v:5.4},{t:'-12m',v:5.8},{t:'-6m',v:6.0},{t:'Hoy',v:6.2}],
    tox:[], status:'monitor' },

  { id:'p2', name:'José L. Romero', age:71, initials:'JR', av:AV[1],
    psa:14.0, isup:3, cT:'cT2b', m:'M0', pirads:'PI-RADS 4',
    imaging:'RM: lesión PI-RADS 4, sin extensión extraprostática clara. Estudio de extensión sin afectación a distancia.',
    tnm:'cT2b N0 M0', plan:'rt', nextVisit:'PSA de control · 3 meses',
    series:[{t:'Basal',v:14.0},{t:'+3m',v:3.1},{t:'+6m',v:0.9},{t:'+12m',v:0.5},{t:'Hoy',v:0.4}],
    tox:['Urinaria leve'], status:'respuesta' },

  { id:'p3', name:'Antonio Ferrer', age:68, initials:'AF', av:AV[2],
    psa:28.0, isup:4, cT:'cT3a', m:'M0', pirads:'PI-RADS 5',
    imaging:'RM: extensión extracapsular (cT3a). PSMA-PET sin enfermedad ganglionar ni a distancia.',
    tnm:'cT3a N0 M0', plan:'rt', nextVisit:'Valoración multidisciplinar · 2 semanas',
    series:[{t:'Basal',v:28.0},{t:'+3m',v:6.2},{t:'+6m',v:1.4},{t:'Hoy',v:0.8}],
    tox:['Sofocos','Fatiga'], status:'respuesta' },

  { id:'p4', name:'Francisco Núñez', age:76, initials:'FN', av:AV[3],
    psa:96.0, isup:5, cT:'cT3b', m:'M1', pirads:'—',
    imaging:'PSMA-PET / gammagrafía: enfermedad ósea multifocal (M1). Próstata con extensión a vesículas seminales.',
    tnm:'cT3b N1 M1', plan:'sis', nextVisit:'PSA + imagen · 6 semanas',
    series:[{t:'Basal',v:96},{t:'+2m',v:22},{t:'+4m',v:4.8},{t:'+8m',v:6.5},{t:'Hoy',v:11.2}],
    tox:['Sofocos','Astenia'], status:'sospecha' },
];

/* ---------- Gráfico PSA (SVG generado) ---------- */
function psaChart(series, opts={}){
  const W=320, H=158, pl=34, pr=12, pt=14, pb=26;
  const iw=W-pl-pr, ih=H-pt-pb;
  const vals=series.map(s=>s.v);
  const maxV=Math.max(...vals, 1);
  const top=maxV*1.18;
  const x=(i)=> pl + (series.length<=1?0: i*(iw/(series.length-1)));
  const y=(v)=> pt + ih - (v/top)*ih;

  // líneas de cuadrícula Y
  let grid='', labels='';
  const ticks=3;
  for(let i=0;i<=ticks;i++){
    const gv=top*(i/ticks), gy=y(gv);
    grid+=`<line x1="${pl}" y1="${gy.toFixed(1)}" x2="${W-pr}" y2="${gy.toFixed(1)}" stroke="rgba(90,100,120,0.12)" stroke-width="1"/>`;
    labels+=`<text x="${pl-6}" y="${(gy+3).toFixed(1)}" text-anchor="end" font-size="9" fill="#8a93a3" font-family="${FF}">${gv>=10?gv.toFixed(0):gv.toFixed(1)}</text>`;
  }
  // umbral recurrencia (nadir + 2), sólo si hay tratamiento (no vigilancia)
  let thr='';
  const nadir=Math.min(...vals);
  if(opts.threshold && nadir+2 < top){
    const ty=y(nadir+2);
    thr=`<line x1="${pl}" y1="${ty.toFixed(1)}" x2="${W-pr}" y2="${ty.toFixed(1)}" stroke="${cssVar('--r-alto')}" stroke-width="1.4" stroke-dasharray="3 4" opacity="0.8"/>`;
  }
  // área + línea
  let line='', area='';
  series.forEach((s,i)=>{ const px=x(i).toFixed(1), py=y(s.v).toFixed(1);
    line += (i===0?`M${px},${py}`:` L${px},${py}`);
  });
  area = line + ` L${x(series.length-1).toFixed(1)},${(pt+ih).toFixed(1)} L${x(0).toFixed(1)},${(pt+ih).toFixed(1)} Z`;
  // puntos + etiquetas X
  let dots='', xlab='';
  series.forEach((s,i)=>{ const px=x(i), py=y(s.v);
    const last=i===series.length-1;
    dots+=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${last?4.2:3}" fill="${last?cssVar('--teal'):'#fff'}" stroke="${cssVar('--teal')}" stroke-width="1.8"/>`;
    if(last) dots+=`<text x="${px.toFixed(1)}" y="${(py-9).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${cssVar('--teal')}" font-family="${FF}">${s.v}</text>`;
    xlab+=`<text x="${px.toFixed(1)}" y="${H-8}" text-anchor="middle" font-size="9" fill="#8a93a3" font-family="${FF}">${s.t}</text>`;
  });

  return `<div class="chartwrap"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Evolución de PSA">
    <defs><linearGradient id="psaArea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${cssVar('--teal')}" stop-opacity="0.28"/>
      <stop offset="1" stop-color="${cssVar('--teal')}" stop-opacity="0.02"/>
    </linearGradient></defs>
    ${grid}${thr}
    <path d="${area}" fill="url(#psaArea)"/>
    <path d="${line}" fill="none" stroke="${cssVar('--teal')}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
    ${dots}${labels}${xlab}
  </svg></div>`;
}
const FF='-apple-system,system-ui,sans-serif';

/* ---------- Helpers de render ---------- */
const $ = (id)=>document.getElementById(id);
const screen = ()=>$('screen');

function riskBadge(t){
  return `<span class="riskbadge" style="background:${t.color}"><span class="dot"></span>${t.short}</span>`;
}
function meter(activeIdx, big){
  let segs='', labs='';
  TIERS.forEach((t,i)=>{
    const on = i===activeIdx;
    segs+=`<div class="seg ${on?'on':''}" style="--fill:${cssVar(t.var)};--glow:${cssVar(t.var)}66"></div>`;
    labs+=`<span class="${on?'active':''}">${t.short}</span>`;
  });
  return `<div class="riskmeter ${big?'big':''}">${segs}</div><div class="meterlabels">${labs}</div>`;
}

/* ============================================================
   ESTADO + NAVEGACIÓN
   ============================================================ */
let S = { tab:'pac', view:'list', pid:null, ptab:'dx' };

function setTopbar(title, subtitle, leftHTML, rightHTML){
  $('tbtitle').innerHTML = subtitle ? `${title}<span class="subtitle">${subtitle}</span>` : title;
  $('tbleft').innerHTML = leftHTML||'';
  $('tbright').innerHTML = rightHTML||'';
}
const infoBtn = `<button class="iconbtn" onclick="openSheet()" aria-label="Acerca de esta demo">${I.info}</button>`;
const backBtn = `<button class="iconbtn backbtn" onclick="goList()" aria-label="Volver">${I.back}</button>`;

function renderTabbar(){
  const tabs=[
    {k:'pac', label:'Pacientes', icon:I.people},
    {k:'calc',label:'Evaluación', icon:I.slider},
    {k:'info',label:'Información', icon:I.book}
  ];
  $('tabbar').innerHTML = tabs.map(t=>
    `<button class="${S.tab===t.k&&S.view==='list'?'active':''}" onclick="goTab('${t.k}')">${t.icon}<span>${t.label}</span></button>`
  ).join('');
}

function goTab(k){ S.tab=k; S.view='list'; render(); }
function goList(){ S.view='list'; S.tab='pac'; render(); }
function openPatient(id){ S.pid=id; S.view='patient'; S.ptab='dx'; render(); }
function setPtab(t){ S.ptab=t; render(); }

/* ============================================================
   PANTALLAS
   ============================================================ */
function render(){
  renderTabbar();
  const demochip=$('demochip');
  demochip.style.display = (S.view==='patient') ? 'none' : 'block';

  if(S.view==='patient'){ return renderPatient(); }
  if(S.tab==='pac')  return renderList();
  if(S.tab==='calc') return renderCalc();
  if(S.tab==='info') return renderInfo();
}

/* ---- Lista de pacientes ---- */
function renderList(){
  setTopbar('Pacientes', '', '', infoBtn);
  const cards = PATIENTS.map(p=>{
    const t = stratify(p);
    return `<div class="card tap anim" onclick="openPatient('${p.id}')">
      <div class="patient">
        <div class="avatar" style="background:${p.av}">${p.initials}</div>
        <div class="pmeta">
          <div class="pname">${p.name}</div>
          <div class="psub">${p.age} años · ${p.tnm}</div>
        </div>
        ${riskBadge(t)}
        <div class="pchev">${I.chevron}</div>
      </div>
      <div class="pstat">
        <div class="item"><div class="k">PSA</div><div class="v">${p.psa}<small> ng/mL</small></div></div>
        <div class="item"><div class="k">ISUP</div><div class="v">${p.isup}<small> · ${gleasonOf(p.isup).split(' ')[0]}</small></div></div>
        <div class="item"><div class="k">Plan</div><div class="v" style="font-size:14px">${txById(p.plan).name.split(' ')[0]}</div></div>
      </div>
    </div>`;
  }).join('');

  screen().innerHTML = `
    <div class="largetitle anim">Onco<span class="accent">Próstata</span></div>
    <p class="lt-sub anim">Seguimiento, estratificación y plan terapéutico · ${PATIENTS.length} pacientes</p>
    ${cards}
    <button class="btn teal anim" style="margin-top:6px" onclick="goTab('calc')">${I.plus} Nueva evaluación de riesgo</button>
    <div class="clinicalnote anim" style="margin-top:14px"><b>Prototipo de demostración.</b> Pacientes ficticios. El contenido clínico es ilustrativo y no sustituye el juicio médico ni una guía validada. No es contenido de NCCN.</div>
  `;
}

/* ---- Detalle de paciente ---- */
function renderPatient(){
  const p = PATIENTS.find(x=>x.id===S.pid);
  const t = stratify(p);
  setTopbar(p.name, `${p.age} años`, backBtn, infoBtn);

  const tabs=[{k:'dx',l:'Diagnóstico'},{k:'risk',l:'Riesgo'},{k:'tx',l:'Tratamiento'},{k:'fu',l:'Seguimiento'}];
  const seg = `<div class="segmented">${tabs.map(x=>`<button class="${S.ptab===x.k?'active':''}" onclick="setPtab('${x.k}')">${x.l}</button>`).join('')}</div>`;

  const header = `<div class="card anim" style="display:flex;align-items:center;gap:14px;margin-bottom:14px">
      <div class="avatar" style="background:${p.av};width:52px;height:52px;font-size:18px">${p.initials}</div>
      <div style="flex:1"><div style="font-size:18px;font-weight:700;letter-spacing:-0.3px">${p.name}</div>
      <div style="font-size:13px;color:var(--ink-2);margin-top:2px">${p.tnm}</div></div>
      ${riskBadge(t)}
    </div>`;

  let body='';
  if(S.ptab==='dx')   body=tabDx(p);
  if(S.ptab==='risk') body=tabRisk(p,t);
  if(S.ptab==='tx')   body=tabTx(p,t);
  if(S.ptab==='fu')   body=tabFu(p);

  screen().innerHTML = header + seg + `<div>${body}</div>`;
  if(S.ptab==='tx') wireTx();
}

function tabDx(p){
  return `
  <div class="sectionlabel anim">Bioquímica</div>
  <div class="card anim">
    <div class="datarow"><div class="dl">PSA total<span class="hint">Antígeno prostático específico</span></div><div class="dv">${p.psa} <span class="unit">ng/mL</span></div></div>
    <div class="datarow"><div class="dl">Tacto rectal / estadio clínico</div><div class="dv">${p.cT}</div></div>
  </div>
  <div class="sectionlabel anim">Anatomía patológica</div>
  <div class="card anim">
    <div class="datarow"><div class="dl">Grupo de grado ISUP</div><div class="dv">ISUP ${p.isup}</div></div>
    <div class="datarow"><div class="dl">Escala de Gleason</div><div class="dv">${gleasonOf(p.isup)}</div></div>
  </div>
  <div class="sectionlabel anim">Imagen y extensión</div>
  <div class="card anim">
    <div class="datarow"><div class="dl">Resonancia (PI-RADS)</div><div class="dv">${p.pirads}</div></div>
    <div class="datarow"><div class="dl">Estadificación TNM</div><div class="dv">${p.tnm}</div></div>
    <div style="font-size:13.5px;line-height:1.5;color:var(--ink-2);margin-top:10px">${p.imaging}</div>
  </div>`;
}

function tabRisk(p,t){
  return `
  <div class="card anim" style="text-align:center">
    <div class="rlabel" style="font-size:12px;font-weight:600;color:var(--ink-3);text-transform:uppercase;letter-spacing:0.6px">Grupo de riesgo</div>
    <div style="font-size:26px;font-weight:700;letter-spacing:-0.4px;margin:6px 0 2px;color:${t.color}">${t.label}</div>
    ${meter(t.idx, true)}
  </div>
  <div class="sectionlabel anim">Factores que determinan el grupo</div>
  <div class="card anim">
    ${t.reasons.map(r=>`<div class="datarow"><div class="dl">${r}</div><div class="dv" style="color:${t.color}">✓</div></div>`).join('')}
  </div>
  <div class="clinicalnote anim"><b>Esquema ilustrativo</b> tipo D'Amico (PSA, ISUP/Gleason y estadio cT) más estado metastásico. Los criterios exactos, la subdivisión favorable/desfavorable y los modelos pronósticos deben seguir la guía validada por el centro o el cliente.</div>`;
}

function tabTx(p,t){
  const recs = RECS[t.key]||[];
  // recomendados primero, resto después
  const ordered = [...TX].sort((a,b)=>(recs.includes(b.id)?1:0)-(recs.includes(a.id)?1:0));
  const cards = ordered.map(tx=>{
    const isRec = recs.includes(tx.id);
    return `<div class="txcard ${isRec?'recommended':''}" data-tx="${tx.id}">
      <div class="txhead">
        <div class="txicon" style="background:${tx.color}">${I[tx.icon]}</div>
        <div class="txt"><div class="txname">${tx.name}</div><div class="txtag">${tx.tag}</div></div>
        ${isRec?'<span class="recflag">SUGERIDO</span>':''}
        <div class="txexp">${I.chevdown}</div>
      </div>
      <div class="txbody">
        <p>${tx.body}</p>
        <div class="consid">Consideraciones</div>
        ${tx.consid.map(c=>`<p style="margin:5px 0">· ${c}</p>`).join('')}
      </div>
    </div>`;
  }).join('');
  return `
  <div class="card anim" style="display:flex;align-items:center;gap:12px">
    <div style="flex:1"><div style="font-size:12px;color:var(--ink-3);font-weight:600;text-transform:uppercase;letter-spacing:0.5px">Plan actual</div>
    <div style="font-size:17px;font-weight:600;margin-top:2px">${txById(p.plan).name}</div></div>
    ${riskBadge(t)}
  </div>
  <div class="sectionlabel anim">Opciones orientativas para ${t.label.toLowerCase()}</div>
  ${cards}
  <div class="clinicalnote anim"><b>Orientación ilustrativa.</b> Las opciones marcadas no constituyen una recomendación terapéutica. La decisión corresponde al comité multidisciplinar y a la guía validada aplicable.</div>`;
}

function tabFu(p){
  const vals=p.series.map(s=>s.v);
  const nadir=Math.min(...vals), last=vals[vals.length-1];
  const isVA = p.plan==='va';
  let statusPill, statusText;
  if(isVA){
    statusPill=`<span class="pill gray">Vigilancia activa</span>`;
    statusText='PSA en monitorización dentro de seguimiento estructurado. Reclasificar ante cambios sostenidos de PSA, ISUP o imagen.';
  } else if(p.status==='sospecha' || last > nadir+2){
    statusPill=`<span class="pill bad">Sospecha de recurrencia bioquímica</span>`;
    statusText=`PSA actual (${last}) por encima del nadir (${nadir}) + 2 ng/mL — criterio tipo Phoenix, ilustrativo. Procede revaluación con imagen y valoración multidisciplinar.`;
  } else {
    statusPill=`<span class="pill good">Respuesta bioquímica mantenida</span>`;
    statusText=`PSA en descenso/estabilidad respecto al nadir (${nadir} ng/mL). Continuar seguimiento según pauta.`;
  }
  return `
  <div class="sectionlabel anim">Evolución de PSA</div>
  <div class="card anim">
    ${psaChart(p.series, {threshold:!isVA})}
    <div class="chartlegend">
      <div class="lg"><span class="sw" style="background:${cssVar('--teal')}"></span>PSA (ng/mL)</div>
      ${!isVA?`<div class="lg"><span class="sw dash"></span>Nadir + 2 (umbral ilustrativo)</div>`:''}
    </div>
  </div>
  <div class="sectionlabel anim">Estado</div>
  <div class="card anim">
    ${statusPill}
    <p style="font-size:13.5px;line-height:1.5;color:var(--ink-2);margin:10px 0 0">${statusText}</p>
  </div>
  <div class="sectionlabel anim">Próximas acciones</div>
  <div class="card anim">
    <div class="datarow"><div class="dl" style="display:flex;align-items:center;gap:9px"><span style="color:var(--blue)">${I.calendar}</span>Próximo control</div><div class="dv" style="font-size:13.5px">${p.nextVisit}</div></div>
    <div class="datarow"><div class="dl" style="display:flex;align-items:center;gap:9px"><span style="color:var(--teal)">${I.lab}</span>PSA nadir</div><div class="dv">${nadir} <span class="unit">ng/mL</span></div></div>
  </div>
  <div class="sectionlabel anim">Toxicidad / efectos referidos</div>
  <div class="card anim">
    ${p.tox.length? p.tox.map(x=>`<span class="pill warn">${x}</span>`).join('') : '<span class="pill good">Sin eventos reseñables</span>'}
  </div>`;
}

/* ---- Expandir tarjetas de tratamiento ---- */
function wireTx(){
  document.querySelectorAll('.txcard .txhead').forEach(h=>{
    h.addEventListener('click', ()=> h.parentElement.classList.toggle('open'));
  });
}

/* ============================================================
   EVALUACIÓN (calculadora de riesgo)
   ============================================================ */
let calc = { psa:'', isup:1, cT:'cT1c', m:'M0', name:'' };

function renderCalc(){
  setTopbar('Evaluación de riesgo', '', '', infoBtn);
  const ctOpts = CT.map(c=>`<option value="${c.v}" ${calc.cT===c.v?'selected':''}>${c.v}</option>`).join('');
  const isupOpts = ISUP.map(i=>`<option value="${i.g}" ${calc.isup==i.g?'selected':''}>ISUP ${i.g} — Gleason ${i.gleason}</option>`).join('');

  screen().innerHTML = `
    <div class="largetitle anim">Evaluación</div>
    <p class="lt-sub anim">Estratificación orientativa a partir de PSA, grado y estadio</p>

    <div class="card anim">
      <div class="field"><label>PSA total (ng/mL)</label>
        <input id="cPsa" type="number" inputmode="decimal" step="0.1" min="0" placeholder="p. ej. 8.4" value="${calc.psa}"></div>
      <div class="field"><label>Grupo de grado ISUP / Gleason</label>
        <div class="selwrap"><select id="cIsup">${isupOpts}</select></div></div>
      <div class="field"><label>Estadio clínico (cT)</label>
        <div class="selwrap"><select id="cCt">${ctOpts}</select></div></div>
      <div class="field" style="margin-bottom:4px"><label>Enfermedad a distancia</label>
        <div class="selwrap"><select id="cM">
          <option value="M0" ${calc.m==='M0'?'selected':''}>M0 — sin metástasis</option>
          <option value="M1" ${calc.m==='M1'?'selected':''}>M1 — metástasis a distancia</option>
        </select></div></div>
    </div>

    <div id="calcResult"></div>

    <button class="btn anim" id="cBtn" style="margin-top:4px">Calcular grupo de riesgo</button>
    <div class="clinicalnote anim"><b>Esquema ilustrativo</b> tipo D'Amico. No determina la conducta clínica; debe contrastarse con la guía validada del centro.</div>
  `;

  $('cPsa').addEventListener('input', e=> calc.psa=e.target.value);
  $('cIsup').addEventListener('change', e=> calc.isup=+e.target.value);
  $('cCt').addEventListener('change', e=> calc.cT=e.target.value);
  $('cM').addEventListener('change', e=> calc.m=e.target.value);
  $('cBtn').addEventListener('click', doCalc);
}

function doCalc(){
  const psa = parseFloat(calc.psa);
  if(isNaN(psa) || psa<0){
    $('calcResult').innerHTML = `<div class="clinicalnote" style="border-color:rgba(255,59,48,0.4);color:#c8302a">Introduce un valor de PSA válido para calcular el grupo de riesgo.</div>`;
    return;
  }
  const t = stratify({psa, isup:calc.isup, cT:calc.cT, m:calc.m});
  const recs = (RECS[t.key]||[]).map(id=>txById(id).name);
  $('calcResult').innerHTML = `
    <div class="card resultcard anim" style="border-color:${t.color}55;box-shadow:0 8px 24px ${t.color}28, inset 0 1px 0 rgba(255,255,255,0.6)">
      <div class="rlabel">Grupo de riesgo</div>
      <div class="rgroup" style="color:${t.color}">${t.label}</div>
      ${meter(t.idx, true)}
      <div class="rwhy"><b style="color:var(--ink)">Determinantes:</b> ${t.reasons.join(' · ')}</div>
      <div class="rwhy"><b style="color:var(--ink)">Líneas orientativas (ilustrativas):</b> ${recs.join(' · ')}</div>
    </div>`;
  $('calcResult').scrollIntoView({behavior:'smooth', block:'center'});
}

/* ============================================================
   INFORMACIÓN (marco + aviso)
   ============================================================ */
function renderInfo(){
  setTopbar('Información', '', '', '');
  screen().innerHTML = `
    <div class="largetitle anim">Información</div>
    <p class="lt-sub anim">Qué es esta app y cómo se adapta a uso real</p>

    <div class="sectionlabel anim">Naturaleza del prototipo</div>
    <div class="card anim">
      <p style="font-size:14px;line-height:1.55;color:var(--ink-2);margin:4px 0">Esta aplicación es un <b style="color:var(--ink)">armazón de demostración</b>: la interfaz, la navegación y el flujo clínico (diagnóstico → estratificación → tratamiento → seguimiento) están completos y listos para presentar.</p>
      <p style="font-size:14px;line-height:1.55;color:var(--ink-2);margin:10px 0 4px">El contenido clínico es <b style="color:var(--ink)">ilustrativo</b> y se apoya en conocimiento oncológico general (estratificación clásica tipo D'Amico; criterio de recurrencia tipo Phoenix). No reproduce ninguna guía propietaria.</p>
    </div>

    <div class="sectionlabel anim">Para uso real</div>
    <div class="card anim">
      <p style="font-size:14px;line-height:1.55;color:var(--ink-2);margin:4px 0">· El contenido clínico definitivo debe proceder de una <b style="color:var(--ink)">guía validada</b> que el centro o el cliente tenga licencia para utilizar, y pasar revisión médico-legal.</p>
      <p style="font-size:14px;line-height:1.55;color:var(--ink-2);margin:8px 0">· Una herramienta de apoyo a la decisión clínica puede entrar en el ámbito de <b style="color:var(--ink)">producto sanitario (MDR)</b>; conviene valorarlo antes de un despliegue asistencial.</p>
      <p style="font-size:14px;line-height:1.55;color:var(--ink-2);margin:8px 0 4px">· Los datos de pacientes aquí son ficticios; un uso real exige cumplimiento de protección de datos de salud.</p>
    </div>

    <button class="btn secondary anim" onclick="openSheet()" style="margin-top:6px">Ver aviso completo</button>
  `;
}

/* ---- Hoja de aviso ---- */
function openSheet(){
  $('sheet').innerHTML = `
    <div class="grabber"></div>
    <h2>Acerca de esta demo</h2>
    <p>Prototipo de demostración con estética de interfaz translúcida. Pensado para mostrar experiencia de uso y flujo clínico, no para uso asistencial.</p>
    <h3>Contenido clínico</h3>
    <p>Ilustrativo, basado en conocimiento oncológico general. <b>No sustituye</b> el juicio clínico ni una guía validada, y <b>no es contenido de NCCN</b> ni de ninguna guía propietaria.</p>
    <h3>Datos</h3>
    <p>Todos los pacientes son <b>ficticios</b>. La app no almacena ni transmite información.</p>
    <h3>Para producción</h3>
    <p>Requiere contenido clínico validado y licenciado, revisión médico-legal y valoración del posible encaje como producto sanitario (MDR) antes de cualquier uso real.</p>
    <button class="btn" onclick="closeSheet()" style="margin-top:18px">Entendido</button>
  `;
  $('sheetbg').classList.add('show');
  $('sheet').classList.add('show');
}
function closeSheet(){ $('sheetbg').classList.remove('show'); $('sheet').classList.remove('show'); }
$('sheetbg').addEventListener('click', closeSheet);

/* ---------- Arranque ---------- */
render();


/* ---------- Service worker (offline en el evento) ---------- */
if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
  window.addEventListener('load', function(){
    navigator.serviceWorker.register('sw.js').catch(function(){ /* sin SW: la app sigue funcionando */ });
  });
}
