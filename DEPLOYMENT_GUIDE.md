# DEPLOYMENT_GUIDE
1. ZIP را استخراج کنید؛ محتوای پوشهٔ FoxPipo_v0.17.1 را روی شاخهٔ main مخزن کپی کنید (جایگزین فایل‌های قبلی؛ فایل‌های .github و android حفظ شده‌اند).
2. در ریشه: `python3 tools/check.py` باید OK بدهد.
3. `git add -A && git commit -m "v0.17.1"` سپس Push (فقط با تأیید خودتان).
4. GitHub Pages بدون تغییر؛ بعد از استقرار یک‌بار صفحه را Hard Refresh کنید (cache سرویس‌ورکر foxpipo-v0.17.1).
5. APK: workflow موجود بدون تغییر.
6. حالت توسعه: آدرس با ?dev (خاموش: ?dev=0).

## بارگذاری مستقیم ZIP با workflow (zip-import.yml)
1. یک‌بار: Settings → Actions → General → Workflow permissions → «Read and write permissions» → Save.
2. فایل zip-import.yml را فقط دستی (Upload files، نه کپی/پیست) در .github/workflows/ مخزن بگذارید و قدیمی را Delete کنید. خط `on:` باید یک‌خطی باشد.
3. ZIP را در پوشهٔ incoming/ آپلود و روی main کامیت کنید (یا Actions → Import ZIP release → Run workflow).
4. workflow ZIP را (در incoming/ یا هرجای مخزن تا ۳ سطح، حساس به حروف نیست) پیدا می‌کند، با check.py کنترل می‌کند (خطا = هیچ تغییری)، تگ backup/before-v<نسخه>-<شماره> می‌سازد، فایل‌ها را جایگزین و روی main کامیت می‌کند.
5. اگر ZIP پیدا نشود: اجرا بدون خطا تمام می‌شود و در مرحلهٔ «Find the ZIP» فهرست ZIPهای مخزن چاپ می‌شود؛ ZIP را داخل incoming/ بگذارید.
6. بازگشت: تگ backup/... در Tags.
7. اگر سایت عوض نشد: Hard Refresh؛ سپس در Actions اجرای «pages build and deployment» را Re-run کنید.
