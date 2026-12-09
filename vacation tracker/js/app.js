const ICONS = {
 'sun':'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
 'gift':'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>',
 'snowflake':'<path d="M2 12h20M12 2v20M20 16l-4-4 4-4M4 8l4 4-4 4M16 4l-4 4-4-4M8 20l4-4 4 4"/>',
 'calendar-days':'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01"/>',
 'calendar':'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
 'palmtree':'<path d="M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4"/><path d="M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3"/><path d="M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35"/><path d="M11 15.5c.5 2.5-.17 4.5-1 6.5M7.5 12.5c-1.5 1.5-3.5 2.5-5 3"/>',
 'cake':'<path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"/><path d="M2 21h20M7 8v3M12 8v3M17 8v3M7 4h.01M12 4h.01M17 4h.01"/>',
 'house':'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
 'calendar-plus':'<path d="M21 10.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.5"/><path d="M16 2v4M8 2v4M3 10h18M16 19h6M19 16v6"/>',
 'square-check-big':'<path d="M21 10.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.5"/><path d="M9 11l3 3L22 4"/>',
 'circle-user-round':'<path d="M18 20a6 6 0 0 0-12 0"/><circle cx="12" cy="10" r="4"/><circle cx="12" cy="12" r="10"/>',
 'user':'<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
 'shield':'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
 'trending-up':'<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
 'clock':'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
 'trash-2':'<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M10 11v6M14 11v6"/>',
 'upload':'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
 'circle-check-big':'<path d="M21.801 10A10 10 0 1 1 17 3.335"/><path d="M9 11l3 3L22 4"/>',
 'circle-x':'<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>',
 'history':'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5M12 7v5l4 2"/>',
 'plus':'<path d="M5 12h14M12 5v14"/>',
 'send':'<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
 'arrow-right':'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
 'users':'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
 'alert-circle':'<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
 'mail':'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
 'building-2':'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v8h4M18 9h2a2 2 0 0 1 2 2v11h-4"/><path d="M10 6h4M10 10h4M10 14h4M10 18h4"/>',
 'briefcase':'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
 'map-pin':'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
};
function svg(name, size=18, sw=2){
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]||''}</svg>`;
}

const TYPES = [
  { key:'holidays',    label:'Holidays',     icon:'sun',           solid:'#E9B949', grad:'linear-gradient(135deg,#FFFBEA,#FFF7D6)', iconColor:'#C99412', bar:'#E9B949' },
  { key:'easter',      label:'Easter',       icon:'gift',          solid:'#7657D6', grad:'linear-gradient(135deg,#F5F0FF,#EEE8FF)', iconColor:'#7657D6', bar:'#8B70E2' },
  { key:'christmas',   label:'Christmas',    icon:'snowflake',     solid:'#4B78D1', grad:'linear-gradient(135deg,#EFF6FF,#E5EEFF)', iconColor:'#4B78D1', bar:'#6790E2' },
  { key:'other',       label:'Other',        icon:'calendar-days', solid:'#5146C8', grad:'linear-gradient(135deg,#F2F1FC,#EAE8F8)', iconColor:'#5146C8', bar:'#8177D7' },
  { key:'longWeekend', label:'Long Weekend', icon:'palmtree',      solid:'#5988C8', grad:'linear-gradient(135deg,#EEF6FC,#E2EFFA)', iconColor:'#5988C8', bar:'#74A1D5' },
  { key:'birthday',    label:'Birthday',     icon:'cake',          solid:'#9675E8', grad:'linear-gradient(135deg,#F7F1FF,#EFE6FF)', iconColor:'#8763DB', bar:'#A88BEF' },
];
const OTHER_SUBTYPES = [
  { value:'matrimonio', label:'Marriage', maxDays:15, msg:'For Marriage the maximum is 15 days.' },
  { value:'mudanza', label:'Moving', maxDays:2, msg:'For Moving the maximum is 2 days.' },
  { value:'fallecimiento_sin_desplazamiento', label:'Death of relative (1st/2nd degree) without travel', maxDays:4, msg:'For death (without travel) the maximum is 4 days.' },
  { value:'fallecimiento_600km', label:'Death of relative (1st/2nd degree) - 600km', maxDays:5, msg:'For death (-600km) the maximum is 5 days.' },
  { value:'fallecimiento_mas_600km', label:'Death of relative (1st/2nd degree) + 600km', maxDays:6, msg:'For death (+600km) the maximum is 6 days.' },
  { value:'deber_inexcusable', label:'Unavoidable public duty', maxDays:0, msg:'' },
  { value:'examenes_oficiales', label:'Official exam attendance', maxDays:1, msg:'For official exam attendance the maximum is 1 day.' },
  { value:'consultas_medicas', label:'Medical appointments (self/dependents)', maxDays:0, msg:'' },
  { value:'acogimiento_adopcion', label:'Foster care / Adoption', maxDays:4, msg:'For foster care/adoption the maximum is 4 days.' },
  { value:'permiso_medico', label:'Medical leave', maxDays:1, msg:'For medical leave the maximum is 1 day.' },
];

const parseD = s => new Date(s + 'T00:00:00');
const isoOf = d => d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const fmtShort = s => parseD(s).toLocaleDateString('en-GB',{month:'short',day:'numeric'});
const fmtYear = s => parseD(s).toLocaleDateString('en-GB',{month:'short',day:'numeric',year:'numeric'});
const fmtLong = s => s ? parseD(s).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}) : '-';
function isCompanyHoliday(d,office=state.user?.office){ const date=isoOf(d); return (state.holidays||[]).some(h=>h.holiday_date===date&&(h.office==='ALL'||h.office===office)); }
function workingDays(a,b,office=state.user?.office){
  if(!a||!b) return 0;
  const s=parseD(a), e=parseD(b);
  if(e<s) return 0;
  let n=0;
  for(let d=new Date(s); d<=e; d.setDate(d.getDate()+1)){ const k=d.getDay(); if(k!==0&&k!==6&&!isCompanyHoliday(d,office)) n++; }
  return n;
}
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let _uid=0; const newId = () => 'flow-' + (++_uid).toString(36) + '-' + Math.random().toString(36).slice(2,8);
const typeOf = k => TYPES.find(t=>t.key===k);
const subOf = v => OTHER_SUBTYPES.find(s=>s.value===v);

function easterSunday(y){
  const a=y%19, b=Math.floor(y/100), c=y%100, d=Math.floor(b/4), e=b%4;
  const f=Math.floor((b+8)/25), g=Math.floor((b-f+1)/3);
  const h=(19*a+b-d-g+15)%30, i=Math.floor(c/4), k=c%4;
  const l=(32+2*e+2*i-h-k)%7, m=Math.floor((a+11*h+22*l)/451);
  const month=Math.floor((h+l-7*m+114)/31), day=((h+l-7*m+114)%31)+1;
  return new Date(y, month-1, day);
}
function easterWindow(y){
  const s=easterSunday(y);
  const from=new Date(s); from.setDate(s.getDate()-3);   // Holy Thursday
  const to=new Date(s);   to.setDate(s.getDate()+1);      // Easter Monday
  return { from, to };
}
function inEaster(d){
  const w=easterWindow(d.getFullYear());
  return d>=w.from && d<=w.to;
}
function inChristmas(d){
  const m=d.getMonth()+1, day=d.getDate();
  return (m===12 && day>=24) || (m===1 && day<=6);
}
function seasonRange(type, dateStr){
  if(!dateStr) return null;
  const y=parseD(dateStr).getFullYear();
  if(type==='easter'){ const w=easterWindow(y); return `${w.from.toLocaleDateString('en-GB',{day:'numeric',month:'short'})} – ${w.to.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})}`; }
  return '24 Dec – 6 Jan';
}
function seasonError(){
  for(const l of state.lines){
    if(l.type!=='easter' && l.type!=='christmas') continue;
    if(!l.start || !l.end) continue;
    const ds=[parseD(l.start), parseD(l.end)];
    const ok = l.type==='easter' ? ds.every(inEaster) : ds.every(inChristmas);
    if(!ok){
      const label = typeOf(l.type).label;
      const period = l.type==='easter'
        ? `Easter period (${seasonRange('easter', l.start)})`
        : 'Christmas period (24 Dec – 6 Jan)';
      return `${label} leave can only be requested within the ${period}`;
    }
  }
  return null;
}
function seasonHint(l){
  if(l.type!=='easter' && l.type!=='christmas') return '';
  const txt = l.type==='easter'
    ? `Only valid within the Easter period (${seasonRange('easter', l.start || isoOf(new Date()))})`
    : 'Only valid within the Christmas period (24 Dec – 6 Jan)';
  return `<div class="small" style="margin-top:10px;color:var(--cobalt)">${txt}</div>`;
}

const SUPABASE_URL = 'https://lvjltpegoshyyecbxhgy.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_NATZjQJ2JwGWujk0i-VphQ_1Py14SUY';
const APP_YEAR = 2026; // Match the year selected in the source workbook.
const SUPABASE_READY = Boolean(SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY.startsWith('sb_publishable_'));
const AUTH_STORAGE_KEY = 'vacationTrackerAuth';
let authSession = null;
const state = {
  role:'employee', page:'home', reqTab:'new', user:{}, totals:{}, requests:[], team:[], allRequests:[],
  employees:[], employeeId:null, balances:[], holidays:[], lines:[], remote:false, demoMode:false
};
const DEMO_EMPLOYEES = [
  {id:'demo-1', previousYearDays:2, name:'Eva Perez', email:'eva.perez@example.com', area:'Operations', mode:'ARVEXA Studios', office:'MAD', start:'2022-05-09', birthday:'1992-06-18', managerEmail:'manager@example.com', totals:{holidays:22,easter:3,christmas:3,other:0,longWeekend:2,birthday:1}},
  {id:'demo-2', name:'Lucía Martín', email:'lucia.martin@example.com', area:'Account Management', mode:'ARVEXA Studios', office:'MAD', start:'2023-06-05', birthday:'1993-11-02', managerEmail:'manager@example.com', totals:{holidays:22,easter:3,christmas:3,other:0,longWeekend:2,birthday:1}},
  {id:'demo-3', name:'Marcos Ortega', email:'marcos.ortega@example.com', area:'Content Studio', mode:'STUDIOX', office:'BCN', start:'2022-09-19', birthday:'1990-08-21', managerEmail:'manager@example.com', totals:{holidays:22,easter:3,christmas:3,other:0,longWeekend:2,birthday:1}},
  {id:'demo-4', name:'Sara Blanco', email:'sara.blanco@example.com', area:'Operations', mode:'ARVEXA Studios', office:'MAD', start:'2025-01-13', birthday:'1997-03-08', managerEmail:'manager@example.com', totals:{holidays:22,easter:3,christmas:3,other:0,longWeekend:2,birthday:1}},
  {id:'demo-5', name:'Jorge Núñez', email:'jorge.nunez@example.com', area:'Addressable Content Studio', mode:'ARVEXA Studios', office:'MAD', start:'2021-04-04', birthday:'1991-10-17', managerEmail:'manager@example.com', totals:{holidays:22,easter:3,christmas:3,other:0,longWeekend:2,birthday:1}}
];
state.employees = DEMO_EMPLOYEES;
state.employeeId = DEMO_EMPLOYEES[0].id;
state.user = employeeToUser(DEMO_EMPLOYEES[0]);
state.totals = {...DEMO_EMPLOYEES[0].totals};
state.requests = [
  {id:newId(), employee_id:'demo-1', name:'Eva Perez', email:'eva.perez@example.com', type:'holidays', subtype:'', description:'Summer break', start:'2026-07-07', end:'2026-07-10', status:'Pending', sent:'2026-06-07', file:null, reason:''},
  {id:newId(), employee_id:'demo-1', name:'Eva Perez', email:'eva.perez@example.com', type:'other', subtype:'matrimonio', description:'Marriage leave', start:'2026-09-01', end:'2026-09-04', status:'Pending', sent:'2026-07-07', file:null, reason:''}
];
state.team = [
  {id:newId(), employee_id:'demo-2', name:'Lucía Martín', email:'lucia.martin@example.com', type:'holidays', subtype:'', description:'Year-end break', start:'2026-12-28', end:'2026-12-31', status:'Pending', sent:'2026-12-02', reason:''},
  {id:newId(), employee_id:'demo-3', name:'Marcos Ortega', email:'marcos.ortega@example.com', type:'other', subtype:'fallecimiento_600km', description:'Family leave', start:'2026-12-08', end:'2026-12-10', status:'Pending', sent:'2026-12-04', reason:''},
  {id:newId(), employee_id:'demo-4', name:'Sara Blanco', email:'sara.blanco@example.com', type:'easter', subtype:'', description:'', start:'2026-04-02', end:'2026-04-06', status:'Approved', sent:'2026-02-01', reason:''},
  {id:newId(), employee_id:'demo-5', name:'Jorge Núñez', email:'jorge.nunez@example.com', type:'birthday', subtype:'', description:'', start:'2026-11-20', end:'2026-11-20', status:'Rejected', sent:'2026-11-10', reason:'Overlaps with a release'}
];
state.allRequests = [...state.requests, ...state.team];
state.lines.push({id:newId(),type:'',subtype:'',description:'',start:'',end:'',file:null});
const DEMO_SNAPSHOT=JSON.parse(JSON.stringify({employees:state.employees,requests:state.requests,team:state.team,allRequests:state.allRequests,lines:state.lines}));
function employeeToUser(e){ return {id:e.id,name:e.name,email:e.email,manager:'',managerEmail:e.managerEmail||'',area:e.area||e.department||'',mode:e.mode||e.employee_mode||'',office:e.office||e.location||'',start:e.start||e.start_date||'',birthday:e.birthday||''}; }
function setActiveEmployee(id){
  const emp=state.employees.find(x=>String(x.id)===String(id)); if(!emp) return;
  state.employeeId=emp.id; state.user=employeeToUser(emp);
  state.totals=emp.totals?{...emp.totals}:totalsFromBalances(state.balances.filter(b=>String(b.employee_id)===String(emp.id)));
  state.requests=state.allRequests.filter(r=>String(r.employee_id)===String(emp.id)||(!r.employee_id&&r.email===emp.email));
  state.team=state.allRequests.filter(r=>String(r.employee_id)!==String(emp.id));
  if(state.page==='approvals'&&state.role!=='manager') state.page='home';
}
function previousYearBalance(){
  const allocated=state.remote?state.balances.filter(b=>String(b.employee_id)===String(state.employeeId)&&b.category==='holidays'&&b.balance_kind==='previous_year').reduce((n,b)=>n+Number(b.allocated_days||0),0):(state.employees.find(e=>String(e.id)===String(state.employeeId))?.previousYearDays||0);
  const used=state.requests.filter(r=>r.type==='holidays'&&r.status==='Approved'&&r.balanceKind==='previous_year').reduce((n,r)=>n+reqDays(r),0);
  return {total:allocated,used,available:Math.max(0,allocated-used)};
}
function totalsFromBalances(rows){
  const totals={holidays:0,easter:0,christmas:0,other:0,longWeekend:0,birthday:0};
  rows.filter(b=>b.balance_kind==='annual').forEach(b=>{ const k=b.category==='long_weekend'?'longWeekend':b.category; if(k in totals) totals[k]=Number(b.allocated_days)||0; });
  return totals;
}
async function supabaseRequest(table, query='', options={}){
  if(authSession?.expires_at<=Date.now()/1000+60){
    const refreshed=await authFetch('token?grant_type=refresh_token',{refresh_token:authSession.refresh_token}); saveAuthSession(refreshed);
  }
  if(!authSession?.access_token) throw new Error('Please sign in to access the database.');
  const res=await fetch(`${SUPABASE_URL}/rest/v1/${table}${query?`?${query}`:''}`,{method:options.method||'GET',headers:{apikey:SUPABASE_PUBLISHABLE_KEY,Authorization:`Bearer ${authSession.access_token}`,'Content-Type':'application/json',Prefer:options.prefer||'return=representation'},body:options.body?JSON.stringify(options.body):undefined});
  if(!res.ok) throw new Error(`${table}: ${res.status} ${await res.text()}`);
  return res.status===204||(options.prefer||'').includes('return=minimal')?[]:res.json();
}
function normalizeRequestStatus(status){ const key=String(status||'').trim().toLowerCase(); return ({pending:'Pending',approved:'Approved',rejected:'Rejected',cancelled:'Cancelled'})[key]||status; }
function requestFromDb(r,employees){ const emp=employees.find(e=>String(e.id)===String(r.employee_id))||{}; return {id:String(r.id),employee_id:r.employee_id,name:r.requester_name||emp.name||'',email:r.email||emp.email||'',type:r.type,subtype:r.sub_type||'',description:r.description||'',start:r.start_date,end:r.end_date,status:normalizeRequestStatus(r.status),sent:(r.request_sent||r.request_start||'').slice(0,10),requestSent:r.request_sent,requestStart:r.request_start,file:r.file_name||null,reason:r.rejection_reason||'',balanceKind:r.balance_kind||'annual',department:r.department||'',labDays:r.lab_days,totalDays:r.total_days,approver:r.approver||'',office:r.office||emp.location||'',year:r.year}; }
function requestToDb(r){ const office=r.office||state.user.office; const days=workingDays(r.start,r.end,office); return {id:String(r.id),employee_id:r.employee_id||state.employeeId,email:r.email||state.user.email,requester_name:r.name||state.user.name,request_start:r.requestStart||new Date().toISOString(),request_sent:r.requestSent||(r.sent?new Date(`${r.sent}T12:00:00Z`).toISOString():new Date().toISOString()),start_date:r.start,end_date:r.end,type:r.type,sub_type:r.subtype||null,balance_kind:r.balanceKind||'annual',department:r.department||state.user.area||null,description:r.description||null,office,lab_days:days,total_days:(parseD(r.end)-parseD(r.start))/86400000+1,approver:r.approver||state.user.managerEmail||null,status:r.status,lab_day_mad:office==='MAD'?days:0,lab_day_bcn:office==='BCN'?days:0,year:r.year||APP_YEAR,file_name:r.file||null,rejection_reason:r.reason||null}; }
async function saveRequest(r){ if(state.remote) await supabaseRequest('leave_requests','on_conflict=id',{method:'POST',prefer:'resolution=merge-duplicates,return=minimal',body:requestToDb(r)}); }
async function loadSupabase(){
  const [employees,balances,requests,holidays]=await Promise.all([
    supabaseRequest('employees','select=*&order=full_name'),
    supabaseRequest('employee_balances',`select=*&year=eq.${APP_YEAR}`),
    supabaseRequest('leave_requests',`select=*&year=eq.${APP_YEAR}&order=request_sent.desc`),
    supabaseRequest('company_holidays',`select=*&year=eq.${APP_YEAR}`)
  ]);
  if(!employees.length) throw new Error('No employees found. Run the provided Supabase SQL setup first.');
  state.remote=true; state.employees=employees.map(e=>({...e,name:e.full_name,email:e.email,mode:e.employee_mode,office:e.location,start:e.start_date,birthday:e.birthday,managerEmail:e.manager_email,department:e.department}));
  state.balances=balances; state.holidays=holidays;
  state.allRequests=requests.map(r=>requestFromDb(r,state.employees));
  const chosen=state.employees.find(e=>e.email==='evapeerezgar@gmail.com')||state.employees[0];
  setActiveEmployee(chosen.id);
}
function showAuth(message=''){
  document.body.classList.add('auth-required');
  const box=document.getElementById('authMessage');
  if(box) box.textContent=message;
}
function saveAuthSession(session){
  authSession={...session,expires_at:session.expires_at||Math.floor(Date.now()/1000)+Number(session.expires_in||3600)};
  localStorage.setItem(AUTH_STORAGE_KEY,JSON.stringify(authSession));
}
async function authFetch(path,payload){
  const res=await fetch(`${SUPABASE_URL}/auth/v1/${path}`,{method:'POST',headers:{apikey:SUPABASE_PUBLISHABLE_KEY,'Content-Type':'application/json'},body:JSON.stringify(payload)});
  const data=await res.json().catch(()=>({}));
  if(!res.ok) throw new Error(data.msg||data.message||data.error_description||data.error||'Authentication failed.');
  return data;
}
async function activateSession(session){
  if(!session?.access_token) throw new Error('Supabase did not return a session. Check your email for a confirmation link, then sign in.');
  saveAuthSession(session);
  try{await loadSupabase();document.body.classList.remove('auth-required');render();}
  catch(err){localStorage.removeItem(AUTH_STORAGE_KEY);authSession=null;throw err;}
}
async function ensureFreshSession(){
  const raw=localStorage.getItem(AUTH_STORAGE_KEY);
  if(!raw) return false;
  try{
    authSession=JSON.parse(raw);
    if(authSession.expires_at>Date.now()/1000+60) return true;
    if(!authSession.refresh_token) throw new Error('Session expired. Please sign in again.');
    const refreshed=await authFetch('token?grant_type=refresh_token',{refresh_token:authSession.refresh_token});
    saveAuthSession(refreshed);
    return true;
  }catch(err){
    localStorage.removeItem(AUTH_STORAGE_KEY); authSession=null;
    showAuth(err.message||'Please sign in again.'); return false;
  }
}
async function signOut(){
  const token=authSession?.access_token;
  try{if(token) await fetch(`${SUPABASE_URL}/auth/v1/logout`,{method:'POST',headers:{apikey:SUPABASE_PUBLISHABLE_KEY,Authorization:`Bearer ${token}`}});}catch{}
  localStorage.removeItem(AUTH_STORAGE_KEY); authSession=null; state.remote=false; state.demoMode=false; document.body.classList.remove('demo-readonly'); showAuth();
}
function startDemo(){
  Object.assign(state,{role:'employee',page:'home',reqTab:'new',employees:JSON.parse(JSON.stringify(DEMO_SNAPSHOT.employees)),employeeId:null,balances:[],holidays:[],requests:JSON.parse(JSON.stringify(DEMO_SNAPSHOT.requests)),team:JSON.parse(JSON.stringify(DEMO_SNAPSHOT.team)),allRequests:JSON.parse(JSON.stringify(DEMO_SNAPSHOT.allRequests)),lines:JSON.parse(JSON.stringify(DEMO_SNAPSHOT.lines)),remote:false,demoMode:true});
  setActiveEmployee(state.employees[0].id);
  document.body.classList.remove('auth-required'); document.body.classList.add('demo-readonly'); render(); window.scrollTo(0,0);
}
function exitDemo(){
  state.demoMode=false; document.body.classList.remove('demo-readonly'); showAuth('Demo ended. Sign in or create an account to continue.');
}
document.getElementById('authForm').addEventListener('submit',async e=>{
  e.preventDefault(); const email=document.getElementById('authEmail').value.trim(); const password=document.getElementById('authPassword').value;
  const msg=document.getElementById('authMessage'); msg.textContent='Signing in…';
  try{const session=await authFetch('token?grant_type=password',{email,password}); await activateSession(session);}
  catch(err){msg.textContent=err.message;}
});
document.getElementById('createAccount').addEventListener('click',async()=>{
  const email=document.getElementById('authEmail').value.trim(); const password=document.getElementById('authPassword').value; const msg=document.getElementById('authMessage');
  if(!email||!password){msg.textContent='Enter your email and a password of at least 6 characters.';return;}
  msg.textContent='Creating account…';
  try{const result=await authFetch('signup',{email,password}); if(result.access_token) await activateSession(result); else msg.textContent='Account created. Confirm the email from Supabase, then come back and sign in.';}
  catch(err){msg.textContent=err.message;}
});
document.getElementById('exploreDemo').addEventListener('click',startDemo);
const newLine = () => ({ id:newId(), type:'', subtype:'', description:'', start:'', end:'', file:null });
const reqDays = r => r.labDays==null?workingDays(r.start,r.end,r.office):Number(r.labDays);
const usedOf = t => t==='other'?0:state.requests.filter(r=>r.type===t && normalizeRequestStatus(r.status)==='Approved' && r.balanceKind!=='previous_year').reduce((s,r)=>s+reqDays(r),0);
const pendingOf = t => t==='other'?0:state.requests.filter(r=>r.type===t && normalizeRequestStatus(r.status)==='Pending' && r.balanceKind!=='previous_year').reduce((s,r)=>s+reqDays(r),0);
const balanceOf = t => ({ total:state.totals[t], used:usedOf(t), pending:pendingOf(t), available:state.totals[t]-usedOf(t)-pendingOf(t) });
const allBalances = () => TYPES.map(t => ({ type:t, ...balanceOf(t.key) }));

function renderShell(){
  const isMgr = state.role==='manager';
  const picker=document.getElementById('employeePicker');
  if(picker){ picker.innerHTML=state.employees.map(e=>`<option value="${esc(e.id)}" ${String(e.id)===String(state.employeeId)?'selected':''}>${esc(e.name)}</option>`).join(''); }
  const connection=document.getElementById('connectionState');
  if(connection) connection.textContent=state.remote?`Supabase · ${APP_YEAR}`:`Demo mode · fictional data only · ${APP_YEAR}`;
  const items = [
    { id:'home', label:'My Balance', icon:'house' },
    { id:'requests', label:'Requests', icon:'calendar-plus' },
    ...(isMgr ? [{ id:'approvals', label:'Approvals', icon:'square-check-big' }] : []),
    { id:'profile', label:'My Profile', icon:'circle-user-round' },
  ];
  document.getElementById('nav').innerHTML = items.map(i =>
    `<button class="nav-btn ${state.page===i.id?'active':''}" data-action="nav" data-page="${i.id}">${svg(i.icon,18)}<span>${i.label}</span></button>`).join('');
  document.getElementById('userBox').innerHTML =
    `<div class="avatar">${esc(state.user.name.charAt(0))}</div>
     <div style="min-width:0;flex:1"><div class="n">${esc(state.user.name)}</div><div class="e">${esc(state.user.email)}</div></div>`;
  const exitButton=document.querySelector('.signout-wrap .signout-btn');
  if(exitButton){exitButton.textContent=state.demoMode?'Exit demo':'Sign out';exitButton.setAttribute('onclick',state.demoMode?'exitDemo()':'signOut()');}
  document.getElementById('roleBox').innerHTML =
    `<button class="${!isMgr?'active':''}" data-action="role" data-role="employee">${svg('user',16)} Employee</button>
     <button class="${isMgr?'active':''}" data-action="role" data-role="manager">${svg('shield',16)} Manager</button>`;
}

function render(){
  renderShell();
  document.getElementById('demoBanner').hidden=!state.demoMode;
  const v=document.getElementById('view');
  ({home:renderHome, requests:renderRequests, approvals:renderApprovals, profile:renderProfile}[state.page]||renderHome)(v);
  if(state.page==='requests') renderLines();
  if(state.demoMode){
    // Demo mode allows interactive previews but never submits or persists requests.
    const submit=document.getElementById('submitBtn');
    if(submit){ submit.disabled=true; submit.title='Preview mode: requests cannot be submitted'; }
  }
}

function renderHome(v){
  const bals=allBalances();
  const total=bals.reduce((s,b)=>s+b.total,0), used=bals.reduce((s,b)=>s+b.used,0), avail=bals.reduce((s,b)=>s+b.available,0);
  const pending=state.requests.filter(r=>normalizeRequestStatus(r.status)==='Pending').length;
  const pendingDays=bals.reduce((s,b)=>s+b.pending,0);
  const pct=total?Math.round((used+pendingDays)/total*100):0;
  const carry=previousYearBalance();
  v.innerHTML=`
    <h1 class="title">Vacation Tracker</h1>
    <p class="subtitle">Your balance and time-off overview</p>

    <div class="card hero" style="margin-bottom:0">
      <div class="hero-left">
        <div class="hero-ico">${svg('trending-up',30,2.2)}</div>
        <div>
          <div class="hero-label">Available Days</div>
          <div class="hero-num"><span>${avail}</span><small>of ${total} days</small></div>
        </div>
      </div>
      <div class="hero-right">
        <div class="bar"><span style="width:${100-pct}%"></span></div>
        <p>${pct}% used or pending this year</p>
      </div>
    </div>

    <div class="stat-grid">
      <div class="stat-card">
        <div class="stat-head"><span class="stat-ico navy">${svg('calendar-days',20)}</span>Days Used</div>
        <div class="stat-val">${used}<small>days</small></div>
        <p class="foot">Approved days${pendingDays?` · ${pendingDays} pending approval`:''}</p>
      </div>
      <div class="stat-card">
        <div class="stat-head"><span class="stat-ico navy">${svg('clock',20)}</span>Pending</div>
        <div class="stat-val">${pending}<small>requests</small></div>
        <p class="foot">${pending?'Awaiting approval':'All caught up!'}</p>
      </div>
      ${carry.total?`<div class="stat-card carry-card">
        <div class="stat-head"><span class="stat-ico navy">${svg('history',20)}</span>Previous-year holidays</div>
        <div class="stat-val">${carry.available}<small>of ${carry.total} days left</small></div>
        <p class="foot">Carryover balance</p>
      </div>`:''}
    </div>
    <h2 class="section-title">Balance by Category</h2>
    <div class="cat-grid">
      ${bals.map(b=>{
        const p=b.total?Math.max(0,b.available/b.total*100):0;
        return `<div class="cat-card" style="background:${b.type.grad}">
          <div class="cat-ico" style="color:${b.type.iconColor}">${svg(b.type.icon,24)}</div>
          <div class="cat-lbl">${b.type.label}</div>
          <div class="cat-val">${b.available}<small> /${b.total}</small></div>
          <div class="mini"><span style="width:${p}%;background:${b.type.bar}"></span></div>
          <div class="small">${b.used} used${b.pending?` · ${b.pending} pending`:''}</div>
        </div>`;}).join('')}
    </div>`;
}

function renderRequests(v){
  const t=state.reqTab;
  const mine=[...state.requests].sort((a,b)=>b.sent.localeCompare(a.sent));
  v.innerHTML=`
    <h1 class="title">Vacation Requests</h1>
    <p class="subtitle">Create new requests or manage existing ones</p>
    <div class="tabs">
      <button class="${t==='new'?'active':''}" data-action="reqTab" data-tab="new">${svg('plus',16)} New Request</button>
      <button class="${t==='mine'?'active':''}" data-action="reqTab" data-tab="mine">${svg('calendar',16)} My Requests ${mine.length?`<span class="badge-count">${mine.length}</span>`:''}</button>
    </div>
    ${t==='new' ? `
      <div class="card">
        <h3>Your Available Balance</h3>
        <div class="grid g-6" id="balStrip"></div>
      </div>
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px">
          <h3 style="margin:0">New Request</h3><span id="totalBadge"></span>
        </div>
        <div id="lines"></div>
        <div id="lineError"></div>
        <div id="summary"></div>
        <div class="actions">
          <button class="btn btn-outline" data-action="addLine">${svg('plus',16)} Add Request</button>
          <button class="btn btn-primary" id="submitBtn" data-action="submit">${svg('send',16)} Submit</button>
        </div>
      </div>` : renderMyRequests(mine)}`;
  if(t==='new'){
    renderBalancePreview();
  }
}

function lineHtml(l){
  const days=workingDays(l.start,l.end);
  const sub=subOf(l.subtype);
  const subExceeds=sub && sub.maxDays>0 && days>sub.maxDays;
  return `
  <div class="line">
    <div class="line-grid">
      <div>
        <label>Type <span class="req">*</span></label>
        <select data-line="${l.id}" data-field="type" class="${l.type?'':'invalid'}">
          <option value="">Select type...</option>
          ${TYPES.map(t=>`<option value="${t.key}" ${l.type===t.key?'selected':''}>${t.label}</option>`).join('')}
        </select>
      </div>
      <div>
        <label>Description</label>
        <input type="text" placeholder="Optional" value="${esc(l.description)}" data-line="${l.id}" data-field="description">
      </div>
      <div>
        <label>Start Date <span class="req">*</span></label>
        <input type="date" value="${l.start}" data-line="${l.id}" data-field="start" class="${l.start?'':'invalid'}">
      </div>
      <div>
        <label>End Date <span class="req">*</span></label>
        <input type="date" value="${l.end}" data-line="${l.id}" data-field="end" class="${l.end?'':'invalid'}">
      </div>
      <div>
        <label>Working Days</label>
        <div class="days-box">${days>0?days:'-'}</div>
      </div>
      <div>
        <label>&nbsp;</label>
        <button class="icon-btn" title="Remove" data-action="removeLine" data-id="${l.id}" ${state.lines.length===1?'disabled':''}>${svg('trash-2',16)}</button>
      </div>
    </div>
    ${seasonHint(l)}
    ${l.type==='other' ? `
    <div class="line-sub">
      <div>
        <label>Specific "Other" type <span class="req">*</span></label>
        <select data-line="${l.id}" data-field="subtype" class="${l.subtype?'':'invalid'}">
          <option value="">Select type...</option>
          ${OTHER_SUBTYPES.map(s=>`<option value="${s.value}" ${l.subtype===s.value?'selected':''}>${s.label}</option>`).join('')}
        </select>
        ${subExceeds?`<div class="err">${esc(sub.msg)}</div>`:''}
      </div>
      <div>
        <label>Proof of Absence</label>
        <label class="upload-btn" style="margin:0;color:var(--fg)">${svg('upload',14)} ${l.file?esc(l.file):'Choose file'}
          <input type="file" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" data-line="${l.id}" data-field="file">
        </label>
      </div>
    </div>`:''}
  </div>`;
}

function renderLines(){
  const box=document.getElementById('lines');
  if(!box) return;
  box.innerHTML=state.lines.map(lineHtml).join('');
  const total=state.lines.reduce((s,l)=>s+workingDays(l.start,l.end),0);
  document.getElementById('totalBadge').innerHTML = total>0 ? `<span class="total-badge">Total: ${total} days</span>` : '';
  renderSummary();
  renderBalancePreview();
  updateSubmit();
}

function renderBalancePreview(){
  const box=document.getElementById('balStrip');
  if(!box) return;
  const req=requestedByType();
  box.innerHTML=allBalances().map(b=>{
    const requested=req[b.type.key]||0;
    const projected=b.available-requested;
    const changed=requested>0;
    return `<div class="bal-tile ${changed?'is-preview':''} ${projected<0?'is-negative':''}">
      <div class="ico">${svg(b.type.icon,17)}</div>
      <div class="lbl">${b.type.label}</div>
      <div class="num">${projected}</div>
      ${changed?`<div class="preview-diff">−${requested} ${requested===1?'day':'days'} preview</div>`:''}
    </div>`;
  }).join('');
}
function requestedByType(){
  const m={};
  state.lines.forEach(l=>{ if(l.type) m[l.type]=(m[l.type]||0)+workingDays(l.start,l.end); });
  return m;
}

function renderSummary(){
  const box=document.getElementById('summary');
  if(!box) return;
  if(!state.lines.some(l=>l.start||l.end)){ box.innerHTML=''; return; }
  const req=requestedByType();
  box.innerHTML=`
    <div class="summary-box">
      <h3 style="margin:0 0 14px;font-size:15px;font-weight:600">Summary After Request</h3>
      <div class="sum-grid">
        ${allBalances().map(b=>{
          const r=req[b.type.key]||0, rem=b.available-r;
          const cls = rem<0?'neg':(r>0?'changed':'');
          return `<div class="sum-cell ${cls}">
            <div class="sum-ico" style="background:${b.type.solid}">${svg(b.type.icon,16)}</div>
            <div class="small">${b.type.label}</div>
            <div class="sum-val">${r>0?`<s>${b.available}</s><span class="arrow">${svg('arrow-right',12,2.5)}</span>`:''}<span style="color:${rem<0?'var(--danger)':r>0?'var(--navy)':'var(--fg)'}">${rem}</span></div>
            ${r>0?`<div class="sum-diff">-${r} day${r!==1?'s':''}</div>`:''}
          </div>`;}).join('')}
      </div>
    </div>`;
}
function validateLines(){
  if(state.lines.some(l=>!l.type||!l.start||!l.end)) return 'Please complete all required fields (Type, Start Date, End Date)';
  if(state.lines.some(l=>l.start&&l.end&&parseD(l.end)<parseD(l.start))) return 'End date cannot be before start date';
  if(state.lines.some(l=>l.type==='other'&&!l.subtype)) return 'Please select a specific type for "Other" requests';
  const se=seasonError(); if(se) return se;
  const over=state.lines.filter(l=>l.type==='other'&&l.subtype).map(l=>({s:subOf(l.subtype),d:workingDays(l.start,l.end)})).filter(x=>x.s.maxDays>0&&x.d>x.s.maxDays);
  if(over.length) return 'Days exceeded:\n'+over.map(x=>`${x.s.label}: maximum ${x.s.maxDays} day${x.s.maxDays!==1?'s':''} allowed`).join('\n');
  const req=requestedByType();
  const bad=Object.entries(req).filter(([k,r])=>k!=='other'&&r>balanceOf(k).available).map(([k,r])=>`${typeOf(k).label}: requesting ${r} days but only ${balanceOf(k).available} available`);
  if(bad.length) return 'Insufficient days available:\n'+bad.join('\n');
  if(state.lines.some(l=>workingDays(l.start,l.end)===0)) return 'Selected dates contain no working days';
  return null;
}
function updateSubmit(){ const b=document.getElementById('submitBtn'); if(b){ b.disabled = state.demoMode || validateLines()!==null; if(state.demoMode) b.title='Preview mode: requests cannot be submitted'; } }

async function submitRequest(){
  if(state.demoMode){ toast('Preview mode: requests can be tested but not submitted.'); return; }
  const err=validateLines();
  if(err){ toast(err,true); return; }
  const sent=isoOf(new Date());
  state.lines.forEach(l=>{
    let desc=l.description;
    if(l.type==='other'&&l.subtype){ const label=subOf(l.subtype).label; desc=label+(l.description?' - '+l.description:''); }
    const req={id:newId(),employee_id:state.employeeId,name:state.user.name,email:state.user.email,type:l.type,subtype:l.subtype,description:desc,start:l.start,end:l.end,status:'Pending',sent,file:l.file,reason:''};
    state.requests.push(req); state.allRequests.push(req); state.team=state.allRequests.filter(x=>String(x.employee_id)!==String(state.employeeId));
    saveRequest(req).catch(err=>toast('Saved in this view, but Supabase sync failed: '+err.message,true));
  });
  const n=state.lines.length;
  state.lines=[newLine()];
  toast(n>1?`${n} requests submitted successfully!`:'Request submitted successfully!');
  render();
}

function renderMyRequests(list){
  if(!list.length) return `<div class="card"><div class="empty">${svg('calendar',44,1.5)}<b>No requests yet</b>Create your first vacation request using the "New Request" tab.</div></div>`;
  return `<div class="card"><h3>Request History</h3>
    ${list.map(r=>{
      const t=typeOf(r.type);
      const sub=r.subtype?subOf(r.subtype).label:'';
      return `<div class="req-item"><div class="req-body">
        <div class="req-head">
          <div><div class="flow">${esc(r.id)}</div><div class="date-sm">${fmtLong(r.sent)}</div></div>
          <span class="status s-${r.status}">${r.status}</span>
        </div>
        <div class="leave-row">
          <div class="leave-ico" style="background:${t.solid}">${svg(t.icon,14)}</div>
          <div class="leave-info">
            <div class="leave-name">${t.label}${sub?` <span class="muted" style="font-weight:400">· ${esc(sub)}</span>`:''}</div>
            <div class="leave-dates">${fmtShort(r.start)} - ${fmtYear(r.end)}</div>
            ${r.description?`<div class="leave-desc">${esc(r.description)}</div>`:''}
          </div>
          <div class="leave-days">${reqDays(r)}d</div>
        </div>
        ${r.type==='other' ? `<div class="proof"><div class="lbl">Proof of Absence</div>
          ${r.file ? `<div class="uploaded">${svg('circle-check-big',16)} ${esc(r.file)}</div>`
            : `<label class="upload-btn">${svg('upload',14)} Upload Document<input type="file" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" data-req="${r.id}" data-field="upload"></label>`}
        </div>`:''}
        ${r.status==='Pending' ? `<div class="req-foot"><button class="btn btn-ghost-danger btn-sm" data-action="cancel" data-id="${r.id}">${svg('trash-2',15)} Cancel Request</button></div>`:''}
      </div></div>`;}).join('')}
  </div>`;
}

function renderApprovals(v){
  if(state.role!=='manager'){
    v.innerHTML=`<div class="restricted"><div class="card">
      <div style="width:56px;height:56px;border-radius:14px;background:var(--navy);color:#fff;margin:0 auto 14px;display:flex;align-items:center;justify-content:center">${svg('shield',26)}</div>
      <h3>Manager Access Only</h3>
      <p class="muted" style="margin:0">Switch to Manager role in the sidebar to access team approvals.</p></div></div>`;
    return;
  }
  const pending=state.team.filter(r=>r.status==='Pending');
  const processed=state.team.filter(r=>r.status!=='Pending');
  const approved=processed.filter(r=>r.status==='Approved').length;
  const rejected=processed.filter(r=>r.status==='Rejected').length;
  const people=new Set(state.team.map(r=>r.email)).size;
  const row=(r,withActions)=>{
    const t=typeOf(r.type), sub=r.subtype?subOf(r.subtype).label:'';
    const init=r.name.split(' ').map(p=>p[0]).slice(0,2).join('');
    return `<div class="team-item">
      <div class="team-who">
        <div class="av">${esc(init)}</div>
        <div style="min-width:0">
          <div style="font-weight:500">${esc(r.name)}</div>
          <div class="small">${esc(r.email)}</div>
          <div style="margin-top:10px;display:flex;gap:10px;align-items:center">
            <div class="leave-ico" style="background:${t.solid}">${svg(t.icon,14)}</div>
            <div>
              <div style="font-weight:500">${t.label}${sub?` <span class="muted" style="font-weight:400">· ${esc(sub)}</span>`:''}</div>
              <div class="small">${fmtShort(r.start)} – ${fmtYear(r.end)} · ${reqDays(r)}d</div>
              ${r.description?`<div class="small">${esc(r.description)}</div>`:''}
              ${r.reason?`<div class="small" style="color:#B74761">Reason: ${esc(r.reason)}</div>`:''}
            </div>
          </div>
        </div>
      </div>
      ${withActions?`<div class="team-actions">
          <button class="btn btn-danger btn-sm" data-action="rejectOpen" data-id="${r.id}">${svg('circle-x',15)} Reject</button>
          ${r.type==='holidays'?`<button class="btn btn-outline btn-sm" data-action="approve" data-id="${r.id}" data-prev="1">${svg('history',15)} Prev. Year</button>`:''}
          <button class="btn btn-ok btn-sm" data-action="approve" data-id="${r.id}" data-prev="0">${svg('circle-check-big',15)} Approve</button>
        </div>`:`<span class="status s-${r.status}">${r.status}</span>`}
    </div>`;
  };
  v.innerHTML=`
    <h1 class="title">Team Approvals</h1>
    <p class="subtitle">Review and manage vacation requests from your team</p>
    <div class="grid g-2 approval-stats" style="grid-template-columns:repeat(4,1fr);margin-bottom:18px">
      <div class="card" style="margin:0"><div class="stat-mini" style="color:#B78D19">${svg('clock',20)}${pending.length}</div><small class="small">Pending</small></div>
      <div class="card" style="margin:0"><div class="stat-mini" style="color:#7657D6">${svg('circle-check-big',20)}${approved}</div><small class="small">Approved</small></div>
      <div class="card" style="margin:0"><div class="stat-mini" style="color:#B74761">${svg('circle-x',20)}${rejected}</div><small class="small">Rejected</small></div>
      <div class="card" style="margin:0"><div class="stat-mini" style="color:var(--navy)">${svg('users',20)}${people}</div><small class="small">Team Members</small></div>
    </div>
    <div class="card">
      <h3 style="display:flex;align-items:center;gap:8px">${svg('alert-circle',16)} Pending Approval (${pending.length})</h3>
      ${pending.length?pending.map(r=>row(r,true)).join(''):'<div class="empty"><b>All caught up!</b>No pending requests to review.</div>'}
    </div>
    ${processed.length?`<div class="card"><h3>Recently Processed</h3>${processed.slice(0,5).map(r=>row(r,false)).join('')}</div>`:''}`;
}

let rejectingId=null;
function openReject(id){ rejectingId=id; document.getElementById('rejectReason').value=''; document.getElementById('modal').classList.add('open'); }
function closeModal(){ document.getElementById('modal').classList.remove('open'); rejectingId=null; }
async function confirmReject(){
  const r=state.team.find(x=>x.id===rejectingId);
  if(!r) return closeModal();
  r.status='Rejected'; r.reason=document.getElementById('rejectReason').value.trim();
  closeModal(); toast('Request rejected'); render();
  saveRequest(r).catch(err=>toast('Supabase sync failed: '+err.message,true));
}
async function approve(id,prev){
  const r=state.team.find(x=>x.id===id); if(!r) return;
  r.status='Approved'; r.balanceKind=prev?'previous_year':'annual';
  saveRequest(r).catch(err=>toast('Supabase sync failed: '+err.message,true));
  toast(prev?'Request approved with previous year balance!':'Request approved!');
  render();
}

function renderProfile(v){
  const u=state.user;
  const row=(icon,label,val)=>`<div class="info"><div class="info-ico">${svg(icon,18)}</div><div style="min-width:0"><div class="k">${label}</div><div class="v">${esc(val||'-')}</div></div></div>`;
  v.innerHTML=`
    <h1 class="title">My Profile</h1>
    <p class="subtitle">Your personal information</p>
    <div class="card">
      <div class="profile-head">
        <div class="profile-av">${esc(u.name.split(' ').map(p=>p[0]).slice(0,2).join(''))}</div>
        <div>
          <div class="profile-name">${esc(u.name)}</div>
          <div class="muted" style="font-size:15px">${esc(u.area)}</div>
          <div class="small" style="font-size:14px;margin-top:2px">${esc(u.mode)}</div>
        </div>
      </div>
    </div>
    <div class="grid g-2">
      <div class="card"><h3>Contact Information</h3>${row('mail','Email',u.email)}</div>
      <div class="card"><h3>Work Information</h3>
        ${row('building-2','Area',u.area)}${row('briefcase','Employee Mode',u.mode)}${row('mail','Manager Email',u.managerEmail)}</div>
      <div class="card"><h3>Location</h3>${row('map-pin','Office',u.office)}</div>
      <div class="card"><h3>Important Dates</h3>${row('calendar','Start Date',fmtLong(u.start))}${row('cake','Birthday',fmtLong(u.birthday))}</div>
    </div>`;
}

document.addEventListener('click', e=>{
  const el=e.target.closest('[data-action]'); if(!el) return;
  if(state.demoMode&&['addLine','removeLine','submit','cancel','approve','rejectOpen','rejectConfirm'].includes(el.dataset.action)) return;
  switch(el.dataset.action){
    case 'nav': state.page=el.dataset.page; render(); window.scrollTo(0,0); break;
    case 'role': state.role=el.dataset.role; if(state.role==='employee'&&state.page==='approvals') state.page='home'; render(); break;
    case 'reqTab': state.reqTab=el.dataset.tab; render(); break;
    case 'addLine': state.lines.push(newLine()); renderLines(); break;
    case 'removeLine': if(state.lines.length>1){ state.lines=state.lines.filter(l=>l.id!==el.dataset.id); renderLines(); } break;
    case 'submit': submitRequest(); break;
    case 'cancel': { const r=state.requests.find(x=>x.id===el.dataset.id); if(r){ r.status='Cancelled'; toast('Request cancelled'); render(); saveRequest(r).catch(err=>toast('Supabase sync failed: '+err.message,true)); } break; }
    case 'approve': approve(el.dataset.id, el.dataset.prev==='1'); break;
    case 'rejectOpen': openReject(el.dataset.id); break;
    case 'rejectConfirm': confirmReject(); break;
    case 'closeModal': closeModal(); break;
  }
});
document.addEventListener('change', e=>{
  const t=e.target;
  if(t.id==='employeePicker'){ setActiveEmployee(t.value); render(); return; }
  if(t.dataset.line && t.dataset.field){
    const l=state.lines.find(x=>x.id===t.dataset.line); if(!l) return;
    if(t.dataset.field==='file'){ l.file=t.files[0]?t.files[0].name:null; renderLines(); return; }
    l[t.dataset.field]=t.value;
    if(t.dataset.field==='type' && t.value!=='other'){ l.subtype=''; l.file=null; }
    renderLines();
  }
  if(t.dataset.req && t.dataset.field==='upload'){
    const r=state.requests.find(x=>x.id===t.dataset.req);
    if(r && t.files[0]){ r.file=t.files[0].name; toast('Document name recorded (file bytes are not uploaded).'); render(); saveRequest(r).catch(err=>toast('Supabase sync failed: '+err.message,true)); }
  }
});
document.addEventListener('input', e=>{
  const t=e.target;
  if(t.dataset.line && t.dataset.field==='description'){
    const l=state.lines.find(x=>x.id===t.dataset.line); if(l) l.description=t.value;
  }
});

let toastTimer;
function toast(msg,isError){
  const el=document.getElementById('toast');
  el.textContent=msg;
  el.className='toast show'+(isError?' error':'');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>el.classList.remove('show'),3500);
}

if(SUPABASE_READY){
  showAuth();
  ensureFreshSession().then(async ok=>{
    if(!ok) return;
    try{await loadSupabase();document.body.classList.remove('auth-required');render();}
    catch(err){localStorage.removeItem(AUTH_STORAGE_KEY);authSession=null;showAuth(`Could not load Supabase: ${err.message}`);}
  });
}else{ showAuth('Supabase is not configured in this file.'); }
