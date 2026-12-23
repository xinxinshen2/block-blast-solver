/* Copyright (c) 2026 xinxinshen2. All rights reserved. See LICENSE. */
'use strict';
const assert=require('node:assert/strict'), S=require('./solver.js');
const B=rows=>rows.map(r=>[...r].reduce((n,x,i)=>n|(x==='#'?1<<i:0),0));
const P=rows=>rows.flatMap((r,y)=>[...r].flatMap((x,c)=>x==='#'?[[y,c]]:[]));
const square=P(['###','###','###']), v4=P(['#','#','#','#']), v5=P(['#','#','#','#','#']);
const fixtures=[
 [['.####.##','.####.##','..###.##','...##..#','....#...','##.####.','#####...','##....#.'],[square,P(['#.','#.','##']),v5],3],
 [['###.###.','###.###.','###.##..','###.....','.####...','.#####..','..####..','#...##..'],[square,v4,P(['.#','##','.#'])],4],
 [['#######.','#####...','.#......','.#####.#','.#####.#','.######.','.#######','..##..##'],[v4,P(['#..','#..','###']),v4],4],
 [['#..#..##','...###..','.#.####.','.#.#.###','##...#..','##...#..','##......','##...#..'],[square,P(['###','#..','#..']),P(['.#','.#','##'])],1]
];
for(let i=0;i<fixtures.length;i++){
 let [rows,pieces,lines]=fixtures[i],b=B(rows),out=S.solve(b,pieces);assert.equal(out.complete,true);assert.equal(out.lines,lines);assert.equal(new Set(out.steps.map(s=>s.piece)).size,3);
 for(let step of out.steps){assert.deepEqual(step.before,b);let p=S.placements(pieces[step.piece]).find(p=>p.r===step.r&&p.c===step.c);let r=S.put(b,p);assert.ok(r);assert.deepEqual(step.after,r.after);b=r.after;}
 assert.deepEqual(b,out.board);console.log('Fixture '+(i+1)+': PASS ('+out.lines+' lines)');
}
const dead=S.solve(B(['#.#.#.#.','.#.#.#.#','#.#.#.#.','.#.#.#.#','#.#.#.#.','.#.#.#.#','#.#.#.#.','.#.#.#.#']),[square,square,square]);assert.equal(dead.complete,false);assert.equal(dead.steps.length,0);
const cross=S.put(B(['.#######','#.......','#.......','#.......','#.......','#.......','#.......','#.......']),S.placements([[0,0]])[0]);assert.deepEqual(cross.rows,[0]);assert.deepEqual(cross.cols,[0]);assert.equal(cross.after.reduce((a,b)=>a+b,0),0);
console.log('Dead-end and simultaneous row/column clearing: PASS');
