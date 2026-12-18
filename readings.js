const $ = selector => document.querySelector(selector);
const dialog = $('dialog'), panel = $('#panel');
const methods = Array.from(document.querySelectorAll('.method'), node => node.textContent);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const key = 'lunara.readings.v1';
const dates = new Intl.DateTimeFormat('th-TH',{dateStyle:'medium',timeStyle:'short'});
const diceReadings = [
  ['โอกาสครั้งที่สอง','เรื่องที่เคยหยุดกลางทางอาจกลับมาให้ลองอีกครั้ง คราวนี้คุณมีประสบการณ์มากกว่าเดิม ลองเริ่มจากจุดเล็กที่สุดที่แก้ได้ก่อน'],
  ['จดหมายจากคนไกล','คนที่ไม่ได้ติดต่อกันนานอาจมีข่าวดีให้คุณ ถ้ากำลังคิดถึงใครอยู่ ลองเป็นฝ่ายส่งข้อความสั้น ๆ ไปก่อน'],
  ['รากที่หยั่งลึก','ความพยายามที่ยังไม่เห็นผลกำลังสร้างรากฐาน ลองจัดเวลาสั้น ๆ ทำสิ่งเดิมต่อเนื่องกันสักเจ็ดวัน แล้วกลับมาดูความเปลี่ยนแปลง'],
  ['ทางเลี้ยวที่ไม่คาดคิด','แผนที่เปลี่ยนกะทันหันอาจพาไปพบสิ่งที่ชอบ ลองเผื่อเวลาไว้ให้กิจกรรมที่ไม่เคยทำสักหนึ่งอย่าง'],
  ['ใจที่ตรงกัน','เรื่องค้างคาระหว่างคุณกับคนใกล้ตัวมีโอกาสคลี่คลาย ลองฟังอีกฝ่ายให้จบก่อนบอกสิ่งที่คุณต้องการ'],
  ['จังหวะพอดี','คุณอาจไม่ต้องเลือกทุกอย่างในวันนี้ ตัดสิ่งที่ทำเพราะเกรงใจออกสักหนึ่งข้อ แล้วดูว่าพื้นที่ที่เหลือเหมาะกับอะไร'],
  ['ผลจากฝีมือ','ผลงานที่คุณมองว่าธรรมดาอาจเป็นคำตอบที่ใครบางคนกำลังหาอยู่ ลองหยิบงานชิ้นโปรดออกมาแบ่งปัน'],
  ['ประตูบานใหม่','คำชวนเล็ก ๆ อาจนำไปสู่ความสนใจใหม่ หากยังไม่แน่ใจ ลองถามรายละเอียดเพิ่มเติมก่อนตอบรับหรือปฏิเสธ'],
  ['คนร่วมทาง','งานที่ติดขัดอาจต้องการมุมมองที่ต่างออกไป ลองชวนคนที่ถนัดคนละด้านมาช่วยดูจุดที่คุณยังลังเล'],
  ['ประกายความคิด','ความคิดที่แวบเข้ามาระหว่างวันอาจต่อยอดเป็นผลงานชิ้นสำคัญ จดมันไว้แล้วลองทำต้นแบบง่าย ๆ ก่อน'],
  ['ดาวคู่ส่องทาง','สิ่งที่ตั้งใจมานานเริ่มเป็นรูปเป็นร่าง ลองกำหนดวันส่งงานหรือวันเปิดตัวให้ชัด แล้วชวนคนสำคัญมาร่วมฉลอง']
];
const zones = [
  ['ซ้ายบน','ความทรงจำ','คำตอบอาจอยู่ในสิ่งที่คุณเคยทำสำเร็จมาแล้ว ลองย้อนดูว่าตอนนั้นคุณเริ่มก้าวแรกอย่างไร'],
  ['กลางบน','ความฝัน','ความฝันที่ดูไกลจะชัดขึ้นเมื่อคุณเล่าออกมา ลองเขียนว่าหนึ่งวันในชีวิตที่คุณอยากมีหน้าตาเป็นอย่างไร'],
  ['ขวาบน','การเริ่มต้น','คุณพร้อมออกเดินทางกว่าที่คิด ลองทำสิ่งที่รอมานานเพียงสิบห้านาทีในวันนี้'],
  ['ซ้ายกลาง','ความผูกพัน','การกลับไปเยี่ยมสถานที่เก่าหรือพูดคุยกับเพื่อนเก่าอาจช่วยให้คุณมองเรื่องปัจจุบันได้ชัดขึ้น'],
  ['กึ่งกลาง','ความสมดุล','ตรงกลางบอกถึงความต้องการพื้นที่สงบ ลองเว้นช่วงว่างให้ตัวเองก่อนตอบคำถามสำคัญ'],
  ['ขวากลาง','การพบเจอ','บทสนทนากับคนใหม่อาจเปิดทางที่ไม่เคยคิดถึง ลองถามคำถามที่คุณอยากรู้จริง ๆ สักข้อ'],
  ['ซ้ายล่าง','การปล่อยวาง','มีบางเรื่องที่คุณแบกไว้นานเกินไป ลองแยกว่าเรื่องใดเป็นหน้าที่ของคุณ และเรื่องใดขอให้คนอื่นช่วยได้'],
  ['กลางล่าง','ความมั่นคง','สิ่งที่ควรใส่ใจในช่วงนี้คือกิจวัตรเล็ก ๆ ลองจัดมุมทำงานหรือมุมพักผ่อนให้เป็นที่ที่คุณอยากกลับมา'],
  ['ขวาล่าง','ลงมือทำ','โอกาสอยู่ใกล้กว่าที่คาด เลือกงานที่ค้างอยู่หนึ่งชิ้นแล้วทำให้เสร็จ คุณอาจพบแรงต่อยอดไปสู่งานต่อไป']
];
const lines = [
  ['เส้นหัวใจ','M114 115Q148 134 194 108',
    ['ใจที่ชัดเจน','คุณให้ค่ากับความตรงไปตรงมา ลองบอกคนใกล้ตัวถึงความรู้สึกหนึ่งอย่างที่ยังไม่ได้พูด'],
    ['ใจที่ละเอียดอ่อน','คุณสังเกตอารมณ์คนอื่นได้ไว อย่าลืมถามตัวเองด้วยว่าตอนนี้ต้องการให้ใครรับฟังเรื่องอะไร']],
  ['เส้นสมอง','M113 122Q150 134 179 153',
    ['นักวางแผน','คุณมักเห็นลำดับของปัญหาได้ดี ลองแยกเรื่องใหญ่เป็นสามขั้นแล้วเริ่มจากขั้นที่ง่ายที่สุด'],
    ['นักจินตนาการ','คุณมีมุมมองที่ยืดหยุ่น ลองวาดภาพหรือเล่าไอเดียด้วยวิธีใหม่ คนรอบตัวอาจเข้าใจคุณมากขึ้น']],
  ['เส้นชีวิต','M113 124C146 130 155 145 148 182',
    ['พลังแห่งความสม่ำเสมอ','คุณเติมพลังได้จากจังหวะชีวิตที่คุ้นเคย ลองกันเวลาสั้น ๆ ไว้ให้กิจกรรมที่ทำแล้วสบายใจทุกวัน'],
    ['พลังแห่งการปรับตัว','คุณมักค้นพบพลังเมื่อได้เปลี่ยนบรรยากาศ ลองสำรวจเส้นทางใหม่หรือหาที่นั่งอ่านหนังสือที่ไม่เคยไป']]
];

