"use strict";
const SRC_IGM="Instituto Geográfico Militar (IGM), Atlas Geográfico de la República del Ecuador";
const SRC_CON="Constitución de la República del Ecuador (2008), organización territorial";
const SRC_GAL="Parque Nacional Galápagos / Ministerio del Ambiente de Ecuador";
const RAW=[
["¿Cuál es la capital del Ecuador?","Quito","Guayaquil","Cuenca","Ambato","Básica","Quito, en la provincia de Pichincha, es la capital del país.",SRC_CON],
["¿Cuál es la capital de la provincia del Guayas?","Guayaquil","Machala","Babahoyo","Manta","Básica","Guayaquil es la capital provincial del Guayas.",SRC_CON],
["¿En qué región natural se ubican las islas Galápagos?","Insular","Costa","Sierra","Amazonía","Básica","Galápagos conforma la región Insular del Ecuador.",SRC_IGM],
["¿Qué océano baña las costas del Ecuador continental?","Pacífico","Atlántico","Índico","Ártico","Básica","El litoral ecuatoriano está en el océano Pacífico.",SRC_IGM],
["¿Cuál es la montaña más alta del Ecuador?","Chimborazo","Cotopaxi","Cayambe","Illiniza Sur","Básica","El Chimborazo (≈6 263 m s. n. m.) es la cumbre más alta del país.",SRC_IGM],
["¿Cuál es la capital de la provincia del Azuay?","Cuenca","Loja","Riobamba","Azogues","Básica","Cuenca es la capital del Azuay.",SRC_CON],
["¿Qué país limita al norte con el Ecuador?","Colombia","Perú","Brasil","Panamá","Intermedia","Ecuador limita al norte con Colombia.",SRC_IGM],
["¿Qué país limita al sur y al este de la Amazonía ecuatoriana con el Ecuador?","Perú","Colombia","Bolivia","Chile","Intermedia","Perú limita con Ecuador por el sur y parte del este.",SRC_IGM],
["¿A qué gran cuenca hidrográfica pertenece el río Napo?","Del Amazonas","Del Pacífico","Del Orinoco","Del Plata","Intermedia","El Napo es afluente del Amazonas, en la vertiente oriental.",SRC_IGM],
["¿Cuál es la capital de la provincia de Tungurahua?","Ambato","Latacunga","Guaranda","Ibarra","Intermedia","Ambato es la capital de Tungurahua.",SRC_CON],
["¿En qué región natural se ubica el Parque Nacional Yasuní?","Amazonía","Costa","Sierra","Insular","Intermedia","Yasuní se encuentra en la Amazonía ecuatoriana.","Ministerio del Ambiente de Ecuador, Sistema Nacional de Áreas Protegidas"],
["¿Cuál es la capital de la provincia de Galápagos?","Puerto Baquerizo Moreno","Puerto Ayora","Puerto Villamil","Puerto Velasco Ibarra","Intermedia","Puerto Baquerizo Moreno (isla San Cristóbal) es la capital provincial.",SRC_CON],
["¿Cómo se llama la cordillera que limita la Sierra por el este?","Cordillera Real (Oriental)","Cordillera Occidental","Chongón-Colonche","Cóndor","Intermedia","Los Andes ecuatorianos se dividen en cordilleras Occidental y Real u Oriental.",SRC_IGM],
["¿Qué dos ríos forman el río Guayas?","Daule y Babahoyo","Esmeraldas y Santiago","Napo y Pastaza","Zamora y Paute","Intermedia","El Guayas nace de la unión de los ríos Daule y Babahoyo.",SRC_IGM],
["¿Cuántas provincias tiene actualmente el Ecuador?","24","22","21","25","Avanzada","El país se divide en 24 provincias (23 continentales y Galápagos).",SRC_CON],
["El Chimborazo destaca por ser el punto de la superficie terrestre más…","alejado del centro de la Tierra","alto sobre el nivel del mar","cercano a los polos","frío del planeta","Avanzada","Por el abultamiento ecuatorial, su cumbre es el punto más lejano al centro de la Tierra.",SRC_IGM],
["¿Cuál es la isla más grande del archipiélago de Galápagos?","Isabela","Santa Cruz","San Cristóbal","Fernandina","Avanzada","Isabela es la mayor isla del archipiélago.",SRC_GAL],
["¿Cómo se llama el golfo de la costa sur ecuatoriana, cerca de la frontera con Perú?","Golfo de Guayaquil","Golfo de Panamá","Golfo de Morrosquillo","Golfo de Fonseca","Avanzada","El Golfo de Guayaquil es el mayor entrante del Pacífico en la costa ecuatoriana.",SRC_IGM],
["¿Cuál es la capital de la provincia de Pastaza?","Puyo","Tena","Macas","Nueva Loja","Avanzada","Puyo es la capital de Pastaza.",SRC_CON],
["¿Entre qué provincias se ubica el Parque Nacional Podocarpus?","Loja y Zamora Chinchipe","Azuay y Cañar","Napo y Pastaza","Morona Santiago y Pastaza","Avanzada","Podocarpus se extiende entre Loja y Zamora Chinchipe.","Ministerio del Ambiente de Ecuador, Sistema Nacional de Áreas Protegidas"]
];
const QUESTIONS=RAW.map((r,i)=>({id:"Q"+String(i+1).padStart(2,"0"),text:r[0],options:[r[1],r[2],r[3],r[4]],correct:r[1],level:r[5],points:0.5,explanation:r[6],source:r[7]}));
