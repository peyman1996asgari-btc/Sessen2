# FOXPIPO · Session Clock Module — v0.17.3.1

ماژول مستقل «ساعت و داشبورد سشن‌های معاملاتی». هیچ وابستگی به کد FoxPipo ندارد و بدون تغییر دیگر فایل‌ها قابل‌اتصال است.
**وضعیت:** ماژول مستقل است و در FoxPipo 0.17.3.1 به صفحهٔ «سشن‌ها» وصل شده (`js/pages/sessions-page.js`). دمو مستقل هم باقی است (`demo.html`).

## ۱. فایل‌ها و وظیفهٔ هرکدام
| فایل | وظیفه |
|---|---|
| `src/session-defaults.js` | تنظیمات پیش‌فرض: ۵ سشن (سیدنی، توکیو، فرانکفورت، لندن، نیویورک)، رنگ‌ها، نقدشوندگی، متن‌های رفتاری (همه/طلا/کریپتو)، منطقه‌های زمانی، پریست `utcFixed` |
| `src/session-engine.js` | موتور منطق خالص (بدون DOM): وضعیت سشن‌ها، هم‌پوشانی، شمارش معکوس، زاویهٔ عقربه، نقدشوندگی، قانون شخصی، رویدادها، متن تیکر |
| `src/session-render.js` | رندر SVG ساعت ۲۴ ساعته، خط زمانی، کارت‌ها، کنترل‌ها، پنل قانون؛ API نمونه (`mount`) |
| `src/session-clock.css` | استایل تم تاریک FoxPipo (همه‌چیز با پیشوند `.fsc-`) |
| `src/session-adapters.js` | اتصال‌دهنده‌ها (اختیاری): نوار بالای سایت، قوانین ترید/ژورنال، بنرها |
| `demo.html` | دموی مستقل با شبیه‌ساز زمان |
| `tests/engine.test.js` | ۲۷ تست خودکار موتور (`node tests/engine.test.js`) |

> هر فایل `src/*.js` در انتها یک خط محافظ‌شدهٔ `FP.mod(...)` دارد؛ داخل FoxPipo در بررسی بوت ثبت می‌شود و بیرون از FoxPipo هیچ اثری ندارد.

ترتیب بارگذاری: defaults → engine → render → adapters. (اسکریپت معمولی؛ بدون ES module و بدون build، مثل بقیهٔ FoxPipo.)

## ۲. شروع سریع
```html
<link rel="stylesheet" href="session-clock/src/session-clock.css">
<div id="app"></div>
<script src="session-clock/src/session-defaults.js"></script>
<script src="session-clock/src/session-engine.js"></script>
<script src="session-clock/src/session-render.js"></script>
<script src="session-clock/src/session-adapters.js"></script>
<script>const sc = FoxSession.mount('#app');</script>
```
گزینه‌ها: `FoxSession.mount(container, { timezone, marketFocus, view:'clock'|'timeline', cards, controls, rules, glass, persist, config, engine, now })`.