function restore() {
  try {
    const list=JSON.parse(localStorage.getItem(key));
    return Array.isArray(list) ? list.filter(x => x && Number.isFinite(x.time) && methods[x.mode] &&
      ['detail','title','body'].every(k=>typeof x[k]==='string')).slice(0,30) : [];
  } catch { return []; }
}
let historyList=restore();
function save() {
  try { localStorage.setItem(key,JSON.stringify(historyList)); return true; }
  catch { return false; }
}
let dispose=()=>{};
function showPanel(title,html) {
  dispose();
  dispose=()=>{};
  $('#title').textContent=title;
  panel.innerHTML=html;
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
}
function dismiss() {
  dispose();
  dispose=()=>{};
  panel.replaceChildren();
  dialog.close();
}
$('.close').onclick=dismiss;
dialog.oncancel=e=>{e.preventDefault();dismiss();};
dialog.onclick=e=>{
  const r=dialog.getBoundingClientRect();
  if(e.target===dialog && (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)) dismiss();
};
function result(mode,detail,[title,body]) {
  historyList.unshift({mode,detail,title,body,time:Date.now()});
  historyList.length=Math.min(historyList.length,30);
  const persisted=save();
  showPanel('คำทำนายของคุณ',`<div class="result">
    <p class="detail">${detail}</p><h3>${title}</h3><p>${body}</p>
    <p class="fine">${persisted?'บันทึกคำทำนายในเครื่องแล้ว':'ประวัติจะอยู่จนกว่าจะปิดหรือรีเฟรชหน้าเว็บ'}</p>
    <div class="actions"><button class="secondary" id="home">เลือกวิธีอื่น</button><button class="primary" id="again">ทำนายอีกครั้ง</button></div></div>`);
  $('#again').onclick=flows[mode];
  $('#home').onclick=dismiss;
  $('#again').focus();
}
function past() {
  showPanel('ประวัติคำทำนาย',historyList.length?`<p class="fine">เก็บเฉพาะคำทำนาย 30 ครั้งล่าสุดในเบราว์เซอร์นี้</p>
    <ol class="archive"></ol><div class="actions"><button class="secondary" id="clear">ล้างประวัติ</button></div>`:'<p>ยังไม่มีคำทำนาย ลองเลือกวิธีที่ชอบเพื่อเริ่มต้น</p>');
  if(!historyList.length) return;
  for(const entry of historyList) {
    const li=document.createElement('li');
    li.innerHTML='<time></time><details><summary></summary><p class="fine"></p><p></p></details>';
    li.querySelector('time').textContent=dates.format(entry.time);
    li.querySelector('summary').textContent=`${methods[entry.mode]} · ${entry.title}`;
    li.querySelector('.fine').textContent=entry.detail;
    li.querySelector('p:last-child').textContent=entry.body;
    $('.archive').append(li);
  }
  $('#clear').onclick=()=>{
    $('.actions').innerHTML='<button class="secondary" id="back">ยกเลิก</button><button class="primary" id="confirm">ยืนยันลบทั้งหมด</button>';
    $('#back').onclick=past;
    $('#confirm').onclick=()=>{ historyList=[]; save(); past(); };
    $('#back').focus();
  };
}
$('#past').onclick=past;

