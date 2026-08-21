/* ==========================================================================
   SFC — ROUND 2.  Three concepts, one corrected content model.
   Content authority: CONTENT.md (Notion doc > live site > feedback > old code)
   ========================================================================== */
(function(){
"use strict";

var RM = window.matchMedia("(prefers-reduced-motion: reduce)");

/* -------------------------------------------------------------- helpers */
function $(s,r){ return (r||document).querySelector(s); }
function $$(s,r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); }
function clamp(v,a,b){ return v<a?a:v>b?b:v; }
function rnd(seed){ var x=Math.sin(seed*12.9898)*43758.5453; return x-Math.floor(x); }
function esc(s){ return String(s).replace(/[&<>"]/g,function(c){
  return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
function fmt(n){ return n>=1000 ? n.toLocaleString("en-US") : String(n); }
function debounce(fn,ms){ var t; return function(){ clearTimeout(t); t=setTimeout(fn,ms); }; }

var tasks=[], running=false;
function raf(fn){ tasks.push(fn); if(!running){ running=true; requestAnimationFrame(tick);} return fn; }
function unraf(fn){ var i=tasks.indexOf(fn); if(i>-1) tasks.splice(i,1); }
function tick(t){
  for(var i=0;i<tasks.length;i++){ try{ tasks[i](t); }catch(e){} }
  if(tasks.length) requestAnimationFrame(tick); else running=false;
}
function clearTasks(){ tasks.length=0; }

/* ======================================================================
   CONTENT — every string traceable to CONTENT.md
   ====================================================================== */

/* 27 real face crops today. Client wants 150–200 cycling; POOL is the hook —
   drop more files in assets/faces/ and raise POOL_N, nothing else changes. */
var POOL_N = 27;
var FACES=[]; for(var fi=1; fi<=POOL_N; fi++){
  FACES.push("assets/faces/face-"+(fi<10?"0":"")+fi+".jpg"); }

var PHOTO={
  talk:"assets/photos/conversation.jpg",   talkS:"assets/photos/conversation@900.jpg",
  panel:"assets/photos/panel.jpg",         panelS:"assets/photos/panel@900.jpg",
  room:"assets/photos/room-wide.jpg",      roomS:"assets/photos/room-wide@900.jpg",
  aud:"assets/photos/room-audience.jpg",
  group:"assets/photos/group.jpg",         groupS:"assets/photos/group@800.jpg"
};

/* CONTENT.md §1.11 — TODO-CLIENT: list is outdated, awaiting replacement */
var LOGOS=[
 {n:"First Internet Bank",f:"first-internet-bank.png"},
 {n:"Live Oak Bank",f:"live-oak-bank.png"},
 {n:"Huntington",f:"huntington.png"},
 {n:"Main Street Capital",f:"main-street-capital.png"},
 {n:"Search Fund Ventures",f:"search-fund-ventures.png"},
 {n:"PROX Capital",f:"prox-capital.png"},
 {n:"STREAM Capital Partners",f:"stream-capital-partners.png"},
 {n:"Cayne Crossing",f:"cayne-crossing.png"},
 {n:"Hollywell Partners",f:"hollywell-partners.png"},
 {n:"Feta",f:"feta.png"},
 {n:"Oberle",f:"oberle.png"},
 {n:"New CoRisk",f:"new-corisk.png"},
 {n:"Aspen HR",f:"aspen-hr.png"},
 {n:"System Six",f:"system-six.png"},
 {n:"Appletree",f:"appletree.png"},
 {n:"Albrecht Law",f:"albrecht-law.png"},
 {n:"Barlow & Williams",f:"barlow-williams.png"},
 {n:"SMB Law Group",f:"smb-law-group.png"},
 {n:"Cullen & Dykman",f:"cullen-dykman.png"},
 {n:"Baker Newman Noyes",f:"baker-newman-noyes.png"}
];

/* CONTENT.md §3.4 — Cohort 1. The strongest proof we have. */
var COHORT=[
 {n:12,l:"Searchers in Cohort 1"},
 {n:6, l:"Acquisitions &amp; ventures"},
 {n:4, l:"Closed acquisitions", em:true},
 {n:6, l:"Still actively searching"}
];
var COHORT_ROWS=[
 {k:"Searchers in the cohort", v:"12"},
 {k:"Acquisitions &amp; entrepreneurial ventures", v:"6"},
 {k:"Closed acquisitions by members", v:"4", em:true},
 {k:"Ground-up franchise startup", v:"1"},
 {k:"Ground-up private healthcare SMB", v:"1"},
 {k:"Still active searchers", v:"6"},
 {k:"Exploring career alternatives", v:"4"}
];

/* CONTENT.md §3.2 — member benefits. "Getting Started" omitted: source doc
   duplicates Tactical Support there, real copy is TODO-CLIENT. */
var BENEFITS=[
 {t:"Dedicated Monthly Peer Accountability Group",
  p:'&ldquo;Hey, does anyone want a peer group?&rdquo; posts only last a month or two. Real peer '+
    'groups gather to discuss goals, keep momentum, troubleshoot blockers, and track key metrics. '+
    'We&rsquo;re not gonna &ldquo;hustle culture&rdquo; you &mdash; but we will help you build '+
    'momentum, sanity-check your pipeline, and track what matters so your Search doesn&rsquo;t stall.'},
 {t:"Weekly Expert Deal Team Office Hours",
  p:'Live sessions where Searchers bring current challenges and get direct feedback from deal '+
    'experts and ETA advisors. A space to pressure-test your thinking, stress-check deals, or just '+
    'ask the hard questions out loud.'},
 {t:"Private Community",
  p:'Where most of the in-between moments happen &mdash; quick questions, deal reviews, progress '+
    'updates, quiet encouragement. Searchers talking to Searchers, with advisors chiming in when it '+
    'counts. Active, but not noisy: <em>signal &gt; spam</em>.'},
 {t:"Tactical Support",
  p:'Going through launch planning, IOI/LOI negotiation, or diligence? One-on-one tactical calls '+
    'with our team of ETA experts. Short, practical sessions to help you make real decisions '+
    'without losing momentum.'},
 {t:"Deep Resource Access &amp; ETA Discounts",
  p:'Not &ldquo;templates&rdquo; &mdash; living documents. Deal memos. Post-close onboarding plans. '+
    'Diligence workflows. All built by people in the game, not theory writers. Plus thousands in '+
    'savings working with our expert network.'}
];

/* CONTENT.md §3.6 — the real pricing model. Replaces $1,499/yr. */
var TIERS=[
 {k:"SFC Basic", price:"Free", per:"", min:"Always free",
  d:"The front door. No application, no cost.",
  f:["Monthly virtual webinars","Newsletter","Local meetups","Free resource library"],
  cta:"Join the list", cls:"free"},
 {k:"SFC Pro", price:"$99", per:"/ month", min:"3 month minimum",
  d:"The smaller room. Where the work actually gets done.",
  f:["Dedicated &amp; facilitated monthly accountability peer group",
     "Weekly mentor &amp; expert-led office hours",
     "Priority LOI deal support",
     "Curated industry-based resources",
     "Thousands in savings across software &amp; preferred deal team",
     "Access to SFC premium events"],
  cta:"Start your application", cls:"feat", em:true},
 {k:"SB Success", price:"Let&rsquo;s talk", per:"", min:"By conversation",
  d:"For searchers who want the deal team on speed dial.",
  f:["Everything in SFC Pro","Priority access","1:1 support"],
  cta:"Enquire", cls:""}
];

/* CONTENT.md §2.9 + §4.4 — real events, honestly tiered.
   TODO-CLIENT: confirm exact free/paid/members-only split per event. */
var EVENTS=[
 {t:"Monthly virtual webinars", s:"Panels and lender AMAs, online", tier:"free", c:"Open to all"},
 {t:"Local meetups &amp; networking", s:"NYC and beyond, in person", tier:"free", c:"Open to all"},
 {t:"ETA Deal Team Day", s:"NYC &amp; Miami &mdash; a full day with the people who get deals done",
  tier:"prem", c:"Ticketed"},
 {t:"ETA Capital Forum", s:"Capital Raise 101 &middot; ETA Debt Deep Dive &middot; Collaborative Capital",
  tier:"prem", c:"Ticketed"},
 {t:"Weekly office hours", s:"Bring a live deal question to the deal team", tier:"pro",
  c:"SFC Pro members"}
];

/* CONTENT.md §1.6 rows 1–2 (kept) + live site §2.2 framing */
var PROBLEMS=[
 {n:"Problem 01", h:"Credibility",
  p:"A thesis and a spreadsheet is not a reason for a broker to call you back. You have no track "+
    "record yet, and everyone you need &mdash; lenders, sellers, investors &mdash; is pricing that in."},
 {n:"Problem 02", h:"Doing it alone",
  p:"Searching is isolating, overwhelming and resource-intensive. Nobody at home can tell you "+
    "whether month 14 with no LOI is normal. It is."},
 {n:"So we built", h:"A room you keep showing up to",
  p:"Free webinars, meetups and networking since 2020. The same people in them, month after month, "+
    "which is the only way anyone ends up vouching for you."},
 {n:"And then", h:"A smaller room",
  p:"SearcherBoost: a facilitated peer group that notices when you go quiet, and a deal team you "+
    "can put a live question to on a Wednesday."}
];

/* CONTENT.md §3.5 */
var FIT_YES=["Full-time and/or seriously active Searchers, any phase of the journey",
 "Self-funded or traditional Searchers",
 "People actively working deals, building pipelines, or pushing toward LOI and closing"];
var FIT_NO=["Browsers still &ldquo;exploring ETA&rdquo;",
 "People looking for a passive course or a one-off download",
 "Anyone who isn&rsquo;t ready to show up and do the work"];

/* CONTENT.md §3.2 + §2.6 + §4.4 — resources, free and discounted */
var RESOURCES=[
 {tag:"free", t:"Free", h:"Newsletter &amp; webinar archive",
  p:"Monthly virtual sessions and the writing that goes out to the list first."},
 {tag:"free", t:"Free", h:"Interviews &amp; deal walkthroughs",
  p:"Searchers and operators talking through what actually happened, start to finish."},
 {tag:"pro", t:"Pro", h:"Living documents",
  p:"Deal memos, post-close onboarding plans, diligence workflows. Maintained, not archived."},
 {tag:"pro", t:"Pro", h:"ETA discounts",
  p:"Thousands in savings across software products and the preferred deal team network."}
];

/* CONTENT.md §3.8 — first real named story */
var GRANIA={
 quote:'She spent well over a year circling deals without momentum. After joining, she shifted her '+
   'mindset, met her deal team, and closed <em>Associated Photo &amp; Imaging</em> 120 days later.',
 name:"Grania Michel", biz:"Associated Photo &amp; Imaging",
 tail:'With support from her peer group and the experts, she turned hesitancy into clarity &mdash; '+
   'and now runs the business full-time.'
};

/* CONTENT.md §1.9 — placeholder quotes, NOT real. Grania is the only real one.
   TODO-CLIENT: replace with real member quotes. */
var TST=[
 {q:'I brought a deal to office hours at about 60% conviction and left at 20% &mdash; which felt '+
    'terrible and <em>saved me roughly $90,000 of diligence</em> I was three days from spending.',
  by:'Illustrative', ctx:'placeholder &mdash; awaiting real quote'},
 {q:'I didn&rsquo;t need more content. There is infinite content. <em>I needed a group that would '+
    'notice if I went quiet for two weeks.</em>',
  by:'Illustrative', ctx:'placeholder &mdash; awaiting real quote'},
 {q:'Showing up in the same rooms for a year changed how those calls went. <em>Not because of a '+
    'logo.</em> Because I stopped sounding like I&rsquo;d just started.',
  by:'Illustrative', ctx:'placeholder &mdash; awaiting real quote'}
];

/* CONTENT.md §1.7 — stages; cadence labels corrected per §5 row 4 */
var STAGES=[
 {t:"Exploring",  s:"0–6 months",     d:"thesis, funding path, first calls"},
 {t:"Searching",  s:"12–24 months",   d:"outreach, CIMs, brokers, no's"},
 {t:"Under LOI",  s:"60–120 days",    d:"diligence, SBA 7(a), QoE"},
 {t:"Operator",   s:"day one onward", d:"you own it. now what?"}
];
var SUPPORTS=[
 {t:"Monthly peer group",  s:"facilitated, same group"},
 {t:"Weekly office hours", s:"deal team + mentors"},
 {t:"Tactical 1:1 calls",  s:"LOI &amp; diligence"},
 {t:"Partner network",     s:"legal, lending, QoE, HR"}
];

/* CONTENT.md §3.9 */
var STEPS=[
 {h:"Quick application", p:"A short form. Tell us where you are in your Search."},
 {h:"Reviewed by hand", p:"Every application, by a person. It&rsquo;s what keeps the room strong."},
 {h:"20-minute call", p:"How the program works, and whether it&rsquo;s the right fit &mdash; both ways."},
 {h:"Introduced to the group", p:"If it&rsquo;s a match, you&rsquo;re in and you meet your people."}
];

/* ------------------------------------------------------------- options */
/* ======================================================================
   COMPONENT — honeycomb accent drift (NOT a full reactive field)
   Client: honeycomb as an accent. So this is slow, faint, non-interactive,
   and only ever used behind a hero corner.
   ====================================================================== */
function HexDrift(node){
  var cv=document.createElement("canvas");
  node.appendChild(cv);
  var ctx=cv.getContext("2d",{alpha:true});
  var W=0,H=0,DPR=1,cells=[],alive=true,vis=true;
  var dark=node.dataset.tone==="dark";
  var HW=parseInt(node.dataset.hw||"96",10);

  function build(){
    var r=node.getBoundingClientRect();
    W=Math.max(1,r.width); H=Math.max(1,r.height);
    DPR=Math.min(window.devicePixelRatio||1,2);
    cv.width=Math.round(W*DPR); cv.height=Math.round(H*DPR);
    cv.style.width=W+"px"; cv.style.height=H+"px";
    ctx.setTransform(DPR,0,0,DPR,0,0);
    var hh=HW*1.1547, cols=Math.ceil(W/HW)+2, rows=Math.ceil(H/(hh*.75))+2;
    cells=[]; var i=0;
    for(var r2=-1;r2<rows;r2++){
      for(var c=-1;c<cols;c++){
        var s=rnd(++i*3.7);
        if(s<.52) continue;                 /* sparse: an accent, not a wall */
        cells.push({x:c*HW+(r2%2?HW/2:0), y:r2*hh*.75, ph:rnd(i*2.2)*Math.PI*2,
                    sp:.3+rnd(i*4.4)*.4, a:.5+rnd(i*6.1)*.5});
        if(cells.length>110) break;
      }
      if(cells.length>110) break;
    }
  }
  function hexPath(x,y,w,hh){
    var hw=w/2, q=hh/2, q2=q*.5;
    ctx.beginPath();
    ctx.moveTo(x,y-q); ctx.lineTo(x+hw,y-q2); ctx.lineTo(x+hw,y+q2);
    ctx.lineTo(x,y+q); ctx.lineTo(x-hw,y+q2); ctx.lineTo(x-hw,y-q2);
    ctx.closePath();
  }
  var t0=0;
  function frame(t){
    if(!alive||!vis) return;
    if(!t0) t0=t;
    var e=(t-t0)/1000;
    var hh=HW*1.1547;
    ctx.clearRect(0,0,W,H);
    for(var i=0;i<cells.length;i++){
      var c=cells[i];
      var amb=RM.matches?0:Math.sin(e*c.sp+c.ph)*3.5;
      ctx.strokeStyle = dark
        ? "rgba(255,255,255,"+(0.06*c.a).toFixed(3)+")"
        : "rgba(16,16,16,"+(0.055*c.a).toFixed(3)+")";
      ctx.lineWidth=1;
      hexPath(c.x, c.y+amb, HW-6, hh-6);
      ctx.stroke();
    }
  }
  build();
  var io=new IntersectionObserver(function(en){ vis=en[0].isIntersecting; },{rootMargin:"120px"});
  io.observe(node);
  var ro=new ResizeObserver(debounce(build,180)); ro.observe(node);
  raf(frame);
  return {destroy:function(){ alive=false; unraf(frame); io.disconnect(); ro.disconnect(); }};
}

/* ======================================================================
   COMPONENT — face mosaic, with cycling
   Client: "rather than a static set of faces, explore pulling from a larger
   pool and rotating/cycling through."
   ====================================================================== */
function Mosaic(node){
  var scatter=node.dataset.force==="scatter";
  var count=parseInt(node.dataset.tiles||"27",10);
  var hw=parseInt(node.dataset.hw||"96",10);
  var cycling=(node.dataset.cycle||"cycle")==="cycle" && !RM.matches;
  var stage=document.createElement("div");
  stage.className="mosaic-stage";
  node.appendChild(stage);
  var timer=null;

  function layout(){
    var W=node.clientWidth;
    var HW=Math.max(50,Math.min(hw,W/6.4));
    var hh=HW*1.1547, gap=scatter?9:5;
    var pitchX=HW+gap, pitchY=pitchX*1.1547*.75;
    var cols=Math.max(3,Math.floor((W+gap)/pitchX));
    var slots=[], row=0;
    while(slots.length<count){
      var per=cols-(row%2?1:0);
      for(var c=0;c<per;c++)
        slots.push({x:((row%2)?pitchX/2:0)+c*pitchX, y:row*pitchY});
      row++;
    }
    var blanks=slots.length-count;
    var emeraldAt=blanks>1 ? count+Math.floor(blanks/2) : -1;
    var html="";
    slots.forEach(function(sl,n){
      var jx=0,jy=0,rot=0;
      if(scatter){ jx=(rnd(n*7.3)-.5)*HW*.45; jy=(rnd(n*3.1)-.5)*hh*.3;
                   rot=(rnd(n*9.7)-.5)*8; }
      var pos="left:"+(sl.x+jx).toFixed(1)+"px;top:"+(sl.y+jy).toFixed(1)+"px;width:"+HW+
        "px;height:"+hh.toFixed(1)+"px"+(rot?";rotate:"+rot.toFixed(1)+"deg":"");
      if(n<count){
        html+='<div class="cell pre" data-i="'+n+'" style="'+pos+'">'+
          '<div class="cell-lift"><div class="cell-face">'+
          '<img src="'+FACES[n%FACES.length]+'" alt="" loading="lazy" decoding="async">'+
          '</div></div><span class="cell-cap">SFC member <br>New York</span></div>';
      } else {
        html+='<div class="cell pre'+(n===emeraldAt?" emer":" blank")+'" data-i="'+n+
          '" style="'+pos+'"><div class="cell-lift"><div class="cell-face"></div></div></div>';
      }
    });
    stage.innerHTML=html;
    stage.style.width=(cols*pitchX-gap)+"px";
    var wallH=(row-1)*pitchY+hh;
    stage.style.height=wallH.toFixed(1)+"px";
    if(node.dataset.wallvar)
      document.documentElement.style.setProperty("--wall-h",wallH.toFixed(1)+"px");
    stagger(stage);
    if(cycling) startCycle();
  }

  /* one tile at a time fades to another member from the pool. With 27 files
     and 27 slots this re-shows the same people; the moment the pool is larger
     than the wall it reads as a network bigger than the grid. */
  function startCycle(){
    stopCycle();
    var imgs=$$(".cell:not(.blank):not(.emer) .cell-face img",stage);
    if(!imgs.length) return;
    var k=0;
    timer=setInterval(function(){
      if(document.hidden) return;
      var el=imgs[Math.floor(rnd(++k*4.7)*imgs.length)];
      if(!el) return;
      var next=FACES[Math.floor(rnd(k*9.3)*FACES.length)];
      if(next===el.getAttribute("src")) return;
      el.classList.add("swap");
      setTimeout(function(){
        el.setAttribute("src",next);
        el.classList.remove("swap");
      },560);
    },2600);
  }
  function stopCycle(){ if(timer){ clearInterval(timer); timer=null; } }

  layout();
  var ro=new ResizeObserver(debounce(layout,180)); ro.observe(node);
  return {destroy:function(){ stopCycle(); ro.disconnect(); }};
}

function stagger(root){
  var cells=$$(".cell",root);
  if(RM.matches){ cells.forEach(function(c){c.classList.remove("pre");}); return; }
  var io=new IntersectionObserver(function(en){
    en.forEach(function(e){
      if(!e.isIntersecting) return;
      cells.forEach(function(c,i){
        var d=parseInt(c.dataset.i||i,10);
        setTimeout(function(){ c.classList.remove("pre"); c.classList.add("in"); },
          22*d + rnd(d*5.5)*110);
      });
      io.disconnect();
    });
  },{threshold:.05,rootMargin:"0px 0px -8% 0px"});
  io.observe(root);
}

/* ======================================================================
   COMPONENT — partner logos, plain (no hexagons)
   ====================================================================== */
function Logos(node){
  var mode=node.dataset.force||"marquee";
  function item(l){
    return '<div class="logo-i" title="'+esc(l.n)+'">'+
      '<img src="assets/logos/'+l.f+'" alt="'+esc(l.n)+'" loading="lazy" decoding="async"></div>';
  }
  if(mode==="grid"){
    node.classList.remove("logos");
    node.className="logos-grid";
    node.innerHTML=LOGOS.map(item).join("");
    return {destroy:function(){}};
  }
  node.style.setProperty("--tick-dur",node.dataset.dur||"64s");
  var one=LOGOS.map(item).join("");
  var track=document.createElement("div");
  track.className="logos-track";
  track.innerHTML=one+one;
  node.appendChild(track);
  function pause(){ node.classList.add("paused"); }
  function play(){ node.classList.remove("paused"); }
  node.addEventListener("pointerenter",pause);
  node.addEventListener("pointerleave",play);
  return {destroy:function(){}};
}

/* ======================================================================
   COMPONENT — count-up
   ====================================================================== */
function Counters(root){
  var els=$$("[data-count]",root);
  if(!els.length) return;
  var io=new IntersectionObserver(function(en){
    en.forEach(function(e){
      if(!e.isIntersecting) return;
      var el=e.target, to=parseFloat(el.dataset.count), suf=el.dataset.suffix||"";
      io.unobserve(el);
      if(RM.matches){ el.textContent=fmt(to)+suf; return; }
      var t0=null, dur=1150+rnd(to)*420;
      function step(t){
        if(!t0) t0=t;
        var p=clamp((t-t0)/dur,0,1), e2=1-Math.pow(2,-10*p);
        el.textContent=fmt(p>=1?to:Math.round(to*e2))+(p>=1?suf:"");
        if(p<1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  },{threshold:.5});
  els.forEach(function(el){ el.textContent="0"; io.observe(el); });
}

/* ======================================================================
   COMPONENT — scroll reveals + line reveals + scroll-linked rails
   ====================================================================== */
function Reveals(root){
  var groups={};
  $$("[data-rv]",root).forEach(function(el){
    var g=el.dataset.rv||"0"; (groups[g]=groups[g]||[]).push(el);
  });
  var io=new IntersectionObserver(function(en){
    en.forEach(function(e){
      if(!e.isIntersecting) return;
      var el=e.target, i=parseInt(el.dataset.rvi||"0",10);
      setTimeout(function(){ el.classList.add("shown"); }, i*90);
      io.unobserve(el);
    });
  },{threshold:.07,rootMargin:"0px 0px -6% 0px"});
  Object.keys(groups).forEach(function(g){
    groups[g].forEach(function(el,i){ el.dataset.rvi=i; io.observe(el); });
  });

  /* headline lines, revealed by clipping */
  var lineIo=new IntersectionObserver(function(en){
    en.forEach(function(e){
      if(!e.isIntersecting) return;
      var el=e.target;
      $$(".ln>span",el).forEach(function(s,i){ s.style.transitionDelay=(i*105)+"ms"; });
      el.classList.add("shown");
      lineIo.unobserve(el);
    });
  },{threshold:.2});
  $$(".rv-lines",root).forEach(function(el){ lineIo.observe(el); });
}

/* scroll-linked progress rail: fills as its section passes the viewport */
function Rails(root){
  var rails=$$(".rail",root);
  if(!rails.length||RM.matches) return null;
  function frame(){
    for(var i=0;i<rails.length;i++){
      var sec=rails[i].parentElement;
      var r=sec.getBoundingClientRect();
      var vh=window.innerHeight;
      var p=clamp((vh*.85-r.top)/(r.height+vh*.35),0,1);
      rails[i].firstElementChild.style.setProperty("--p",(p*100).toFixed(1)+"%");
    }
  }
  raf(frame);
  return {destroy:function(){ unraf(frame); }};
}

/* ======================================================================
   COMPONENT — radial journey, rebuilt for legibility
   Client: "prefer this over the linear version… could be easier to
   understand at first glance." So: labelled rings, a legend, plain
   language, and hub-and-spoke that reads as one hop, not a web.
   ====================================================================== */
function flatHex(cx,cy,w){
  var hw=w/2, hh=w*.866/2;
  return "M"+(cx-hw*.5)+","+(cy-hh)+" L"+(cx+hw*.5)+","+(cy-hh)+" L"+(cx+hw)+","+cy+
         " L"+(cx+hw*.5)+","+(cy+hh)+" L"+(cx-hw*.5)+","+(cy+hh)+" L"+(cx-hw)+","+cy+" Z";
}
function Journey(node){
  var W=1080, H=680, cx=W/2, cy=H/2;
  var Rs=250;      /* stage ring radius */
  var s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Where you are in your Search, '+
        'and how the Coalition plugs in at each stage">';

  /* the ring itself, so the four stages read as positions on one loop */
  s+='<circle class="jn-ring" cx="'+cx+'" cy="'+cy+'" r="'+Rs+'"/>';

  /* hub */
  s+='<path class="jn-hub" d="'+flatHex(cx,cy,168)+'"/>';
  s+='<text class="jn-hub-t" x="'+cx+'" y="'+(cy-6)+'" text-anchor="middle" '+
     'style="font-size:19px">Search Fund</text>';
  s+='<text class="jn-hub-t" x="'+cx+'" y="'+(cy+16)+'" text-anchor="middle" '+
     'style="font-size:19px">Coalition</text>';
  s+='<text class="jn-hub-s" x="'+cx+'" y="'+(cy+38)+'" text-anchor="middle">SINCE 2020</text>';

  /* four stages, evenly spaced, each a plain-language label */
  STAGES.forEach(function(st,i){
    var a=(-Math.PI/2)+(i/STAGES.length)*Math.PI*2;
    var x=cx+Math.cos(a)*Rs, y=cy+Math.sin(a)*Rs;
    /* spoke from hub edge to node edge — one clear hop */
    s+='<path class="jn-path" data-draw d="M'+(cx+Math.cos(a)*96)+','+(cy+Math.sin(a)*84)+
       ' L'+(x-Math.cos(a)*86)+','+(y-Math.sin(a)*76)+'"/>';
    s+='<g class="jn-node">'+
       '<path class="jn-plate" d="'+flatHex(x,y,170)+'"/>'+
       '<text class="jn-num" x="'+x+'" y="'+(y-30)+'" text-anchor="middle">0'+(i+1)+'</text>'+
       '<text class="jn-lab" x="'+x+'" y="'+(y-6)+'" text-anchor="middle">'+esc(st.t)+'</text>'+
       '<text class="jn-sub" x="'+x+'" y="'+(y+14)+'" text-anchor="middle">'+esc(st.s)+'</text>'+
       '<text class="jn-sub" x="'+x+'" y="'+(y+32)+'" text-anchor="middle" '+
         'style="font-size:8.5px">'+esc(st.d)+'</text>'+
       '</g>';
  });
  s+='</svg>';
  node.innerHTML=s;

  var svg=$("svg",node);
  $$("[data-draw]",svg).forEach(function(p,i){
    var L=p.getTotalLength();
    p.style.setProperty("--len",L.toFixed(1));
    p.style.transitionDelay=(120+i*110)+"ms";
  });
  $$(".jn-node",svg).forEach(function(g,i){ g.style.transitionDelay=(300+i*120)+"ms"; });

  var io=new IntersectionObserver(function(en){
    if(!en[0].isIntersecting) return;
    node.classList.add("drawn");
    io.disconnect();
  },{threshold:.2});
  io.observe(node);
  return {destroy:function(){ io.disconnect(); }};
}

/* ======================================================================
   COMPONENT — Certified Searcher badge (kept: client likes the idea)
   ====================================================================== */
function Badge(node){
  var S=270, c=S/2, ring="";
  for(var i=0;i<48;i++){
    var a=(i/48)*Math.PI*2, r1=c-9, r2=c-(i%4===0?16:12.5);
    ring+='<line x1="'+(c+Math.cos(a)*r1).toFixed(1)+'" y1="'+(c+Math.sin(a)*r1).toFixed(1)+
      '" x2="'+(c+Math.cos(a)*r2).toFixed(1)+'" y2="'+(c+Math.sin(a)*r2).toFixed(1)+
      '" stroke="rgba(255,255,255,.3)" stroke-width="1"/>';
  }
  node.innerHTML=
   '<div class="badge-wrap"><svg class="badge-svg" width="'+S+'" height="'+S+'" viewBox="0 0 '+S+' '+S+'">'+
     '<g class="badge-ring">'+ring+'</g>'+
     '<path class="badge-plate" d="'+flatHex(c,c,S-50)+'"/>'+
     '<path class="badge-hexline" d="'+flatHex(c,c,S-74)+'"/>'+
     '<text x="'+c+'" y="'+(c-13)+'" text-anchor="middle" style="font-family:var(--sans);'+
       'font-weight:600;font-size:38px;fill:#fff;letter-spacing:-.02em">SFC</text>'+
     '<text x="'+c+'" y="'+(c+12)+'" text-anchor="middle" style="font-family:var(--mono);'+
       'font-size:8.5px;letter-spacing:.2em;fill:#fff">CERTIFIED SEARCHER</text>'+
     '<text x="'+c+'" y="'+(c+33)+'" text-anchor="middle" style="font-family:var(--mono);'+
       'font-size:9px;letter-spacing:.1em;fill:var(--emerald)">CONCEPT · NOT YET ISSUED</text>'+
     '<g class="badge-tick"><path d="'+flatHex(c,c+60,19)+'" fill="var(--emerald)"/>'+
       '<path d="M'+(c-5)+','+(c+60)+' l4,4 l7,-8" fill="none" stroke="#000" stroke-width="1.8" '+
       'stroke-linecap="round"/></g>'+
   '</svg></div>';
  var line=$(".badge-hexline",node);
  if(line) line.style.setProperty("--len",line.getTotalLength().toFixed(1));
  var io=new IntersectionObserver(function(en){
    if(en[0].isIntersecting){ node.classList.add("in-view"); io.disconnect(); }
  },{threshold:.35});
  io.observe(node);
  var crit=node.parentElement && $(".badge-crit",node.parentElement);
  if(crit){
    $$("li",crit).forEach(function(li,i){ li.style.transitionDelay=(280+i*120)+"ms"; });
    var io2=new IntersectionObserver(function(en){
      if(en[0].isIntersecting){ crit.classList.add("in-view"); io2.disconnect(); }
    },{threshold:.3});
    io2.observe(crit);
  }
  return {destroy:function(){ io.disconnect(); }};
}


/* ======================================================================
   COMPONENT — pinned horizontal card sequence
   Maps how far the reader has scrolled through the tall outer section onto
   each card's X position. Continuous, not stepped: at any scroll offset one
   card is centred and its neighbours are part-way in or out.

   Nothing is hijacked — we read scroll position and position cards from it,
   so flicking past behaves exactly like a normal long section.
   ====================================================================== */
function Seq(node){
  var cards=$$(".seq-card",node);
  var pips=$$(".seq-pips i",node);
  var n=cards.length;
  if(!n) return null;

  /* the effect needs real motion and a viewport with room for two columns */
  function eligible(){
    return !RM.matches && window.innerWidth>900 && window.innerHeight>560;
  }
  var on=false;
  function setMode(){
    var want=eligible();
    if(want===on) return;
    on=want;
    node.classList.toggle("static",!want);
    if(!want){
      cards.forEach(function(c){
        c.style.removeProperty("--x"); c.style.removeProperty("--y");
        c.style.removeProperty("--s"); c.style.removeProperty("--o");
        c.style.removeProperty("--r");
      });
    } else { frame(); }
  }

  /* Each card travels bottom-right -> centre -> top-right.
     d is its distance from centre stage: -1 = still arriving from the bottom
     right, 0 = centred and full size, +1 = leaving through the top right. */
  function place(el,d){
    var ad=Math.min(Math.abs(d),1.6);
    /* the diagonal: x is positive at both ends (right side), y swings
       bottom -> centre -> top, so the path is a shallow V toward the corner */
    var x =  ad*ad*46;                 /* px-percent of stage width, eased */
    var y =  d<0 ?  ad*54 : -ad*54;    /* below when arriving, above when leaving */
    var sc = 1-ad*0.34;                /* full size only at the centre */
    var o  = ad>1.15 ? 0 : 1-Math.pow(ad/1.15,1.7);
    var r  = d*4.5;                    /* a little rotation, so it reads as flight */
    el.style.setProperty("--x",x.toFixed(2));
    el.style.setProperty("--y",y.toFixed(2));
    el.style.setProperty("--s",Math.max(0.5,sc).toFixed(3));
    el.style.setProperty("--o",Math.max(0,o).toFixed(3));
    el.style.setProperty("--r",r.toFixed(2));
    el.setAttribute("aria-hidden",ad>0.5?"true":"false");
  }

  function frame(){
    if(!on) return;
    var r=node.getBoundingClientRect();
    var travel=Math.max(1,node.offsetHeight-window.innerHeight);
    var p=clamp(-r.top/travel,0,1);
    /* hold a beat at the start and end so the first and last card land properly */
    var pos=clamp(p*(n-1+0.5)-0.25,0,n-1);
    var active=Math.round(pos);
    for(var i=0;i<n;i++) place(cards[i],i-pos);
    for(var j=0;j<pips.length;j++) pips[j].classList.toggle("on",j===active);
  }

  setMode();
  raf(frame);
  window.addEventListener("resize",debounce(function(){ setMode(); frame(); },140));
  return {destroy:function(){ unraf(frame); }};
}

/* ======================================================================
   COMPONENT — hero reveal
   The hero is sticky; the sheet after it rides over the top. All this does is
   fade the hero out as it gets covered, so the pinned frame does not sit
   bright and fully lit behind a sheet that has already covered it.
   ====================================================================== */
function HeroReveal(node){
  if(RM.matches || window.innerWidth<=760) return null;
  var inner=$(".wrap-w",node) || node.firstElementChild;
  /* While pinned, the hero's own rect.top is stuck at 0 — so progress has to be
     read from the HOST, which is the element that actually scrolls. */
  var host=node.closest(".reveal-host")||node;
  function frame(){
    var r=host.getBoundingClientRect();
    var vh=window.innerHeight||1;
    /* The host is one viewport plus the travel distance. The hero only needs to
       fade across the travel part — the stretch where the sheet is actually
       crossing it — so measure from the point the sheet starts climbing. */
    var travel=Math.max(1,(host.offsetHeight||vh)-vh);
    var p=clamp((-r.top)/travel,0,1);
    if(inner){
      inner.style.opacity=(1-p).toFixed(3);
      /* settle back a little, so being covered reads as depth not a wipe */
      inner.style.transform="translate3d(0,"+(p*-34).toFixed(1)+"px,0) scale("+
        (1-p*0.045).toFixed(4)+")";
    }
  }
  frame();
  raf(frame);
  return {destroy:function(){ unraf(frame); }};
}


/* ======================================================================
   COMPONENT — benefit track
   Slides ONE element (the rail) rather than positioning five cards, so the
   whole run is a single composited layer. Scroll position through the tall
   outer section maps to how far the rail has travelled; three cards are in
   view at any moment and the rest are parked off either edge.
   ====================================================================== */
function BTrack(node){
  var rail=$(".btrack-rail",node);
  var view=$(".btrack-view",node);
  var cards=$$(".bcard",node);
  var pips=$$(".btrack-pips i",node);
  if(!rail||!cards.length) return null;

  function eligible(){
    return !RM.matches && window.innerWidth>900 && window.innerHeight>560;
  }
  var on=false;
  function setMode(){
    var want=eligible();
    if(want===on) return;
    on=want;
    node.classList.toggle("static",!want);
    if(!want){
      rail.style.removeProperty("--shift");
      cards.forEach(function(c){ c.classList.remove("near","far"); });
    } else { frame(); }
  }

  function frame(){
    if(!on) return;
    var r=node.getBoundingClientRect();
    var travel=Math.max(1,node.offsetHeight-window.innerHeight);
    var p=clamp(-r.top/travel,0,1);

    /* How far the rail must travel. scrollWidth now includes the rail's own
       leading and trailing padding, which is exactly what we want: the run ends
       with the last card at the same inset the first one started at. */
    var span=Math.max(0,rail.scrollWidth-view.clientWidth);
    /* ease the ends slightly so the first and last card settle rather than stop */
    var e=p<.5 ? 2*p*p : 1-Math.pow(-2*p+2,2)/2;
    rail.style.setProperty("--shift",(span*e).toFixed(1));

    /* mark which cards are actually in the viewport, for emphasis and fade */
    var vl=view.getBoundingClientRect().left;
    var vr=vl+view.clientWidth;
    var active=0, bestD=1e9;
    for(var i=0;i<cards.length;i++){
      var cr=cards[i].getBoundingClientRect();
      var cc=cr.left+cr.width/2;
      var inside=cr.right>vl+8 && cr.left<vr-8;
      cards[i].classList.toggle("far",!inside);
      var d=Math.abs(cc-(vl+view.clientWidth/2));
      if(inside && d<bestD){ bestD=d; active=i; }
      cards[i].classList.toggle("near",false);
    }
    if(cards[active]) cards[active].classList.add("near");
    for(var j=0;j<pips.length;j++) pips[j].classList.toggle("on",j===active);
  }

  setMode();
  raf(frame);
  window.addEventListener("resize",debounce(function(){ setMode(); frame(); },140));
  return {destroy:function(){ unraf(frame); }};
}

/* ======================================================================
   SECTIONS
   ====================================================================== */
/* A glimpse section shows part of a list and links to the page holding all of
   it. `o.link` is {href,label}; without it nothing renders. */
function moreLink(o){
  if(!o || !o.link) return "";
  return '<p class="mt2"><a href="'+o.link.href+'" class="link-arrow">'+
    o.link.label+' &rarr;</a></p>';
}

function tone(o){ return (o&&o.tone==="dark") ? " on-dark" : ""; }
function toneOpt(o){ return tone(o); }

var S={};

S.nav=function(o){
  o=o||{};
  var here=o.page||"";
  var LINKS=[
    ["searcherboost","SearcherBoost","searcherboost.html"],
    ["events","Events","events.html"],
    ["resources","Resources","resources.html"],
    ["about","About","about.html"]
  ];
  return '<nav class="nav'+tone(o)+'"><div class="wrap-w">'+
    '<a class="nav-mark" href="index.html"><span class="m"></span>'+
    'Search&nbsp;Fund&nbsp;Coalition</a>'+
    '<div class="nav-links">'+
      LINKS.map(function(l){
        return '<a href="'+l[2]+'"'+(l[0]===here?' aria-current="page"':'')+'>'+l[1]+'</a>';
      }).join("")+
    '</div>'+
    '<div class="nav-cta"><a href="apply.html" class="btn btn-em hide-sm" '+
      'style="padding:.6em 1.1em;font-size:13px">Apply Now</a></div>'+
  '</div></nav>';
};

S.capture=function(o){
  o=o||{};
  return '<form class="capture" onsubmit="return false">'+
    '<input type="email" placeholder="'+(o.ph||"you@work.com")+'" aria-label="Email address" required>'+
    '<button class="btn'+(o.em?" btn-em":"")+'" type="submit">'+(o.cta||"Join the list")+'</button>'+
  '</form><p class="capture-note">'+
    (o.note||"Free tier. Webinars, newsletter and meetups &mdash; no cost, no application.")+'</p>';
};

/* the problem — live site framing */
S.problem=function(o){
  o=o||{};
  return '<section class="'+(o.pad||"p-big")+toneOpt(o)+'" id="why">'+
    '<div class="wrap">'+
      '<div class="g-2" style="align-items:end;margin-bottom:2.8rem">'+
        '<div data-rv="p"><p class="eyebrow mb2">We get it &mdash; the grind is real</p>'+
          '<h2 class="'+(o.hcls||"h-lg")+'">'+(o.head||'Searching is isolating.<br>Being unknown '+
          'while you do it is <em class="ital">harder</em>.')+'</h2></div>'+
        '<div data-rv="p"><p class="lede maxw">Long hours, constant uncertainty, and doing it alone '+
          '&mdash; it&rsquo;s exhausting. But it doesn&rsquo;t have to be.</p>'+
          (o.toneOpt?'<div class="mt2">'+'</div>':'')+'</div>'+
      '</div>'+
      '<div class="ledger">'+PROBLEMS.map(function(p){
        return '<div data-rv="p"><span class="n">'+esc(p.n)+'</span><h3>'+esc(p.h)+'</h3>'+
          '<p>'+p.p+'</p></div>'; }).join("")+'</div>'+
    '</div></section>';
};

/* who it's for / not for */
S.fit=function(o){
  o=o||{};
  return '<section class="'+(o.pad||"p-big")+tone(o)+'" id="fit">'+
    '<div class="wrap">'+
      '<div class="mb3" style="max-width:46ch" data-rv="f">'+
        '<p class="eyebrow mb1">Honest about fit</p>'+
        '<h2 class="'+(o.hcls||"h-md")+'">'+(o.head||'This is not for everyone, and that&rsquo;s '+
        'the point.')+'</h2></div>'+
      '<div class="fit">'+
        '<div data-rv="f"><h3>SearcherBoost is for</h3><ul>'+
          FIT_YES.map(function(t){ return '<li><span class="hex-bullet em"></span><span>'+t+
            '</span></li>'; }).join("")+'</ul></div>'+
        '<div data-rv="f"><h3>It&rsquo;s not for</h3><ul>'+
          FIT_NO.map(function(t){ return '<li><span class="x"></span><span>'+t+
            '</span></li>'; }).join("")+'</ul></div>'+
      '</div>'+
      '<p class="aside mt3" data-rv="f"><b>Still exploring ETA?</b> Or planning to launch sometime '+
        '&ldquo;next year&rdquo;? We still have free resources for you to check out &mdash; and when '+
        'the time comes, we&rsquo;ll still be here.</p>'+
    '</div></section>';
};

/* member benefits */
S.benefits=function(o){
  o=o||{};
  return '<section class="'+(o.pad||"p-big")+tone(o)+'" id="membership">'+
    '<div class="wrap">'+
      '<div class="g-2 mb3" style="align-items:end">'+
        '<div data-rv="b"><p class="eyebrow mb2">What you&rsquo;ll get as a member</p>'+
          '<h2 class="'+(o.hcls||"h-lg")+'">'+(o.head||'Our #1 goal: the support you need to '+
          '<em class="ital">acquire and operate</em>.')+'</h2></div>'+
        '<div data-rv="b"><p class="lede maxw">SearcherBoost is the byproduct of years of event and '+
          'community-based support from Search Fund Coalition.</p>'+moreLink(o)+'</div>'+
      '</div>'+
      '<div class="bens">'+(o.limit?BENEFITS.slice(0,o.limit):BENEFITS).map(function(b,i){
        return '<div class="ben" data-rv="b"><div class="k">0'+(i+1)+'</div>'+
          '<h3>'+b.t+'</h3><p>'+b.p+'</p></div>'; }).join("")+'</div>'+
    '</div></section>';
};

/* why it works */
S.why=function(o){
  o=o||{};
  return '<section class="'+(o.pad||"p-mid")+tone(o)+'">'+
    '<div class="wrap"><div class="g-side" style="align-items:start">'+
      '<div data-rv="w"><p class="eyebrow mb2">Why it works</p>'+
      '<h2 class="h-md mb2">'+(o.head||'Accountability, perspective, and timely feedback. '+
        '<em class="ital">Week by week.</em>')+'</h2>'+
      '<p class="lede maxw">Not once a quarter. Not after a crisis. We&rsquo;ve seen too many smart, '+
        'motivated Searchers get stuck for months in the wrong deal, or lose momentum because they '+
        'didn&rsquo;t have the right sounding board. Sometimes all it takes is a five-minute '+
        'conversation to change the direction of your Search. That&rsquo;s what this is designed to '+
        'create &mdash; more of those moments, and fewer wasted cycles.</p></div>'+
      '<div data-rv="w"><p class="aside"><b>WE ARE BUILT FOR TEAM PLAYERS.</b> Be prepared to give '+
        'as much as you get. We are your Point Guards on the floor, not a done-for-you service in '+
        'any capacity. Facilitation, support, authenticity, humility and drive all required.</p></div>'+
    '</div></div></section>';
};

/* Cohort 1 proof */
S.proof=function(o){
  o=o||{};
  var mode=o.mode||"tally", body;
  if(mode==="big"){
    body='<div class="proof">'+COHORT.map(function(d){
      return '<div class="p'+(d.em?" em":"")+'" data-rv="pr">'+
        '<div class="n" data-count="'+d.n+'">0</div><div class="l">'+d.l+'</div></div>';
    }).join("")+'</div>';
  } else {
    body='<div class="tally" data-rv="pr">'+COHORT_ROWS.map(function(r){
      return '<div class="r'+(r.em?" em":"")+'"><span class="k">'+r.k+'</span>'+
        '<span class="v" data-count="'+r.v+'">0</span></div>'; }).join("")+'</div>';
  }

  /* `photo` puts everything in one left column and sets a real event photograph
     against it on the right, dissolved into the page from its top and left
     edges. Reads as one composition rather than two columns of stuff. */
  if(o.photo){
    return '<section class="'+(o.pad||"p-big")+tone(o)+'" id="results">'+
      '<div class="wrap"><div class="proof-split">'+
        '<div>'+
          '<p class="eyebrow mb2" data-rv="pr">Cohort 1, by the numbers</p>'+
          '<h2 class="'+(o.hcls||"h-md")+'" data-rv="pr">'+(o.head||'Twelve searchers.<br>'+
            'Four closed acquisitions.')+'</h2>'+
          '<p class="lede mt3" style="max-width:38ch" data-rv="pr">We are here to drive '+
            'successful outcomes &mdash; this is the first cohort&rsquo;s ledger in full, '+
            'including the people still searching.</p>'+
          '<div class="mt3" data-rv="pr">'+body+'</div>'+
        '</div>'+
        /* No data-rv here on purpose: the reveal's transform creates a compositing
   layer, and a masked image inside one gets rasterised at layer size and
   then scaled — which is what made the photograph look soft. */
        '<figure class="photo-dissolve">'+
          /* The source file is only 1600x973 — that is the ceiling, there is no
   sharper original. Default to the large file rather than letting the
   browser pick 800 and upscale it, which reads as blur. */
          '<img src="'+PHOTO.group+'" srcset="'+PHOTO.groupS+' 800w, '+PHOTO.group+' 1600w" '+
            'sizes="(max-width:700px) 100vw, 1600px" '+
            'alt="Around thirty-five members at an SFC breakfast in New York" '+
            'loading="lazy" decoding="async">'+
          '<span class="wash" aria-hidden="true"></span>'+
          /* the aside and the link ride on the photograph, over its darkened
             lower left — off the text column, and closing the gap under it */
          '<figcaption class="ph-overlay">'+
            '<span class="aside"><b>SearcherBoost is not a cost center.</b> It is an '+
              'investment in our individual and ecosystem success.</span>'+
            (o.link?'<a href="'+o.link.href+'" class="link-arrow">'+o.link.label+
              ' &rarr;</a>':'')+
          '</figcaption>'+
        '</figure>'+
      '</div></div></section>';
  }

  return '<section class="'+(o.pad||"p-big")+tone(o)+'" id="results">'+
    '<div class="wrap"><div class="opt-wrap mb3">'+
      '<div style="max-width:44ch"><p class="eyebrow mb1">Cohort 1, by the numbers</p>'+
        '<h2 class="'+(o.hcls||"h-md")+'">'+(o.head||'Twelve searchers. Four closed acquisitions.')+
        '</h2></div>'+moreLink(o)+'</div>'+
      '<div class="g-2" style="align-items:start">'+body+
        '<div><p class="lede maxw" data-rv="pr">We are here to drive successful outcomes &mdash; '+
          'and this is the first cohort&rsquo;s ledger, in full, including the people still '+
          'searching and the people who chose something else.</p>'+
          '<p class="aside mt3" data-rv="pr"><b>SearcherBoost is not a cost center.</b> It is an '+
          'investment in our individual and ecosystem success.</p></div>'+
      '</div>'+
    '</div></section>';
};

/* Grania Michel */
S.story=function(o){
  o=o||{};
  return '<section class="'+(o.pad||"p-big")+tone(o)+'">'+
    '<div class="wrap"><div class="story">'+
      '<figure class="ph" data-rv="st"><img src="'+PHOTO.talkS+'" alt="A member in conversation at '+
        'a Search Fund Coalition event" loading="lazy">'+
        '<figcaption class="ph-cap">Photograph to be replaced with Grania&rsquo;s own.</figcaption>'+
      '</figure>'+
      '<div data-rv="st"><p class="eyebrow mb2">Success story</p>'+
        '<p class="quote">'+GRANIA.quote+'</p>'+
        '<p class="lede mt2" style="max-width:44ch">'+GRANIA.tail+'</p>'+
        '<div class="story-n">'+
          '<div><b data-count="120">0</b>days to close</div>'+
          '<div><b>1</b>business, run full-time</div>'+
        '</div>'+
        '<p class="meta"><b>'+GRANIA.name+'</b> &middot; '+GRANIA.biz+'<br>'+
          '<a href="#" onclick="return false" style="border-bottom:1px solid">Watch her full story '+
          '&rarr;</a></p></div>'+
    '</div></div></section>';
};

/* pricing — three tiers */
S.tiers=function(o){
  o=o||{};
  return '<section class="'+(o.pad||"p-big")+tone(o)+'" id="pricing">'+
    '<div class="wrap">'+
      '<div class="g-2 mb3" style="align-items:end">'+
        '<div data-rv="t"><p class="eyebrow mb2">What&rsquo;s the investment?</p>'+
          '<h2 class="'+(o.hcls||"h-lg")+'">'+(o.head||'Three ways in.<br>One of them is free.')+
          '</h2></div>'+
        '<div data-rv="t"><p class="lede maxw">We understand the plight of the solo Searcher. Start '+
          'at the front door and move in when you&rsquo;re ready.</p></div>'+
      '</div>'+
      '<div class="tiers">'+TIERS.map(function(t){
        return '<div class="tier '+t.cls+'" data-rv="t">'+
          '<div class="tier-n">'+t.k+'</div>'+
          '<div class="tier-p">'+(t.price.charAt(0)==="$"?'<sup>$</sup>'+t.price.slice(1):t.price)+
            (t.per?'<span class="per"> '+t.per+'</span>':'')+'</div>'+
          '<div class="tier-min">'+t.min+'</div>'+
          '<div class="tier-d">'+t.d+'</div>'+
          '<ul>'+t.f.map(function(f){
            return '<li><span class="hex-bullet'+(t.em?" em":"")+'"></span><span>'+f+
              '</span></li>'; }).join("")+'</ul>'+
          '<div class="cta"><a href="#apply" class="btn'+(t.em?" btn-em":" btn-line")+
            '" onclick="return false">'+t.cta+'</a></div>'+
        '</div>'; }).join("")+'</div>'+
      '<p class="aside mt3" data-rv="t"><b>SB Success pricing to be confirmed.</b> '+
        'Everything in Pro, plus priority access and 1:1 support.</p>'+
    '</div></section>';
};

/* events — honestly tiered */
S.events=function(o){
  o=o||{};
  return '<section class="'+(o.pad||"p-big")+tone(o)+'" id="events">'+
    '<div class="wrap">'+
      '<div class="g-2 mb3" style="align-items:end">'+
        '<div data-rv="e"><p class="eyebrow mb2">Events</p>'+
          '<h2 class="'+(o.hcls||"h-md")+'">'+(o.head||'Some are free. Some are worth paying for.')+
          '</h2></div>'+
        '<div data-rv="e"><p class="lede maxw">From ETA Deal Team Day to monthly panels and '+
          'networking &mdash; connect, learn, and grow with our high-impact gatherings.</p>'+
          moreLink(o)+'</div>'+
      '</div>'+
      '<div>'+(o.limit?EVENTS.slice(0,o.limit):EVENTS).map(function(e){
        var lab=e.tier==="free"?"Free":(e.tier==="pro"?"Pro":"Premium");
        return '<div class="ev" data-rv="e">'+
          '<span class="tag '+e.tier+'">'+lab+'</span>'+
          '<span class="t">'+e.t+'<span>'+e.s+'</span></span>'+
          '<span class="c">'+e.c+'</span></div>'; }).join("")+'</div>'+
      (o.photo!==false?'<div class="g-2r mt4" style="align-items:start">'+
        '<figure class="ph" data-rv="e"><img src="'+PHOTO.panelS+'" alt="Three panellists on stools '+
          'at an SBA and debt session in New York" loading="lazy">'+
          '<figcaption class="ph-cap">SBA &amp; debt session, NYC. On the panel: '+
          '<b>Sarah Andrews</b>, Live Oak Bank &middot; <b>Jared Johnson</b>, First Internet Bank '+
          '&middot; <b>Ross McClellan</b>, Rapid Business Plans.</figcaption></figure>'+
        '<figure class="ph" data-rv="e" style="margin-top:3rem"><img src="'+PHOTO.roomS+
          '" alt="Wide shot of a room during an SFC deal team session" loading="lazy">'+
          '<figcaption class="ph-cap">Deal Team Intro. Four minutes each, no decks.</figcaption>'+
        '</figure></div>':'')+
    '</div></section>';
};

/* resources — free + discounted, client asked for this */
S.resources=function(o){
  o=o||{};
  return '<section class="'+(o.pad||"p-big")+tone(o)+'" id="resources">'+
    '<div class="wrap">'+
      '<div class="g-2 mb3" style="align-items:end">'+
        '<div data-rv="r"><p class="eyebrow mb2">Resources</p>'+
          '<h2 class="'+(o.hcls||"h-md")+'">'+(o.head||'Living documents, not templates.')+'</h2></div>'+
        '<div data-rv="r"><p class="lede maxw">Exclusive interviews, deal walkthroughs, templates '+
          'and curated ETA insights. Some free to everyone, some part of Pro.</p>'+moreLink(o)+'</div>'+
      '</div>'+
      '<div class="res">'+RESOURCES.map(function(r){
        return '<div data-rv="r"><span class="tag '+r.tag+'">'+r.t+'</span>'+
          '<h4>'+r.h+'</h4><p>'+r.p+'</p></div>'; }).join("")+'</div>'+
      '<p class="aside mt3" data-rv="r"><b>Not theory writers.</b> Deal memos, post-close onboarding '+
        'plans and diligence workflows, all built by people in the game.</p>'+
    '</div></section>';
};

/* community faces */
S.community=function(o){
  o=o||{};
  return '<section class="'+(o.pad||"p-big")+tone(o)+'" id="community">'+
    '<div class="wrap"><div class="opt-wrap mb3">'+
      '<div style="max-width:44ch"><p class="eyebrow mb1">The community</p>'+
        '<h2 class="'+(o.hcls||"h-md")+'">'+(o.head||'Searchers, operators, investors and advisors.')+
        '</h2></div>'+
      moreLink(o)+
    '</div></div>'+
    '<div class="'+(o.wrap||"wrap")+'"><div data-c="mosaic" data-hw="'+(o.hw||94)+'" data-tiles="'+
      (o.count||27)+'"></div></div>'+
    '<div class="wrap mt3" style="display:flex;justify-content:space-between;gap:1.5rem;'+
      'flex-wrap:wrap;align-items:center">'+
      '<p class="aside" style="max-width:52ch">'+(o.aside||'<b>Every face is an actual member</b>, '+
        'photographed at a Coalition event in New York. Names are theirs to give, not ours.')+'</p>'+
      '<p class="pool-note"><span class="pulse"></span>'+POOL_N+' of a growing photo library</p>'+
    '</div></section>';
};

/* radial journey */
S.journey=function(o){
  o=o||{};
  return '<section class="'+(o.pad||"p-big")+tone(o)+'" id="how">'+
    '<div class="wrap">'+
      '<div class="g-2 mb3" style="align-items:end">'+
        '<div data-rv="j"><p class="eyebrow mb2">Where you are, and where we plug in</p>'+
          '<h2 class="'+(o.hcls||"h-md")+'">'+(o.head||'Everyone is somewhere different on the '+
          'same loop.')+'</h2></div>'+
        '<div data-rv="j"><p class="lede maxw">Most searchers meet us somewhere in stage two and '+
          'stay through stage four. A handful come back as mentors, which is the entire point.</p>'+
        '</div>'+
      '</div>'+
      '<div class="journey" data-c="journey"></div>'+
      '<div class="jn-legend">'+
        '<span><i class="em"></i>Hover a stage</span>'+
        '<span><i></i>The Coalition sits at the centre</span>'+
        '<span><i class="hollow"></i>You can join at any stage</span>'+
      '</div>'+
      '<div class="mt3" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(200px,100%),1fr));gap:1.4rem">'+
        SUPPORTS.map(function(sp){
          return '<div data-rv="j"><p class="eyebrow" style="margin-bottom:.4rem">'+sp.t+'</p>'+
            '<p class="small">'+sp.s+'</p></div>'; }).join("")+'</div>'+
    '</div></section>';
};

/* testimonials */
S.testimonials=function(o){
  o=o||{};
  var mode=o.mode||"pin", list=TST.slice(0,o.n||3), body;
  if(mode==="pin"){
    body='<div class="tst-pin">'+list.map(function(t){
      return '<div class="clip" data-rv="ts"><p class="tst-body">'+t.q+'</p>'+
        '<p class="tst-by"><b>'+t.by+'</b> &middot; '+t.ctx+'</p></div>'; }).join("")+'</div>';
  } else {
    body='<div class="tst-col">'+list.map(function(t){
      return '<div class="q" data-rv="ts"><p class="tst-body">'+t.q+'</p>'+
        '<p class="tst-by"><b>'+t.by+'</b> &middot; '+t.ctx+'</p></div>'; }).join("")+'</div>';
  }
  return '<section class="'+(o.pad||"p-big")+tone(o)+'">'+
    '<div class="wrap"><div class="opt-wrap mb3">'+
      '<div style="max-width:42ch"><p class="eyebrow mb1">'+(o.eyebrow||"In members&rsquo; words")+
        '</p>'+(o.head?'<h2 class="'+(o.hcls||"h-md")+'">'+o.head+'</h2>':'')+'</div>'+'</div>'+
      body+
      '<p class="aside mt3"><b>Placeholders.</b> These three are written to your tone, not '+
        'transcribed &mdash; they are here to show the treatment. Grania Michel&rsquo;s is the one '+
        'real, named story on the page.</p>'+
    '</div></section>';
};

/* partners — plain logos */
S.partners=function(o){
  o=o||{};
  return '<section class="'+(o.pad||"p-mid")+tone(o)+'" id="partners">'+
    '<div class="wrap mb2"><div class="opt-wrap">'+
      '<p class="eyebrow">'+(o.eyebrow||"Partners, lenders and advisors in the network")+'</p>'+'</div></div>'+
    '<div class="'+(o.mode==="grid"?"wrap":"")+'">'+
      '<div class="'+(o.mode==="grid"?"logos-grid":"logos")+'" data-c="logos" data-force="'+(o.mode||"marquee")+'" data-dur="'+(o.dur||"66s")+'"></div></div>'+
    '<div class="wrap mt2"><p class="aside"><b>List being refreshed.</b> Some names here are '+
      'out of date &mdash; the current roster replaces them before launch.</p></div>'+
  '</section>';
};

/* certified searcher */
S.badge=function(o){
  o=o||{};
  return '<section class="'+(o.pad||"p-big")+toneOpt(o)+'" id="certified">'+
    '<div class="wrap"><div class="g-2" style="align-items:center;gap:clamp(2rem,5vw,5rem)">'+
      '<div style="justify-self:center" data-c="badge"></div>'+
      '<div><p class="eyebrow mb2"><span class="em">Concept</span> &middot; structure not yet built</p>'+
        '<h2 class="'+(o.hcls||"h-md")+'" style="margin-bottom:1rem">'+
          (o.head||'Certified Searcher.')+'</h2>'+
        '<p class="lede maxw mb2">A searcher who has done the unglamorous work is hard to tell apart '+
          'from one who hasn&rsquo;t &mdash; until you&rsquo;re six weeks into diligence. We think '+
          'that&rsquo;s fixable, and that a coalition is the only body that could fairly do it.</p>'+
        '<ul class="badge-crit">'+
          '<li><span class="k"></span><span>A live website and a written thesis you&rsquo;ll defend</span></li>'+
          '<li><span class="k"></span><span>Conversations on record with at least two lenders</span></li>'+
          '<li><span class="k"></span><span>Capital vetted &mdash; or a documented self-funded plan</span></li>'+
          '<li><span class="k"></span><span>Two operators who will take the reference call</span></li>'+
        '</ul>'+
        '<p class="aside mt3"><b>Illustrative criteria.</b> Real requirements to be defined with '+
          'you &mdash; this shows how the badge could carry weight.</p>'+
        (o.toneOpt?'<div class="mt3">'+'</div>':'')+
      '</div>'+
    '</div></div></section>';
};

/* apply */
S.apply=function(o){
  o=o||{};
  return '<section class="'+(o.pad||"p-big")+tone(o)+'" id="apply">'+
    '<div class="rail"><i></i></div>'+
    '<div class="wrap">'+
      '<div class="g-2 mb3" style="align-items:end">'+
        '<div data-rv="a"><p class="eyebrow mb2">Ready to launch?</p>'+
          '<h2 class="'+(o.hcls||"h-lg")+'">'+(o.head||'Four steps, one conversation.')+'</h2></div>'+
        '<div data-rv="a"><p class="lede maxw">We review every application by hand. It keeps the '+
          'community strong, the feedback sharp, and the conversations real for people who are '+
          'actively searching.</p></div>'+
      '</div>'+
      '<div class="steps">'+STEPS.map(function(s,i){
        return '<div class="step'+(i===3?" done":"")+'" data-rv="a"><h4>'+s.h+'</h4>'+
          '<p>'+s.p+'</p></div>'; }).join("")+'</div>'+
      '<div class="mt4" style="display:flex;gap:1.2rem;flex-wrap:wrap;align-items:center">'+
        '<a href="#" class="btn btn-em" onclick="return false">Start your application</a>'+
        '<span class="small">Or <a href="#pricing" style="border-bottom:1px solid">start free</a> '+
          '&mdash; webinars, newsletter and meetups, no application.</span></div>'+
    '</div></section>';
};

/* closing capture */
S.newsletter=function(o){
  o=o||{};
  return '<section class="'+(o.pad||"p-big")+tone(o)+'" id="contact">'+
    '<div class="'+(o.wrap||"wrap")+'"><div class="'+(o.grid||"g-2")+'" style="align-items:end">'+
      '<div><h2 class="'+(o.hcls||"h-lg")+'" style="margin-bottom:1rem">'+
        (o.head||'Don&rsquo;t search in isolation.<br>Search with us.')+'</h2>'+
        '<p class="lede maxw-s">Plug into the network and take your acquisition journey to the next '+
        'level.</p></div>'+
      '<div>'+S.capture({em:o.em,cta:o.cta,note:o.note})+'</div>'+
    '</div></div></section>';
};

S.footer=function(o){
  o=o||{};
  return '<footer class="foot"><div class="wrap">'+
    '<div class="foot-grid">'+
      '<div><div class="nav-mark" style="color:#fff;margin-bottom:1rem">'+
        '<span class="m" style="background:var(--emerald)"></span>Search Fund Coalition</div>'+
        '<p style="font-size:14px;line-height:1.65;color:rgba(255,255,255,.6);max-width:36ch">'+
        'Since 2020, SFC has been on a mission to support the ETA ecosystem with educational and '+
        'networking events.</p></div>'+
      '<div><h4>Membership</h4><ul><li><a href="#pricing">Pricing</a></li>'+
        '<li><a href="#membership">What you get</a></li><li><a href="#fit">Who it&rsquo;s for</a></li>'+
        '<li><a href="#apply">Apply</a></li></ul></div>'+
      '<div><h4>Community</h4><ul><li><a href="#events">Events</a></li>'+
        '<li><a href="#resources">Resources</a></li><li><a href="#community">Members</a></li>'+
        '<li><a href="#partners">Partners</a></li></ul></div>'+
      '<div><h4>Join the free list</h4>'+
        '<form class="capture on-dark" onsubmit="return false" style="max-width:none">'+
        '<input type="email" placeholder="you@work.com" aria-label="Email" '+
        'style="border-color:rgba(255,255,255,.25);color:#fff">'+
        '<button class="btn btn-em" type="submit" style="padding:.9em 1.2em">Join</button></form>'+
        '<p class="capture-note" style="color:rgba(255,255,255,.4)">SFC Basic. Always free.</p></div>'+
    '</div>'+
    '<div class="foot-sig">'+
      '<span>&copy; Search Fund Coalition LLC. All rights reserved.</span>'+
      '<span class="hand">&ldquo;It&rsquo;s always been about us, not me.&rdquo;</span>'+
      '<span>Concept &middot; '+esc(o.sig||"round 2")+'</span>'+
    '</div>'+
  '</div></footer>';
};

/* helper: headline split into revealing lines */
function lines(){
  return '<span class="rv-lines">'+Array.prototype.slice.call(arguments).map(function(l){
    return '<span class="ln"><span>'+l+'</span></span>'; }).join("")+'</span>';
}

/* The hero the client picked (concept 1, "The Wall"). The scrim is deliberately
   graded: dark where the nav sits, lighter through the middle so real member
   faces read through, dark again at the bottom so the next section can begin.
   Flattening that middle band is what kills the effect. */
S.hero=function(o){
  o=o||{};
  /* `reveal` pins the hero so the next section can ride up over it. The sticky
     element must be the section itself, and it must be a direct child of the
     scrolling flow — hence the wrapper is applied by the page, not here. */
  /* Pinned, the hero is a fixed-height box that centres its own content, so it
     only needs enough top padding to clear the overlaid nav. In normal flow it
     keeps the original generous padding instead. */
  var sticky = o.reveal ? ' hero-sticky' : '';
  var mount  = o.reveal ? ' data-c="heroreveal"' : '';
  var pad    = o.reveal ? 'calc(var(--nav-h) + 2rem) 0 4rem'
                        : 'calc(var(--nav-h) + 15vh) 0 12vh';
  return '<section class="on-dark'+sticky+'"'+mount+' style="overflow:hidden;'+
    (o.reveal ? 'display:grid;align-content:center;' : 'position:relative;')+
    'padding:'+pad+'">'+
    '<div style="position:absolute;inset:-6% -2% auto;opacity:.30;pointer-events:none">'+
      '<div data-c="mosaic" data-force="grid" data-hw="118" data-tiles="60" data-cycle="cycle">'+
      '</div></div>'+
    '<div style="position:absolute;inset:0;background:radial-gradient(120% 80% at 50% 42%,'+
      'rgba(20,20,19,.72) 0%,rgba(20,20,19,.93) 58%,#141413 100%)"></div>'+
    '<div class="wrap-w above" style="text-align:center;position:relative">'+
      '<p class="eyebrow mb3" style="color:rgba(255,255,255,.62)">Search Fund Coalition '+
        '&middot; since 2020</p>'+
      '<h1 class="h-xl" style="max-width:17ch;margin:0 auto">'+
        (o.head||'Don&rsquo;t search<br>in isolation.')+'</h1>'+
      '<p class="lede mt3" style="max-width:47ch;margin:0 auto" data-rv="h">'+
        (o.lede||'A community of searchers, operators, investors and advisors building the '+
        'future of small business acquisition.')+'</p>'+
      '<div class="mt3" style="display:flex;justify-content:center;gap:1rem;flex-wrap:wrap" '+
        'data-rv="h"><a href="apply.html" class="btn btn-em">Apply to SearcherBoost</a>'+
        '<a href="searcherboost.html" class="btn btn-line">See what you get</a></div>'+
      '<p class="note-strip mt4" style="justify-content:center;color:rgba(255,255,255,.42)" '+
        'data-rv="h"><span>12 in cohort 1</span><span>4 closed acquisitions</span>'+
        '<span>Free tier, always</span></p>'+
    '</div>'+
  '</section>';
};

/* A compact price summary. The homepage needs the qualifying facts — a free
   tier exists, Pro is $99/mo — without the full three-column table, which
   belongs on the page that sells the membership. */
S.tiersMini=function(o){
  o=o||{};
  return '<section class="'+(o.pad||"p-mid")+tone(o)+'" id="pricing">'+
    '<div class="wrap"><div class="g-2" style="align-items:end">'+
      '<div data-rv="tm"><p class="eyebrow mb2">What&rsquo;s the investment?</p>'+
        '<h2 class="'+(o.hcls||"h-md")+'">'+(o.head||'Start free. Move in when you&rsquo;re '+
        'ready.')+'</h2></div>'+
      '<div data-rv="tm"><p class="lede maxw">We understand the plight of the solo Searcher. '+
        'SearcherBoost is not a cost center &mdash; it&rsquo;s an investment in our individual '+
        'and ecosystem success.</p></div>'+
    '</div>'+
    '<div class="tier-row mt3">'+TIERS.map(function(t){
      var price = t.price.charAt(0)==="$" ? '<sup>$</sup>'+t.price.slice(1) : t.price;
      return '<div class="tier-min-card'+(t.em?" em":"")+'" data-rv="tm">'+
        '<span class="tier-n">'+t.k+'</span>'+
        '<span class="p">'+price+(t.per?'<i> '+t.per+'</i>':'')+'</span>'+
        '<span class="d">'+t.d+'</span></div>';
    }).join("")+'</div>'+
    '<p class="mt3" data-rv="tm"><a href="searcherboost.html#pricing" class="link-arrow">'+
      'Compare what each tier includes &rarr;</a></p>'+
    '</div></section>';
};

/* A one-line teaser for the Grania story. The full treatment, with the photo
   and the numbers, lives on SearcherBoost where it does persuasive work. */
S.storyTease=function(o){
  o=o||{};
  return '<section class="'+(o.pad||"p-mid")+tone(o)+'">'+
    '<div class="wrap"><div class="g-2r" style="align-items:center">'+
      '<div data-rv="stt"><p class="eyebrow mb2">Success story</p>'+
        '<p class="quote" style="font-family:var(--serif);'+
          'font-size:clamp(20px,2.1vw,30px);line-height:1.42;letter-spacing:-.015em">'+
          'A year of circling deals without momentum. Then a deal team, and '+
          '<em class="ital">Associated Photo &amp; Imaging</em> closed 120 days later.</p>'+
        '<p class="meta" style="font-family:var(--mono);font-size:10.5px;letter-spacing:.12em;'+
          'text-transform:uppercase;color:var(--ink-45);margin-top:1.3rem">'+
          '<b style="font-weight:400;color:var(--ink)">Grania Michel</b> &middot; now runs the '+
          'business full-time</p></div>'+
      '<div data-rv="stt"><a href="searcherboost.html#story" class="link-arrow">'+
        'Read how &rarr;</a></div>'+
    '</div></div></section>';
};

/* The problems as a pinned horizontal sequence. The outer section is tall — it
   is only there to supply scroll distance — and the inner rail pins, so the
   cards travel sideways while the page appears to hold still.
   `o.vh` is how many viewport-heights of scroll the whole run takes. */
S.problemSeq=function(o){
  o=o||{};
  var list=o.limit?PROBLEMS.slice(0,o.limit):PROBLEMS;
  var vh=o.vh||(list.length*78);        /* scroll budget for the whole run */
  return '<section class="seq'+tone(o)+'" data-c="seq" style="height:'+vh+'vh">'+
    '<div class="seq-pin"><div class="wrap seq-grid">'+
      /* left column: holds still for the whole sequence */
      '<div class="seq-side">'+
        '<p class="eyebrow mb2">We get it &mdash; the grind is real</p>'+
        '<h2 class="'+(o.hcls||"h-md")+'">'+(o.head||'Searching is isolating.<br>Being '+
          'unknown while you do it is <em class="ital">harder</em>.')+'</h2>'+
        '<p class="lede mt3" style="max-width:40ch">Long hours, constant uncertainty, and '+
          'doing it alone &mdash; it&rsquo;s exhausting. But it doesn&rsquo;t have to be.</p>'+
        '<div class="seq-pips">'+list.map(function(p,i){
          return '<i'+(i===0?' class="on"':'')+'></i>'; }).join("")+'</div>'+
      '</div>'+
      /* right column: the cards fly through on a diagonal */
      '<div class="seq-stage">'+list.map(function(p,i){
        return '<article class="seq-card" data-i="'+i+'">'+
          '<div class="in"><span class="n">'+esc(p.n)+'</span>'+
          '<h3>'+esc(p.h)+'</h3><p>'+p.p+'</p></div></article>';
      }).join("")+'</div>'+
    '</div></div>'+
  '</section>';
};

/* All five member benefits on one horizontal rail, three visible at a time.
   The outer section is tall purely to supply scroll distance; the rail pins and
   slides left, so cards enter from the right and the earlier ones leave. */
S.benefitTrack=function(o){
  o=o||{};
  var n=BENEFITS.length;
  /* enough scroll for the track to travel its own length, plus a beat at each end */
  var vh=o.vh||(n*62);
  return '<section class="btrack'+tone(o)+'" data-c="btrack" '+
    'style="height:'+vh+'vh" id="membership">'+
    '<div class="btrack-pin">'+
      '<div class="wrap btrack-head">'+
        '<div class="g-2" style="align-items:end">'+
          '<div><p class="eyebrow mb2">What you&rsquo;ll get as a member</p>'+
            '<h2 class="'+(o.hcls||"h-md")+'">'+(o.head||'Our #1 goal: the support you need '+
            'to <em class="ital">acquire and operate</em>.')+'</h2></div>'+
          '<div><p class="lede maxw">SearcherBoost is the byproduct of years of event and '+
            'community-based support from Search Fund Coalition.</p>'+
            '<div class="btrack-pips">'+BENEFITS.map(function(b,i){
              return '<i'+(i===0?' class="on"':'')+'></i>'; }).join("")+'</div>'+
          '</div>'+
        '</div>'+
      '</div>'+
      '<div class="btrack-view">'+
        '<div class="btrack-rail">'+BENEFITS.map(function(b,i){
          return '<article class="bcard">'+
            '<span class="k">0'+(i+1)+'</span>'+
            '<h3>'+b.t+'</h3><p>'+b.p+'</p></article>';
        }).join("")+'</div>'+
      '</div>'+
    '</div>'+
  '</section>';
};

/* compact hero for interior pages */
S.heroPage=function(o){
  o=o||{};
  return '<section class="on-dark" style="position:relative;overflow:hidden;'+
    'padding:calc(var(--nav-h) + 8vh) 0 7vh">'+
    '<div class="hexdrift" data-c="hexdrift" data-hw="110" data-tone="dark" '+
      'style="left:54%;right:-10%;top:-30%;bottom:-40%;opacity:.75"></div>'+
    '<div class="wrap above" style="position:relative">'+
      '<p class="eyebrow mb2" style="color:rgba(255,255,255,.6)">'+(o.eyebrow||"")+'</p>'+
      '<h1 class="'+(o.hcls||"h-lg")+'" style="max-width:22ch">'+(o.head||"")+'</h1>'+
      (o.lede?'<p class="lede mt3 maxw" data-rv="h">'+o.lede+'</p>':'')+
      (o.cta?'<div class="mt3" data-rv="h">'+o.cta+'</div>':'')+
    '</div>'+
  '</section>';
};

/* The founder letter. Client: "adds a more personal feel to the site."
   It lives on About, where a letter actually belongs. */
S.letter=function(o){
  o=o||{};
  return '<section style="background:var(--paper);padding:'+(o.pad||"9vh 0 8vh")+';'+
    'position:relative;overflow:hidden">'+
    '<div class="hexdrift" data-c="hexdrift" data-hw="112" style="opacity:.5"></div>'+
    '<div class="wrap above" style="position:relative">'+
      '<div class="g-side" style="align-items:start">'+
        '<div class="letter" style="rotate:-.7deg">'+
          '<p class="eyebrow" style="margin-bottom:1.5rem">A letter, first. Everything else after.</p>'+
          '<p class="first">I started this in 2020 because I was searching alone and it was quietly '+
            'making me worse at it. Not sadder &mdash; <em>worse</em>. I rewrote my thesis four '+
            'times in a year, each time after a week of silence from brokers, because I had nobody '+
            'to tell me that silence is just what week three sounds like.</p>'+
          '<p>The first event had eleven people and I had to ask a friend to come so it wasn&rsquo;t '+
            'nine. We&rsquo;ve been running them ever since &mdash; webinars, meetups, networking, '+
            'and the bigger days where the deal team is in the room.</p>'+
          '<p>The point is that after a year of the same rooms, when you call a lender, someone in '+
            'that building has already heard your name from someone who isn&rsquo;t you. That is '+
            'the whole mechanism. There isn&rsquo;t a clever one.</p>'+
          '<p>Then twelve of us went further and built SearcherBoost &mdash; a facilitated peer '+
            'group, weekly office hours, and a deal team you can put a live question to. Four of '+
            'that first cohort have closed. <em>It&rsquo;s always been about us, not me.</em></p>'+
          '<p>If you&rsquo;re somewhere in month nine and wondering whether this is normal &mdash; '+
            'it is, and you should come.</p>'+
          '<p class="sig">Search Fund Coalition</p>'+
          '<p class="sig-line">Founder &middot; New York &middot; written 2020, still true</p>'+
        '</div>'+
        '<div>'+
          '<p class="aside mb3"><b>Who this is for:</b> anyone raising money to buy and then run a '+
            'small business. The industry calls it ETA. Nobody says that out loud at the events.</p>'+
          '<figure class="ph" data-rv="h"><img src="'+PHOTO.aud+'" alt="Audience seated at a '+
            'Search Fund Coalition event" loading="lazy">'+
            '<figcaption class="ph-cap">An SFC evening, New York.</figcaption></figure>'+
          '<div class="mt3" data-rv="h">'+S.capture({cta:"Come to the next one"})+'</div>'+
          '<div class="tally mt4" data-rv="h">'+
            '<div class="r"><span class="k">Cohort 1 searchers</span>'+
              '<span class="v" data-count="12">0</span></div>'+
            '<div class="r em"><span class="k">Closed acquisitions</span>'+
              '<span class="v" data-count="4">0</span></div>'+
            '<div class="r"><span class="k">SFC Basic</span><span class="v">Free</span></div>'+
          '</div>'+
        '</div>'+
      '</div>'+
    '</div>'+
  '</section>';
};

/* Where the look came from. Belongs on About, not the homepage. */
S.origin=function(o){
  o=o||{};
  return '<section class="'+(o.pad||"p-big")+tone(o)+'">'+
    '<div class="wrap"><div class="g-side">'+
      '<div data-rv="or"><p class="eyebrow mb2">Where the look came from</p>'+
        '<h2 class="h-md mb2">A wall of felt hexagons behind one desk.</h2>'+
        '<p class="lede maxw">Black, white and grey acoustic panels, some with a triangle cut out '+
        'of them, hung slightly off-grid so they cast real shadows. The founder has had them '+
        'behind his desk the whole time.</p>'+
        '<p class="lede maxw mt2"><b style="font-weight:600">&ldquo;Coalition&rdquo;</b> means a '+
        'collective of experts who come together for actionable good. '+
        '<em class="ital">It&rsquo;s always been about us, not me.</em></p></div>'+
      '<div data-rv="or"><p class="aside"><b>Why hexagons:</b> they tile without gaps, which is a '+
        'reasonable thing for a coalition to be made of.</p></div>'+
    '</div></div></section>';
};

/* A short cross-page prompt, so no page is a dead end. */
S.next=function(o){
  o=o||{};
  return '<section class="p-mid'+tone(o)+'">'+
    '<div class="wrap"><div class="g-2" style="align-items:end">'+
      '<div><p class="eyebrow mb2">'+(o.eyebrow||"Next")+'</p>'+
        '<h2 class="h-md">'+(o.head||"")+'</h2></div>'+
      '<div><a href="'+(o.href||"#")+'" class="btn">'+(o.cta||"Continue")+'</a></div>'+
    '</div></div></section>';
};

/* ==========================================================================
   PAGE RENDER
   A page is an array of section calls. This writes it out and mounts the
   components inside. One page = one array — which is what keeps the eventual
   React port mechanical: every S.* becomes a component, every array a route.
   ========================================================================== */
/* Wrap a hero and the sections after it so the hero can pin and the rest can
   ride over it. Layering only works if the sheet is a sibling on a higher
   z-index that paints its own ground — so this groups them explicitly rather
   than relying on source order alone. */
function revealGroup(hero, rest, opts){
  opts = opts || {};
  /* The host wraps ONLY the hero and is one screen tall, which bounds the pin:
     a sticky element releases when its containing block's bottom scrolls past.
     The sheet is a SIBLING on a higher layer, so as the host scrolls up the
     sheet's top edge climbs the viewport while the hero holds still behind it.
     (Wrapping the sheet inside the host instead would keep a full-viewport
     layer composited behind opaque content all the way to the footer.) */
  /* The sheet is a positioning wrapper only. It must NOT carry `on-dark`: that
     class is a section-level theme, and putting it on a wrapper around the whole
     page paints every section below it dark and cascades its text colours. The
     first section inside sets the arriving colour by its own `tone`. */
  return '<div class="reveal-host">' + hero + '</div>' +
    '<div class="reveal-over' + (opts.lip === false ? '' : ' lip') + '">' +
      rest.join("") + '</div>';
}

function render(sections){
  var root = document.getElementById("page");
  if(!root) return;
  root.innerHTML = sections.join("");

  $$("[data-c]", root).forEach(function(node){
    var kind = node.dataset.c;
    try{
      if(kind === "mosaic")        Mosaic(node);
      else if(kind === "hexdrift") HexDrift(node);
      else if(kind === "logos")    Logos(node);
      else if(kind === "journey")  Journey(node);
      else if(kind === "badge")    Badge(node);
      else if(kind === "btrack")   BTrack(node);
      else if(kind === "seq")      Seq(node);
      else if(kind === "heroreveal") HeroReveal(node);
    }catch(e){ console.warn(kind, e); }
  });
  Counters(root);
  Reveals(root);
  Rails(root);
  navH();
}

/* The nav is absolutely positioned over the hero, so heroes reserve its height
   through --nav-h. It re-wraps on resize, so measure rather than hard-code. */
function navH(){
  var n = $(".nav");
  document.documentElement.style.setProperty("--nav-h", (n ? n.offsetHeight : 0) + "px");
}
window.addEventListener("resize", debounce(navH, 120));

/* smooth in-page anchors */
document.addEventListener("click", function(ev){
  var a = ev.target.closest && ev.target.closest('a[href^="#"]');
  if(!a) return;
  var id = a.getAttribute("href").slice(1);
  if(!id) return;
  var t = document.getElementById(id);
  if(!t) return;
  ev.preventDefault();
  window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 24,
                    behavior: RM.matches ? "auto" : "smooth" });
});

/* Email capture. Nothing submits anywhere yet.
   TODO: wire to the real list provider before launch. */
document.addEventListener("submit", function(ev){
  var f = ev.target.closest && ev.target.closest(".capture");
  if(!f) return;
  ev.preventDefault();
  var i = $("input", f), b = $("button", f);
  if(!i || !i.value) return;
  b.textContent = "Thanks — you're on the list";
  b.disabled = true;
  i.disabled = true;
});

/* public surface — each page calls SFC.render([ ...sections ]) */
window.SFC = { S: S, render: render, revealGroup: revealGroup };
})();
