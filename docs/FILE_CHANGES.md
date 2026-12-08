# FILE_CHANGES v0.17.3.1 (نسبت به 0.17.2)
## ایجاد
- session-clock/ — ماژول مستقل ساعت و داشبورد سشن‌ها: src/session-defaults.js، session-engine.js، session-render.js، session-clock.css، session-adapters.js؛ demo.html؛ tests/engine.test.js؛ README.md
- js/pages/sessions-page.js — سوار کردن ماژول در #view-sess
## اصلاح
- index.html (CSS و ۵ اسکریپت جدید، دکمهٔ منوی «سشن‌ها»)
- js/core/router.js (صفحهٔ sess دیگر placeholder نیست؛ فراخوانی sessionsPage؛ عمل منوی sess)
- tools/bundle.py (درج هر استایل محلی در فایل تکی)
- .github/workflows/zip-import.yml (جست‌وجوی مقاوم ZIP، بدون rsync، پیام راهنما)
- نسخه‌ها: config/app.config.js، sw.js، README.md، js/i18n/lang.ar.js، android/package.json (0.17.3)
- dist/FOXPIPO.single.html و MANIFEST.json (بازتولید)
## حذف
- هیچ‌چیز. (placeholder سشن‌ها فقط دیگر رندر نمی‌شود؛ DEVV.sess برای مکعب منو می‌ماند.)
