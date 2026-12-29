'use strict';
(() => {
 const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
 const calm=window.matchMedia('(prefers-reduced-motion: reduce)');
 const stamp=$('.sparkles');
 [[8,30],[32,59],[42,30],[75,47],[93,55],[19,69],[96,23],[71,19]].forEach(([x,y],i)=>{
    const spark=document.createElementNS('http://www.w3.org/2000/svg','svg');
    const use=document.createElementNS(spark.namespaceURI,'use');
    use.setAttribute('href','#spark');spark.appendChild(use);
    Object.assign(spark.style,{left:x+'%',top:y+'%',animationDelay:(i*-.77)+'s',color:['#fffcb7','#ffca27','white'][i%3]});
    stamp.appendChild(spark);
 });
 const cinema=$('#cinema'),film=cinema.querySelector('video');
 $('[data-film]').addEventListener('click',()=>{
    cinema.showModal();
    film.play().catch(()=>{ /* player controls remain available when autoplay is disallowed */ });
 });
 cinema.querySelector('button').addEventListener('click',()=>cinema.close());
 cinema.addEventListener('click',e=>{if(e.target===cinema)cinema.close()});
 cinema.addEventListener('close',()=>film.pause());
 const pacts=[
   ['开箱大逃亡','开完箱，快跑！四秒加速，身后的朋友只剩一脸灰。'],
   ['头重脚轻','四个人的脑袋突然变大。快看，谁还挤得过那扇门？'],
   ['忍不住了','站着不动太久就会放屁。躲得再好，也得留心身后。']
 ];
 function pressed(items,i){items.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)))}
 const cards=$$('.hand button');
 cards.forEach((b,i)=>b.addEventListener('click',()=>{
   pressed(cards,i);
   $('.reveal strong').textContent=pacts[i][0];
   $('.reveal p').textContent=pacts[i][1];
   if(!calm.matches)$('.reveal').animate([{opacity:.1,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:220});
 }));
 const places=[
   ['海盗双舰','捣蛋夺宝','顺着滑索登上敌船，拉上朋友一起推炮。浪头打过来之前，记得先抢根桅杆抱住。'],
   ['萤灯夜市','捣蛋夺宝','灯笼亮起来，宝箱就在那一层屋顶。守住一秒才能打开。想趁机把人举走？现在！'],
   ['疯狂音乐节','捣蛋对抗','听着低音，等两辆花车靠近再跳过去。落地站稳，别让人一头撞出星圈。'],
   ['红心城堡','争夺王冠','戴上王冠就能连续冲刺。先在舞厅里绕个圈，再从藏书室的密道溜进酒窖。'],
   ['巨树之森','捣蛋夺宝','大树枝被踩得直往下弯。抓住摆过来的藤蔓荡上去，或者钻进树洞抄条小路。'],
   ['云巅武馆','捣蛋对抗','纸门后面一点也不安全。一个冲刺撞穿纸门，屋檐上的瓦片跟着一起滑了下去。'],
   ['失落天宫','争夺王冠','国王手里有王冠，用不了技能。借风柱跃上浮岛，看看谁敢追着你一起跳。']
 ];
 let pos=0,mode=0,startX=0,startY=0,sequence=0;
 const scene=$('#scene'),route=$('.route'),styles=$$('.switch button');
 const waypoints=places.map(([name],i)=>{
   const b=document.createElement('button');
   b.type='button';b.textContent=name;b.setAttribute('aria-pressed',String(i===0));
   b.addEventListener('click',()=>show(i));
   route.appendChild(b);return b;
 });
 function show(n,view=mode){
   pos=(n+places.length)%places.length;mode=view;
   pressed(waypoints,pos);pressed(styles,mode);
   const ticket=++sequence,target=pos,style=mode;
   const image=new Image();
   const path='./media/'+(mode?'game':'place')+'-'+pos+'.webp';
   image.onload=()=>{
      if(ticket!==sequence)return;
      const [name,type,copy]=places[target];
      scene.src=path;scene.alt=name+(style?'对局实拍':'全景');
      $('.index').textContent='0'+(target+1)+' / 07';
      $('.explore article small').textContent=type;
      $('.explore h3').textContent=name;
      $('.explore article p').textContent=copy;
      if(!calm.matches)scene.animate([{opacity:.6},{opacity:1}],{duration:240});
   };
   image.onerror=()=>{if(ticket===sequence)$('.explore article p').textContent='画面没有加载成功，请重新选择场地。'};
   image.src=path;
 }
 $('.next').addEventListener('click',()=>show(pos+1));
 $('.prev').addEventListener('click',()=>show(pos-1));
 styles.forEach((b,i)=>b.addEventListener('click',()=>show(pos,i)));
 $('#worlds').addEventListener('keydown',e=>{
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
     e.preventDefault();show(pos+(e.key==='ArrowRight'?1:-1));
     if(route.contains(e.target))waypoints[pos].focus();
   }
 });
 scene.addEventListener('touchstart',e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY},{passive:true});
 scene.addEventListener('touchend',e=>{
    const dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;
    if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)show(pos+(dx<0?1:-1));
 },{passive:true});
})();
