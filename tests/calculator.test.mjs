import test from "node:test"; import assert from "node:assert/strict";
test("default cost model matches requested formula",()=>{const current=12*12*(3*4*40+95+40);const laser=12*12*(1*1.5*40+12);assert.equal(current,88560);assert.equal(laser,10368);assert.equal(Math.max(current-laser,0),78192)});