function dice() {
  showPanel(methods[0],`<p>นึกถึงคำถามหนึ่งข้อ แล้วทอยลูกเต๋าทั้งสองลูก</p>
    <div class="roll" aria-hidden="true"></div><button class="primary" id="toss">ทอยลูกเต๋า</button>`);
  const show=values=>$('.roll').innerHTML=values.map(n=>`<div class="die">${art.pips[n-1].map(p=>`<i style="grid-area:${1+Math.floor(p/3)}/${1+p%3}"></i>`).join('')}</div>`).join('');
  show([5,3]);
  const toss=$('#toss');
  toss.onclick=()=>{
    toss.disabled=true;
    toss.textContent='กำลังอ่านแต้ม…';
    const a=1+Math.floor(Math.random()*6),b=1+Math.floor(Math.random()*6);
    show([a,b]);
    $('.roll').classList.add('rolling');
    const timer=setTimeout(()=>result(0,`ลูกเต๋า ${a} + ${b} · รวม ${a+b} แต้ม`,diceReadings[a+b-2]),reduced.matches?350:1330);
    dispose=()=>clearTimeout(timer);
  };
}
function touch() {
  showPanel(methods[1],`<p>แตะหรือคลิกตรงไหนก็ได้ในกรอบดวงดาว<br>ตำแหน่งที่เลือกจะกำหนดคำทำนายของคุณ</p>
    <button id="target" aria-label="เลือกตำแหน่ง ใช้ลูกศรเลื่อน แล้วกด Enter">
      <svg viewBox="0 0 300 300" aria-hidden="true">${zones.map((_,i)=>art.star(50+i%3*100,50+Math.floor(i/3)*100,i===4?2.2:1)).join('')}
      ${Array.from({length:85},()=>`<circle cx="${Math.random()*300}" cy="${Math.random()*300}" r=".7" fill="#f3daaf"/>`).join('')}</svg>
    </button><p class="fine">ใช้แป้นลูกศรเลือกตำแหน่ง แล้วกด Enter ได้เช่นกัน</p>`);
  const target=$('#target');
  let x=.5,y=.5;
  target.onkeydown=e=>{
    if(!e.key.startsWith('Arrow')) return;
    e.preventDefault();
    const move=(v,d)=>Math.min(5/6,Math.max(1/6,v+d/3));
    x=move(x,Number(e.key==='ArrowRight')-Number(e.key==='ArrowLeft'));
    y=move(y,Number(e.key==='ArrowDown')-Number(e.key==='ArrowUp'));
    target.style.backgroundColor='#221b35';
    target.querySelector('.cursor')?.remove();
    target.insertAdjacentHTML('beforeend',`<span class="point cursor" style="left:${x*100}%;top:${y*100}%;animation:none"></span>`);
    target.setAttribute('aria-label',zones[Math.floor(y*3)*3+Math.floor(x*3)][0]);
  };
  target.onclick=e=>{
    const box=target.getBoundingClientRect();
    const norm=v=>Math.max(0,Math.min(.999999,v));
    if(e.detail) {
      x=norm((e.clientX-box.left)/box.width);
      y=norm((e.clientY-box.top)/box.height);
    }
    target.disabled=true;
    target.querySelector('.cursor')?.remove();
    target.insertAdjacentHTML('beforeend',`<span class="point" style="left:${x*100}%;top:${y*100}%"></span>`);
    const [zone,...reading]=zones[Math.floor(y*3)*3+Math.floor(x*3)];
    const timer=setTimeout(()=>result(1,`จุดสัมผัส · ${zone}`,reading),reduced.matches?100:670);
    dispose=()=>clearTimeout(timer);
  };
}

