// Run with node tools/smoke.cjs after installing jsdom and @napi-rs/canvas for development.
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const {join}=require('node:path');
const {JSDOM}=require('jsdom');
const {createCanvas}=require('@napi-rs/canvas');
const read=file=>readFileSync(join(__dirname,'..',file),'utf8');
const {window:w}=new JSDOM(read('index.html'),{url:'http://localhost/lunara/',runScripts:'outside-only'});
const $=s=>w.document.querySelector(s);
const click=s=>$(s).click();
w.matchMedia=()=>({matches:true});
w.ResizeObserver=class {observe(){} disconnect(){}};
w.HTMLDialogElement.prototype.showModal=function(){this.open=true;};
w.HTMLDialogElement.prototype.close=function(){this.open=false;};
w.HTMLCanvasElement.prototype.getContext=function(){return createCanvas(480,480).getContext('2d');};
w.HTMLCanvasElement.prototype.setPointerCapture=()=>{};
w.HTMLElement.prototype.getBoundingClientRect=()=>({left:0,top:0,width:300,height:300});
let finish;
w.setTimeout=callback=>{finish=callback;return 1;};
w.clearTimeout=()=>{finish=null;};
w.eval(read('illustrations.js')+'\n'+read('readings.js'));
const saved=()=>JSON.parse(w.localStorage.getItem('lunara.readings.v1'));
for(let total=2;total<=12;total++){
  const a=Math.min(total-1,6),b=total-a;
  const values=[(a-.5)/6,(b-.5)/6];
  w.Math.random=()=>values.shift();
  click('.dice');click('#toss');finish();
  assert($('.detail').textContent.endsWith(`${total} แต้ม`));
  click('#home');
}
w.Math.random=Math.random;
click('.dice');click('#toss');click('.close');
assert.equal(finish,null);
const zoneSet=new Set();
for(const x of [0,150,300]) for(const y of [0,150,300]){
  click('.touch');
  $('#target').dispatchEvent(new w.MouseEvent('click',{clientX:x,clientY:y,detail:1}));
  finish();zoneSet.add($('.detail').textContent);click('#home');
}
assert.equal(zoneSet.size,9);
click('.touch');
$('#target').dispatchEvent(new w.KeyboardEvent('keydown',{key:'ArrowLeft'}));
click('#target');finish();
assert($('.detail').textContent.includes('ซ้ายกลาง'));click('#home');
const trace=(type,x,y)=>$('.trace canvas')['onpointer'+type]({pointerId:1,isPrimary:true,clientX:x,clientY:y});
const palmSet=new Set();
for(let i=0;i<3;i++) for(const lift of [0,65]){
  click('.palm');click(`[data-line="${i}"]`);
  trace('down',10,90);trace('up',12,90);assert($('#read').disabled);
  trace('down',10,90);trace('move',90,90-lift);trace('up',170,90);
  assert(!$('#read').disabled);click('#read');
  palmSet.add($('.result h3').textContent);click('#home');
}
assert.equal(palmSet.size,6);
assert.equal(saved().length,27);
assert.deepEqual(Object.keys(saved()[0]).sort(),['body','detail','mode','time','title']);
click('#past');click('#clear');click('#back');
assert.equal(saved().length,27);
click('#clear');click('#confirm');
assert.equal(saved().length,0);
w.close();
console.log('PASS: 11 dice totals, 9 touch zones, keyboard, 6 palm outcomes, short traces, cancellation and history');
