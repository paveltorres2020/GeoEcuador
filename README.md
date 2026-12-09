# GeoEcuador – ¿Cuánto conoces del Ecuador?
Evaluación de 20 preguntas de geografía del Ecuador (CENTRO DE EDUCACIÓN CONTINUA EPN, instructor Ing. Pavel Torres). HTML + CSS + JS puros, sin backend.

## Ejecución local
Abra `index.html` en el navegador, o sirva la carpeta: `python3 -m http.server 8000` y visite http://localhost:8000.
Requiere internet solo para cargar jsPDF desde cdnjs (v2.5.1). Para uso sin conexión, descargue `jspdf.umd.min.js` 2.5.1 en `vendor/` y cambie la ruta en `index.html`.

## Pruebas
`node tests/scoring.test.js` y `node tests/quiz.test.js` (Node 16+). Pruebas manuales pendientes: persistencia al recargar, segundo intento, PDF, impresión, móvil, accesibilidad y navegadores.

## Despliegue
Suba la carpeta completa tal cual: GitHub Pages (Settings → Pages), Netlify o Vercel (arrastrar carpeta), o copie a `/var/www/html` en Apache/Nginx. Use HTTPS.

## Arquitectura
`questions.js` banco; `scoring.js` reglas (aciertos×0,5 y diagnóstico, sin redondeo); `storage.js` LocalStorage; `quiz.js` aleatorización y utilidades; `certificate.js` PDF A4 horizontal; `app.js` interfaz y flujo. Scripts clásicos que comparten ámbito global.

## Limitaciones
- Sin backend: el límite de 2 intentos es local y el usuario puede borrarlo; las respuestas correctas son visibles en el código fuente.
- Las fuentes de las preguntas son referencias institucionales generales: verifíquelas antes de su uso académico.
- Certificado de demostración educativa, no credencial oficial verificable de la EPN. Logotipo y firma son espacios reservados.
- Se guarda solo nombre, intentos y progreso; el botón «Borrar datos locales» los elimina.
