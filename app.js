const WEIGHTS = {S:6,A:5,B:4,C:3,D:1};
const GROUPS = ["A","B","C","D","E","F"];
const $ = id => document.getElementById(id);
let roster={groups:{}}, lastDraw=null;
const HIST_KEY="spyVolleyballHistory_v1";
async function loadRoster(){
  try{const res=await fetch("./data/players.json",{cache:"no-store"});if(!res.ok)throw new Error();roster=await res.json();}
  catch(e){$("warning").textContent="讀取 players.json 失敗。請確認 data/players.json 已上傳並部署。";return;}
  ["side1a","side1b","side2a","side2b"].forEach(id=>populateSelect($(id)));
  // sensible default matchup A+B vs C+D
  $("side1a").value="A";$("side1b").value="B";$("side2a").value="C";$("side2b").value="D";
  updatePreviews();
}
function populateSelect(el){el.innerHTML=GROUPS.map(g=>`<option value="${g}">${g} 組</option>`).join("");}
function getSide(which){const ids=which===1?["side1a","side1b"]:["side2a","side2b"];const gs=ids.map(id=>$(id).value);return gs.flatMap(g=>(roster.groups[g]||[]).map(p=>({...p,group:g,weight:WEIGHTS[p.level]??0})))}
function validGroups(){const arr=["side1a","side1b","side2a","side2b"].map(id=>$(id).value);return new Set(arr).size===4}
function updatePreviews(){
  $("warning").textContent=validGroups()?"":"⚠️ 四個組別不可重複，請選擇不同組別。";
  [1,2].forEach(n=>{$(`preview${n}`).innerHTML=getSide(n).map(p=>`<div class="player-chip">${p.name}<span class="grade">${p.level} · ${p.weight}</span></div>`).join("")});
  $("drawBtn").disabled=!validGroups();$("drawBtn").style.opacity=validGroups()?1:.5;
}
function weightedDraw(players){
  const total=players.reduce((s,p)=>s+p.weight,0);let r=Math.random()*total;
  for(const p of players){r-=p.weight;if(r<0)return {...p,prob:p.weight/total};}
  return {...players.at(-1),prob:players.at(-1).weight/total};
}
function photoSrc(p){return p.photo||`./images/${p.group}_${slug(p.name)}.jpg`}
function slug(s){return s.replace(/[^\u4e00-\u9fa5a-zA-Z0-9_-]/g,"")}
function renderSpy(cardId,p){
 const card=$(cardId);const ph=card.querySelector(".spy-photo");ph.innerHTML="";
 const src=p.photo||"";
 if(src){const im=document.createElement("img");im.src=src;im.alt=p.name;im.onerror=()=>{ph.textContent=p.name.slice(0,1)};ph.appendChild(im)}
 else ph.textContent=p.name.slice(0,1);
 card.querySelector(".spy-name").textContent=p.name;
 card.querySelector(".spy-meta").textContent=`${p.group} 組 · ${p.level} 級 · 權重 ${p.weight}`;
 card.querySelector(".prob").textContent=`本隊中籤率 ${(p.prob*100).toFixed(2)}%`;
}
function draw(){
 if(!validGroups())return;
 const side1=getSide(1),side2=getSide(2);
 if(side1.length!==6||side2.length!==6){$("warning").textContent="每隊需要剛好 6 位球員，請檢查 players.json。";return}
 const p1=weightedDraw(side1),p2=weightedDraw(side2);
 const teams={one:[$("side1a").value,$("side1b").value],two:[$("side2a").value,$("side2b").value]};
 lastDraw={time:new Date().toISOString(),teams,spies:[p1,p2]};
 renderSpy("spy1",p1);renderSpy("spy2",p2);
 $("result").classList.remove("hidden");
 $("result").scrollIntoView({behavior:"smooth",block:"start"});
 saveHistory(lastDraw);renderHistory();
}
function saveHistory(item){const arr=getHistory();arr.unshift(item);localStorage.setItem(HIST_KEY,JSON.stringify(arr.slice(0,50)))}
function getHistory(){try{return JSON.parse(localStorage.getItem(HIST_KEY)||"[]")}catch{return []}}
function renderHistory(){
 const arr=getHistory();if(!arr.length){$("historyList").innerHTML='<p class="hint">尚無紀錄。</p>';return}
 $("historyList").innerHTML=arr.map(h=>{const date=new Date(h.time).toLocaleString("zh-TW",{hour12:false});
 const teamA=h.teams.one.join("+"),teamB=h.teams.two.join("+");
 return `<div class="history-item"><div class="history-title">${date}｜${teamA} 對 ${teamB}</div><div class="history-detail">隊伍 1 間諜：${h.spies[0].name}（${h.spies[0].level}） · 隊伍 2 間諜：${h.spies[1].name}（${h.spies[1].level}）</div></div>`}).join("");
}
["side1a","side1b","side2a","side2b"].forEach(id=>$(id).addEventListener("change",updatePreviews));
$("drawBtn").addEventListener("click",draw);
$("clearHistory").addEventListener("click",()=>{if(confirm("確定清除這台裝置的抽籤紀錄？")){localStorage.removeItem(HIST_KEY);renderHistory()}});
loadRoster();renderHistory();
