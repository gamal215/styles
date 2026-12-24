---
id: aegis-skyline
name: مدرّع فوق مدينة بالليل (Aegis Skyline)
source: ريل techbitesdaily (196teiD1tW و 197S6nVS7t، نفس الفيديو)، لعبة AEGIS على المتصفح
measured: الألوان مقيسة بالبكسل من فريمات الريل (1080×1920، 30fps، ١٧.٣ ثانية)
---

# مدرّع فوق مدينة بالليل — HUD قمرة قيادة

## الستايل
كاميرا ورا الكتف في مدينة بالليل، مباني بتحتفي بالسماء، والـHUD هو البطل الحقيقي: خطوط رفيعة سماوي، أقواس في الأركان، أرقام صغيرة بكابيتال، وشريط درع رفيع تحت. الإحساس: «أنا جوه قمرة قيادة، مش جوه لعبة».

**البالِت المقيس:** خلفية المدينة `#0B1219` → `#1D3444` · ظل/أرضية `#12202B` · هايلايت HUD `#57E0FF` · لمبات شبابيك `#FFC46A` · نص وأرقام `#E8F6FF`.
**الضو:** ليل بارد، مصدر واحد دافي صغير (لمبات/هدف). الهايلايت لون واحد بس: سماوي.

## اللي بيخلي الناس تكمّل مشاهدة
قراءة فورية: انت فين، درعك كام، والهدف كام، كله في نص ثانية من غير ما تقرا.

## القياس التقني (مهم)
- ١٧.٣ ثانية · 1080×1920 · 30fps.
- القطع: ٢٠ عند ٠.١٠، ٦ عند ٠.٢٠، ٢ عند ٠.٣٠.
- فرق الصورة أول↔آخر: **٦.٩٣dB**، حركة كاميرا مستمرة مع ميل بسيط مع اللف.
- الصوت: متوسط ‎-١٧.٢dB.

**الدرس:** الـHUD الرفيع بلون واحد بيقرا أسرع من أي HUD مليان ألوان. الشاشة بتقول المعلومة من غير زحمة.

## إزاي يتطبق عندنا
- أي شاشة لعب ٣D: خلفية مدينة بتدرّج بارد، HUD سماوي رفيع، لمسة دافية واحدة (لمبات/هدف)، وممنوع أكتر من لون هايلايت واحد.

## كارت المكتبة (جاهز للصق في `STYLES`)
```js
{id:"aegis-skyline",name:"مدرّع فوق مدينة بالليل (Aegis Skyline) #120",src:"من ريل techbitesdaily (لعبة AEGIS على المتصفح)، HUD قمرة قيادة فوق مدينة بالليل، ١٧.٣ ثانية",meta:"مدينة بالليل: خلفية ⁦#0B1219⁩، ظل وأرضية ⁦#12202B⁩، تدرّج المدينة ⁦#1D3444⁩، هايلايت HUD سماوي ⁦#57E0FF⁩، لمبات نوافذ دافية ⁦#FFC46A⁩، نص وأرقام ⁦#E8F6FF⁩، أقواس HUD في الأركان، هايلايت واحد بس، ٢٠ قطعة في ١٧.٣ ثانية.",sw:["#0B1219","#12202B","#1D3444","#57E0FF","#FFC46A","#E8F6FF"]}
```

## دالة رسم الكارت
> زي باقي المكتبة: الدالة بتاخد الـ`canvas` نفسه (`cv`) وبترسم بـCSS pixels (w=cv.width/2, h=cv.height/2).

```js
function drawAegisSkyline(cv){
  const g=cv.getContext("2d"); g.setTransform(2,0,0,2,0,0);
  const w=cv.width/2, h=cv.height/2;
  const sky=g.createLinearGradient(0,0,0,h);
  sky.addColorStop(0,'#0B1219'); sky.addColorStop(.6,'#12202B'); sky.addColorStop(1,'#1D3444');
  g.fillStyle=sky; g.fillRect(0,0,w,h);
  const BH=[.30,.54,.40,.66,.34,.58,.44,.72,.38,.50,.62,.36,.55,.46,.68,.42];
  const bw=w/BH.length;
  for(let i=0;i<BH.length;i++){
    const bh=BH[i]*h, x=i*bw;
    g.fillStyle='rgba(9,18,25,.93)'; g.fillRect(x,h-bh,bw+0.6,bh);
    g.fillStyle='rgba(255,196,106,.85)';
    for(let k=0;k<3;k++){ if((i+k)%3===0) continue; g.fillRect(x+bw*0.42, h-bh+7+k*9, 2, 3); }
  }
  g.strokeStyle='rgba(87,224,255,.9)'; g.lineWidth=1.5;
  [[8,8,30,8],[8,8,8,30],[w-8,8,w-30,8],[w-8,8,w-8,30],
   [8,h-8,30,h-8],[8,h-8,8,h-30],[w-8,h-8,w-30,h-8],[w-8,h-8,w-8,h-30]].forEach(a=>{
    g.beginPath(); g.moveTo(a[0],a[1]); g.lineTo(a[2],a[3]); g.stroke();
  });
  g.fillStyle='rgba(255,196,106,.95)';
  g.beginPath(); g.arc(w-24,h*0.32,3.2,0,6.3); g.fill();
  g.save(); g.direction='ltr'; g.textAlign='left';
  g.fillStyle='#E8F6FF'; g.font='700 13px system-ui,sans-serif'; g.fillText('AEGIS',18,h-34);
  g.fillStyle='rgba(87,224,255,.95)'; g.font='600 9px system-ui,sans-serif'; g.fillText('ARMOR',18,h-22);
  g.fillStyle='rgba(87,224,255,.9)'; g.fillRect(58,h-26,7,5); g.fillRect(67,h-26,7,5); g.fillRect(76,h-26,7,5);
  g.fillStyle='rgba(87,224,255,.28)'; g.fillRect(85,h-26,7,5); g.fillRect(94,h-26,7,5);
  g.restore();
}
```
