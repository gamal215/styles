---
id: aurora-meadow
name: مرج الليل الفيروزي (Aurora Meadow)
source: https://www.facebook.com/share/r/1EJo7zToan/ — ريل 1127516296804905، ٩.٢ ثانية، 720×1280
measured: الألوان مقيسة بالبكسل من الفريمات نفسها
---

# مرج الليل الفيروزي — أيل في مرج تحت سديم

## الستايل
مرج حشيش عالي مليان زهور بيضاء ووردي، أيل بنّي بيتمشى بعيد عن الكاميرا، وخلفه حرف شجر غامق، وفوقهم سما سديم فيروزي ساطع بنقط نجوم وحرّاق (fireflies) وصخور طايرة وشعاع ضو واحد في النص. كادر واحد مستمر، كاميرا بتقرب بهدوء، مفيش قطع.

**البالِت المقيس:** سما فوق \`#0A597C\` · سديم \`#2CAED5\` · قلب السديم \`#63E0F6\` · حرف الشجر \`#095773\` · حشيش \`#22261A\` · جسم الأيل \`#302A28\` · زهور (متوسط مضيء) \`#969173\`.
**الضو:** مصدر واحد في قلب السديم + آلاف نقط صغيرة. الفورجراوند غامق جدًا والسما هي البطل.

## اللي بيخلي الناس تكمّل مشاهدة
1. **سما مش واقعية**: ألوان مش طبيعية (فيروزي على بنفسجي) = وقفة إبهام.
2. **حركة واحدة بطيئة**: الأيل بيمشي، الكاميرا بتقرب — مفيش حاجة تتفوّت.
3. **تفاصيل صغيرة كتير**: حرّاق، صخور طايرة، زهور — العين بتلف تلاقي حاجة كل ثانية.

## القياس التقني (مهم)
- ٩.٢ ثانية · 720×1280 · 30fps · لقطة واحدة.
- القطع: **١** عند عتبة ٠.٢٥ (و٠ عند ٠.٤) → one-take.
- الحركة: PSNR **١٧.٩dB** بين أول فريم والنص، **١٣.٢dB** بين أول وآخر → كاميرا dolly ناعمة، مش قطع.

**الدرس:** لقطة واحدة + كاميرا بتقرب + سما غريبة = أقوى من ٥ قطع. الحركة البسيطة في اتجاه واحد بتخلي العين تفضل.

## إزاي يتطبق عندنا
- حلقة في «دِفء» أو «حكايات»: لقطة واحدة ٨–١٠ ثواني، كاميرا بتقرب على شخص/حيوان في مشهد ليلي، وسما غريبة هي البطل، بدون كلام.
- ينفع كخلفية لشورت «سكون الليل» أو كستايل لعالم في لعبة (سماء سديم + مرج).

## كارت المكتبة (جاهز للصق في `STYLES`)
```js
{id:"aurora-meadow",name:"مرج الليل الفيروزي (Aurora Meadow) #119",src:"من ريل 1EJo7zToan، أيل في مرج تحت سديم فيروزي، لقطة واحدة ٩ ثواني",meta:"سما ⁦#0A597C⁩، حرف شجر ⁦#095773⁩، سديم ⁦#2CAED5⁩، قلب السديم ⁦#63E0F6⁩، حشيش ⁦#22261A⁩، أيل ⁦#302A28⁩، زهور ⁦#969173⁩، لقطة واحدة (١ قطع)، كاميرا dolly ناعمة (PSNR ١٧.٩dB)، مصدر ضو واحد.",sw:["#0A597C","#095773","#2CAED5","#63E0F6","#22261A","#302A28","#969173"]}
```

## دالة رسم الكارت
> زي باقي المكتبة: الدالة بتاخد الـ`canvas` نفسه (`cv`) وبترسم بـCSS pixels (w=cv.width/2, h=cv.height/2).

```js
function drawAuroraMeadow(cv){
  const ctx=cv.getContext("2d"); ctx.setTransform(2,0,0,2,0,0);
  const w=cv.width/2, h=cv.height/2;
  var g=ctx.createLinearGradient(0,0,0,h*.55);
  g.addColorStop(0,'#0A597C'); g.addColorStop(.55,'#095773'); g.addColorStop(1,'#123A46');
  ctx.fillStyle=g; ctx.fillRect(0,0,w,h*.55);
  var c=ctx.createRadialGradient(w*.45,h*.3,2,w*.45,h*.3,w*.45);
  c.addColorStop(0,'#63E0F6'); c.addColorStop(.35,'rgba(44,174,213,.55)'); c.addColorStop(1,'rgba(10,89,124,0)');
  ctx.fillStyle=c; ctx.beginPath(); ctx.arc(w*.45,h*.3,w*.45,0,6.3); ctx.fill();
  ctx.fillStyle='#DDF6FF';
  for(var i=0;i<40;i++){ctx.globalAlpha=.3+.7*((i*13)%9)/9;ctx.fillRect(w*((i*37)%97)/100,h*(((i*23)%50))/100,1.5,1.5);}
  ctx.globalAlpha=1;
  ctx.fillStyle='#095773'; ctx.beginPath(); ctx.moveTo(0,h*.58);
  for(var x=0;x<=w;x+=w/14){ctx.lineTo(x,h*.58-5-((x*7)%9));} ctx.lineTo(w,h*.62); ctx.lineTo(0,h*.62); ctx.fill();
  ctx.fillStyle='#22261A'; ctx.fillRect(0,h*.6,w,h*.4);
  var dx=w*.46, dy=h*.80, ds=h*.42;
  ctx.fillStyle='#302A28';
  ctx.beginPath(); ctx.ellipse(dx,dy,ds*.30,ds*.15,0,0,6.3); ctx.fill();
  ctx.beginPath(); ctx.moveTo(dx-ds*.18,dy-ds*.04); ctx.lineTo(dx-ds*.30,dy-ds*.32); ctx.lineTo(dx-ds*.22,dy-ds*.35); ctx.lineTo(dx-ds*.10,dy-ds*.06); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.ellipse(dx-ds*.28,dy-ds*.36,ds*.075,ds*.05,-.3,0,6.3); ctx.fill();
  ctx.strokeStyle='#302A28'; ctx.lineWidth=ds*.045;
  for(var L=0;L<4;L++){var lx=dx-ds*.18+L*ds*.13; ctx.beginPath(); ctx.moveTo(lx,dy+ds*.08); ctx.lineTo(lx+(L%2?ds*.03:-ds*.03),dy+ds*.38); ctx.stroke();}
  ctx.lineWidth=ds*.022;
  ctx.beginPath();
  ctx.moveTo(dx-ds*.29,dy-ds*.40); ctx.lineTo(dx-ds*.38,dy-ds*.60);
  ctx.moveTo(dx-ds*.35,dy-ds*.52); ctx.lineTo(dx-ds*.44,dy-ds*.56);
  ctx.moveTo(dx-ds*.26,dy-ds*.41); ctx.lineTo(dx-ds*.17,dy-ds*.58);
  ctx.moveTo(dx-ds*.20,dy-ds*.51); ctx.lineTo(dx-ds*.11,dy-ds*.55);
  ctx.stroke();
  ctx.fillStyle='#969173';
  for(var k=0;k<18;k++){ctx.globalAlpha=.4+.6*((k*11)%5)/5;ctx.beginPath();ctx.arc(w*((k*31)%96)/100,h*(.66+((k*17)%30)/100),1.7,0,6.3);ctx.fill();}
  ctx.globalAlpha=1;
}
```
