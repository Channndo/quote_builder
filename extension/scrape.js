function scrapeQuotePage(){
 const out=[],seen=new Set();
 function visible(el){
  const r=el.getBoundingClientRect();
  if(r.width<2||r.height<2)return null;
  const st=getComputedStyle(el);
  if(st.visibility==='hidden'||st.display==='none'||st.opacity==='0')return null;
  return r;
 }
 function add(el,s){
  s=String(s||'').replace(/\s+/g,' ').trim();
  if(!s)return;
  const r=visible(el);
  if(!r)return;
  const key=Math.round(r.left)+'|'+Math.round(r.top)+'|'+s;
  if(seen.has(key))return;
  seen.add(key);
  out.push({x:Math.round(r.left+window.scrollX),y:Math.round(r.top+window.scrollY),s:s.slice(0,180)});
 }
 function walk(root){
  if(!root||!root.querySelectorAll)return;
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(node){
   const p=node.parentElement;
   if(!p)return NodeFilter.FILTER_REJECT;
   const tag=p.tagName;
   if(tag==='SCRIPT'||tag==='STYLE'||tag==='NOSCRIPT')return NodeFilter.FILTER_REJECT;
   if(!node.textContent||!node.textContent.trim())return NodeFilter.FILTER_REJECT;
   return NodeFilter.FILTER_ACCEPT;
  }});
  let n;while((n=walker.nextNode()))add(n.parentElement,n.textContent);
  for(const el of root.querySelectorAll('input, textarea, select')){
   const tag=el.tagName;
   if(tag==='SELECT'){if(el.selectedOptions&&el.selectedOptions[0])add(el,el.selectedOptions[0].textContent);continue}
   const type=(el.type||'text').toLowerCase();
   if(type==='hidden'||type==='password'||type==='checkbox'||type==='radio'||type==='file'||type==='submit'||type==='button')continue;
   add(el,el.value);
  }
  for(const el of root.querySelectorAll('*'))if(el.shadowRoot)walk(el.shadowRoot);
 }
 if(document.body)walk(document.body);
 out.sort((a,b)=>a.y-b.y||a.x-b.x);
 const rows=[];
 for(const it of out){
  const row=rows.length&&Math.abs(rows[rows.length-1].y-it.y)<=10?rows[rows.length-1]:null;
  if(row)row.cells.push(it);else rows.push({y:it.y,cells:[it]});
 }
 const lines=[];
 for(const row of rows){
  const line=row.cells.sort((a,b)=>a.x-b.x).map(c=>c.s).join(' ').replace(/\s+/g,' ').trim();
  if(line&&lines[lines.length-1]!==line)lines.push(line.slice(0,240));
  if(lines.length>=4000)break;
 }
 const pdfs=[];
 for(const el of document.querySelectorAll('a[href], iframe[src], embed[src], object[data]')){
  const u=el.href||el.src||el.data||'';
  if(/\.pdf(?:$|\?|#)/i.test(u))pdfs.push(u);
 }
 return {lines,pdfs,title:document.title||'',href:location.href};
}