## ۳. API عمومی (روی نمونهٔ برگشتی از `mount`)
| متد | کار |
|---|---|
| `unmount()` / `destroy()` | حذف از صفحه و توقف تایمر |
| `setTimezone('Asia/Tehran')` | منطقهٔ زمانی نمایش (IANA) |
| `setMarketFocus('all'\|'gold'\|'crypto')` | نمای بازار؛ متن رفتاری هر سشن عوض می‌شود |
| `updateConfig(partial)` | تغییر سشن‌ها/قوانین؛ سشن‌ها بر اساس `id` ادغام می‌شوند (سشن جدید = id جدید) |
| `getSnapshot(now?)` | وضعیت لحظه‌ای کامل (سشن‌ها، هم‌پوشانی، next، نقدشوندگی، زاویه، قانون) |
| `canTradeNow(now?)` | `{ok, code, reason, sessionIds, msUntilOk}` — کدها: `ok`، `rules-off`، `market-closed`، `session-not-allowed`، `avoid-first-minutes`، `avoid-last-minutes` |
| `getSessionRuleStatus(now?)` | وضعیت قانون شخصی + سشن‌های فعال + نقدشوندگی |
| `setRules({enabled, allowedSessions, avoidFirstMinutes, avoidLastMinutes})` | قانون سشن شخصی |
| `onTickerUpdate(cb)` | هر ثانیه `{text, parts[], activeIds, overlap, next, liquidity}` برای نوار بالا |
| `onSessionTransition(cb)` | رویدادها: `open`، `close`، `approach-open`، `approach-close` (۱۵ و ۵ دقیقه)، `overlap-start`، `overlap-end` |
| `on(type, cb)` | همهٔ رویدادها از جمله `tick`؛ `'*'` برای همه |
| `setView('clock'\|'timeline')`، `setNow(ms\|fn\|null)` | نما؛ شبیه‌سازی زمان برای تست |
| `pause()` / `resume()` | توقف/ادامهٔ تایمر (صفحهٔ سشن‌های FoxPipo هنگام خروج متوقف و هنگام بازگشت ادامه می‌دهد) |

موتور بدون رندر هم قابل‌استفاده است: `const e = FoxSession.createEngine(config); e.start(); e.canTradeNow()`.

## ۴. اتصال به بخش‌های پروژه
**نوار بالای سایت (XAU/USD، BTC):**
```js
const off = FoxSession.adapters.ticker(sc, '#topTickerSessions');   // یا sc.onTickerUpdate(tk => ...)
```
**ماشین‌حساب ریسک / ژورنال (Trading Lab):**
```js
const guarded = FoxSession.adapters.rules.guard(sc, openTrade, { onBlocked: r => toast(r.reason) });
FoxSession.adapters.rules.badge(sc, '#labRuleBadge');
journalEntry.session = FoxSession.adapters.rules.context(sc);       // {sessions, overlap, liquidity, ...}
```
**بنرهای هوشمند و هشدار:**
```js
const feed = FoxSession.adapters.banner.feed(sc, { minutesBefore: 15, action: 'lab' }); // [{kicker,title,text,cta,action}]
FoxSession.adapters.banner.onAlert(sc, b => showToast(b.title));
```
**در FoxPipo (انجام شده در 0.17.3.1):** پوشه در ریشهٔ پروژه است، CSS و ۴ اسکریپت در `index.html` (قبل از `boot.js`) اضافه شده‌اند، `js/pages/sessions-page.js` ماژول را در `#view-sess` سوار می‌کند و دکمهٔ «سشن‌ها» به منوی کشویی اضافه شده است. برای پروژهٔ دیگر: پوشه را در ریشهٔ پروژه بگذارید، CSS را در `index.html` و ۴ اسکریپت را قبل از `js/core/boot.js` اضافه کنید، و `FoxSession.mount('#view-sess', …)` را در صفحهٔ «سشن‌ها» (الان در دست توسعه) صدا بزنید. رنگ‌ها از متغیرهای `--bg --card --line --tx --mu --pri` خوانده می‌شوند و در غیاب آن‌ها پالت FoxPipo استفاده می‌شود.

