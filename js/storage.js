"use strict";
const KEY="geoecuador_v1";
const Store={
 load(){try{return JSON.parse(localStorage.getItem(KEY))||null}catch(e){return null}},
 save(s){try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}},
 clear(){try{localStorage.removeItem(KEY)}catch(e){}}
};
