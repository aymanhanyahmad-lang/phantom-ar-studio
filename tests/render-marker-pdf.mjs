// Exercise the production PDF generator with a native canvas, without browser automation.
import {createRequire} from 'node:module';import{readFileSync,writeFileSync,mkdirSync}from'node:fs';import{fileURLToPath}from'node:url';
const require=createRequire('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1123-915-0_26.1123.915.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/runtime.cjs');
const {createCanvas,Image,GlobalFonts}=require('@napi-rs/canvas');GlobalFonts.registerFromPath('C:/Windows/Fonts/arial.ttf','Arial');
globalThis.document={createElement(type){if(type==='canvas')return createCanvas(1,1);throw Error('Unexpected DOM element '+type)}};
globalThis.Image=class extends Image{set src(value){this.ready=new Promise((resolve,reject)=>{this.onload=resolve;this.onerror=reject});super.src=value.startsWith('file:')?readFileSync(fileURLToPath(value)):value}get src(){return super.src}async decode(){await this.ready;if(!this.width)throw Error('Image was not decoded')}};
const mod={exports:{}};new Function('module','exports','require',readFileSync('dist/vendor/jspdf.umd.min.js','utf8'))(mod,mod.exports,require);globalThis.window={jspdf:mod.exports};
const {createMarkerPDF}=await import('../dist/pdf.js'),{defaults,generateCells}=await import('../dist/core.js');const state=defaults();state.marker.cells=generateCells(state.marker.seed,state.marker.size);mkdirSync('output/pdf',{recursive:true});
for(const type of ['custom','hiro','kanji']){const doc=await createMarkerPDF(state,type);writeFileSync(`output/pdf/${type}-marker-a4-170mm.pdf`,Buffer.from(doc.output('arraybuffer')));console.log(type,doc.internal.pageSize.getWidth(),doc.internal.pageSize.getHeight())}
