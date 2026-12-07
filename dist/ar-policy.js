export function arExperience(part,mode='markerless'){return part===0?'marker-cube':mode==='marker'?'marker-furniture':'markerless-furniture'}
export function cubeOrbit(cube){const scale=Math.max(.01,Number(cube.scale)||1),radius=Math.max(Number(cube.width)||1,Number(cube.depth)||1)*scale*.5+.4;return{enabled:cube.orbit===true,radius,duration:8000,spinDuration:6000}}
export function cubePose(cube){return{x:Number(cube.x)||0,y:(Number(cube.height)||.1)*(Number(cube.scale)||1)/2+(Number(cube.y)||0),z:Number(cube.z)||0,ry:Number(cube.ry)||0}}
