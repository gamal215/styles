---
id: photo-city-ride
name: مدينة مصوّرة تحت العجل (Photo City Ride)
source: ريل Bytes HQ (facebook.com/share/r/1CFwLfM8a8) — موقع bikenyc.netlify.app، اتفحص حي في المتصفح
measured: الألوان من فريم الريل (720×1280، ١٨.١ ثانية) + الستاك التقني من فحص الموقع نفسه (performance resources وDOM)
---

# مدينة مصوّرة تحت العجل — عالم بيتدفق حواليك

## الستايل
مدينة حقيقية (مبانيها وطوبها وأسفلتها مصوّرة)، ودرّاج واحد صغير في نص الكادر، والكاميرا ورا كتفه على طول.
مفيش HUD تقيل: رقمين بس. الإحساس: «بمشي في شارع أعرفه» مش «بلعب لعبة».

**البالِت المقيس من الفريم:** أسفلت ونصف داكِن `#231E29` · ظل مباني `#807377` · حجر ورصيف `#ADA4AA` ·
واجهات مضيئة `#DED3D4` · سما `#7EAAC9` · طوب دافي `#C7A99E`.
**القاعدة:** المدى الرمادي هو الأساس، والدفا (طوب/شمس) نقطة واحدة، والسما هي اللون البارد الوحيد.

## القياس التقني (من الموقع نفسه، مش تخمين)
- الرندر: **three.js**، صفحة واحدة، canvas واحد، عنوان الصفحة «Ride a bike through New York».
- الصفحة بتعمل ١٨١ طلب في أول ٢٠ ثانية: **١٧٦ ملف JS** — منها `places-*.js` بالعشرات، و`park-*`، `faces-*`، `tracks-*`، `packs-*`، `far-*`، `found-*`، `worldFile-*`.
  يعني: **المدينة مقسّمة موديولات لكل مكان/حي، بتتحمّل عند الحاجة**، مش ملف واحد ضخم.
- ملفات بيانات: `files/world__manifest-*.json` + `files/world__city-*.bin` (هندسة المدينة بايتات) + `files/green__lakes-*.json`.
- **٢٢ web worker** منفصلين: `shape.worker`, `core-cull-shape-worker`, `core-unpack-worker`, `far-places-worker`,
  `far-plain-worker`, `places-times-square-lady-worker`, `surfaces-glass-city-worker`, `water-waves-worker`,
  `green-trees-shape-worker`, `light-ambient-light-worker`, `map-tops-worker`, `signs-pages-worker` …
  يعني: بناء الأشكال والقص والتخفيف (cull) والميّة والشجر والضو كله بره الخيط الرئيسي.
- تلات طبقات مسافة: قريب (شوارع/مباني/ناس) · `far` (سهول وأماكن بعيدة) · أفق/ضباب.
- أول ثانيتين صورة جوية للمدينة كلها + «loading…» — المدى البعيد بيظهر قبل التفاصيل، فالمستخدم بيشوف حاجة فورًا.
- كاميرا تالت شخص ثابتة ورا الدرّاج، بلا دوران حر — التحكم في الدرّاج بس.
- كل ده في المتصفح، من غير أي تحميل.

## إزاي يتطبق عندنا (قواعد قابلة للتنفيذ)
1. أي عالم كبير عندنا يتقسّم **chunks** بحجم ثابت، كل chunk يتولّد/يتحمّل لما اللاعب يقرب، ويتشال لما يبعد (ده اللي عملته في «راكب»).
2. الشغل التقيل (توليد أشكال، حساب حدود، تشذيب) في **worker** — الخيط الرئيسي للكاميرا والحركة بس.
3. طبقة بعيدة مبسّطة (سيلويت/كتل) بتظهر الأول، التفاصيل بعدها — عشان أول ثانية مش فاضية.
4. كاميرا تالت شخص ثابتة + HUD رقمين. أي زيادة بتقتل الإحساس.
5. الألوان: رمادي/أسفلت أساس، دفا واحد، سما بارد واحد.

## كارت المكتبة (جاهز للصق في `STYLES`)
```js
{id:"photo-city-ride",name:"مدينة مصوّرة تحت العجل (Photo City Ride) #122",src:"من ريل Bytes HQ — موقع bikenyc.netlify.app، مدينة حقيقية بثلاثية الأبعاد في المتصفح، ١٨.١ ثانية",meta:"مدينة مصوّرة: أسفلت ونصف داكِن ⁦#231E29⁩، ظل مباني ⁦#807377⁩، حجر ورصيف ⁦#ADA4AA⁩، واجهات مضيئة ⁦#DED3D4⁩، سما ⁦#7EAAC9⁩، طوب دافي ⁦#C7A99E⁩، كاميرا تالت شخص ثابتة، HUD رقمين، مدى رمادي أساس ولون دافي واحد.",sw:["#231E29","#807377","#ADA4AA","#DED3D4","#7EAAC9","#C7A99E"]}
```

## دالة رسم الكارت
```js
function drawPhotoCityRide(cv){
  const g=cv.getContext("2d"); g.setTransform(2,0,0,2,0,0);
  const w=cv.width/2, h=cv.height/2;
  const sky=g.createLinearGradient(0,0,0,h*0.58);
  sky.addColorStop(0,'#7EAAC9'); sky.addColorStop(1,'#DED3D4');
  g.fillStyle=sky; g.fillRect(0,0,w,h*0.58);
  g.fillStyle='#231E29'; g.fillRect(0,h*0.58,w,h*0.42);
  const cols=[[0.02,0.17,0.52],[0.20,0.13,0.34],[0.34,0.15,0.44],[0.62,0.14,0.40],[0.77,0.11,0.30],[0.89,0.09,0.46]];
  cols.forEach((c,i)=>{
    const x=w*c[0], bw=w*c[1], bh=h*c[2];
    g.fillStyle = i===2 ? '#C7A99E' : (i%2 ? '#807377' : '#ADA4AA');
    g.fillRect(x, h*0.58-bh, bw, bh);
    g.fillStyle='rgba(222,211,212,.5)';
    for(let k=0;k<4;k++) g.fillRect(x+bw*0.22, h*0.58-bh+8+k*13, bw*0.56, 5);
  });
  g.strokeStyle='rgba(222,211,212,.45)'; g.lineWidth=2; g.setLineDash([9,9]);
  g.beginPath(); g.moveTo(w/2,h*0.62); g.lineTo(w/2,h); g.stroke(); g.setLineDash([]);
  const cx=w*0.5, by=h*0.94;
  g.strokeStyle='#141118'; g.lineWidth=3;
  g.beginPath(); g.arc(cx, by, 9, 0, 6.3); g.stroke();
  g.fillStyle='#141118';
  g.beginPath(); g.arc(cx, h*0.68, 7, 0, 6.3); g.fill();
  g.fillRect(cx-6, h*0.71, 12, 17);
  g.strokeStyle='#D3FD37'; g.lineWidth=2;
  g.beginPath(); g.moveTo(cx, h*0.74); g.lineTo(cx, by-7); g.stroke();
  g.save(); g.direction='ltr'; g.textAlign='left';
  g.fillStyle='rgba(255,255,255,.85)'; g.font='700 9px Tahoma,sans-serif';
  g.fillText('18.1s · one take', 10, h-10); g.restore();
}
```
