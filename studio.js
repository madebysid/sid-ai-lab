const $=s=>document.querySelector(s);
const projects=[
 ['AI Boardroom','Simulation','Pitch a business idea to five executives and stress-test the numbers.','#board','#be9cff','#332656','M2 3h6v5H2zM10 1h5v5h-5zM17 3h6v5h-6zM1 10h8v3H1zM10 8h5v5h-5zM16 10h8v3h-8zM3 15h19v3H3zM5 18h2v5H5zm13 0h2v5h-2z'],
 ['Ask Sid','Portfolio search','Ask about my time at Amazon, the brands I built or how I work.','#ask','#73f5cd','#143936','M2 2h20v2h2v13h-2v2H9v2H7v2H4v-4H2v-2H0V4h2zm2 7v3h3V9zm7 0v3h3V9zm6 0v3h3V9z'],
 ['Store P&L Analyst','Analytics','Find out which costs ate into your store’s profit margin.','https://madebysid.github.io/store-pnl-analyst/','#ffbc85','#462a26','M2 13h5v9H2zM10 8h5v14h-5zM18 2h5v20h-5z'],
 ['Shopify Weekly Review','Reporting','Turn an order export into a weekly business review with an optional AI summary.','https://madebysid.github.io/shopify-wbr/','#99baff','#202f51','M3 1h18v22H3zm4 4v2h10V5zm0 5v2h8v-2zm0 5v2h10v-2z'],
 ['AI product photography','Creative','See how I made 90 campaign images from a small set of product photos.','https://sidailab.com/ai-imagery','#f9a3cc','#45243d','M1 6h6V3h10v3h6v15H1zm7 4v7h8v-7z'],
 ['DaddyTime','Mobile','Log naps and feeds to predict a baby’s next sleep window.','https://daddytimeapp.com/','#ffe492','#413624','M6 2h8v3h-4v8h3v3h7v-3h3v6h-4v3H7v-3H3V6h3z']
];
const localSite=document.documentElement.hasAttribute('data-portfolio');
if(localSite){
 document.querySelector('footer a:last-child').href='resume.html#contact';
 $('#career').href='resume.html#experience';$('#resume').href='resume.html';$('#writing').href='lab.html#blog';projects[4][3]='ai-imagery.html';
}
function display(){
 const q=$('#search').value.trim().toLowerCase();
 $('#cards').innerHTML=projects.filter(p=>p.slice(0,3).join(' ').toLowerCase().includes(q)).map(([name,type,blurb,url,accent,tile,path])=>
 `<article style="--tile:${tile};--accent:${accent}"><svg aria-hidden="true" viewBox="0 0 25 25"><path fill="${accent}" fill-rule="evenodd" d="${path}"/></svg><div><small>${type.toUpperCase()}</small><h3><a href="${url}">${name}</a></h3><p>${blurb}</p></div></article>`).join('');
 $('#empty').hidden=!!$('#cards').children.length;
}

$('#search').oninput=display;display();
function openApp(){
 const app=['#ask','#board'].includes(location.hash)?$(location.hash):null;
 document.querySelectorAll('dialog[open]').forEach(d=>{if(d!==app)d.close()});
 if(app&&!app.open)app.showModal();
}
for(const d of document.querySelectorAll('dialog')){
 d.querySelector('.close').onclick=()=>d.close();
 d.onclose=()=>{if(location.hash==='#'+d.id)history.replaceState(null,'',location.pathname+location.search)};
 d.append($('#local').content.cloneNode(true));
}
window.onhashchange=openApp;openApp();
$('[data-open]').onclick=()=>location.hash='ask';
let llm=false;
if(['localhost','127.0.0.1'].includes(location.hostname)&&location.port==='8787'){
 fetch('/model').then(r=>r.json()).then(({enabled})=>{
  llm=enabled;
  if(llm)document.querySelectorAll('.mode').forEach(el=>el.innerHTML='<label><input style="display:inline;width:auto" type="checkbox"> Add a local LLM response on submit</label>');
 }).catch(()=>{});
}
async function render(d,text,question){
 const out=$(d+' .output');
 out.textContent=text;
 if(!llm||!$(d+' .mode input').checked)return;
 const answer=document.createElement('p');out.append(answer);answer.textContent='Asking the local model…';
 try{
   const r=await fetch('/generate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text,question,board:d==='#board'})});
   if(!r.ok)throw Error();
   answer.textContent='Local model · Verify against the source\n'+(await r.json()).response;
 }catch{answer.textContent='Local model unavailable. Check Ollama and the installed model.'}
}
$('#query').onsubmit=e=>{
 e.preventDefault();
 const q=e.target.elements.question.value;
 render('#ask',lookup(q),q);
};
document.querySelectorAll('.prompts button').forEach(b=>b.onclick=()=>{
 $('#query').elements.question.value=b.textContent;$('#query').requestSubmit()
});
const pitch=$('#pitch'),challenge=$('#challenge');
pitch.onsubmit=e=>{e.preventDefault();challenge.reset();challenge.requestSubmit()};
pitch.oninput=()=>$('#memo').hidden=true;
challenge.onsubmit=e=>{
 e.preventDefault();
 if(!pitch.reportValidity())return;
 const scenario=challenge.elements.scenario;
 const {memo}=simulate(Object.fromEntries(new FormData(pitch)),scenario.value);
 $('#memo').hidden=false;
 render('#board',(scenario.value==='base'?'Launch plan':scenario.selectedOptions[0].text)+'\n\n'+memo,'What assumption should we test first and why?');
 $('#memo').scrollIntoView({block:'start'});
};
$('#download').onclick=()=>{
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([$('#memo .output').innerText],{type:'text/plain;charset=utf-8'}));
 a.download='board-memo.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};

