import test from 'node:test';
import assert from 'node:assert/strict';
import {cubePose,arExperience} from '../dist/ar-policy.js';
test('cube remains centered over marker without automatic movement',()=>{const c={width:1,height:1,depth:1,scale:1};for(const t of [0,1,6,20]){const p=cubePose(c,t);assert.equal(p.x,0);assert.equal(p.z,0);assert.equal(p.y,.5)}assert.equal(cubePose(c,1).ry,0)});
test('height offset lifts the bottom above marker and respects scale',()=>{const p=cubePose({height:2,scale:.5,y:.35},0);assert.equal(p.y,.85);assert.equal(p.y-2*.5/2,.35)});
test('legacy animation flags cannot move the static cube',()=>{assert.equal(cubePose({height:1,scale:1,motion:false},10).ry,0);assert.equal(cubePose({height:1,scale:1,orbit:true},0).x,0)});
test('only cube needs marker tracking; furniture is markerless',()=>{assert.equal(arExperience(0),'marker-cube');for(const part of [2,3,4])assert.equal(arExperience(part),'markerless-furniture')});
test('marker chair is opt in and does not replace default markerless mode',()=>{assert.equal(arExperience(2),'markerless-furniture');for(const part of [2,3,4])assert.equal(arExperience(part,'marker'),'marker-furniture');assert.equal(arExperience(0,'marker'),'marker-cube')});
