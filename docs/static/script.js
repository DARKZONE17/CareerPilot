(function(){
var COL=['var(--red)','var(--green)','var(--blue)','#8a5a2b','#4a463f','#b0792a'];
var ST=['saved','applied','interview','offer'];
var LB={saved:'To apply',applied:'Applied',interview:'Interviewing',offer:'Offer'};
var MY=['Python','SQL','Machine Learning','Pandas','Data Visualization','Statistics'];
var jobs=[
{id:1,t:'Senior Data Scientist',c:'Northwind Labs',loc:'Remote',pay:'$150–185k',skills:['Python','SQL','Machine Learning','Statistics','A/B Testing'],st:'saved'},
{id:2,t:'Product Manager, AI',c:'Harbor & Co',loc:'Hybrid',pay:'$140–175k',skills:['Roadmapping','SQL','Machine Learning','Stakeholder Management'],st:'saved'},
{id:3,t:'Machine Learning Engineer',c:'Kiln Systems',loc:'Remote',pay:'$155–190k',skills:['Python','Machine Learning','PyTorch','MLOps','Docker'],st:'saved'},
{id:4,t:'Data Analyst',c:'Fieldnote',loc:'Remote',pay:'$95–120k',skills:['SQL','Pandas','Data Visualization','Tableau'],st:'saved'},
{id:5,t:'Analytics Engineer',c:'Brightwater',loc:'Onsite',pay:'$130–160k',skills:['SQL','dbt','Python','Airflow','Statistics'],st:'saved'}
];
var tips=[
{t:'Add numbers to your biggest project (“cut report time by 40%”)',w:6,d:0},
{t:'Work in more keywords from the roles you want',w:5,d:0},
{t:'Trim your summary to three lines',w:3,d:0},
{t:'Link your GitHub and portfolio',w:4,d:0}
];
var BASE=64,view='today',sel=1,q='',who='';
try{var s=JSON.parse(localStorage.getItem('cp2')||'null');if(s){MY=s.my||MY;who=s.who||'';(s.jobs||[]).forEach(function(x){var j=find(x.id);if(j)j.st=x.st});(s.tips||[]).forEach(function(d,i){if(tips[i])tips[i].d=d})}}catch(e){}
function save(){try{localStorage.setItem('cp2',JSON.stringify({my:MY,who:who,jobs:jobs.map(function(j){return{id:j.id,st:j.st}}),tips:tips.map(function(t){return t.d})}))}catch(e){}}
function $(id){return document.getElementById(id)}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function find(id){return jobs.filter(function(j){return j.id==id})[0]}
function has(x){return MY.some(function(m){return m.toLowerCase()==x.toLowerCase()})}
function score(j){return Math.round(40+60*j.skills.filter(has).length/j.skills.length)}
function cls(n){return n>=85?'hi':n>=65?'mid':'lo'}
function rs(){return BASE+tips.reduce(function(a,t){return a+(t.d?t.w:0)},0)}
function ranked(){return jobs.filter(function(j){return (j.t+j.c+j.skills.join(' ')).toLowerCase().indexOf(q.toLowerCase())>-1}).sort(function(a,b){return score(b)-score(a)})}
function rows(){var r=ranked();return r.length?r.map(function(j){var n=score(j);return `<div class="row${j.id==sel?' sel':''}" data-act="pick" data-id="${j.id}"><div class="mk" style="background:${COL[j.id%6]}">${esc(j.c[0])}</div><div><b>${esc(j.t)}</b><small>${esc(j.c)} · ${esc(j.loc)} · ${esc(j.pay)}</small></div><div class="stamp ${cls(n)}">${n}%</div></div>`}).join(''):`<div class="empty">Nothing matches “${esc(q)}”.</div>`}
function detail(){var j=find(sel),n=score(j),hv=j.skills.filter(has),gp=j.skills.filter(function(x){return !has(x)});
return `<article class="paper in"><div class="stamp big ${cls(n)}">${n}%</div><p class="kicker">${esc(j.c)} · ${esc(j.loc)}</p><h2>${esc(j.t)}</h2><p class="muted" style="margin:0 0 10px">${esc(j.pay)}</p><p class="small">You already have ${hv.length} of the ${j.skills.length} skills they ask for.${gp.length?' Learning <b>'+esc(gp.join(', '))+'</b> would lift this match.':' You’re a full match.'}</p><div class="chips">${hv.map(function(x){return '<span class="have">'+esc(x)+'</span>'}).join('')}${gp.map(function(x){return '<span class="gap">'+esc(x)+'</span>'}).join('')}</div><button class="btn" data-act="apply"${j.st!='saved'?' disabled':''}>${j.st=='saved'?'Mark as applied':LB[j.st]}</button><button class="btn alt" data-act="prep">Interview prep</button></article>`}
function resume(){var r=rs();return `<h2>Tighten your résumé</h2><div class="meter"><i style="width:${r}%"></i></div><p class="small muted">${r} out of 100</p>${tips.map(function(t,i){return `<label class="tip${t.d?' done':''}"><input type="checkbox" data-tip="${i}"${t.d?' checked':''}><span>${t.t}<em>+${t.w}</em></span></label>`}).join('')}`}
function skills(){return `<h2 style="margin-top:28px">Skills I bring</h2><div class="chips">${MY.map(function(x){return `<span class="have">${esc(x)}<button class="x" data-act="rm" data-s="${esc(x)}" aria-label="Remove ${esc(x)}">×</button></span>`}).join('')}</div><div class="add"><input class="find" id="ns" placeholder="Add a skill and press Enter" style="margin:0"></div>`}
function today(){var h=new Date().getHours(),g=h<12?'Good morning':h<17?'Good afternoon':'Good evening',all=jobs.slice().sort(function(a,b){return score(b)-score(a)}),b=all[0],strong=jobs.filter(function(j){return score(j)>=85}).length,mot=jobs.filter(function(j){return j.st=='applied'||j.st=='interview'}).length,d=new Date().toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});
return `<section class="hello in"><div><p class="date">${d}</p><h1>${g}, <input id="who" value="${esc(who)}" placeholder="your name" style="width:${Math.max(9,who.length+1)}ch"></h1><p class="lede">${strong} strong ${strong==1?'match is':'matches are'} waiting and ${mot} ${mot==1?'application is':'applications are'} in motion. Here’s your desk.</p></div><aside class="note"><b>Today’s focus</b>Go after ${esc(b.t)} at ${esc(b.c)} — a ${score(b)}% match.<br><button data-act="pick" data-id="${b.id}">Open it</button></aside></section>
<div class="ledger in"><div><b>${jobs.length}</b><span>Roles on my list</span></div><div><b>${strong}</b><span>Strong matches</span></div><div><b>${mot}</b><span>Applications in motion</span></div><div><b>${rs()}</b><span>Résumé strength</span></div></div>`+roles()}
function roles(){return `<div class="cols"><section class="in"><h2>Roles worth my time</h2><input class="find" id="q" placeholder="Search by role, company or skill…" value="${esc(q)}"><div id="jl">${rows()}</div></section><section>${detail()}${resume()}${skills()}</section></div>`}
function board(){return `<div class="board in">${ST.map(function(s,i){var c=jobs.filter(function(j){return j.st==s});return `<section><h2><span>${LB[s]}</span><span class="muted">${c.length}</span></h2>${c.length?c.map(function(j){return `<div class="kc"><b>${esc(j.t)}</b><small>${esc(j.c)}</small>${i>0?`<button data-act="mv" data-id="${j.id}" data-d="-1" aria-label="Move back">←</button>`:''}${i<3?`<button data-act="mv" data-id="${j.id}" data-d="1" aria-label="Move forward">→</button>`:''}</div>`}).join(''):'<div class="empty">Nothing here yet</div>'}</section>`}).join('')}</div>`}
function prep(){var j=find(sel),qs=j.skills.map(function(x){return has(x)?[`Walk me through a time you used ${x} to solve a real problem.`,'You know this one. Pick a story with a number in it.']:[`We use ${x} a lot, and I don’t see it on your résumé. How would you get up to speed?`,'Be honest, then show how fast you learn.']});
qs.push(['Why this company, and why now?','Mention one specific thing about '+j.c+'.'],['What questions do you have for us?','Prepare three before you walk in.']);
return `<div class="cols prep in"><section><h2>Prep for ${esc(j.t)} at ${esc(j.c)}</h2><ol>${qs.map(function(x){return `<li><div>${esc(x[0])}<small>${esc(x[1])}</small></div></li>`}).join('')}</ol></section><section>${detail()}</section></div>`}
function render(){var T=[['today','Today'],['roles','Roles'],['tracker','Tracker'],['prep','Interview prep']];
$('bar').innerHTML=`<div class="brand"><svg viewBox="0 0 24 24"><path d="M21 3 3 10l7 3 3 7z"/><path d="M10 13 21 3"/></svg>Career<em>Pilot</em></div>${T.map(function(t){return `<button class="tab${view==t[0]?' on':''}" data-act="go" data-v="${t[0]}">${t[1]}</button>`}).join('')}<button class="tab" data-act="theme">Light / Dark</button>`;
$('main').innerHTML=view=='today'?today():view=='roles'?roles():view=='tracker'?board():prep()}
document.addEventListener('click',function(e){var t=e.target.closest('[data-act]');if(!t)return;var a=t.dataset.act,j;
if(a=='go'){view=t.dataset.v;render()}
else if(a=='pick'){sel=+t.dataset.id;if(view!='today'&&view!='roles'&&view!='prep')view='roles';render()}
else if(a=='apply'){find(sel).st='applied';save();render()}
else if(a=='prep'){view='prep';render();window.scrollTo(0,0)}
else if(a=='mv'){j=find(t.dataset.id);j.st=ST[ST.indexOf(j.st)+ +t.dataset.d];save();render()}
else if(a=='rm'){MY=MY.filter(function(x){return x!=t.dataset.s});save();render()}
else if(a=='theme'){var r=document.documentElement,dk=r.dataset.theme?r.dataset.theme=='dark':matchMedia('(prefers-color-scheme:dark)').matches;r.dataset.theme=dk?'light':'dark'}});
document.addEventListener('change',function(e){if(e.target.dataset.tip!==undefined){tips[e.target.dataset.tip].d=e.target.checked?1:0;save();render()}});
document.addEventListener('input',function(e){if(e.target.id=='q'){q=e.target.value;$('jl').innerHTML=rows()}if(e.target.id=='who'){who=e.target.value;e.target.style.width=Math.max(9,who.length+1)+'ch';save()}});
document.addEventListener('keydown',function(e){
    if(e.target.id=='ns'&&e.key=='Enter'&&e.target.value.trim()){
        var v=e.target.value.trim();
        if(!has(v))MY.push(v);
        save();
        render();
        var n=$('ns');
        if(n)n.focus()
    }
});


const API_BASE_URL = window.CAREERPILOT_API_URL || '';

async function loadProfile() {
    try {
        const response = await fetch(
            `${API_BASE_URL}/api/profile/name`
        );

        if (!response.ok) {
            throw new Error(
                `Profile API error: ${response.status}`
            );
        }

        const data = await response.json();

        who = data.name || '';
        save();
        render();

    } catch (error) {
        console.error('Profile loading error:', error);
    }
}

// Initial rendering
render();
loadProfile();


})();