// Measure deviation from the end-to-end chord, independent of image size and stroke direction.
function curved(points) {
  const [x,y]=points[0], [endX,endY]=points.at(-1);
  const dx=endX-x,dy=endY-y;
  const squared=dx*dx+dy*dy;
  return points.some(([u,v])=>Math.abs(dx*(v-y)-dy*(u-x))>squared*.12);
}
function palm() {
  showPanel(methods[2],`<p>เลือกเส้นแล้วลากตามแนวบนภาพตัวอย่าง<br>หรือใช้รูปฝ่ามือของคุณเอง</p>
    <div class="modes">${lines.map(([name],i)=>`<button data-line="${i}" aria-pressed="${i===0}">${name}</button>`).join('')}</div>
    <div class="trace">
      <svg viewBox="45 0 190 215" aria-hidden="true">${art.hand}<path id="guide" fill="none" stroke="#7afae4" stroke-width="3" stroke-linecap="round" d="${lines[0][1]}"/></svg>
      <img alt="รูปฝ่ามือที่คุณเลือก"><canvas aria-label="พื้นที่ลากเส้นลายมือ"></canvas>
    </div>
    <div class="actions"><label class="upload">เลือกรูปฝ่ามือ<input type="file" accept="image/*" aria-label="เลือกรูปฝ่ามือ"></label>
    <button id="reset">ลากใหม่</button></div>
    <p id="status" role="status">อ่านจากรูปทรงเส้นที่คุณลาก ไม่ส่งหรือบันทึกรูปภาพ</p>
    <button class="primary" id="read" disabled>อ่านคำทำนาย</button>`);
  const canvas=$('.trace canvas'), ctx=canvas.getContext('2d');
  const photo=$('.trace img'), guide=$('.trace svg'), read=$('#read'), status=$('#status');
  let line=0, points=[], imageURL='', pointer=null;
  function clear() {
    pointer=null;
    points=[];
    read.disabled=true;
    canvas.width=canvas.clientWidth*2;canvas.height=canvas.clientHeight*2;
    ctx.scale(2,2);ctx.lineWidth=4;ctx.lineCap='round';ctx.strokeStyle='#fff294';
    ctx.shadowBlur=8;ctx.shadowColor='#f49146';
    status.textContent='อ่านจากรูปทรงเส้นที่คุณลาก ไม่ส่งหรือบันทึกรูปภาพ';
  }
  clear();
  $('#reset').onclick=clear;
  const observer=new ResizeObserver(()=>{if(canvas.clientWidth*2!==canvas.width || canvas.clientHeight*2!==canvas.height) clear();});
  observer.observe(canvas);
  document.querySelectorAll('[data-line]').forEach((button,i)=>button.onclick=()=>{
    $('.modes [aria-pressed=true]').setAttribute('aria-pressed','false');
    button.setAttribute('aria-pressed','true');
    line=i;$('#guide').setAttribute('d',lines[i][1]);clear();
  });
  $('.upload input').onchange=e=>{
    const file=e.target.files[0];
    if(!file)return;
    if(imageURL) URL.revokeObjectURL(imageURL);
    clear();
    photo.onload=()=>{ photo.style.display='block'; guide.style.display='none';clear(); };
    photo.onerror=()=>{photo.style.display='none';guide.style.display='block';status.textContent='เปิดรูปนี้ไม่ได้ ลองเลือกรูป JPEG หรือ PNG';};
    imageURL=URL.createObjectURL(file);
    photo.src=imageURL;
  };
  function draw(e) {
    if(e.pointerId!==pointer)return;
    const rect=canvas.getBoundingClientRect();
    const x=Math.max(0,Math.min(rect.width,e.clientX-rect.left));
    const y=Math.max(0,Math.min(rect.height,e.clientY-rect.top));
    if(points.length) {
      ctx.beginPath();ctx.moveTo(...points.at(-1));ctx.lineTo(x,y);ctx.stroke();
    }
    points.push([x,y]);
  }
  canvas.onpointerdown=e=>{
    if(!e.isPrimary)return;
    clear();pointer=e.pointerId;canvas.setPointerCapture(pointer);draw(e);
  };
  canvas.onpointermove=draw;
  canvas.onpointercancel=clear;
  canvas.onpointerup=e=>{
    if(pointer!==e.pointerId)return;
    draw(e);pointer=null;
    const [x,y]=points[0],[u,v]=points.at(-1);
    if(Math.hypot(u-x,v-y)<30) {
      status.textContent='เส้นสั้นเกินไป ลองลากจากต้นเส้นไปถึงปลายเส้นอีกครั้ง';
      return;
    }
    read.disabled=false;
    status.textContent='ถ้าเส้นตรงกับที่ต้องการแล้ว กดอ่านคำทำนายได้เลย';
  };
  read.onclick=()=>{
    const bent=curved(points);
    result(2,`${lines[line][0]} · ${bent?'แนวโค้ง':'แนวค่อนข้างตรง'}`,lines[line][bent?3:2]);
  };
  dispose=()=>{
    observer.disconnect();
    photo.onload=photo.onerror=null;
    if(imageURL) URL.revokeObjectURL(imageURL);
  };
}
const flows=[dice,touch,palm];
document.querySelectorAll('[data-mode]').forEach(button=>button.onclick=flows[button.dataset.mode]);

// A quiet fifth and sparse bell tones, synthesized locally after opt-in.
let audio, bells;
const sound=$('#sound');
sound.onclick=async()=>{
  if(audio) {
    clearInterval(bells);await audio.close();audio=null;
  } else {
    audio=new AudioContext();
    const gain=audio.createGain();
    gain.gain.value=.028;
    gain.connect(audio.destination);
    const play=(freq,volume,end)=>{
      const wave=audio.createOscillator(),level=audio.createGain(),now=audio.currentTime;
      wave.frequency.value=freq;
      level.gain.value=0;
      level.gain.linearRampToValueAtTime(volume,now+(end ? .09 : 1.3));
      wave.connect(level).connect(gain);wave.start();
      if(end){level.gain.exponentialRampToValueAtTime(.001,now+end);wave.stop(now+end);}
    };
    play(146.83,.53);play(220,.32);
    const chime=()=>play([293.66,369.99,440,554.37,659.25][Math.floor(Math.random()*5)],.75,5);
    chime();bells=setInterval(chime,3400);
    await audio.resume();
  }
  sound.title=audio?'ปิดเสียงบรรยากาศ':'เปิดเสียงบรรยากาศ';
  sound.setAttribute('aria-pressed',String(!!audio));
};
