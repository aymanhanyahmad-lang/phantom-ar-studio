import{build}from'esbuild';
await build({entryPoints:['dist/student.js'],bundle:true,format:'iife',target:'es2020',minify:true,outfile:'dist/student-runtime.js',define:{'import.meta.url':'PHANTOM_RUNTIME_URL'},banner:{js:'var PHANTOM_RUNTIME_URL = document.currentScript ? document.currentScript.src : new URL("student-runtime.js", location.href).href;'}});
await build({entryPoints:['dist/ar-driver.js'],bundle:true,format:'iife',target:'es2020',outfile:'dist/ar-runtime.js'});
