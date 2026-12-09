"use strict";
const Scoring={
 score:c=>c*0.5,
 diagnose(c){ // sin redondear
  if(c<=13)return{text:"NO CONOCES ECUADOR",cls:"red",color:[239,51,64],msg:"¡Ánimo! Repasa el mapa y vuelve a intentarlo."};
  if(c<=17)return{text:"SEGURO NO TE PIERDES EN ECUADOR",cls:"blue",color:[0,51,160],msg:"¡Muy bien! Conoces bien el territorio."};
  return{text:"GUÍA TURÍSTICO ECUATORIANO",cls:"green",color:[21,128,61],msg:"¡Excelente! Eres un verdadero guía del Ecuador."};
 }
};
