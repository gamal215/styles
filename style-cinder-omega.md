---
id: cinder-omega
name: عباءة وشرر أخضر (Cinder Omega)
source: ريل techbitesdaily (1EWqgU8Gg9، ١٤.١ ثانية)، Cinderglass OMEGA
measured: الألوان مقيسة بالبكسل من ٨ فريمات للريل
---

# عباءة وشرر أخضر — أخضر ضد أحمر

## الستايل
كاميرا تالت شخص ورا بطل بعباءة سودا/خضرا وكابوشة، طاير فوق مدينة بالليل. الشرير درون معلّق بعين حمرا مضيئة. كل الطاقة خضرا سايلة من الكف، وكل خطر أحمر. التباين بين الأخضر والأحمر هو اللي بيعمل التوتر.

**البالِت المقيس:** ليل المدينة `#0E0B14` → `#1A1B2A` · كتلة/سطح `#2B2740` · طاقة البطل `#5BE07A` · خطر/عدو `#FF3B2F` · شبابيك دافية `#FFC46A`.
**الضو:** مصدر واحد قوي (الشمس/الشرر) بيعمل هالة على الكادر، والكادر كله تحته.

## اللي بيخلي الناس تكمّل مشاهدة
قاعدة لون واحدة: أخضر = أنت، أحمر = اللي بيقتلك. المشاهد بيقرا التهديد من غير كلام.

## القياس التقني (مهم)
- ١٤.١ ثانية · 720×1280 · 30fps.
- القطع: ٤٦ عند ٠.١٠، ١٨ عند ٠.٢٠.
- الصوت: متوسط ‎-١٧.٢dB.
- كاميرا ورا الكتف بمسافة ثابتة تقريبًا، وهالة واحدة حوالين أقوى مصدر ضو.

**الدرس:** لما البطل لون والعدو لون، مفيش داعي لأي شرح. قاعدة اللون الواحدة بتشتغل أحسن من أي HUD.

## إزاي يتطبق عندنا
- لعبة/مشهد ليلي: خلفية بنفسجي غامق، عباءة أو كابوشة على الشخصية، لون طاقة واحد للبطل ولون خطر واحد للعدو، وهالة دائرية حوالين أقوى مصدر ضو.

## كارت المكتبة (جاهز للصق في `STYLES`)
```js
{id:"cinder-omega",name:"عباءة وشرر أخضر (Cinder Omega) #121",src:"من ريل techbitesdaily (Cinderglass OMEGA)، بطل بعباءة فوق مدينة، أخضر ضد أحمر، ١٤.١ ثانية",meta:"ليل المدينة ⁦#0E0B14⁩ و⁦#1A1B2A⁩، كتلة وسطح ⁦#2B2740⁩، طاقة البطل ⁦#5BE07A⁩، خطر وعدو ⁦#FF3B2F⁩، شبابيك دافية ⁦#FFC46A⁩، عباءة سودا وكابوشة، هالة واحدة حوالين أقوى مصدر ضو، ٤٦ قطعة في ١٤ ثانية.",sw:["#0E0B14","#1A1B2A","#2B2740","#5BE07A","#FF3B2F","#FFC46A"]}
```

## دالة رسم الكارت
> زي باقي المكتبة: الدالة بتاخد الـ`canvas` نفسه (`cv`) وبترسم بـCSS pixels (w=cv.width/2, h=cv.height/2).

```js
function drawCinderOmega(cv){
  const g=cv.getContext("2d"); g.setTransform(2,0,0,2,0,0);
  const w=cv.width/2, h=cv.height/2;
  const sky=g.createLinearGradient(0,0,0,h);
  sky.addColorStop(0,'#1A1B2A'); sky.addColorStop(.55,'#2B2740'); sky.addColorStop(1,'#0E0B14');
  g.fillStyle=sky; g.fillRect(0,0,w,h);
  const warm=g.createRadialGradient(w*.74,h*.26,0,w*.74,h*.26,w*.55);
  warm.addColorStop(0,'rgba(255,196,106,.42)'); warm.addColorStop(1,'rgba(255,196,106,0)');
  g.fillStyle=warm; g.fillRect(0,0,w,h);
  const green=g.createRadialGradient(w*.3,h*.6,0,w*.3,h*.6,w*.42);
  green.addColorStop(0,'rgba(91,224,122,.55)'); green.addColorStop(1,'rgba(91,224,122,0)');
  g.fillStyle=green; g.fillRect(0,0,w,h);
  const CH=[.14,.26,.18,.34,.22,.30,.16,.38,.20,.28,.24,.32];
  const cw=w/CH.length;
  for(let i=0;i<CH.length;i++){
    const ch=CH[i]*h, x=w-cw*(CH.length-i);
    g.fillStyle='rgba(8,6,12,.97)'; g.fillRect(x,h-ch,cw+0.6,ch);
    g.fillStyle='rgba(255,196,106,.55)';
    for(let k=0;k<2;k++) g.fillRect(x+cw*0.4, h-ch+6+k*9, 2, 3);
  }
  g.fillStyle='#0B0810';
  g.beginPath(); g.moveTo(w*.5,h*.40); g.lineTo(w*.66,h*.97); g.lineTo(w*.34,h*.97); g.closePath(); g.fill();
  g.beginPath(); g.arc(w*.5,h*.35,w*.065,0,6.3); g.fill();
  g.fillStyle='rgba(91,224,122,.85)';
  g.beginPath(); g.arc(w*.36,h*.66,2.6,0,6.3); g.fill();
  g.fillStyle='rgba(255,59,47,.95)';
  g.beginPath(); g.arc(w*.82,h*.42,4,0,6.3); g.fill();
  g.strokeStyle='rgba(255,59,47,.6)'; g.lineWidth=2;
  g.beginPath(); g.arc(w*.82,h*.42,9,0,6.3); g.stroke();
  g.save(); g.direction='ltr'; g.textAlign='left';
  g.fillStyle='#EAF7EE'; g.font='700 12px system-ui,sans-serif'; g.fillText('OMEGA',14,h-14);
  g.restore();
}
```
