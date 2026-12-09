"use strict";
const Cert={
 fileName(name){
  const w=name.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^A-Za-z\s]/g,"").split(/\s+/).filter(Boolean).map(x=>x[0].toUpperCase()+x.slice(1).toLowerCase());
  return "Certificado_GeoEcuador_"+(w.join("")||"Estudiante")+".pdf";
 },
 build(st){
  if(!window.jspdf)throw new Error("jsPDF no disponible");
  const best=st.attempts.reduce((a,b)=>b.correct>a.correct?b:a);
  const d=Scoring.diagnose(best.correct),doc=new window.jspdf.jsPDF({orientation:"landscape",unit:"mm",format:"a4"}),W=297,cx=W/2;
  doc.setLineWidth(2);doc.setDrawColor(255,205,0);doc.rect(8,8,281,194);
  doc.setDrawColor(0,51,160);doc.rect(11,11,275,188);
  doc.setDrawColor(239,51,64);doc.setLineWidth(.6);doc.rect(14,14,269,182);
  doc.setDrawColor(150);doc.setLineDashPattern([2,2],0);doc.rect(24,22,34,22);doc.setLineDashPattern([],0);
  doc.setFontSize(7);doc.setTextColor(120);doc.text("Logotipo institucional",41,34,{align:"center"});
  doc.setTextColor(15,23,42);doc.setFont("times","bold");doc.setFontSize(22);doc.text("CENTRO DE EDUCACIÓN CONTINUA EPN",cx,34,{align:"center"});
  doc.setFontSize(30);doc.setTextColor(0,51,160);doc.text("CERTIFICADO DE EVALUACIÓN",cx,56,{align:"center"});
  doc.setTextColor(15,23,42);doc.setFont("times","normal");doc.setFontSize(14);doc.text("Se certifica que:",cx,70,{align:"center"});
  doc.setFont("times","bolditalic");doc.setFontSize(28);doc.text(st.name,cx,86,{align:"center",maxWidth:240});
  doc.setFont("times","normal");doc.setFontSize(13);
  doc.text("Ha completado satisfactoriamente el proceso de evaluación de conocimientos sobre Geografía del Ecuador,",cx,98,{align:"center"});
  doc.text("obteniendo el siguiente resultado:",cx,105,{align:"center"});
  doc.setFont("times","bold");doc.setFontSize(11);doc.text("CALIFICACIÓN OBTENIDA",cx,116,{align:"center"});
  doc.setFontSize(40);doc.setTextColor(...d.color);doc.text(fmtNum(Scoring.score(best.correct))+" / 10",cx,132,{align:"center"});
  doc.setFontSize(11);doc.setTextColor(15,23,42);doc.text("DIAGNÓSTICO",cx,141,{align:"center"});
  doc.setFontSize(17);doc.setTextColor(...d.color);doc.text(d.text,cx,150,{align:"center"});
  doc.setFont("times","normal");doc.setFontSize(12);doc.setTextColor(15,23,42);
  doc.text("Respuestas correctas: "+best.correct+" de 20.",cx,158,{align:"center"});
  doc.text("Quito, "+fmtDate(best.date)+".",cx,166,{align:"center"});
  doc.line(cx-45,181,cx+45,181);doc.setFont("times","bold");doc.text("Ing. Pavel Torres",cx,187,{align:"center"});
  doc.setFontSize(10);doc.text("INSTRUCTOR",cx,192,{align:"center"});
  doc.setFont("helvetica","normal");doc.setFontSize(7);doc.setTextColor(100);
  doc.text("ID: "+best.id+" · Documento de demostración educativa; no es una credencial oficial verificable de la EPN.",20,193);
  return doc;
 }
};
