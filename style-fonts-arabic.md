# خطوط عربية مجانية للاستخدام التجاري (من harflibrary.com)

جرد لمكتبة [harf library](https://harflibrary.com/) — الموقع بيصنّف كل خط: **«تجاري وشخصي»** أو **«شخصي فقط»**. القاعدة عندنا: مفيش خط من غير رخصة مكتوبة وواضحة، والخطوط اللي «شخصي فقط» مستبعدة تمامًا من مشاريعنا.

## الجرد (١٩ خط ظهروا في تحميلين للصفحة)
| الخط | المطوّر | تصنيف الموقع | ينفع عندنا؟ |
|---|---|---|---|
| Markazi Text | Borna Izadpanah | تجاري وشخصي | **آه — OFL 1.1 (اتأكدت من Google Fonts)** |
| Tajawal | Boutros Fonts | تجاري وشخصي | **آه — OFL 1.1 (اتأكدت)** |
| Vazirmatn Soft UI | Saber Rastikerdar | تجاري وشخصي | **آه — OFL 1.1 (اتأكدت)** |
| Scheherazade | SIL Global | تجاري وشخصي | آه — SIL OFL (نفس عيلة الرخصة) — مش مستخدم دلوقتي |
| Somar Sans | Baianat | تجاري وشخصي | محتاج قراءة رخصة الشركة قبل الاستخدام |
| Lama Rounded | Baianat | تجاري وشخصي | محتاج قراءة رخصة الشركة |
| Alkhalil | Mahbara Type Foundry | تجاري وشخصي | محتاج قراءة الرخصة |
| Dastkhat | Saber Rastikerdar | تجاري وشخصي | محتاج تأكيد الرخصة من المستودع |
| Tasees | Uyghur CS Association | تجاري وشخصي | محتاج تأكيد الرخصة |
| Grtsk Trial · ABC Diatype Trial · Zian · TRY Tonos · TRY Tosh B · TRY Clother · F37 Zagma Trial · Mezura Trial · True Arabic · Al-Awwal | — | **شخصي فقط** | **لأ — مستبعدة** |

**الخلاصة:** ٩ خطوط تجارية مسموحة، ١٠ شخصي فقط، ومن التسعة فيه **٣ بس** رخصتهم OFL موثّقة (Markazi Text، Tajawal، Vazirmatn) — ودول اللي اتحمّلوا واتستخدموا.

## الملفات (كلها WOFF2 مقطوعة على العربي + اللاتيني + الأرقام)
| الخط | الملف | الحجم | الرخصة |
|---|---|---|---|
| Tajawal Bold | `tajawal-bold.woff2` | ١٨ KB | `OFL.txt` (Boutros International, 2018) |
| Markazi Text | `markazi.woff2` | ٦٣ KB | `OFL.txt` (The Markazi Text Project Authors, 2017) |
| Vazirmatn | `vazirmatn.woff2` | ٨٣ KB | `OFL.txt` (The Vazirmatn Project Authors, 2015) |

كل ملف معاه `OFL.txt` جنبه في نفس المجلد — ده شرط الرخصة.

## فين اتستخدم كل خط
| المشروع | الخط | المكان | اللينك |
|---|---|---|---|
| أدوات جمال | Tajawal Bold | عنوان الصفحة + اسم الماركة | https://gamal215.github.io/tools/ |
| نور — حزم مذكرات | Vazirmatn | h1/h2/h3 (عناوين الحزم) | https://gamal215.github.io/noor/ |

**قاعدة التحميل:** الخط بيتحط في مجلد المشروع (`assets/fonts/` أو `fonts/`)، ممنوع hotlink من موقع المكتبة.

## ملاحظة على الفيديو
حاولت أركّب Markazi على عناوين «حروف وقيم» في محرك الفيديو: الرندر بيقف عند `waiting for fonts to load` وبيقفل الصفحة. الستايل الحالي بيفضل على Noto Sans Arabic لحد ما الحل يبقى: تحويل الخط لـbase64 داخل الصفحة، أو تسجيله في نظام التشغيل بدل @font-face.

© جمال أيمن 2026
