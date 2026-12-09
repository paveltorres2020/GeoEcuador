"use strict";
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const MAX_ATTEMPTS=2;
const newRun=()=>({order:shuffle(QUESTIONS).map(q=>({id:q.id,opts:shuffle(q.options)})),answers:{},idx:0});
const byId=id=>QUESTIONS.find(q=>q.id===id);
const fmtDate=d=>new Date(d).toLocaleDateString("es-EC",{timeZone:"America/Guayaquil",day:"numeric",month:"long",year:"numeric"});
const fmtNum=n=>String(n).replace(".",",");
