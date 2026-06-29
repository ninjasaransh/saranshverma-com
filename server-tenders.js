// Serve tenders page as static HTML to avoid Next.js CSS issues
app.get('/c/tenders', (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Tender Monitor — Saransh Verma</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Inter',system-ui,-apple-system,sans-serif;background:#0f172a;color:#f1f5f9;line-height:1.6;min-height:100vh}
nav{position:sticky;top:0;width:100%;background:rgba(15,23,42,0.95);backdrop-filter:blur(8px);border-bottom:1px solid #1e293b;z-index:50;padding:16px 0}
.nav-inner{max-width:1100px;margin:0 auto;padding:0 24px;display:flex;justify-content:space-between;align-items:center}
.nav-inner a{color:#94a3b8;text-decoration:none;font-size:13px}
.nav-inner a:hover{color:#f1f5f9}
.logo{color:#3b82f6;font-weight:600;font-size:14px;text-decoration:none}
.container{max-width:1100px;margin:0 auto;padding:32px 24px}
.header{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:24px;flex-wrap:wrap;gap:16px}
h1{font-size:28px;font-weight:700}
.subtitle{font-size:13px;color:#64748b;margin-top:4px}
.btn{padding:10px 24px;background:#3b82f6;color:#fff;font-size:14px;font-weight:500;border-radius:8px;border:none;cursor:pointer}
.btn:hover{background:#2563eb}
.btn:disabled{opacity:.5;cursor:not-allowed}
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:24px}
.stat{background:#1e293b;border:1px solid #334155;border-radius:12px;padding:16px;text-align:center}
.stat .value{font-size:24px;font-weight:700}
.stat .label{font-size:11px;color:#64748b;margin-top:2px}
.filters{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px}
.filter{padding:4px 14px;border-radius:6px;border:1px solid #334155;background:transparent;color:#64748b;font-size:12px;cursor:pointer}
.filter.active{border-color:#3b82f6;color:#60a5fa;background:rgba(59,130,246,0.1)}
.search-row{display:flex;gap:12px;margin-bottom:24px}
.search-input{flex:1;min-width:200px;padding:10px 16px;border-radius:8px;border:1px solid #334155;background:#1e293b;color:#f1f5f9;font-size:14px;outline:none}
.search-input:focus{border-color:#3b82f6}
.search-info{font-size:12px;color:#64748b;margin-bottom:12px}
.table{border:1px solid #1e293b;border-radius:12px;overflow:hidden;max-height:calc(100vh - 400px);overflow-y:auto}
.table-header{display:grid;grid-template-columns:4fr 2fr 2fr 2fr 1fr;gap:16px;padding:12px 20px;background:#1e293b;border-bottom:1px solid #334155;font-size:11px;font-weight:500;color:#64748b;text-transform:uppercase;letter-spacing:.5px;position:sticky;top:0}
.row{display:grid;grid-template-columns:4fr 2fr 2fr 2fr 1fr;gap:16px;padding:14px 20px;border-bottom:1px solid #1e293b;align-items:start}
.row:hover{background:#1e293b}
.title{font-size:14px;font-weight:500;color:#60a5fa}
.badge{display:inline-block;font-size:9px;padding:2px 6px;border-radius:4px;font-weight:500;margin-left:6px}
.badge-new{background:#3b82f6;color:#fff}
.badge-source{background:rgba(59,130,246,0.1);color:#60a5fa;border:1px solid rgba(59,130,246,0.2);margin-left:0;margin-top:4px}
.badge-cat{background:rgba(139,92,246,0.1);color:#a78bfa;border:1px solid rgba(139,92,246,0.2);margin-top:4px}
.agency{font-size:13px;color:#94a3b8}
.date{font-size:13px;color:#94a3b8}
.link{font-size:12px;color:#3b82f6;text-decoration:none;font-weight:500}
.link:hover{text-decoration:underline}
.empty{text-align:center;padding:60px;border:1px dashed #334155;border-radius:12px;color:#64748b}
</style>
</head>
<body>
<nav><div class="nav-inner">
<a href="/c" class="logo">← home</a>
<span style="font-size:12px;color:#94a3b8;text-transform:uppercase;letter-spacing:1px">Tender Monitor</span>
</div></nav>
<div class="container">
<div class="header">
<div>
<div style="font-size:13px;font-weight:500;color:#3b82f6;text-transform:uppercase;letter-spacing:1px;margin-bottom:4px">Procurement</div>
<h1>Tender Monitor</h1>
<p class="subtitle">Scanning 13 sources across Canada. <span id="lastScrape" style="color:#60a5fa"></span></p>
</div>
<button class="btn" id="scrapeBtn" onclick="scrape()">Scrape Now</button>
</div>
<div class="stats">
<div class="stat"><div class="value" style="color:#3b82f6" id="totalJobs">0</div><div class="label">Total Found</div></div>
<div class="stat"><div class="value" style="color:#fbbf24" id="newJobs">0</div><div class="label">New</div></div>
<div class="stat"><div class="value" style="color:#60a5fa" id="thisWeek">0</div><div class="label">This Week</div></div>
</div>
<div class="filters" id="filters"></div>
<div class="search-row">
<input class="search-input" type="text" id="searchInput" placeholder="Search tenders (title, agency, description, category...)" oninput="filterJobs()">
<button class="btn" onclick="loadJobs()" style="background:#1e293b;border:1px solid #334155;color:#94a3b8">Refresh</button>
</div>
<div class="search-info" id="searchInfo"></div>
<div class="table" id="table"></div>
</div>
<script>
let allJobs=[];
const SOURCES={canadabuys:'CanadaBuys',alberta:'Alberta',bc:'British Columbia',saskatchewan:'Saskatchewan',manitoba:'Manitoba',ontario:'Ontario',quebec:'Quebec',novaScotia:'Nova Scotia',newBrunswick:'New Brunswick',pei:'PEI',newfoundland:'Newfoundland',nwt:'NWT',yukon:'Yukon'};

async function loadJobs(){
  try{
    const r=await fetch('/api/tenders');
    const d=await r.json();
    allJobs=d.tenders||[];
    const s=await (await fetch('/api/stats')).json();
    document.getElementById('totalJobs').textContent=s.total;
    document.getElementById('newJobs').textContent=s.new;
    document.getElementById('thisWeek').textContent=s.thisWeek;
    if(s.lastRun) document.getElementById('lastScrape').textContent='Last scan: '+new Date(s.lastRun).toLocaleString();
    renderFilters();
    renderJobs();
  }catch(e){console.error(e)}
}

function renderFilters(){
  const sources=[...new Set(allJobs.map(j=>j.source))];
  let html='<div class="filter'+(filterSource==='all'?' active':'')+'" onclick="setFilter(\'all\')">All ('+allJobs.length+')</div>';
  for(const s of sources){
    const c=allJobs.filter(j=>j.source===s).length;
    if(c>0) html+='<div class="filter'+(filterSource===s?' active':'')+'" onclick="setFilter(\''+s+'\')">'+SOURCES[s]+' ('+c+')</div>';
  }
  document.getElementById('filters').innerHTML=html;
}

let filterSource='all';
function setFilter(s){filterSource=s;renderFilters();filterJobs()}

function filterJobs(){
  const q=document.getElementById('searchInput').value.toLowerCase();
  let filtered=allJobs.filter(t=>{
    if(filterSource!=='all'&&t.source!==filterSource) return false;
    if(!q) return true;
    return (t.title||'').toLowerCase().includes(q)||
           (t.agency||'').toLowerCase().includes(q)||
           (t.description||'').toLowerCase().includes(q)||
           (t.category||'').toLowerCase().includes(q)||
           (t.source||'').toLowerCase().includes(q)||
           (t.value||'').toLowerCase().includes(q)||
           (t.url||'').toLowerCase().includes(q);
  });
  if(q) document.getElementById('searchInfo').textContent='Showing '+filtered.length+' of '+allJobs.length+' tenders matching "'+q+'"';
  else document.getElementById('searchInfo').textContent='';
  renderJobs(filtered);
}

function renderJobs(jobs){
  if(!jobs.length){document.getElementById('table').innerHTML='<div class="empty">No tenders found. Click "Scrape Now" to scan all sources.</div>';return}
  let html='<div class="table-header"><div>Tender</div><div>Agency</div><div>Posted</div><div>Deadline</div><div></div></div>';
  for(const t of jobs){
    const d=t.postedDate?new Date(t.postedDate).toLocaleDateString('en-CA',{year:'numeric',month:'short',day:'numeric'}):'—';
    const dl=t.deadline?new Date(t.deadline).toLocaleDateString('en-CA',{year:'numeric',month:'short',day:'numeric'}):'—';
    html+='<div class="row"><div><div><span class="title">'+t.title+'</span>'+(t.status==='new'?'<span class="badge badge-new">NEW</span>':'')+'</div><div style="display:flex;gap:4px;margin-top:4px"><span class="badge badge-source">'+(SOURCES[t.source]||t.source)+'</span>'+(t.category?'<span class="badge badge-cat">'+t.category+'</span>':'')+'</div></div><div class="agency">'+(t.agency||'—')+'</div><div class="date">'+d+'</div><div class="date">'+dl+'</div><div>'+(t.url?'<a class="link" href="'+t.url+'" target="_blank" rel="noopener noreferrer">View →</a>':'')+'</div></div>';
  }
  document.getElementById('table').innerHTML=html;
}

async function scrape(){
  const btn=document.getElementById('scrapeBtn');
  btn.disabled=true;btn.textContent='Scraping...';
  try{await fetch('/api/scrape',{method:'POST'});await loadJobs()}catch(e){}
  btn.disabled=false;btn.textContent='Scrape Now';
}

loadJobs();
setInterval(loadJobs,60000);
</script>
</body>
</html>`);
});
