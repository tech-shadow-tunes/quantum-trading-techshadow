// Pure deterministic code. No AI/LLM/model calls.
export const rsi=(closes,p=14)=>{if(closes.length<=p)return 50;let g=0,l=0;for(let i=closes.length-p;i<closes.length;i++){const d=closes[i]-closes[i-1];d>0?g+=d:l-=d}return l===0?100:100-100/(1+g/l)};
export const ema=(a,p)=>{const k=2/(p+1);return a.reduce((e,v,i)=>i?v*k+e*(1-k):v,a[0])};
export const atr=(bars,p=14)=>bars.slice(-p).reduce((s,b)=>s+(b.h-b.l),0)/Math.min(p,bars.length);
export const scanner=picks=>[...picks].sort((a,b)=>Math.abs(b.chg)-Math.abs(a.chg));
export const news=(items=[])=>items.map(n=>({...n,flag:/earnings|fda|deal|guidance/i.test(n.title)?'CATALYST':'INFO',source:n.source||'Finnhub'}));
export const entry=p=>({zone:p.entry,trigger:p.price>=p.target*.98?'NEAR_TARGET_WAIT':'WAIT_FOR_ZONE'});
export const exit=p=>({stop:+(p.price*.99).toFixed(2),target:p.target,targetPct:+((p.target/p.price-1)*100).toFixed(2),poor:(p.target/p.price-1)<.015});
export const timemachine=(win,need)=>({win,need,label:win>=need+10?'GOOD':win>=need?'CLOSE':'TOO LOW'});
export const budget=(order=500)=>({order,maxLoss:+(order*.01).toFixed(2)});
export const risk=p=>({pass:p.verdict!=='SKIP',paperOnly:true,stopRequired:true});
export const broker=(p,confirmed)=>confirmed&&p.verdict==='BUY'?{placed:true,paper:true,ticker:p.t}:{placed:false,paper:true,reason:'No confirmed BUY'};
export const alerts=p=>p.price<=p.stop?{level:'P1',msg:`${p.t} stop hit`}:{level:'P3',msg:`${p.t} watching`};
export const analyst=p=>{const checks={rsi:p.rsi<70,odds:p.win>=p.need,conf:p.conf>=60};const score=Object.values(checks).filter(Boolean).length;return{checks,score,verdict:score===3?'BUY':'WAIT'}};
export const pelosi=(rows=[])=>rows.map(r=>({...r,lagDays:r.lagDays??45,signal:'EXTRA_ONLY'}));
export function runAll(picks){const ranked=scanner(picks);return picks.map(p=>({ticker:p.t,rank:ranked.indexOf(p)+1,news:news([]),entry:entry(p),exit:exit(p),tm:timemachine(p.win,p.need),budget:budget(),risk:risk(p),broker:broker(p,false),alert:alerts(p),analyst:analyst(p),pelosi:pelosi([])}))}
export const AGENT_NAMES=['Scanner','News','Entry','Exit','Time Machine','Budget','Risk','Broker','Alerts','Analyst','Pelosi'];