## ۵. تصمیم‌های طراحی
- **متن فارسی روی کمان نیست.** کمان‌ها فقط نشان یک‌حرفی دارند (S, T, F, L, N)؛ نام‌ها در کارت‌های افقی هستند، پس حروف فارسی هرگز شکسته نمی‌شوند.
- **رنگ‌ها (نسخهٔ 0.17.3.1):** سشن باز = سبز، سشن بسته = خاکستری (روی کمان، نشان، کارت و خط زمانی). بازهٔ سپری‌شدهٔ سشن باز سبز روشن‌تر و درخشان است.
- **لمس:** روی هر حلقه یا هر خط زمانی بزنید؛ حبابی با نام سشن، ساعت‌ها و وضعیت (باز/بسته و شمارش) نشان داده می‌شود و حلقه برجسته می‌شود (۴ ثانیه).
- **شیشه‌ای و شفاف:** صفحهٔ ساعت گرادیان نیمه‌شفاف دارد (پس‌زمینهٔ سایت و ذرات از پشتش دیده می‌شوند)، لبهٔ گرادیانی، هالهٔ نور و بازتاب ظریف. در تم روشن اپ، ماژول یک پنل شیشه‌ای تیره می‌ماند.
- ساعت: ۵ حلقهٔ هم‌مرکز با سر گرد، حلقهٔ طلایی جدا برای هم‌پوشانی، اعداد ساعت ۰۱ تا ۲۴ (بدون تیک دقیقه)، عقربهٔ زمان فعلی، مرکز: «سشن بعدی» با شمارش HH:MM:SS و نشانگر ۵ پله‌ای نقدشوندگی. هنگام هم‌پوشانی لندن+نیویورک مرکز شمارش پایان همپوشانی را نشان می‌دهد.
- بخش گذشتهٔ سشن باز روی کمان روشن‌تر است (نوار پیشرفت روی خود حلقه).
- اعداد با فونت هم‌عرض و `tabular-nums`؛ شمارش ثانیه‌ها نمی‌لرزد.
- بدون `backdrop-filter` به‌صورت پیش‌فرض (سبک برای موبایل)؛ گزینهٔ `glass:true` شیشه‌ای می‌کند. انیمیشن‌ها با `prefers-reduced-motion` خاموش می‌شوند.

## ۶. ساعات سشن‌ها (مهم)
- پیش‌فرض: **ساعت محلی هر شهر** (سیدنی ۰۸–۱۷، توکیو ۰۹–۱۸، فرانکفورت ۰۸–۱۷، لندن ۰۸–۱۷، نیویورک ۰۸–۱۷) با تغییر ساعت تابستانی خودکار.
- پریست `FoxSession.presets.utcFixed` ساعات UTC ثابت (سیدنی ۲۲–۰۷، توکیو ۰۰–۰۹، فرانکفورت ۰۷–۱۶، لندن ۰۸–۱۷، نیویورک ۱۳–۲۲) را می‌گذارد؛ با آن، ساعات به‌وقت تهران دقیقاً با اپ مرجع شما یکی است (سیدنی ۰۱:۳۰–۱۰:۳۰ و …). این تطبیق در تست خودکار ثبت شده است.
- مدل آخر هفته ساده است: هر سشن فقط در روزهای کاری محلی خودش شروع می‌شود. بازار فارکس واقعی تا جمعه ۲۲:۰۰ UTC باز است؛ این تفاوت جزئی را در نسخهٔ بعد می‌توان دقیق‌تر کرد.
- متن‌های رفتاری «رفتار معمول»اند، نه پیش‌بینی یا توصیه.

## ۷. تست
`node tests/engine.test.js` → ۲۷ از ۲۷ موفق: بازبودن سشن‌ها در زمستان/تابستان (DST)، هم‌پوشانی لندن+نیویورک، آخر هفته، منطقهٔ تهران (GMT+3:30) و زاویهٔ عقربه، تطبیق با اپ مرجع (ساعت‌ها، فهرست باز، شمارش ۰۱:۳۵:۳۳)، قوانین، رویدادها، متن تیکر.
UI در Chromium (موبایل ۳۹۰×۸۴۴) بصری بررسی شد، بدون خطای JS. در پروژه: باز شدن از منوی کشویی و مکعب، مکث/ادامه، لمس حلقه و خط زمانی، تم تیره و روشن، بدون خطای JS (Chromium). **آزمایش‌نشده:** گوشی و WebView واقعی، Safari/Firefox، سرعت.

**محدودیت:** متن‌های ماژول فعلاً فقط فارسی‌اند (در حالت English/العربية هم فارسی می‌مانند).

## ۸. توسعهٔ بعدی پیشنهادی
تقویم اقتصادی (بنر «داده مهم بعدی»)، مدل دقیق‌تر آخر هفتهٔ فارکس، هشدار صوتی/Notification، ذخیرهٔ سشن در ژورنال و تحلیل «بهترین ساعات»، سشن‌های سفارشی از UI.
