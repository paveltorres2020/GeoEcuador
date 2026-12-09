"use strict";
const app=document.getElementById("app");
let S=Store.load()||{name:"",attempts:[],run:null,phase:"welcome"};
const persist=()=>Store.save(S);
function h(tag,attrs,...kids){const e=document.createElement(tag);for(const k in(attrs||{})){if(k.startsWith("on"))e.addEventListener(k.slice(2),attrs[k]);else if(k==="class")e.className=attrs[k];else e.setAttribute(k,attrs[k])}kids.flat().forEach(c=>e.append(c instanceof Node?c:document.createTextNode(c)));return e}
function mount(...n){app.replaceChildren(...n);window.scrollTo(0,0);const f=app.querySelector("h1,h2");if(f){f.tabIndex=-1;f.focus({preventScroll:true})}}

function welcome(){
 const err=h("p",{class:"err",role:"alert"});
 const inp=h("input",{type:"text",id:"nm",maxlength:"80",autocomplete:"name",value:S.name||""});
 const go=()=>{
  const v=inp.value.trim().replace(/\s+/g," ");
  if(v.length<5||v.split(" ").length<2||!/^[\p{L}][\p{L}'.\- ]+$/u.test(v)){err.textContent="Ingresa nombres y apellidos completos (solo letras).";inp.focus();return}
  S.name=v;S.run=newRun();S.phase="quiz";persist();quiz();
 };
 mount(h("div",{class:"card"},h("h1",{},"🇪🇨 GeoEcuador"),h("p",{class:"mut"},"¿Cuánto conoces del Ecuador?"),
  h("p",{},h("strong",{},"CENTRO DE EDUCACIÓN CONTINUA EPN"),h("br"),"Instructor: Ing. Pavel Torres",h("br"),"Evaluación: Conocimientos de Geografía del Ecuador"),
  h("p",{},"¡Bienvenido! Responde las preguntas para descubrir tu nivel."),
  h("ul",{},h("li",{},"20 preguntas de opción múltiple."),h("li",{},"Calificación máxima: 10 puntos (0,5 por acierto)."),h("li",{},"Máximo 2 intentos (límite local de este navegador)."),h("li",{},"Debes contestar todas para finalizar.")),
  h("label",{for:"nm"},h("strong",{},"Nombres y apellidos completos")),inp,err,
  h("button",{class:"y",onclick:go},"INICIAR EVALUACIÓN")));
 inp.addEventListener("keydown",e=>{if(e.key==="Enter")go()});
}

function quiz(){
 const r=S.run,total=r.order.length,i=r.idx,item=r.order[i],q=byId(item.id),answered=Object.keys(r.answers).length;
 const sel=r.answers[q.id];
 const opts=item.opts.map((o,k)=>h("button",{class:"opt",role:"radio","aria-checked":String(sel===o),onclick:()=>{r.answers[q.id]=o;persist();quiz()}},String.fromCharCode(65+k)+". "+o));
 const err=h("p",{class:"err",role:"alert"});
 const last=i===total-1;
 const next=h("button",{onclick:()=>{
  if(!last){r.idx++;persist();quiz();return}
  if(answered<total){err.textContent="Faltan "+(total-answered)+" pregunta(s) por contestar.";return}
  if(confirm("¿Finalizar y procesar tu resultado definitivo?"))finish();
 }},last?"FINALIZAR":"SIGUIENTE →");
 mount(h("div",{class:"card"},
  h("p",{class:"mut"},"Estudiante: "+S.name+" · Intento "+(S.attempts.length+1)+" de "+MAX_ATTEMPTS),
  h("h2",{},"Pregunta "+(i+1)+" de "+total),
  h("div",{class:"bar",role:"progressbar","aria-valuemin":"0","aria-valuemax":String(total),"aria-valuenow":String(i+1)},h("i",{style:"width:"+((i+1)/total*100)+"%"})),
  h("p",{class:"mut"},"Contestadas: "+answered+" / "+total),
  h("p",{},h("strong",{},q.text)),h("div",{role:"radiogroup","aria-label":"Opciones"},opts),err,
  h("button",{class:"sec",disabled:i===0?"disabled":null,onclick:()=>{r.idx--;persist();quiz()}},"← ANTERIOR"),next));
 if(i===0)app.querySelector("button.sec").removeAttribute("disabled"),app.querySelector("button.sec").disabled=true;
 else app.querySelector("button.sec").disabled=false;
}

function finish(){
 const r=S.run;let c=0;r.order.forEach(it=>{if(r.answers[it.id]===byId(it.id).correct)c++});
 S.attempts.push({correct:c,date:new Date().toISOString(),id:"GE-"+Date.now().toString(36).toUpperCase()+"-"+Math.random().toString(36).slice(2,6).toUpperCase()});
 S.run=null;S.phase="results";persist();results();
}

function confetti(){
 const w=h("div",{class:"conf","aria-hidden":"true"});const cs=["#FFCD00","#0033A0","#EF3340"];
 for(let i=0;i<50;i++)w.append(h("i",{style:"left:"+Math.random()*100+"%;background:"+cs[i%3]+";animation-delay:"+Math.random()*1.5+"s"}));
 document.body.append(w);setTimeout(()=>w.remove(),5000);
}

function results(){
 const n=S.attempts.length,a=S.attempts[n-1],d=Scoring.diagnose(a.correct),sc=Scoring.score(a.correct);
 const best=S.attempts.reduce((x,y)=>y.correct>x.correct?y:x);
 const kids=[h("h2",{},"Resultados de "+S.name),
  h("p",{class:"big "+d.cls},fmtNum(sc)+" / 10"),h("p",{class:d.cls},h("strong",{},d.text)),
  h("div",{class:"bar",role:"img","aria-label":"Aciertos: "+Math.round(a.correct/20*100)+"%"},h("i",{style:"width:"+a.correct/20*100+"%"})),
  h("p",{},"✔ Correctas: "+a.correct+" · ✘ Incorrectas: "+(20-a.correct)+" · Aciertos: "+Math.round(a.correct/20*100)+"%"),
  h("p",{class:"mut"},"Fecha: "+fmtDate(a.date)+" · Intento "+n+" de "+MAX_ATTEMPTS),h("p",{},d.msg)];
 if(n===2){
  const s1=Scoring.score(S.attempts[0].correct),s2=Scoring.score(S.attempts[1].correct),df=s2-s1;
  kids.push(h("table",{},h("tr",{},h("th",{},"Primer intento"),h("td",{},fmtNum(s1)+" / 10")),h("tr",{},h("th",{},"Segundo intento"),h("td",{},fmtNum(s2)+" / 10")),
   h("tr",{},h("th",{},"Diferencia"),h("td",{},(df>0?"+":"")+fmtNum(df))),h("tr",{},h("th",{},"Mejor calificación"),h("td",{},fmtNum(Scoring.score(best.correct))+" / 10"))),
   h("p",{class:"mut"},"El certificado usa la mejor calificación. No quedan más intentos."));
 }
 const actions=[h("button",{onclick:()=>{try{Cert.build(S).save(Cert.fileName(S.name))}catch(e){alert("No se pudo generar el PDF: "+e.message)}}},"DESCARGAR CERTIFICADO PDF"),
  h("button",{class:"sec",onclick:()=>{try{const u=Cert.build(S).output("bloburl");const w=window.open(u);if(w){w.addEventListener("load",()=>w.print())}else alert("Permite ventanas emergentes o descarga el PDF para imprimirlo.")}catch(e){alert("No se pudo imprimir: "+e.message)}}},"IMPRIMIR CERTIFICADO")];
 if(n<MAX_ATTEMPTS)actions.push(h("button",{class:"y",onclick:()=>{if(confirm("¿Volver a intentar? Se conservará tu calificación actual.")){S.run=newRun();S.phase="quiz";persist();quiz()}}},"VOLVER A INTENTAR"));
 actions.push(h("button",{class:"sec",onclick:()=>{if(confirm("¿Eliminar todos los datos locales de esta sesión?")){Store.clear();S={name:"",attempts:[],run:null,phase:"welcome"};welcome()}}},"BORRAR DATOS LOCALES"));
 kids.push(h("div",{},actions),h("p",{class:"mut"},"Certificado de demostración educativa; no es una credencial oficial verificable de la EPN. El límite de intentos es local al navegador y puede alterarse al no existir backend."));
 mount(h("div",{class:"card"},kids));
 if(sc>=9&&!matchMedia("(prefers-reduced-motion: reduce)").matches)confetti();
}

if(S.phase==="quiz"&&S.run)quiz();else if(S.phase==="results"&&S.attempts.length)results();else welcome();
