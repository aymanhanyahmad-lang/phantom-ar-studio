import './native-env.mjs';
import {createRequire}from'node:module';
const require=createRequire('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1123-915-0_26.1123.915.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/runtime.cjs');const canvasRuntime=require('@napi-rs/canvas');globalThis.self=globalThis;globalThis.ImageBitmap=canvasRuntime.Image;globalThis.HTMLCanvasElement=canvasRuntime.createCanvas(1,1).constructor;globalThis.createImageBitmap=async blob=>canvasRuntime.loadImage(Buffer.from(await blob.arrayBuffer()));
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import path from 'node:path';
import {defaults,generateCells} from '../dist/core.js';
import {collectWebsiteFiles} from '../dist/exporter.js';
import {createMarkerPDF,createReportPDF} from '../dist/pdf.js';
import {zipSync} from '../dist/vendor/fflate.js';
const state=defaults();Object.assign(state,{title:'MYCHAIR · Group Design Studio',group:'01',students:['Ayman Hany','Salma Samir','Roaa Mohamed','Nour Hany','Dalia Ahmed','Tasneem Ayman','Sara Khaled'],studentDetails:Array.from({length:7},()=>({code:'',photo:''})),includeDeveloperAsStudent:true,description:'A collaborative furniture design project exploring form, materials and augmented reality.',concept:'Explore the chair in 3D, compare finishes, and experience marker-based or markerless placement.',decision:'',preferred:'A',modelName:'MYCHAIR',modelSource:'uploaded',materialOverrides:{},part:2});state.marker.cells=generateCells('MYCHAIR-GROUP-01',6);state.locations=defaults().locations;
// User supplied MYCHAIR asset, used only by the independent group site.
const bytes=new Uint8Array(await readFile('D:/الجامعة/تكنولوجيا معلومات/Tasks/TASK 2/Task 2 part 1/my chair.glb'));const blob=new Blob([bytes],{type:'model/gltf-binary'});
const files=await collectWebsiteFiles(state,blob,{readAsset:async name=>new Uint8Array(await readFile(path.join('dist',name))),markerPdf:createMarkerPDF,reportPdf:createReportPDF});
files['MODEL-STATUS.txt']=new TextEncoder().encode('MYCHAIR uses the user supplied my chair.glb, with embedded textures. This model is specific to the group website and does not change the Site Builder default model. Real room calibration remains necessary.');
for(const[name,data] of Object.entries(files)){const dest=path.join('output/mychair-group/site',name);await mkdir(path.dirname(dest),{recursive:true});await writeFile(dest,data)}
await writeFile('../MYCHAIR-Group-Website.zip',zipSync(files,{level:6}));await writeFile('../MYCHAIR-Group-Editable.json',JSON.stringify({format:'phantom-editable-v1',state,model:Array.from(bytes)}));
console.log('Exported actual MYCHAIR group site.');
