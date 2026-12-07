() => {
  const re=/^(\d+\s*[hdm]|\d+\s*(ชม\.|นาที|วัน)|[A-Z][a-z]{2} \d{1,2}(, \d{4})?|\d{1,2} [A-Z][a-z]{2}( \d{4})?)$/;
  const all=[...document.querySelectorAll('body *')];
  const leaves=all.filter(e=>e.children.length===0 && re.test((e.textContent||'').trim()));
  const set=new Set(leaves);
  const count=(el)=>leaves.filter(l=>el.contains(l)).length;
  const posts=[];
  for(const leaf of leaves){
    let c=leaf;
    while(c.parentElement && count(c.parentElement)===1 && c.parentElement!==document.body) c=c.parentElement;
    const a=leaf.closest('a');
    const imgs=[...c.querySelectorAll('img')].map(i=>({src:i.currentSrc||i.src,w:i.naturalWidth,h:i.naturalHeight,alt:i.alt})).filter(i=>/scontent|fbcdn/.test(i.src));
    const links=[...c.querySelectorAll('a[href]')].map(x=>x.href);
    posts.push({time:leaf.textContent.trim(), time_title:(a&&a.getAttribute('aria-label'))||leaf.getAttribute('title')||(a&&a.title)||null, href:a?a.href:null, text:c.innerText, imgs, links});
  }
  return posts;
}
