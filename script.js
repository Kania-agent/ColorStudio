function randColor(){return"#"+Math.floor(Math.random()*16777215).toString(16).padStart(6,"0")}
function generate(){const colors=Array.from({length:5},()=>randColor());
document.getElementById("mainPalette").innerHTML=colors.map(c=>`<div style="flex:1;background:${c};display:flex;align-items:flex-end;justify-content:center;padding-bottom:8px;cursor:pointer" onclick="navigator.clipboard.writeText('${c}')"><span style="color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.5);font-size:.8rem;font-weight:600">${c}</span></div>`).join("");
document.getElementById("colorCodes").innerHTML=colors.map(c=>`<div style="flex:1;text-align:center"><span style="font-size:.75rem;color:var(--muted)">${c}</span></div>`).join("")}
generate();
const saved=[
{colors:["#FF6B6B","#4ECDC4","#45B7D1","#96CEB4","#FFEAA7"],name:"Ocean Breeze"},
{colors:["#2D3436","#636E72","#DFE6E9","#74B9FF","#A29BFE"],name:"Cool Grays"},
{colors:["#E17055","#FDCB6E","#00B894","#0984E3","#6C5CE7"],name:"Vibrant Mix"},
{colors:["#1A1A2E","#16213E","#0F3460","#E94560","#533483"],name:"Deep Night"},
{colors:["#F8B500","#FC5C65","#45AAF2","#26DE81","#A55EEA"],name:"Tropical"},
{colors:["#000000","#14213D","#FCA311","#E5E5E5","#FFFFFF"],name:"Minimal"}
];
document.getElementById("savedPalettes").innerHTML=saved.map(s=>`<div class="item-card" style="margin-bottom:12px"><div style="display:flex;height:60px;border-radius:8px;overflow:hidden;margin-bottom:8px">${s.colors.map(c=>`<div style="flex:1;background:${c}"></div>`).join("")}</div><div style="display:flex;justify-content:space-between;align-items:center"><strong style="font-size:.9rem">${s.name}</strong><div style="display:flex;gap:4px">${s.colors.map(c=>`<span style="font-size:.7rem;color:var(--muted)">${c}</span>`).join(" ")}</div></div></div>`).join("");
