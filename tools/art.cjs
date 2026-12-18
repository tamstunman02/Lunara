// Optional offline asset build. npm i --no-save sharp @fontsource/{noto-serif-thai,cormorant-garamond,ibm-plex-sans-thai}
const {copyFileSync, mkdirSync} = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const out = path.join(__dirname,'../assets');
mkdirSync(out,{recursive:true});
for (const [font,script,weight,alias] of [
  ['noto-serif-thai','thai',600,'heading'],
  ['ibm-plex-sans-thai','thai',400,'body'],
  ['cormorant-garamond','latin',600,'brand']
]) {
  const folder = path.dirname(require.resolve(`@fontsource/${font}/package.json`));
  copyFileSync(path.join(folder,'LICENSE'), path.join(out,`${alias}-license.txt`));
  copyFileSync(path.join(folder,'files',`${font}-${script}-${weight}-normal.woff2`),path.join(out,`${alias}.woff2`));
}

// Paint a night valley with fractal dust, a Milky Way band and ridges at different distances.
let seed=8203;
const random=()=> (seed=seed*16807%2147483647)/2147483647;
const field=Float64Array.from({length:65536},random);
const blend=(a,b,t)=>a+(b-a)*t;
const ease=t=>t*t*(3-2*t);
const noise=(x,y)=>{
  const k=(Math.floor(x)+256*Math.floor(y))&65535;
  const a=ease(x-Math.floor(x)), b=ease(y-Math.floor(y));
  return blend(blend(field[k],field[(k+1)&65535],a),blend(field[(k+256)&65535],field[(k+257)&65535],a),b);
};
function mist(x,y,octaves) {
  let f=0,s=1;
  for(let i=0;i<octaves;i++) {
    f+=s*(noise(x,y)-.5);
    [x,y]=[1.7*x+1.23*y,1.7*y-1.23*x];
    s*=.59;
  }
  return f;
}
const width=2200,height=1400;
const rgb=Buffer.alloc(width*height*3);
for(let x=0;x<width;x++) {
  const u=x/width;
  const edge=Math.pow(Math.abs(2*u-1),1.6);
  const ridges=Array.from({length:5},(_,j)=>.875+.047*j-edge*(.2-j*.018)+mist(8*u+30*j,32+j,9)*.092);
  for(let y=0;y<height;y++) {
    const v=y/height;
    const n=mist(u*5+25,v*4,9);
    const wave=v-.48+.28*Math.sin(u*4+.9)+n*.21;
    const fog=Math.exp(-13*wave*wave)*(1+n)**3*(.48+edge);
    const dawn=Math.exp(-65*(v-.86+edge*.13)**2)*(.85+n*.54);
    const center=Math.exp(-11*(u-.5)**2-12*(v-.32)**2);
    const grain=random()*4;
    let r=7+fog*16+center*17+dawn*147, g=8+fog*12+center*10+dawn*87, b=26+fog*29+center*29+dawn*111;
    for (let j=0;j<5;j++) {
      if(v<ridges[j]) continue;
      const val=(5-j)**2*(.84+n*.22+Math.min(.11,v-ridges[j])*5);
      r=4+val*2.3;g=5+val*1.6;b=16+val*3.2;
    }
    const offset=3*(y*width+x);
    rgb[offset]=Math.min(255,r+grain);
    rgb[offset+1]=Math.min(255,g+grain);
    rgb[offset+2]=Math.min(255,b+grain);
  }
}
sharp(rgb,{raw:{width,height,channels:3}}).webp({quality:91}).toFile(path.join(out,'night.webp'))
  .then(info=>console.log('Night landscape:',info.size,'bytes'));
