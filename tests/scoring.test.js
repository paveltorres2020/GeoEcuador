const vm=require('vm'),fs=require('fs'),assert=require('assert');
const ctx={};vm.createContext(ctx);
vm.runInContext(fs.readFileSync(__dirname+'/../js/scoring.js','utf8'),ctx);
const S=vm.runInContext('Scoring',ctx);
for(let c=0;c<=20;c++){
  assert.strictEqual(S.score(c),c*0.5);
  const t=S.diagnose(c).text;
  const exp=c<=13?'NO CONOCES ECUADOR':c<=17?'SEGURO NO TE PIERDES EN ECUADOR':'GUÍA TURÍSTICO ECUATORIANO';
  assert.strictEqual(t,exp,'c='+c);
}
console.log('scoring OK: 21 calificaciones verificadas');
