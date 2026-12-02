# تفعيل التحديث التلقائي لسكريبت الشيت (مرة واحدة بس)

1. افتح https://script.google.com/home/usersettings وشغّل **Google Apps Script API** (On).
2. افتح الشيت ← Extensions ← Apps Script ← ⚙ Project Settings ← علّم على **Show "appsscript.json" manifest file in editor**.
3. ارجع للمحرر (<>) ← افتح ملف **appsscript.json** ← امسح اللي فيه والصق محتوى tools/appsscript.json ← احفظ 💾.
4. افتح ملف الكود (Code.gs) ← امسح اللي فيه والصق tools/google-apps-script.gs ← احفظ 💾.
5. من القائمة اللي فوق جنب ▶ Run اختار **setupAutoUpdate** ← Run ← Review permissions ← اختار حسابك ← Advanced ← Go to … (unsafe) ← Allow.
6. Deploy ← Manage deployments ← ✏️ ← Version: **New version** ← Deploy.

بعد كده السكريبت بيشيك على GitHub كل ساعة ويحدّث نفسه لوحده.
عايز تحديث فوري؟ اختار **autoUpdate** واضغط Run.
