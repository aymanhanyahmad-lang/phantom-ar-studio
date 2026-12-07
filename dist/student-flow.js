export const markerLabels={custom:'Project marker',hiro:'Hiro marker',kanji:'Kanji marker'};
export const studentJourney=[1,0,2,3,4];
export function validMarker(value){return Object.hasOwn(markerLabels,value)?value:'custom'}
export function measurementCorrection(current,target,observed){const values=[current,target,observed].map(value=>typeof value==='string'&&!value.trim()?NaN:Number(value));if(!values.every(v=>Number.isFinite(v)&&v>0))throw Error('Enter positive target and observed measurements before applying the correction.');return values[0]*values[1]/values[2]}
export function activeMarker(state){const key=validMarker(state.cube.marker);return{key,label:markerLabels[key],widthMM:Number(state.marker.printMM),pdf:key==='custom'?'marker-a4.pdf':key+'-a4.pdf'}}
