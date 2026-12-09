importScripts('scrape.js');

function openPanel(){
 chrome.sidePanel.setPanelBehavior({openPanelOnActionClick:true}).catch(()=>{});
}
openPanel();
chrome.runtime.onInstalled.addListener(openPanel);

function pdfName(url,header){
 const star=/filename\*=UTF-8''([^;]+)/i.exec(header||'');
 if(star){try{return decodeURIComponent(star[1])}catch(e){}}
 const plain=/filename="?([^";]+)"?/i.exec(header||'');
 if(plain)return plain[1];
 try{const base=decodeURIComponent(new URL(url).pathname.split('/').pop()||'');if(/\.pdf$/i.test(base))return base}catch(e){}
 return 'quote.pdf';
}
function isPdfBytes(bytes){
 return bytes.length>4&&bytes[0]===0x25&&bytes[1]===0x50&&bytes[2]===0x44&&bytes[3]===0x46;
}
async function fetchPdf(url){
 const res=await fetch(url,{credentials:'include'});
 if(!res.ok)throw new Error('Could not download that quote ('+res.status+').');
 const bytes=new Uint8Array(await res.arrayBuffer());
 if(!isPdfBytes(bytes))return null;
 return {bytes:Array.from(bytes),name:pdfName(url,res.headers.get('content-disposition')||'')};
}

chrome.runtime.onMessage.addListener((msg,sender,sendResponse)=>{
 if(!msg||msg.type!=='capture')return;
 captureActive().then(sendResponse,err=>sendResponse({error:err&&err.message?err.message:'Could not read the open tab.'}));
 return true;
});

async function captureActive(){
 const [tab]=await chrome.tabs.query({active:true,currentWindow:true});
 if(!tab||!tab.id||!tab.url)return {error:'Open the quote in a browser tab, then capture it.'};
 if(!/^https?:/i.test(tab.url))return {error:'Open the quote in a normal browser tab, then capture it.'};
 let headType='';
 try{const head=await fetch(tab.url,{method:'HEAD',credentials:'include'});headType=head.headers.get('content-type')||''}catch(e){}
 const looksPdf=/pdf/i.test(headType)||/\.pdf(?:$|\?)/i.test(tab.url.split('#')[0]);
 if(looksPdf){
  const pdf=await fetchPdf(tab.url);
  if(pdf)return pdf;
 }
 let frames=[];
 try{
  frames=await chrome.scripting.executeScript({target:{tabId:tab.id,allFrames:true},func:scrapeQuotePage});
 }catch(e){
  try{const pdf=await fetchPdf(tab.url);if(pdf)return pdf}catch(err){}
  return {error:'This tab could not be read. Open the quote page itself, then capture it.'};
 }
 let best={lines:[],title:tab.title||'',href:tab.url};
 const pdfs=[];
 for(const fr of frames){
  const r=fr&&fr.result;
  if(!r)continue;
  if(r.pdfs)pdfs.push(...r.pdfs);
  if((r.lines||[]).length>best.lines.length)best=r;
 }
 if((best.lines||[]).length>=8)return {lines:best.lines,name:(best.title||'This tab').slice(0,80)};
 for(const raw of pdfs){
  let abs=raw;
  try{abs=new URL(raw,best.href||tab.url).href}catch(e){continue}
  if(!/^https?:/i.test(abs))continue;
  try{const pdf=await fetchPdf(abs);if(pdf)return pdf}catch(e){}
 }
 if((best.lines||[]).length)return {lines:best.lines,name:(best.title||'This tab').slice(0,80)};
 return {error:'Nothing on this tab looks like a quote yet.'};
}
