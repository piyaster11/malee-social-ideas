/* Competitor social tab. Reads window.SI_COMP_SOCIAL. Real collected posts only. */
(function(){
  function $(s, r){return (r||document).querySelector(s)}
  function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"})[c]})}
  function nf(n){if(n==null||n==="")return "—"; n=Number(n); if(!isFinite(n))return "—"; return n.toLocaleString("en-US")}
  var DATA=window.SI_COMP_SOCIAL;
  var WIN=(DATA&&DATA.window_label)||"31 Oct–30 Nov 2026";
  if(!DATA||!$("#compwatch"))return;
  var INSIGHTS=window.SI_TOP_INSIGHTS||{};
  var LAST_POSTS=[];
  var LAST_TOP=[];

  var ST={brand:"all", plat:"all", range:"30"};
  var MONTHS=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  var LOGO={
    "Malee":"media/competitors/logo-MaleeSociety.webp",
    "Tipco":"media/competitors/logo-Tipco-HealthSociety.webp",
    "Doi Kham":"media/competitors/logo-DoikhamFP.webp",
    "Chabaa":"media/competitors/logo-Chabaaofficial.webp",
    "UFC Refresh":"media/competitors/logo-ufcrefreshcoco.webp",
    "if":"media/competitors/logo-ifofficialTH.webp",
    "Cocomax":"media/competitors/logo-CocomaxThailand.webp",
    "Chaokoh":"media/competitors/logo-CHAOKOH-TH.webp",
    "Dutch Mill":"media/competitors/logo-DutchieYoghurt.webp",
    "Foremost":"media/competitors/logo-ForemostThailand.webp"
  };

  function inRange(p){
    if(ST.range==="all")return true;
    if(!p.date)return false;
    if(ST.range==="30")return !!p.in_window;
    if(ST.range==="7"){
      return p.date>=(DATA.seven_start||"2026-11-24");
    }
    return !!p.in_window;
  }
  function matchPost(p){
    if(ST.brand!=="all"&&p.brand!==ST.brand)return false;
    if(ST.plat!=="all"&&p.platform!==ST.plat)return false;
    return inRange(p);
  }
  function rangePhrase(){
    return {7:"in the last 7 days",30:"in the last 30 days",all:"in all collected"}[ST.range]||"in this period";
  }
  function rangeLabel(){
    return {7:"Last 7 days · 7 วัน",30:"Last 30 days · 30 วัน",all:"All collected · ทั้งหมดที่เก็บ"}[ST.range]||"This period";
  }
  function platLabel(k){
    return {facebook:"Facebook",instagram:"Instagram",tiktok:"TikTok",x:"X"}[k]||k;
  }
  function platCls(k){
    return {facebook:"fb",instagram:"ig",tiktok:"tt",x:"x"}[k]||"";
  }
  function fmtDate(d){
    if(!d)return "";
    var p=String(d).split("-");
    if(p.length<3)return esc(d)+" · ICT";
    var mon=MONTHS[Number(p[1])-1]||p[1];
    return Number(p[2])+" "+mon+" "+p[0]+" · ICT";
  }
  function compact(n){
    if(n==null||n==="")return "";
    n=Number(n);
    if(!isFinite(n))return "";
    if(n>=1000000){
      var m=n/1000000;
      return (m>=10?Math.round(m):Math.round(m*10)/10)+"M";
    }
    if(n>=10000) return Math.round(n/1000)+"K";
    return n.toLocaleString("en-US");
  }
  function score(p){
    return (p.views||0)*0.01 + (p.likes||0) + (p.reactions||0) + (p.comments||0)*2 + (p.shares||0);
  }
  function postId(p){
    var u=p.url||"";
    var m;
    if(p.platform==="tiktok"){
      m=u.match(/\/video\/(\d+)/);
      if(m)return "tt-"+m[1];
    }
    if(p.platform==="x"){
      m=u.match(/\/status\/(\d+)/);
      if(m)return "x-"+m[1];
    }
    if(p.image&&p.image.file){
      var base=p.image.file.split("/").pop().replace(/\.(webp|jpe?g|png)$/i,"");
      if(base)return base;
    }
    return [p.brand,p.platform,p.date,(p.caption||"").slice(0,40)].join("|");
  }
  function brandLogo(name, post){
    if(post&&post.logo&&post.logo.file)return post.logo.file;
    var b=(DATA.brands||[]).filter(function(x){return x.name===name})[0];
    if(b&&b.logo&&b.logo.file)return b.logo.file;
    return LOGO[name]||"";
  }
  function ico(k){
    var c=platCls(k);
    if(k==="facebook")return '<svg class="cw-ico '+c+'" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="#1877F2" d="M22 12.07C22 6.5 17.52 2 12 2S2 6.5 2 12.07C2 17.1 5.66 21.24 10.44 22v-7.01H7.9v-2.92h2.54V9.84c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.92h-2.34V22C18.34 21.24 22 17.1 22 12.07z"/></svg>';
    if(k==="instagram")return '<svg class="cw-ico '+c+'" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><defs><linearGradient id="cwig" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#F58529"/><stop offset=".5" stop-color="#DD2A7B"/><stop offset="1" stop-color="#8134AF"/></linearGradient></defs><rect x="3" y="3" width="18" height="18" rx="5" fill="url(#cwig)"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="#fff" stroke-width="1.7"/><circle cx="17.2" cy="6.8" r="1.1" fill="#fff"/></svg>';
    if(k==="tiktok")return '<svg class="cw-ico '+c+'" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="#25F4EE" d="M14.2 3h2.3c.2 2 1.5 3.6 3.5 3.9v2.3c-1.2 0-2.3-.4-3.2-1v6.6c0 3.2-2.6 5.7-5.9 5.7S5 18 5 14.8s2.6-5.7 5.9-5.7c.3 0 .6 0 .9.1v2.5c-.3-.1-.6-.2-.9-.2-2 0-3.5 1.6-3.5 3.4S8 18.3 10 18.3s3.5-1.6 3.5-3.4V3z"/><path fill="#FE2C55" d="M13.5 3h2.3c.2 2 1.5 3.6 3.5 3.9v2.3c-1.2 0-2.3-.4-3.2-1v6.6c0 3.2-2.6 5.7-5.9 5.7-.5 0-1 0-1.5-.2 1 .9 2.3 1.5 3.8 1.5 3.3 0 5.9-2.5 5.9-5.7V8.2c.9.6 2 1 3.2 1V6.9c-2-.3-3.3-1.9-3.5-3.9H13.5z" opacity=".9"/><path fill="#111" d="M14.2 3.6c.2 1.8 1.4 3.3 3.2 3.7v1.6c-1.2 0-2.3-.4-3.2-1v6.6c0 2.8-2.3 5.1-5.2 5.1-1.4 0-2.7-.6-3.6-1.5.9 1.5 2.6 2.5 4.5 2.5 2.9 0 5.2-2.3 5.2-5.1V3.6h-.9z"/></svg>';
    return '<svg class="cw-ico '+c+'" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="#111" d="M13.3 10.8 19.7 3.5h-1.5l-5.6 6.4-4.4-6.4H3.8l6.9 9.9-6.9 7.8h1.5l6-6.8 4.8 6.8h4.3l-7.1-10.4zm-2.1 2.4-.7-1-5.5-7.9h2.4l4.4 6.3.7 1 5.7 8.2h-2.4l-4.6-6.6z"/></svg>';
  }
  function playIco(){
    return '<span class="cw-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M8 5v14l11-7z"/></svg></span>';
  }
  function mediaBlock(p){
    var alt=esc((p.brand||"")+" "+platLabel(p.platform)+" post");
    var href=p.url||"#";
    var inner;
    if(p.image&&p.image.file&&!/^https?:/i.test(p.image.file)){
      inner='<img src="'+esc(p.image.file)+'" alt="'+alt+'" width="'+(p.image.width||400)+'" height="'+(p.image.height||500)+'" loading="lazy">';
    }else{
      inner='<div class="cw-ph">'+ico(p.platform)+'<span>No image collected</span></div>';
    }
    var play=(p.platform==="tiktok"||p.format==="video"||p.format==="reel")?playIco():"";
    return '<a class="cw-media" href="'+esc(href)+'" target="_blank" rel="noopener">'+inner+play+'</a>';
  }
  function engBits(p){
    var bits=[];
    if(p.views!=null)bits.push('<span>'+esc(nf(p.views))+' views</span>');
    if(p.likes!=null)bits.push('<span>'+esc(nf(p.likes))+' likes</span>');
    if(p.reactions!=null)bits.push('<span>'+esc(nf(p.reactions))+' reactions</span>');
    if(p.comments!=null)bits.push('<span>'+esc(nf(p.comments))+' comments</span>');
    if(p.shares!=null)bits.push('<span>'+esc(nf(p.shares))+' shares</span>');
    if(!bits.length)return '<div class="cw-eng"><span>Engagement not visible on this public view</span></div>';
    return '<div class="cw-eng">'+bits.join("")+'</div>';
  }
  function needsMore(text){
    return (text||"").length>72;
  }
  function median(arr){
    var a=arr.filter(function(v){return v!=null&&isFinite(Number(v))}).map(Number).sort(function(x,y){return x-y});
    if(!a.length)return null;
    var m=Math.floor(a.length/2);
    return a.length%2?a[m]:(a[m-1]+a[m])/2;
  }
  function fmtMult(v, m){
    if(v==null||m==null||!m)return "";
    var x=Number(v)/Number(m);
    if(!isFinite(x))return "";
    return (x>=10?x.toFixed(1).replace(/\.0$/,""):x.toFixed(1))+"x";
  }
  function liveFacts(p, posts){
    var peers=(posts||[]).filter(function(x){return x.brand===p.brand&&x.platform===p.platform});
    var n=peers.length;
    var bits=[];
    function add(label, val, key){
      if(val==null)return;
      var med=median(peers.map(function(x){return x[key]}));
      var m=fmtMult(val, med);
      if(!m)return;
      var weak=n<2?" (n="+n+", weak comparison)":" (n="+n+")";
      bits.push(m+" this brand's median "+platLabel(p.platform)+" "+label+" in the current filter"+weak);
    }
    add("views", p.views, "views");
    add("likes", p.likes, "likes");
    add("reactions", p.reactions, "reactions");
    return bits;
  }
  function analysisPanel(p, posts, opts){
    opts=opts||{};
    var id=postId(p);
    var ins=INSIGHTS[id];
    if(!ins||typeof ins!=="object"||!(ins.why||ins.why_short))return "";
    var facts=liveFacts(p, posts);
    var factsHtml=facts.length?'<p class="cw-an-facts">In this filter: '+esc(facts.join("; "))+'.</p>':"";
    var why=ins.why||ins.why_short||"";
    var short=ins.why_short||why;
    var open=opts.open?" open":"";
    var moreLab=opts.open?"Less · ย่อ":"More · เพิ่ม";
    return '<div class="cw-an'+open+'" data-an="'+esc(id)+'">'+
      '<div class="k">Analysis</div>'+
      '<p class="why-short">'+esc(short)+'</p>'+
      '<div class="full">'+
        '<p><b>Why it worked.</b> '+esc(why)+'</p>'+
        factsHtml+
        (ins.learning?'<p><b>Key learning.</b> '+esc(ins.learning)+'</p>':'')+
        (ins.recommendation?'<p><b>Recommendation for Malee.</b> '+esc(ins.recommendation)+'</p>':'')+
      '</div>'+
      '<button type="button" class="cw-an-more" data-an-more="1">'+moreLab+'</button>'+
    '</div>';
  }
  function postCard(p, posts, where){
    var logo=brandLogo(p.brand,p);
    var logoHtml=logo?'<img class="cw-logo" src="'+esc(logo)+'" alt="" width="32" height="32">':'<span class="cw-logo-ph" aria-hidden="true"></span>';
    var cap=p.caption||"(no caption collected)";
    var more=needsMore(cap)?'<button type="button" class="cw-more" data-more="1">More · เพิ่ม</button>':"";
    var flags=(p.themes||[]).indexOf("health claim")>=0?'<span class="lg-flag legal">Competitor health claim · Check with Legal (อย.)</span>':"";
    var link=p.permalink_known
      ?'<a class="cw-open" href="'+esc(p.url)+'" target="_blank" rel="noopener">Open post · เปิดโพสต์</a>'
      :'<a class="cw-open" href="'+esc(p.url)+'" target="_blank" rel="noopener">Open page · เปิดเพจ</a><span class="note"> permalink not exposed</span>';
    var ours=p.brand==="Malee"?" ours":"";
    var pid=postId(p);
    var analysis=analysisPanel(p, posts, {compact:where==="top"});
    return '<article class="cwpost '+platCls(p.platform)+ours+'" data-pid="'+esc(pid)+'">'+
      mediaBlock(p)+
      '<div class="cw-body">'+
        '<div class="cw-meta">'+logoHtml+'<div class="cw-who"><b>'+esc(p.brand)+'</b><span class="dt">'+esc(fmtDate(p.date))+'</span></div>'+ico(p.platform)+'</div>'+
        '<p class="cap">'+esc(cap)+'</p>'+more+
        engBits(p)+flags+analysis+link+
      '</div></article>';
  }

  function folBadge(a){
    if(!a||!a.handle)return "";
    var n=a.followers&&a.followers.approx;
    var lab=n!=null&&isFinite(Number(n))?compact(n):(a.followers&&a.followers.displayed?a.followers.displayed:"");
    if(!lab)return '<span class="cw-badge '+platCls(a.platform)+'" title="'+esc(platLabel(a.platform)+" @"+(a.handle||""))+'">'+esc(platLabel(a.platform))+'</span>';
    return '<span class="cw-badge '+platCls(a.platform)+'" title="'+esc(platLabel(a.platform)+" @"+a.handle)+'">'+esc(platLabel(a.platform))+' '+esc(lab)+'</span>';
  }

  function winLine(brand){
    var posts=(DATA.posts||[]).filter(function(p){
      if(p.brand!==brand)return false;
      if(ST.plat!=="all"&&p.platform!==ST.plat)return false;
      return inRange(p);
    });
    var c={};
    posts.forEach(function(p){c[p.platform]=(c[p.platform]||0)+1});
    var parts=["facebook","tiktok","instagram","x"].filter(function(k){return c[k]}).map(function(k){
      return c[k]+" "+platLabel(k);
    });
    var total=posts.length;
    if(!total)return '<div class="cw-win empty">0 posts '+esc(rangePhrase())+'</div>';
    return '<div class="cw-win">'+total+' posts '+esc(rangePhrase())+' · '+esc(parts.join(" · "))+'</div>';
  }

  function renderFilters(){
    var brands=["all"].concat(DATA.brands.map(function(b){return b.name}));
    var plats=["all","facebook","tiktok","instagram","x"];
    var ranges=[["7","7 days · 7 วัน","Last 7 days · 7 วัน"],["30","30 days · 30 วัน","Last 30 days · 30 วัน"],["all","All · ทั้งหมด","All collected · ทั้งหมดที่เก็บ"]];
    function chips(key, items, labelFn, titleFn){
      return items.map(function(it){
        var val=typeof it==="string"?it:it[0];
        var lab=labelFn?labelFn(it):(val==="all"?"All · ทั้งหมด":it);
        var title=titleFn?titleFn(it):lab;
        return '<button type="button" class="'+(ST[key]===val?"on":"")+'" data-k="'+key+'" data-v="'+esc(val)+'" title="'+esc(title)+'" aria-label="'+esc(title)+'">'+esc(lab)+'</button>';
      }).join("");
    }
    $("#cwFilters").innerHTML=
      '<div class="fg fg-range"><b>Date · ช่วงเวลา</b> '+chips("range",ranges,function(it){return it[1]},function(it){return it[2]})+'</div>'+
      '<div class="fg fg-brand"><b>Brand · แบรนด์</b> '+chips("brand",brands,function(v){return v==="all"?"All · ทั้งหมด":v})+'</div>'+
      '<div class="fg fg-plat"><b>Platform · แพลตฟอร์ม</b> '+chips("plat",plats,function(v){return v==="all"?"All · ทั้งหมด":platLabel(v)})+'</div>';
  }

  var SCORE_KEY="si-cw-score-open";
  function scoreOpen(){
    try{ return localStorage.getItem(SCORE_KEY)==="1"; }catch(e){ return false; }
  }
  function setScoreOpen(on){
    try{ localStorage.setItem(SCORE_KEY, on?"1":"0"); }catch(e){}
    applyScoreOpen(on);
  }
  function applyScoreOpen(on){
    var box=$("#cwScore");
    if(!box)return;
    box.classList.toggle("is-open", !!on);
    box.classList.toggle("is-collapsed", !on);
    var det=$("#cwScoreDetails");
    if(det) det.hidden=!on;
    var btn=$("#cwScoreToggle");
    if(btn){
      btn.setAttribute("aria-expanded", on?"true":"false");
      btn.setAttribute("aria-label", on?"Hide details":"Show details");
      btn.innerHTML=on
        ?'<span aria-hidden="true">▾</span> <span class="cw-tog-full">Hide</span><span class="cw-tog-short">Hide</span>'
        :'<span aria-hidden="true">▸</span> <span class="cw-tog-full">Show details</span><span class="cw-tog-short">Details</span>';
    }
    var slim=$("header.cw-slim");
    if(slim) slim.classList.toggle("score-open", !!on);
  }
  function metricBag(posts){
    var n=posts.length;
    var viewsPosts=posts.filter(function(p){return p.views!=null});
    var views=viewsPosts.reduce(function(s,p){return s+(Number(p.views)||0)},0);
    var likesN=0, likes=0;
    posts.forEach(function(p){
      if(p.likes!=null||p.reactions!=null){
        likes+=(Number(p.likes)||0)+(Number(p.reactions)||0);
        likesN++;
      }
    });
    return {
      posts:n,
      likes:likesN?likes:null,
      views:viewsPosts.length?views:null,
      viewsN:viewsPosts.length,
      likesN:likesN
    };
  }
  function fmtScoreNum(n){
    if(n==null||n==="")return "—";
    return compact(n)||nf(n);
  }
  function postsWord(n){
    return n===1?"post":"posts";
  }
  function renderScore(posts){
    var el=$("#cwScore");
    if(!el)return;
    var all=metricBag(posts);
    var maleePosts=(DATA.posts||[]).filter(function(p){
      if(p.brand!=="Malee")return false;
      if(ST.plat!=="all"&&p.platform!==ST.plat)return false;
      return inRange(p);
    });
    var malee=metricBag(maleePosts);
    var plat={};
    posts.forEach(function(p){plat[p.platform]=(plat[p.platform]||0)+1});
    var badges=["facebook","tiktok","instagram","x"].filter(function(k){return plat[k]}).map(function(k){
      return '<span class="plat '+platCls(k)+'">'+esc(platLabel(k))+' '+esc(nf(plat[k]))+'</span>';
    }).join("");
    var viewHint=all.viewsN
      ?(nf(all.views)+" views on "+nf(all.viewsN)+" posts"+(ST.range==="all"?" (includes older collected posts)":""))
      :"no view counts in this filter (Facebook often shows reactions, not views)";
    var maleeLine='<span class="cw-score-malee">Malee <span class="n">'+esc(nf(malee.posts))+'</span><span class="u"> '+postsWord(malee.posts)+'</span> · <span class="n">'+esc(fmtScoreNum(malee.likes))+'</span><span class="u"> likes</span> · <span class="n">'+esc(fmtScoreNum(malee.views))+'</span><span class="u"> views</span></span>';
    el.innerHTML=
      '<div class="cw-score-bar">'+
        '<p class="cw-score-line">'+
          maleeLine+
          ' · <span class="cw-score-all">All <span id="cwScorePosts">'+esc(nf(all.posts))+'</span><span class="u"> '+postsWord(all.posts)+'</span>'+
          ' · <span id="cwScoreLikes">'+esc(fmtScoreNum(all.likes))+'</span><span class="u"> likes</span>'+
          ' · <span id="cwScoreViews">'+esc(fmtScoreNum(all.views))+'</span><span class="u"> views</span></span>'+
        '</p>'+
        '<button type="button" id="cwScoreToggle" aria-expanded="false" aria-controls="cwScoreDetails"><span aria-hidden="true">▸</span> <span class="cw-tog-full">Show details</span><span class="cw-tog-short">Details</span></button>'+
      '</div>'+
      '<div id="cwScoreDetails" class="cw-score-details" hidden>'+
        '<p class="cw-score-range">'+esc(rangeLabel())+'</p>'+
        '<div class="freq"><span class="lab">Frequency</span>'+badges+'</div>'+
        '<p class="hint">'+esc(viewHint)+'. Frequency is the post count in this filter, not posts per week. Window: '+esc(WIN)+'.</p>'+
      '</div>';
    applyScoreOpen(scoreOpen());
  }

  function renderInsights(){
    var note="";
    if(ST.range!=="30"||ST.brand!=="all"||ST.plat!=="all"){
      note='<p class="cw-ins-note">The notes below were written from the '+esc(WIN)+' collection. The scoreboard, Top posts (and their Analysis), brand-card counts and the feed above follow the filters you picked — currently '+esc(rangeLabel())+(ST.brand!=="all"?" · "+ST.brand:"")+(ST.plat!=="all"?" · "+platLabel(ST.plat):"")+'.</p>';
    }
    $("#cwInsights").innerHTML=note+(DATA.insights||[]).map(function(ins){
      return '<div class="cw-ins"><span class="tag">Analysis · บทวิเคราะห์ จากข้อมูลที่เก็บได้เท่านั้น</span><b>'+esc(ins.title_en)+'</b><span class="th">'+esc(ins.title_th)+'</span><p>'+esc(ins.body_en)+'</p><p class="th">'+esc(ins.body_th)+'</p></div>';
    }).join("");
  }

  function renderBrands(){
    var html=DATA.brands.map(function(b){
      var dim=ST.brand!=="all"&&ST.brand!==b.name;
      var logo=brandLogo(b.name);
      var logoHtml=logo?'<img src="'+esc(logo)+'" alt="" width="44" height="44">':'<span class="cw-logo-ph" aria-hidden="true"></span>';
      var badges=b.accounts.filter(function(a){return a.handle}).map(folBadge).join("");
      var acc='<ul class="cw-accs">'+b.accounts.map(function(a){
        if(!a.handle&&a.not_found_official)return '<li class="note">'+esc(platLabel(a.platform))+': no official handle confirmed · ยังไม่พบบัญชีทางการ</li>';
        if(!a.handle)return "";
        var ev=a.official===true?"":(a.official==="unconfirmed"?' <span class="evtag observed">unconfirmed</span>':"");
        var href=a.url||"#";
        return '<li><a href="'+esc(href)+'" target="_blank" rel="noopener">'+esc(platLabel(a.platform))+' @'+esc(a.handle)+'</a>'+ev+(a.note?'<div class="note">'+esc(a.note)+'</div>':'')+'</li>';
      }).join("")+'</ul>';
      var role=b.role==="ours"?' <span class="evtag editorial">Malee (ours)</span>':"";
      return '<article class="cwcard '+(b.role==="ours"?"ours":"")+(dim?" dim":"")+'">'+
        '<div class="cw-bhead">'+logoHtml+'<h4>'+esc(b.name)+' <span class="th">'+esc(b.name_th)+'</span>'+role+'<small>'+esc(b.category)+'</small></h4></div>'+
        '<div class="cw-badges">'+badges+'</div>'+winLine(b.name)+acc+
        '</article>';
    }).join("");
    $("#cwBrands").innerHTML=html;
    $("#cwBrandCount").textContent=DATA.brands.length+" brands";
  }

  function filteredPosts(){
    return DATA.posts.filter(matchPost).slice().sort(function(a,b){
      if((b.date||"")<(a.date||""))return -1;
      if((b.date||"")>(a.date||""))return 1;
      return score(b)-score(a);
    });
  }

  function openTopDetail(pid){
    var el=$("#cwTopDetail");
    if(!el)return;
    var p=LAST_TOP.filter(function(x){return postId(x)===pid})[0];
    if(!p){ el.hidden=true; el.innerHTML=""; return; }
    var ins=INSIGHTS[pid];
    if(!ins||!(ins.why||ins.why_short)){ el.hidden=true; el.innerHTML=""; return; }
    el.hidden=false;
    el.innerHTML='<div class="cw-who" style="margin-bottom:4px"><b>'+esc(p.brand)+'</b> · '+esc(platLabel(p.platform))+' · '+esc(fmtDate(p.date))+'</div>'+
      analysisPanel(p, LAST_POSTS, {open:true});
    var btn=el.querySelector("[data-an-more]");
    if(btn)btn.textContent="Less · ย่อ";
  }

  function renderTop(posts){
    var top=posts.slice().sort(function(a,b){return score(b)-score(a)}).filter(function(p){return score(p)>0}).slice(0,8);
    LAST_TOP=top;
    $("#cwTopCount").textContent=top.length?("top "+top.length+" by engagement"):"";
    var detail=$("#cwTopDetail");
    if(detail){ detail.hidden=true; detail.innerHTML=""; }
    if(!top.length){
      $("#cwTop").innerHTML='<p class="note">No scored posts in this filter. Engagement is hidden on some public views, and Instagram posts were not collected in this run.</p>';
      return;
    }
    $("#cwTop").innerHTML=top.map(function(p){return postCard(p, posts, "top")}).join("");
  }

  function renderFeed(){
    var posts=filteredPosts();
    LAST_POSTS=posts;
    $("#cwPostCount").textContent=posts.length+" posts";
    renderScore(posts);
    renderTop(posts);
    if(!posts.length){
      $("#cwFeed").innerHTML='<p class="note">No posts match these filters. Instagram posts were not collected in this run, so an Instagram filter will be empty even when follower counts exist.</p>';
      return;
    }
    $("#cwFeed").innerHTML=posts.map(function(p){return postCard(p, posts, "feed")}).join("");
  }

  function renderCov(){
    $("#cwCoverage").innerHTML=(DATA.coverage||[]).map(function(c){
      return '<div><b>'+esc(platLabel(c.platform))+' · '+esc(c.status)+'</b>'+esc(c.method||"")+' '+esc(c.note||"")+'</div>';
    }).join("");
  }


  var PLATS=["facebook","tiktok","instagram","x"];
  var SUM={sort:"default", dir:"asc", tab:"summary"};

  function hasOfficialHandle(brand, plat){
    var b=(DATA.brands||[]).filter(function(x){return x.name===brand})[0];
    if(!b)return false;
    return (b.accounts||[]).some(function(a){
      return a.platform===plat && a.handle && !a.not_found_official;
    });
  }
  function platformPostsCollected(brand, plat){
    if(plat==="instagram")return false;
    return hasOfficialHandle(brand, plat);
  }
  function followerSum(brand, plat){
    var b=(DATA.brands||[]).filter(function(x){return x.name===brand})[0];
    if(!b)return null;
    var accs=(b.accounts||[]).filter(function(a){
      return a.platform===plat && a.handle && !a.not_found_official;
    });
    if(!accs.length)return null;
    var sum=0, n=0;
    accs.forEach(function(a){
      var fol=a.followers||{};
      if(fol.approx!=null && isFinite(Number(fol.approx))){
        sum+=Number(fol.approx); n++;
      }
    });
    return n?sum:null;
  }
  function platMetrics(brand, plat, posts){
    if(!platformPostsCollected(brand, plat)){
      return {posts:null, likes:null, views:null, avg:null};
    }
    var ps=posts.filter(function(p){return p.brand===brand && p.platform===plat});
    var n=ps.length;
    if(!n)return {posts:0, likes:null, views:null, avg:null};
    var likes=0, likesN=0, views=0, viewsN=0, eng=0, engN=0;
    ps.forEach(function(p){
      if(p.likes!=null || p.reactions!=null){
        likes+=(Number(p.likes)||0)+(Number(p.reactions)||0);
        likesN++;
      }
      if(plat!=="facebook" && p.views!=null){
        views+=Number(p.views)||0; viewsN++;
      }
      if(p.likes!=null || p.reactions!=null || p.comments!=null || p.shares!=null){
        eng+=(Number(p.likes)||0)+(Number(p.reactions)||0)+(Number(p.comments)||0)+(Number(p.shares)||0);
        engN++;
      }
    });
    return {
      posts:n,
      likes:likesN?likes:null,
      views:(plat==="facebook")?null:(viewsN?views:null),
      avg:engN?eng/n:null
    };
  }
  function buildSummaryRows(){
    var posts=(DATA.posts||[]).filter(inRange);
    return (DATA.brands||[]).map(function(b){
      var row={name:b.name, ours:b.role==="ours", plats:{}, total:{}};
      var fol=0, folN=0, postsN=false, postSum=0, likes=0, likesN=0, views=0, viewsN=0, eng=0, engPosts=0;
      PLATS.forEach(function(plat){
        var m=platMetrics(b.name, plat, posts);
        m.followers=followerSum(b.name, plat);
        row.plats[plat]=m;
        if(m.followers!=null){fol+=m.followers; folN++;}
        if(m.posts!=null){postSum+=m.posts; postsN=true;}
        if(m.likes!=null){likes+=m.likes; likesN++;}
        if(m.views!=null){views+=m.views; viewsN++;}
        if(m.avg!=null){eng+=m.avg*m.posts; engPosts+=m.posts;}
      });
      row.total={
        followers:folN?fol:null,
        posts:postsN?postSum:null,
        likes:likesN?likes:null,
        views:viewsN?views:null,
        avg:engPosts?eng/engPosts:null
      };
      return row;
    });
  }
  function sortSummaryRows(rows){
    var key=SUM.sort, dir=SUM.dir==="desc"?-1:1;
    var malee=rows.filter(function(r){return r.name==="Malee"});
    var rest=rows.filter(function(r){return r.name!=="Malee"});
    if(key==="default") return malee.concat(rest);
    function val(r){
      if(key==="name")return r.name.toLowerCase();
      var parts=key.split(".");
      var bag=parts[0]==="total"?r.total:(r.plats||{})[parts[0]];
      if(!bag)return null;
      var v=bag[parts[1]];
      return v==null?null:v;
    }
    rest.sort(function(a,b){
      var va=val(a), vb=val(b);
      var na=va==null, nb=vb==null;
      if(na&&nb)return a.name.localeCompare(b.name);
      if(na)return 1;
      if(nb)return -1;
      if(typeof va==="string")return va.localeCompare(vb)*dir || a.name.localeCompare(b.name);
      if(va<vb)return -1*dir;
      if(va>vb)return 1*dir;
      return a.name.localeCompare(b.name);
    });
    return malee.concat(rest);
  }
  function dash(){return '<span class="na">—</span>';}
  function fmtSum(n){
    if(n==null||n==="")return dash();
    return esc(compact(n)||nf(n));
  }
  function fmtPosts(n){
    if(n==null||n==="")return dash();
    return esc(nf(n));
  }
  function fmtAvg(n){
    if(n==null||n==="")return dash();
    if(n>=10000)return esc(compact(n));
    if(Math.abs(n-Math.round(n))<0.05)return esc(nf(Math.round(n)));
    return esc((Math.round(n*10)/10).toLocaleString("en-US",{minimumFractionDigits:1,maximumFractionDigits:1}));
  }
  function sortTh(key, label, group, title){
    var on=SUM.sort===key;
    var aria=on?(SUM.dir==="asc"?"ascending":"descending"):"none";
    return '<th scope="col" class="sub '+group+'" data-sort="'+esc(key)+'" aria-sort="'+aria+'" title="'+esc(title||label)+'">'+esc(label)+'</th>';
  }
  function metricCells(m){
    return '<td>'+fmtSum(m.followers)+'</td>'+
      '<td>'+fmtPosts(m.posts)+'</td>'+
      '<td>'+fmtSum(m.likes)+'</td>'+
      '<td>'+fmtSum(m.views)+'</td>'+
      '<td>'+fmtAvg(m.avg)+'</td>';
  }
  function asOfShort(){
    var lab=DATA.collected_at_label||DATA.collected_at||"";
    return lab.replace(/\s*\(Bangkok time, UTC\+7\)\s*/i,"").trim()||lab;
  }
  function summaryFoot(rows){
    var out={};
    PLATS.concat(["total"]).forEach(function(p){
      var fol=0,folN=0,posts=0,postsN=false,likes=0,likesN=0,views=0,viewsN=0,eng=0,engP=0;
      rows.forEach(function(r){
        var m=p==="total"?r.total:r.plats[p];
        if(m.followers!=null){fol+=m.followers;folN++;}
        if(m.posts!=null){posts+=m.posts;postsN=true;}
        if(m.likes!=null){likes+=m.likes;likesN++;}
        if(m.views!=null){views+=m.views;viewsN++;}
        if(m.avg!=null){eng+=m.avg*m.posts;engP+=m.posts;}
      });
      out[p]={
        followers:folN?fol:null,
        posts:postsN?posts:null,
        likes:likesN?likes:null,
        views:viewsN?views:null,
        avg:engP?eng/engP:null
      };
    });
    return out;
  }
  function renderSummary(){
    var table=$("#cwSumTable");
    if(!table)return;
    var rows=sortSummaryRows(buildSummaryRows());
    var groups=[["facebook","g-fb","Facebook"],["tiktok","g-tt","TikTok"],["instagram","g-ig","Instagram"],["x","g-x","X"],["total","g-tot","Total"]];
    var nameAria=SUM.sort==="name"?(SUM.dir==="asc"?"ascending":"descending"):"none";
    var head1='<tr><th scope="col" class="brand" data-sort="name" aria-sort="'+nameAria+'">Brand</th>';
    groups.forEach(function(g){
      head1+='<th class="cw-sum-group '+g[1]+'" colspan="5">'+esc(g[2])+'</th>';
    });
    head1+='</tr>';
    var head2='<tr><th class="brand"></th>';
    groups.forEach(function(g){
      var p=g[0];
      head2+=sortTh(p+".followers","Fol.",g[1],"Followers as of "+asOfShort())+
        sortTh(p+".posts","Posts",g[1],"Posts in the selected date range")+
        sortTh(p+".likes","Likes",g[1],"Likes / reactions")+
        sortTh(p+".views","Views",g[1],"Views")+
        sortTh(p+".avg","Avg.",g[1],"Average engagement per post (likes + reactions + comments + shares)")+
        "";
    });
    head2+='</tr>';
    var body=rows.map(function(r){
      var name=esc(r.name)+(r.ours?'<span class="ours-tag">ours</span>':"");
      var tds='<th scope="row" class="brand">'+name+'</th>';
      PLATS.concat(["total"]).forEach(function(p){
        tds+=metricCells(p==="total"?r.total:r.plats[p]);
      });
      return '<tr class="'+(r.ours?"ours":"")+'">'+tds+'</tr>';
    }).join("");
    var ft=summaryFoot(rows);
    var footHtml='<tr><th scope="row" class="brand">All brands</th>';
    PLATS.concat(["total"]).forEach(function(p){ footHtml+=metricCells(ft[p]); });
    footHtml+='</tr>';
    table.innerHTML='<thead>'+head1+head2+'</thead><tbody>'+body+'</tbody><tfoot>'+footHtml+'</tfoot>';
    var note=$("#cwSumNote");
    if(note){
      note.innerHTML="Followers are the current public snapshot <b>as of "+esc(asOfShort())+"</b> and do not change with the Date filter. Some Facebook and Instagram counts are rounded (แสน / หมื่น). Where a brand has more than one official account on a platform, followers are summed. Posts, likes/reactions, views and average engagement follow the Date filter ("+esc(rangeLabel())+"). Instagram shows follower counts only — posts, likes and views are — because collecting Instagram posts needs a login; a dash there is not proof of inactivity. Facebook did not expose view counts, so Facebook views are —. A dash (—) means not collected or not exposed, not a measured zero. A 0 in Posts means that platform was collected and no post fell in this date range. Average engagement is (likes + reactions + comments + shares) ÷ posts in this filter. Total followers sum the platform snapshots; they are not unique people. Foremost Instagram and X handles are unconfirmed.";
    }
  }
  function csvEscape(s){
    s=String(s==null?"":s);
    if(/[",\n\r]/.test(s)) return '"'+s.replace(/"/g,'""')+'"';
    return s;
  }
  function csvNum(v){ return v==null?"":String(v); }
  function csvAvg(v){ return v==null?"":String(Math.round(v*10)/10); }
  function summaryCsvText(){
    var rows=sortSummaryRows(buildSummaryRows());
    var headers=["Brand"];
    ["Facebook","TikTok","Instagram","X","Total"].forEach(function(g){
      headers.push(g+" followers", g+" posts", g+" likes_reactions", g+" views", g+" avg_engagement");
    });
    var lines=["# Malee competitor summary · "+rangeLabel()+" · followers as of "+asOfShort(),"#"+" Post metrics follow the Date filter. A blank cell means not collected or not exposed (never a measured zero). Instagram posts need a login, so Instagram post/like/view cells are blank. Facebook views were not exposed. Followers do not change with the Date filter."];
    lines.push(headers.map(csvEscape).join(","));
    function pushRow(name, bag){
      var out=[name];
      PLATS.concat(["total"]).forEach(function(p){
        var m=bag[p];
        out.push(csvNum(m.followers), csvNum(m.posts), csvNum(m.likes), csvNum(m.views), csvAvg(m.avg));
      });
      lines.push(out.map(csvEscape).join(","));
    }
    rows.forEach(function(r){
      var bag={total:r.total};
      PLATS.forEach(function(p){ bag[p]=r.plats[p]; });
      pushRow(r.name, bag);
    });
    pushRow("All brands", summaryFoot(rows));
    return lines.join("\r\n")+"\r\n";
  }
  function downloadSummaryCsv(){
    var slug={7:"last-7-days",30:"last-30-days",all:"all-collected"}[ST.range]||ST.range;
    var blob=new Blob(["\ufeff"+summaryCsvText()],{type:"text/csv;charset=utf-8"});
    var a=document.createElement("a");
    a.href=URL.createObjectURL(blob);
    a.download="malee-competitor-summary-"+slug+".csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function(){URL.revokeObjectURL(a.href)}, 1500);
  }
  function showTab(tab){
    if(tab!=="summary"&&tab!=="feed")return;
    SUM.tab=tab;
    var sum=$("#cwSummaryPanel"), feed=$("#cwFeedPanel");
    if(!sum||!feed)return;
    var isSum=tab==="summary";
    sum.hidden=!isSum;
    feed.hidden=isSum;
    var tabs=document.querySelectorAll("#cwTabs [data-tab]");
    Array.prototype.forEach.call(tabs, function(b){
      var on=b.dataset.tab===tab;
      b.classList.toggle("on", on);
      b.setAttribute("aria-selected", on?"true":"false");
    });
  }

  function render(){
    var badge=$("#cwBadge");
    if(badge) badge.textContent=document.body.classList.contains("cw-page")?WIN:"Public sample · "+WIN;
    $("#cwAsOf").textContent="Data as of "+(DATA.collected_at_label||DATA.collected_at)+" · ข้อมูล ณ เวลาไทย. Window: "+DATA.window_start+" to "+DATA.window_end+". Thumbnails are copies stored with this page because live CDN links expire.";
    $("#cwDisc").textContent=(DATA.disclaimer||"")+" "+(DATA.disclaimer_th||"");
    renderFilters();
    renderInsights();
    renderBrands();
    renderFeed();
    renderSummary();
    renderCov();
  }

  $("#cwFilters").addEventListener("click",function(e){
    var b=e.target.closest("button");
    if(!b||!b.dataset.k)return;
    ST[b.dataset.k]=b.dataset.v;
    render();
  });
  var tabs=$("#cwTabs");
  if(tabs){
    tabs.addEventListener("click",function(e){
      var b=e.target.closest("[data-tab]");
      if(!b)return;
      showTab(b.dataset.tab);
    });
  }
  var csvBtn=$("#cwSumCsv");
  if(csvBtn){
    csvBtn.addEventListener("click",function(){ downloadSummaryCsv(); });
  }
  document.addEventListener("click",function(e){
    var btn=e.target.closest("#cwScoreToggle");
    if(btn){
      e.preventDefault();
      setScoreOpen(!scoreOpen());
      return;
    }
    if(scoreOpen() && document.body.classList.contains("cw-page") && e.target.closest && e.target.closest(".cw-main, .cw-foot, .site-nav")){
      setScoreOpen(false);
    }
  });
  document.addEventListener("keydown",function(e){
    if(e.key==="Escape" && scoreOpen()) setScoreOpen(false);
  });
  var sumWrap=$("#cwSumWrap");
  if(sumWrap){
    sumWrap.addEventListener("click",function(e){
      var th=e.target.closest("th[data-sort]");
      if(!th)return;
      var key=th.getAttribute("data-sort");
      if(SUM.sort===key) SUM.dir=SUM.dir==="asc"?"desc":"asc";
      else { SUM.sort=key; SUM.dir=key==="name"?"asc":"desc"; }
      renderSummary();
    });
  }
  document.addEventListener("click",function(e){
    var more=e.target.closest("#compwatch [data-more]");
    if(more){
      e.preventDefault();
      var body=more.closest(".cw-body");
      var cap=body&&body.querySelector(".cap");
      if(!cap)return;
      var open=cap.classList.toggle("open");
      more.textContent=open?"Less · ย่อ":"More · เพิ่ม";
      return;
    }
    var anMore=e.target.closest("#compwatch [data-an-more]");
    if(anMore){
      e.preventDefault();
      var pan=anMore.closest(".cw-an");
      var card=anMore.closest(".cwpost");
      if(card&&card.closest("#cwTop")){
        var detail=$("#cwTopDetail");
        if(detail&&!detail.hidden&&detail.querySelector('[data-an="'+card.dataset.pid+'"]')){
          detail.hidden=true;
          detail.innerHTML="";
          return;
        }
        openTopDetail(card.dataset.pid);
        return;
      }
      if(!pan)return;
      var isOpen=pan.classList.toggle("open");
      anMore.textContent=isOpen?"Less · ย่อ":"More · เพิ่ม";
      return;
    }
    var topCard=e.target.closest("#cwTop .cwpost");
    if(topCard&&!e.target.closest("a,button")){
      openTopDetail(topCard.dataset.pid);
    }
  });

  render();
})();
