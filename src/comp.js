/* Competitor social tab. Reads window.SI_COMP_SOCIAL. Real collected posts only. */
(function(){
  function $(s, r){return (r||document).querySelector(s)}
  function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"})[c]})}
  function nf(n){if(n==null||n==="")return "—"; n=Number(n); if(!isFinite(n))return "—"; return n.toLocaleString("en-US")}
  var DATA=window.SI_COMP_SOCIAL;
  if(!DATA||!$("#compwatch"))return;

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
      return p.date>="2026-11-24";
    }
    return !!p.in_window;
  }
  function matchPost(p){
    if(ST.brand!=="all"&&p.brand!==ST.brand)return false;
    if(ST.plat!=="all"&&p.platform!==ST.plat)return false;
    return inRange(p);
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
  function postCard(p){
    var logo=brandLogo(p.brand,p);
    var logoHtml=logo?'<img class="cw-logo" src="'+esc(logo)+'" alt="" width="32" height="32">':'<span class="cw-logo-ph" aria-hidden="true"></span>';
    var cap=p.caption||"(no caption collected)";
    var more=needsMore(cap)?'<button type="button" class="cw-more" data-more="1">More · เพิ่ม</button>':"";
    var flags=(p.themes||[]).indexOf("health claim")>=0?'<span class="lg-flag legal">Competitor health claim · Check with Legal (อย.)</span>':"";
    var link=p.permalink_known
      ?'<a class="cw-open" href="'+esc(p.url)+'" target="_blank" rel="noopener">Open post · เปิดโพสต์</a>'
      :'<a class="cw-open" href="'+esc(p.url)+'" target="_blank" rel="noopener">Open page · เปิดเพจ</a><span class="note"> permalink not exposed</span>';
    var ours=p.brand==="Malee"?" ours":"";
    return '<article class="cwpost '+platCls(p.platform)+ours+'">'+
      mediaBlock(p)+
      '<div class="cw-body">'+
        '<div class="cw-meta">'+logoHtml+'<div class="cw-who"><b>'+esc(p.brand)+'</b><span class="dt">'+esc(fmtDate(p.date))+'</span></div>'+ico(p.platform)+'</div>'+
        '<p class="cap">'+esc(cap)+'</p>'+more+
        engBits(p)+flags+link+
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
    var c=DATA.counts[brand]||{};
    var parts=["facebook","tiktok","instagram","x"].filter(function(k){return c[k]}).map(function(k){
      return c[k]+" "+platLabel(k);
    });
    var total=["facebook","tiktok","instagram","x"].reduce(function(s,k){return s+(c[k]||0)},0);
    if(!total)return '<div class="cw-win empty">0 posts in the 30-day window</div>';
    return '<div class="cw-win">'+total+' in 30 days · '+esc(parts.join(" · "))+'</div>';
  }

  function renderFilters(){
    var brands=["all"].concat(DATA.brands.map(function(b){return b.name}));
    var plats=["all","facebook","tiktok","instagram","x"];
    var ranges=[["7","Last 7 days · 7 วัน"],["30","Last 30 days · 30 วัน"],["all","All collected · ทั้งหมดที่เก็บ"]];
    function chips(key, items, labelFn){
      return items.map(function(it){
        var val=typeof it==="string"?it:it[0];
        var lab=labelFn?labelFn(it):(val==="all"?"All · ทั้งหมด":it);
        return '<button type="button" class="'+(ST[key]===val?"on":"")+'" data-k="'+key+'" data-v="'+esc(val)+'">'+esc(lab)+'</button>';
      }).join("");
    }
    $("#cwFilters").innerHTML=
      '<div class="fg"><b>Brand · แบรนด์</b> '+chips("brand",brands,function(v){return v==="all"?"All · ทั้งหมด":v})+'</div>'+
      '<div class="fg"><b>Platform · แพลตฟอร์ม</b> '+chips("plat",plats,function(v){return v==="all"?"All · ทั้งหมด":platLabel(v)})+'</div>'+
      '<div class="fg"><b>Date · ช่วงเวลา</b> '+chips("range",ranges,function(it){return it[1]})+'</div>';
  }

  function renderInsights(){
    $("#cwInsights").innerHTML=(DATA.insights||[]).map(function(ins){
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

  function renderTop(posts){
    var top=posts.slice().sort(function(a,b){return score(b)-score(a)}).filter(function(p){return score(p)>0}).slice(0,8);
    $("#cwTopCount").textContent=top.length?("top "+top.length+" by engagement"):"";
    if(!top.length){
      $("#cwTop").innerHTML='<p class="note">No scored posts in this filter. Engagement is hidden on some public views, and Instagram posts were not collected in this run.</p>';
      return;
    }
    $("#cwTop").innerHTML=top.map(postCard).join("");
  }

  function renderFeed(){
    var posts=filteredPosts();
    $("#cwPostCount").textContent=posts.length+" posts";
    renderTop(posts);
    if(!posts.length){
      $("#cwFeed").innerHTML='<p class="note">No posts match these filters. Instagram posts were not collected in this run, so an Instagram filter will be empty even when follower counts exist.</p>';
      return;
    }
    $("#cwFeed").innerHTML=posts.map(postCard).join("");
  }

  function renderCov(){
    $("#cwCoverage").innerHTML=(DATA.coverage||[]).map(function(c){
      return '<div><b>'+esc(platLabel(c.platform))+' · '+esc(c.status)+'</b>'+esc(c.method||"")+' '+esc(c.note||"")+'</div>';
    }).join("");
  }

  function render(){
    $("#cwBadge").textContent=document.body.classList.contains("cw-page")?"31 Oct–30 Nov 2026":"Public sample · 31 Oct–30 Nov 2026";
    $("#cwAsOf").textContent="Data as of "+(DATA.collected_at_label||DATA.collected_at)+" · ข้อมูล ณ เวลาไทย. Window: "+DATA.window_start+" to "+DATA.window_end+". Thumbnails are copies stored with this page because live CDN links expire.";
    $("#cwDisc").textContent=(DATA.disclaimer||"")+" "+(DATA.disclaimer_th||"");
    renderFilters();
    renderInsights();
    renderBrands();
    renderFeed();
    renderCov();
  }

  $("#cwFilters").addEventListener("click",function(e){
    var b=e.target.closest("button");
    if(!b||!b.dataset.k)return;
    ST[b.dataset.k]=b.dataset.v;
    render();
  });
  document.addEventListener("click",function(e){
    var b=e.target.closest("#compwatch [data-more]");
    if(!b)return;
    e.preventDefault();
    var cap=b.previousElementSibling;
    if(!cap||!cap.classList.contains("cap"))return;
    var open=cap.classList.toggle("open");
    b.textContent=open?"Less · ย่อ":"More · เพิ่ม";
  });

  render();
})();
