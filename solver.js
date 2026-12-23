/* Copyright (c) 2026 xinxinshen2. All rights reserved. See LICENSE. */
(function(root){
'use strict';
const N=8, FULL=255;
const normalize=p=>{if(!p.length)return [];const r=Math.min(...p.map(v=>v[0])),c=Math.min(...p.map(v=>v[1]));return p.map(([y,x])=>[y-r,x-c]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);};
function detect(data,w=832,h=1803){
  function lum(x,y){x=Math.round(x);y=Math.round(y);let s=0,n=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const i=((y+dy)*w+x+dx)*4;if(x+dx>=0&&x+dx<w&&y+dy>=0&&y+dy<h){s+=data[i]+data[i+1]+data[i+2];n+=3;}}return s/n;}
  function bevel(x,y,sx,sy){const t=lum(x,y-sy*.40),m=lum(x,y),b=lum(x,y+sy*.40);return {q:Math.min(t-m,m-b),d:t-b};}
  const sx=w/832,sy=h/1803;
  let board=Array(8).fill(0), confidence=[];
  for(let r=0;r<8;r++)for(let c=0;c<8;c++){
    const v=bevel((94+92*c)*sx,(472+92*r)*sy,92*sx,92*sy);
    if(v.q>5&&v.d>24)board[r]|=1<<c;
    if(v.d>12&&v.d<30||v.q>2&&v.q<8&&v.d>24)confidence.push([r,c]);
  }
  const pieces=[173.5,416,658.5].map(cx=>{
    let best={score:0,cells:[]};
    for(let pw=1;pw<=5;pw++)for(let ph=1;ph<=5;ph++){
      let cells=[],score=0;
      for(let r=0;r<ph;r++)for(let c=0;c<pw;c++){
        const v=bevel((cx+(c-(pw-1)/2)*41)*sx,(1378.5+(r-(ph-1)/2)*41)*sy,41*sx,41*sy);
        if(v.q>5&&v.d>24){cells.push([r,c]);score+=v.q;}
      }
      if(!cells.length||Math.min(...cells.map(p=>p[0]))!==0||Math.max(...cells.map(p=>p[0]))!==ph-1||Math.min(...cells.map(p=>p[1]))!==0||Math.max(...cells.map(p=>p[1]))!==pw-1)continue;
      if(!connected(cells))continue;
      if(score>best.score)best={score,cells};
    }return best.cells;
  });
  return {board,pieces,confidence};
}
function connected(p){if(!p.length)return false;let todo=[p[0]],seen=new Set([p[0].join(',')]),all=new Set(p.map(v=>v.join(',')));while(todo.length){let [r,c]=todo.pop();for(let [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]]){let q=[r+dr,c+dc],k=q.join(',');if(all.has(k)&&!seen.has(k)){seen.add(k);todo.push(q);}}}return seen.size===p.length;}
function placements(p){const ph=Math.max(...p.map(v=>v[0]))+1,pw=Math.max(...p.map(v=>v[1]))+1,out=[];for(let r=0;r<=8-ph;r++)for(let c=0;c<=8-pw;c++){let masks=Array(8).fill(0),cells=p.map(([y,x])=>[r+y,c+x]);for(let [y,x] of cells)masks[y]|=1<<x;out.push({r,c,masks,cells});}return out;}
function put(b,p){for(let i=0;i<8;i++)if(b[i]&p.masks[i])return null;const a=b.map((v,i)=>v|p.masks[i]);const rows=[];let colsMask=FULL;for(let i=0;i<8;i++){if(a[i]===FULL)rows.push(i);colsMask&=a[i];}const cols=[];for(let c=0;c<8;c++)if(colsMask&(1<<c))cols.push(c);const after=a.map(v=>v===FULL?0:v&~colsMask);return {after,rows,cols};}
const POP=Array.from({length:256},(_,i)=>i.toString(2).replace(/0/g,'').length);
function quality(b){let squares=0,isolated=0;for(let r=0;r<6;r++)for(let c=0;c<6;c++){let m=7<<c;if(!((b[r]|b[r+1]|b[r+2])&m))squares++;}for(let r=0;r<8;r++)for(let c=0;c<8;c++){const m=1<<c;if(b[r]&m)continue;if((r===0||b[r-1]&m)&&(r===7||b[r+1]&m)&&(c===0||b[r]&(m>>1))&&(c===7||b[r]&(m<<1)))isolated++;}return squares*3-isolated*2;}
function solve(board,pieces){
  pieces=pieces.map(normalize);if(pieces.some(p=>!p.length||!connected(p)))throw Error('请确认三个方块均已识别，且每个形状都是连通的。');
  const pp=pieces.map(placements),keys=pieces.map(p=>JSON.stringify(p));let best=null,visited=0;
  const memo=new Map();
  function visit(b,mask,steps,lines){
    visited++;const k=mask+':'+b.join(',');if((memo.get(k)??-1)>=lines)return;memo.set(k,lines);
    const q=quality(b),rank=[steps.length,lines,q];if(!best||rank.some((v,i)=>v>best.rank[i]&&rank.slice(0,i).every((a,j)=>a===best.rank[j])))best={rank,steps:steps.slice(),board:b.slice(),lines,complete:mask===7,occupied:b.reduce((n,v)=>n+POP[v],0)};
    if(mask===7)return;let seen=new Set();for(let i=0;i<3;i++){if(mask&(1<<i)||seen.has(keys[i]))continue;seen.add(keys[i]);for(let p of pp[i]){let result=put(b,p);if(!result)continue;visit(result.after,mask|(1<<i),steps.concat({piece:i,r:p.r,c:p.c,cells:p.cells,before:b,after:result.after,rows:result.rows,cols:result.cols}),lines+result.rows.length+result.cols.length);}}
  }
  visit(board.slice(),0,[],0);return {...best,visited};
}
const api={normalize,detect,connected,placements,put,solve};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.BlockSolver=api;
})(typeof globalThis!=='undefined'?globalThis:this);
