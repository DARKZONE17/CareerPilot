(function(){
var COL=['var(--red)','var(--green)','var(--blue)','#8a5a2b','#4a463f','#b0792a'];
var ST=['saved','applied','interview','offer'];
var LB={saved:'To apply',applied:'Applied',interview:'Interviewing',offer:'Offer'};
// Skills looked for in job descriptions, in addition to the ones on your résumé.
var KNOWN=['Python','SQL','Java','Scala','Spark','PySpark','Hadoop','Hive','Kafka','Airflow','dbt','Snowflake','Databricks','BigQuery','Redshift','AWS','Azure','GCP','Azure Data Factory','Synapse','Docker','Kubernetes','Git','CI/CD','Terraform','Linux','ETL','Data Modeling','Data Warehousing','PostgreSQL','MySQL','MongoDB','NoSQL','Power BI','Tableau','Pandas','Machine Learning','Statistics','PyTorch','TensorFlow','MLOps','FastAPI','REST API','LangChain'];
var MY=[],jobs=[],tips=[],profile={skills:[]},loading=true,errors=[];
var view='today',sel=null,q='',who='';
// Only your own actions are kept in the browser. Everything else comes from the database.
var store={who:'',added:[],removed:[],status:{}};
try{Object.assign(store,JSON.parse(localStorage.getItem('cp3')||'{}'))}catch(e){}
function save(){try{localStorage.setItem('cp3',JSON.stringify(store))}catch(e){}}
function $(id){return document.getElementById(id)}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function find(id){return jobs.filter(function(j){return j.id==id})[0]}
function has(x){return MY.some(function(m){return m.toLowerCase()==x.toLowerCase()})}
function score(j){return j.skills.length?Math.round(100*j.skills.filter(has).length/j.skills.length):null}
function cls(n){return n>=85?'hi':n>=65?'mid':'lo'}
function stamp(n,big){return `<div class="stamp${big?' big':''} ${n===null?'lo':cls(n)}">${n===null?'–':n+'%'}</div>`}
function byScore(a,b){var x=score(a),y=score(b);return (y===null?-1:y)-(x===null?-1:x)||b.skills.length-a.skills.length}
function meta(j){return [j.c,j.loc,j.mode].filter(Boolean).map(esc).join(' · ')}
function mentions(text,skill){var p=skill.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');return new RegExp('(^|[^a-z0-9])'+p+'($|[^a-z0-9+#])','i').test(text)}
function detectSkills(){var all=KNOWN.slice();MY.forEach(function(m){if(!all.some(function(k){return k.toLowerCase()==m.toLowerCase()}))all.push(m)});
jobs.forEach(function(j){j.skills=j.listed.length?j.listed:all.filter(function(k){return mentions(j.t+' '+j.desc,k)})})}
function refreshSkills(){var seen={};MY=profile.skills.concat(store.added).filter(function(x){var k=x.toLowerCase();if(seen[k]||store.removed.indexOf(k)>-1)return false;return seen[k]=true});detectSkills()}
// Résumé checks computed from what the parser saved.
function checks(){var p=profile,pr=p.projects&&typeof p.projects=='object'?Object.values(p.projects).join(' '):'',work=(p.responsibilities||'')+' '+pr;
return [['Current role and company are listed',p.role&&p.company],['Work responsibilities are described',p.responsibilities],['At least one project is described',pr],['Projects or responsibilities include numbers',/\d/.test(work)],['Education is listed',p.education],['At least 8 skills are listed',p.skills.length>=8],['A certification is listed',(p.certifications||[]).length]].map(function(c){return {t:c[0],d:!!c[1]}})}
function rs(){return tips.length?Math.round(100*tips.filter(function(t){return t.d}).length/tips.length):0}
function ranked(){return jobs.filter(function(j){return (j.t+' '+j.c+' '+j.loc+' '+j.skills.join(' ')).toLowerCase().indexOf(q.toLowerCase())>-1}).sort(byScore)}
function rows(){var r=ranked();return r.length?r.map(function(j,i){var n=score(j);return `<div class="row${j.id===sel?' sel':''}" data-act="pick" data-id="${esc(j.id)}"><div class="mk" style="background:${COL[i%6]}">${esc(j.c[0])}</div><div><b>${esc(j.t)}</b><small>${meta(j)}</small></div>${stamp(n)}</div>`}).join(''):`<div class="empty">${q?'Nothing matches “'+esc(q)+'”.':'No jobs in the database yet.'}</div>`}
function detail(){var j=find(sel);if(!j)return '';var n=score(j),hv=j.skills.filter(has),gp=j.skills.filter(function(x){return !has(x)});
var url=/^https?:\/\//i.test(j.url)?j.url:'';
var summary=n===null?'No recognisable skills in this description, so there is no match score.':`You have ${hv.length} of the ${j.skills.length} skills found in this posting.${gp.length?' Not on your list: <b>'+esc(gp.join(', '))+'</b>.':''}`;
return `<article class="paper in">${stamp(n,true)}<p class="kicker">${meta(j)}</p><h2>${esc(j.t)}</h2><p class="muted" style="margin:0 0 10px">${[j.type,j.source].filter(Boolean).map(esc).join(' · ')}</p><p class="small">${summary}</p><div class="chips">${hv.map(function(x){return '<span class="have">'+esc(x)+'</span>'}).join('')}${gp.map(function(x){return '<span class="gap">'+esc(x)+'</span>'}).join('')}</div>${j.desc?`<p class="small muted">${esc(j.desc.slice(0,400))}${j.desc.length>400?'…':''}</p>`:''}${url?`<p class="small"><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">View posting ↗</a></p>`:''}<button class="btn" data-act="apply"${j.st!='saved'?' disabled':''}>${j.st=='saved'?'Mark as applied':LB[j.st]}</button><button class="btn alt" data-act="prep">Interview prep</button></article>`}
function resume(){return `<h2>Résumé checklist</h2><div class="meter"><i style="width:${rs()}%"></i></div><p class="small muted">${rs()} out of 100, based on your parsed résumé</p>${tips.map(function(t){return `<label class="tip${t.d?' done':''}"><input type="checkbox" disabled${t.d?' checked':''}><span>${t.t}</span></label>`}).join('')}`}
function skills(){return `<h2 style="margin-top:28px">Skills I bring</h2><div class="chips">${MY.map(function(x){return `<span class="have">${esc(x)}<button class="x" data-act="rm" data-s="${esc(x)}" aria-label="Remove ${esc(x)}">×</button></span>`}).join('')}</div><div class="add"><input class="find" id="ns" placeholder="Add a skill and press Enter" style="margin:0"></div>`}
function today(){var h=new Date().getHours(),g=h<12?'Good morning':h<17?'Good afternoon':'Good evening',all=jobs.slice().sort(byScore),b=all[0],strong=jobs.filter(function(j){return score(j)>=85}).length,mot=jobs.filter(function(j){return j.st=='applied'||j.st=='interview'}).length,d=new Date().toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});
return `<section class="hello in"><div><p class="date">${d}</p><h1>${g}, <input id="who" value="${esc(who)}" placeholder="your name" style="width:${Math.max(9,who.length+1)}ch"></h1><p class="lede">${strong} strong ${strong==1?'match is':'matches are'} waiting and ${mot} ${mot==1?'application is':'applications are'} in motion. Here’s your desk.</p></div><aside class="note"><b>Today’s focus</b>${b?`Go after ${esc(b.t)} at ${esc(b.c)}${score(b)===null?'.':` — a ${score(b)}% match.`}<br><button data-act="pick" data-id="${esc(b.id)}">Open it</button>`:'No jobs saved yet. Run your job agent to add some.'}</aside></section>
<div class="ledger in"><div><b>${jobs.length}</b><span>Roles on my list</span></div><div><b>${strong}</b><span>Strong matches</span></div><div><b>${mot}</b><span>Applications in motion</span></div><div><b>${rs()}</b><span>Résumé strength</span></div></div>`+roles()}
function roles(){return `<div class="cols"><section class="in"><h2>Roles worth my time</h2><input class="find" id="q" placeholder="Search by role, company or skill…" value="${esc(q)}"><div id="jl">${rows()}</div></section><section>${detail()}${resume()}${skills()}</section></div>`}
function board(){return `<div class="board in">${ST.map(function(s,i){var c=jobs.filter(function(j){return j.st==s});return `<section><h2><span>${LB[s]}</span><span class="muted">${c.length}</span></h2>${c.length?c.map(function(j){return `<div class="kc"><b>${esc(j.t)}</b><small>${esc(j.c)}</small>${i>0?`<button data-act="mv" data-id="${esc(j.id)}" data-d="-1" aria-label="Move back">←</button>`:''}${i<3?`<button data-act="mv" data-id="${esc(j.id)}" data-d="1" aria-label="Move forward">→</button>`:''}</div>`}).join(''):'<div class="empty">Nothing here yet</div>'}</section>`}).join('')}</div>`}
function prep(){var j=find(sel);if(!j)return '<div class="empty">Add a job to start preparing.</div>';var qs=j.skills.map(function(x){return has(x)?[`Walk me through a time you used ${x} to solve a real problem.`,'You know this one. Pick a story with a number in it.']:[`We use ${x} a lot, and I don’t see it on your résumé. How would you get up to speed?`,'Be honest, then show how fast you learn.']});
qs.push(['Why this company, and why now?','Mention one specific thing about '+j.c+'.'],['What questions do you have for us?','Prepare three before you walk in.']);
return `<div class="cols prep in"><section><h2>Prep for ${esc(j.t)} at ${esc(j.c)}</h2><ol>${qs.map(function(x){return `<li><div>${esc(x[0])}<small>${esc(x[1])}</small></div></li>`}).join('')}</ol></section><section>${detail()}</section></div>`}
function render(){var T=[['today','Today'],['roles','Roles'],['tracker','Tracker'],['prep','Interview prep']];
$('bar').innerHTML=`<div class="brand"><svg viewBox="0 0 24 24"><path d="M21 3 3 10l7 3 3 7z"/><path d="M10 13 21 3"/></svg>Career<em>Pilot</em></div>${T.map(function(t){return `<button class="tab${view==t[0]?' on':''}" data-act="go" data-v="${t[0]}">${t[1]}</button>`}).join('')}<button class="tab" data-act="theme">Light / Dark</button>`;
$('main').innerHTML=(errors.length?`<div class="empty">${errors.map(esc).join('<br>')}</div>`:'')+(loading?'<div class="empty">Loading your data…</div>':view=='today'?today():view=='roles'?roles():view=='tracker'?board():prep())}
document.addEventListener('click',function(e){var t=e.target.closest('[data-act]');if(!t)return;var a=t.dataset.act,j;
if(a=='go'){view=t.dataset.v;render()}
else if(a=='pick'){sel=t.dataset.id;if(view!='today'&&view!='roles'&&view!='prep')view='roles';render()}
else if(a=='apply'){find(sel).st=store.status[sel]='applied';save();render()}
else if(a=='prep'){view='prep';render();window.scrollTo(0,0)}
else if(a=='mv'){j=find(t.dataset.id);j.st=store.status[j.id]=ST[ST.indexOf(j.st)+ +t.dataset.d];save();render()}
else if(a=='rm'){var k=t.dataset.s.toLowerCase();store.added=store.added.filter(function(x){return x.toLowerCase()!=k});store.removed.push(k);refreshSkills();save();render()}
else if(a=='theme'){var r=document.documentElement,dk=r.dataset.theme?r.dataset.theme=='dark':matchMedia('(prefers-color-scheme:dark)').matches;r.dataset.theme=dk?'light':'dark'}});
document.addEventListener('input',function(e){if(e.target.id=='q'){q=e.target.value;$('jl').innerHTML=rows()}if(e.target.id=='who'){who=store.who=e.target.value;e.target.style.width=Math.max(9,who.length+1)+'ch';save()}});
document.addEventListener('keydown',function(e){
    if(e.target.id=='ns'&&e.key=='Enter'&&e.target.value.trim()){
        var v=e.target.value.trim();
        if(!has(v)){store.removed=store.removed.filter(function(x){return x!=v.toLowerCase()});store.added.push(v);refreshSkills()}
        save();
        render();
        var n=$('ns');
        if(n)n.focus()
    }
});


const API_BASE_URL = (window.CAREERPILOT_API_URL || '').replace(/\/$/, '');

async function getJSON(path) {
    const response = await fetch(`${API_BASE_URL}${path}`);
    if (!response.ok) {
        throw new Error(`${path} returned ${response.status}`);
    }
    return response.json();
}

async function loadData() {
    const [profileResult, jobsResult] = await Promise.allSettled([
        getJSON('/api/profile'),
        getJSON('/api/jobs')
    ]);

    if (profileResult.status === 'fulfilled') {
        profile = profileResult.value;
    } else {
        console.error(profileResult.reason);
        errors.push('Could not load your profile.');
    }

    if (jobsResult.status === 'fulfilled') {
        jobs = jobsResult.value.map(function (j) {
            return {
                id: j.id, t: j.title, c: j.company, loc: j.location,
                mode: j.work_model, type: j.employment_type, desc: j.description,
                listed: j.skills, skills: [], url: j.apply_url, source: j.source,
                st: store.status[j.id] || 'saved'
            };
        });
    } else {
        console.error(jobsResult.reason);
        errors.push('Could not load jobs.');
    }

    who = store.who || profile.name || '';
    tips = checks();
    refreshSkills();
    const best = jobs.slice().sort(byScore)[0];
    sel = best ? best.id : null;
    loading = false;
    render();
}

// Initial rendering
render();
loadData();


})();
