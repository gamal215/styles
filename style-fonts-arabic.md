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
| Scheherazade New | `scheherazade.woff2` | ٨٦ KB | `OFL-scheherazade.txt` (SIL Global, 1994–2026) |

كل ملف معاه `OFL.txt` جنبه في نفس المجلد — ده شرط الرخصة.

## فين اتستخدم كل خط
| المشروع | الخط | المكان | اللينك |
|---|---|---|---|
| أدوات جمال | Tajawal Bold | عنوان الصفحة + اسم الماركة | https://gamal215.github.io/tools/ |
| نور — حزم مذكرات | Vazirmatn | h1/h2/h3 (عناوين الحزم) | https://gamal215.github.io/noor/ |

**تحديث:** انضاف رابع برخصة OFL موثّقة: **Scheherazade New** — بس مش مستخدم في أي صفحة لسه (مستني صفحة فيها نص قرآني).

**قاعدة التحميل:** الخط بيتحط في مجلد المشروع (`assets/fonts/` أو `fonts/`)، ممنوع hotlink من موقع المكتبة.

## قاعدة النص القرآني والحديث (١٧ ديسمبر ٢٠٢٦)
اتقاس على ٣٨ علامة: الحركات (فتحة/ضمة/كسرة/شدّة/سكون/تنوين) + الألف الخنجرية `U+0670` + علامات الوقف `U+06D6–06ED`.

| الخط | العلامات اللي عنده | النتيجة |
|---|---|---|
| Scheherazade New | **٣٨ / ٣٨** | كل العلامات من نفس الخط، نسخ تقليدي، أحجام متسقة |
| Vazirmatn | **١٨ / ٣٨** | **٢٠ علامة** ناقصة (`06D6–06DB`، `06DF–06E8`، `06EA–06ED`) بتقع على خط تاني جوّه السطر |

**القاعدة:**
- أي نص **قرآني أو حديث** → **Scheherazade New**. ده الخط اللي بيملك كل علامات الوقف.
- كل حاجة تانية (عناوين، واجهة، نصوص عادية) → **Vazirmatn ٦٠٠**.
- النص القرآني محتاج `line-height: 2` على الأقل، عشان الحركات والعلامات متتقطعش بين السطور.
- التشكيل في ١٣px مقروء في الاتنين، لكن Vazirmatn بيعمل الحركات أتخن شوية وعلامات الوقف بتطلع بأحجام مختلفة لأنها من خط تاني.

## ملاحظة على الفيديو
حاولت أركّب Markazi على عناوين «حروف وقيم» في محرك الفيديو: الرندر بيقف عند `waiting for fonts to load` وبيقفل الصفحة. الستايل الحالي بيفضل على Noto Sans Arabic لحد ما الحل يبقى: تحويل الخط لـbase64 داخل الصفحة، أو تسجيله في نظام التشغيل بدل @font-face.

© جمال أيمن 2026
