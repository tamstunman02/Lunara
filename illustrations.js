// Original tarot-style engravings. The same hand is also the guide for tracing.
const art = (() => {
  const repeat = (count, draw) => Array.from({length:count},(_,i)=>draw(i)).join('');
  const star = (x,y,scale=1) => `<use href="#sunburst" transform="translate(${x} ${y}) scale(${scale})"/>`;
  const hand = `<g stroke="url(#foil)" fill="url(#palmFill)" stroke-linejoin="round" stroke-linecap="round">
    <path stroke-width="1.9" d="M121 195 C118 177 97 171 87 145 L66 109 C58 94 70 90 81 99
      Q92 111 106 125 L100 43 C99 26 116 24 119 41 L130 96 L131 25 C131 9 150 9 151 25
      L155 95 L165 38 C168 22 186 26 184 43 L179 102 L199 68 C207 54 222 63 216 78
      L203 120 C201 148 196 161 184 174 L182 195 Q150 204 121 195Z"/>
    <g fill="none" stroke-width="1">
      <path d="M106 125q4 12 14 12M71 100q8 2 9 9M104 43q2-7 10-4M135 25q4-8 11-3M169 39q7-6 10 1M201 73q5-7 10-3"/>
      <path opacity=".68" d="M106 65l11-1m-10 4 6-1M136 51h11m-10 3h7M166 63l11 2m-10 1 6 1M197 89l9 4M116 158q5 11 16 15m-8 15q29 7 54 0m-48 5q19 3 40-1"/>
      <path stroke-width="1.7" d="M114 115Q148 134 194 108M113 122Q150 134 179 153M113 124C146 130 155 145 148 182"/>
      <path d="M170 122l10-10m-25 9q2-7 0-14m16 40 1 8m-26-8-8 4m20 27q14-10 17-20" opacity=".7"/>
      <path d="M128 153Q151 133 173 153Q151 173 128 153Z" fill="#231b3b"/>
      <circle cx="150.5" cy="153" r="8.2"/><circle cx="150.5" cy="153" r="3.5" fill="url(#foil)"/>
    </g>
  </g>`;
  // Six dot constellations in a 3 by 3 coordinate system.
  const pips = [[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]];
  function face(n,matrix,fill) {
    return `<g transform="matrix(${matrix})"><rect width="60" height="60" rx="6" fill="${fill}" stroke="url(#foil)" stroke-width="2.5"/>
      <rect x="4" y="4" width="52" height="52" rx="4" fill="none" stroke="#fbe3ae" opacity=".45"/>
      ${pips[n-1].map(v=>`<circle cx="${15+15*(v%3)}" cy="${15+15*Math.floor(v/3)}" r="4.7" fill="url(#foil)"/>`).join('')}</g>`;
  }
  const die = (x,y,scale,turn,a,b,c)=>`<g transform="translate(${x} ${y}) rotate(${turn}) scale(${scale})">
    ${face(a,'.86 .45 -.86 .45 0 -56','#5c4483')}
    ${face(b,'.86 .45 0 .98 -51.6 -29','#2c2359')}
    ${face(c,'.86 -.45 0 .98 0 -2','#1b153a')}</g>`;
  const touch = `<g stroke="url(#foil)" fill="none">
    ${[16,26,42,57].map((r,i)=>`<circle cx="139" cy="80" r="${r}" stroke-width="${i===1?1.5:.8}" opacity="${1-i*.13}" ${i===3?'stroke-dasharray="2 4"':''}/>`).join('')}
    ${repeat(32,i=>`<path d="M139 46v-${i%4?5:15}" transform="rotate(${i*11.25} 139 80)" stroke-width="${i%4?.8:1.5}"/>`)}
    <path stroke-width="2" fill="url(#palmFill)" d="M151 184Q141 174 131 157L113 137Q106 127 116 125Q125 122 142 139
      L150 145L131 91C125 76 141 73 147 86L165 122Q165 111 177 114L185 120Q193 111 205 125Q213 119 221 132
      C234 153 222 167 229 184L200 202Z"/>
    <path d="M136 91Q135 84 140 85L145 93Q143 98 138 96ZM148 111l6-3m-5 6 5-2m11 10 8 17m12-19 6 16m14-11 5 11m-60 9 7 9m60 23-31 14" stroke-linecap="round"/>
    </g>${star(139,77,1.65)}${star(196,157,.7)}`;

  function plate(i) {
    const figures=[
      die(180,78,.97,17,1,3,5)+die(118,136,1.08,-16,5,4,1)+star(74,77,.9)+star(207,151,1.1),
      touch+star(79,123,.85)+star(211,62,.8),
      hand+star(152,83,.68)+star(77,68,.73)+star(218,133,.84)
    ];
    return `<svg class="engraving" viewBox="0 0 300 220">
      <g fill="none" stroke="currentColor" stroke-width=".75">
        <circle cx="150" cy="109" r="92" opacity=".55"/>
        <circle cx="150" cy="109" r="87" opacity=".52" stroke-dasharray="1 4"/>
        <circle cx="150" cy="109" r="76" opacity=".36"/>
        ${repeat(72,j=>`<path transform="rotate(${j*5} 150 109)" d="M150 17v${j%3?4:10}" opacity=".5"/>`)}
        ${repeat(8,j=>`<path transform="rotate(${j*45} 150 109)" d="M150 4l4 13-4 15-4-15Z" fill="#211934" opacity=".9"/>`)}
        <path d="M15 109h42m186 0h42" opacity=".6"/>
      </g>
      ${star(38,109,.74)}${star(262,109,.74)}${star(66,38,.46)}${star(236,180,.55)}
      ${star(226,27,.36)}${star(51,157,.48)}${star(248,72,.5)}${star(82,187,.32)}
      ${figures[i]}
    </svg>`;
  }
  let seed=1208;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  document.querySelectorAll('.card').forEach((card,i)=>{
    const corners=repeat(4,()=>'<svg class="corner" aria-hidden="true"><use href="#corner"/></svg>');
    card.insertAdjacentHTML('afterbegin',corners);
    card.querySelector('.art').innerHTML=`<svg class="dust" viewBox="0 0 300 230">${repeat(125,()=>`<circle cx="${rand()*300}" cy="${rand()*230}" r="${rand()*.9+.15}" opacity="${.3+rand()*.6}" fill="#fff2c6"/>`)}</svg>${plate(i)}`;
  });
  function sky() {
    const canvas=document.querySelector('#stars'), ctx=canvas.getContext('2d');
    const ratio=Math.min(2,devicePixelRatio),w=innerWidth,h=innerHeight;
    canvas.width=w*ratio;canvas.height=h*ratio;
    ctx.scale(ratio,ratio);
    seed=4381;
    for(let i=0;i<w*h/690;i++) {
      const x=rand()*w,y=rand()*h;
      if(y>h*(.87-.17*(2*x/w-1)**2))continue;
      const strength=rand()**4;
      ctx.globalAlpha=.18+.72*strength;
      ctx.fillStyle=rand()<.3?'#ffe2a4':'#eeeaff';
      ctx.beginPath();ctx.arc(x,y,.35+.78*strength,0,2*Math.PI);ctx.fill();
      if(strength>.96) {
        const halo=ctx.createRadialGradient(x,y,0,x,y,8);
        halo.addColorStop(0,'#fff0cfa0');halo.addColorStop(1,'#ffd49200');
        ctx.fillStyle=halo;ctx.fillRect(x-8,y-8,16,16);
        ctx.fillStyle='#ffedc99a';ctx.fillRect(x-.4,y-5,.8,10);ctx.fillRect(x-4,y-.4,8,.8);
      }
    }
    for(const side of [0,1]) {
      const stars=side?[[.76,.21],[.82,.24],[.84,.16],[.88,.29],[.94,.23]]:[[.045,.33],[.114,.23],[.16,.254],[.176,.176],[.227,.21]];
      ctx.beginPath();
      for(const [x,y] of stars) ctx.lineTo(x*w,y*h);
      ctx.strokeStyle='#f2d9ab52';ctx.globalAlpha=.75;ctx.stroke();
      for(const [x,y] of stars) {
        ctx.fillStyle='#ffdea0';ctx.beginPath();ctx.arc(x*w,y*h,2,0,2*Math.PI);ctx.fill();
      }
    }
  }
  sky();
  addEventListener('resize',sky);
  return {hand,star,pips};
})();
