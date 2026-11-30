/* Competitor social tab. Reads window.SI_COMP_SOCIAL. Real collected posts only. */
(function(){
  function $(s, r){return (r||document).querySelector(s)}
  function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"})[c]})}
  function nf(n){if(n==null||n==="")return "—"; n=Number(n); if(!isFinite(n))return "—"; return n.toLocaleString("en-US")}
  var DATA=window.SI_COMP_SOCIAL;
  if(!DATA||!$("#compwatch"))return;

  var ST={brand:"all", plat:"all", range:"30"};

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
  function eng(p){
    var bits=[];
    if(p.views!=null)bits.push(nf(p.views)+" views");
    if(p.likes!=null)bits.push(nf(p.likes)+" likes");
    if(p.reactions!=null)bits.push(nf(p.reactions)+" reactions");
    if(p.comments!=null)bits.push(nf(p.comments)+" comments");
    if(p.shares!=null)bits.push(nf(p.shares)+" shares/reposts");
    return bits.join(" · ");
  }
  function score(p){
    return (p.views||0)*0.01 + (p.likes||0) + (p.reactions||0) + (p.comments||0)*2 + (p.shares||0);
  }
  function fol(acc){
    if(!acc||!acc.followers)return "";
    var f=acc.followers;
    var d=f.displayed|| (f.approx!=null?nf(f.approx):"");
    if(!d)return "";
    return " · "+d+" followers";
  }
  function freqFor(brand){
    var c=DATA.counts[brand]||{};
    return ["facebook","tiktok","instagram","x"].filter(function(k){return c[k]}).map(function(k){
      return platLabel(k)+": "+c[k]+" in 30d";
    }).join(" · ")||"No posts collected in the 30-day window";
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
      var posts=DATA.posts.filter(function(p){return p.brand===b.name&&matchPost(p)});
      var dim=ST.brand!=="all"&&ST.brand!==b.name;
      var acc=b.accounts.map(function(a){
        if(!a.handle&&a.not_found_official)return '<div class="cw-acc">'+esc(platLabel(a.platform))+': no official handle confirmed · ยังไม่พบบัญชีทางการ</div>';
        if(!a.handle)return '<div class="cw-acc">'+esc(platLabel(a.platform))+': not collected</div>';
        var ev=a.official===true?' <span class="evtag verified">official</span>':(a.official==="unconfirmed"?' <span class="evtag observed">unconfirmed link</span>':'');
        var href=a.url||"#";
        return '<div class="cw-acc">'+esc(platLabel(a.platform))+': <a href="'+esc(href)+'" target="_blank" rel="noopener">@'+esc(a.handle)+'</a>'+fol(a)+ev+(a.note?'<div class="note">'+esc(a.note)+'</div>':'')+'</div>';
      }).join("");
      var top=posts.slice().sort(function(a,b){return score(b)-score(a)}).filter(function(p){return score(p)>0||p.caption}).slice(0,3);
      var tops=top.length?('<div class="note"><b>Top in this filter · เด่นตามตัวกรอง</b></div>'+top.map(function(p){
        return '<div class="kv">'+esc(p.date||"")+' · '+esc(platLabel(p.platform))+' · '+(eng(p)?esc(eng(p)):"engagement not shown")+'<div>'+esc((p.caption||"").slice(0,160))+(p.caption&&p.caption.length>160?"…":"")+'</div>'+(p.permalink_known?'<a href="'+esc(p.url)+'" target="_blank" rel="noopener">Open post</a>':'<a href="'+esc(p.url)+'" target="_blank" rel="noopener">Open page</a>')+'</div>';
      }).join("")):'<p class="note">No posts in this filter. For Instagram that usually means this run could not collect posts, not that the account is idle.</p>';
      var role=b.role==="ours"?' <span class="evtag editorial">Malee (ours) · บัญชีของเรา</span>':'';
      return '<article class="cwcard '+(b.role==="ours"?"ours":"")+(dim?" dim":"")+'"><h4>'+esc(b.name)+' <span class="th">'+esc(b.name_th)+'</span>'+role+'<small>'+esc(b.category)+'</small></h4>'+
        '<div class="cw-freq"><span>'+esc(freqFor(b.name))+'</span></div>'+acc+tops+'</article>';
    }).join("");
    $("#cwBrands").innerHTML=html;
    $("#cwBrandCount").textContent=DATA.brands.length+" brands";
  }

  function renderFeed(){
    var posts=DATA.posts.filter(matchPost).slice().sort(function(a,b){
      if((b.date||"")<(a.date||""))return -1;
      if((b.date||"")>(a.date||""))return 1;
      return score(b)-score(a);
    });
    $("#cwPostCount").textContent=posts.length+" posts";
    if(!posts.length){
      $("#cwFeed").innerHTML='<p class="note">No posts match these filters. Instagram posts were not collected in this run, so an Instagram filter will be empty even when follower counts exist.</p>';
      return;
    }
    $("#cwFeed").innerHTML=posts.map(function(p){
      var flags=(p.themes||[]).indexOf("health claim")>=0?'<span class="lg-flag legal">Competitor health claim · Check with Legal (อย.)</span>':"";
      var link=p.permalink_known?'<a href="'+esc(p.url)+'" target="_blank" rel="noopener">Open post · เปิดโพสต์</a>':'<a href="'+esc(p.url)+'" target="_blank" rel="noopener">Open page · เปิดเพจ</a><span class="note"> permalink not exposed</span>';
      return '<article class="cwpost '+platCls(p.platform)+'"><div class="row"><span class="pl '+platCls(p.platform)+'">'+esc(platLabel(p.platform))+'</span><b>'+esc(p.brand)+'</b><span class="dt">'+esc(p.date||"")+(p.format?" · "+esc(p.format):"")+'</span></div><div class="cap">'+esc(p.caption||"(no caption collected)")+'</div><div class="cw-eng">'+esc(eng(p)||"Engagement not visible on this public view")+'</div>'+((p.hashtags&&p.hashtags.length)?'<div class="tags">'+esc(p.hashtags.join(" "))+'</div>':"")+flags+'<div>'+link+'</div></article>';
    }).join("");
  }

  function renderCov(){
    $("#cwCoverage").innerHTML=(DATA.coverage||[]).map(function(c){
      return '<div><b>'+esc(platLabel(c.platform))+' · '+esc(c.status)+'</b>'+esc(c.method||"")+' '+esc(c.note||"")+'</div>';
    }).join("");
  }

  function render(){
    $("#cwBadge").textContent="Public sample · 31 Oct–30 Nov 2026";
    $("#cwAsOf").textContent="Data as of "+(DATA.collected_at_label||DATA.collected_at)+" · ข้อมูล ณ เวลาไทย. Window: "+DATA.window_start+" to "+DATA.window_end+".";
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

  render();
})();
