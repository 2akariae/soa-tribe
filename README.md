# SOA App - أبناء الفوضى

- `index.html`, `app.js` (React), `style.css`
- `firebase.js` : Firebase Auth + Firestore (البيانات والحسابات مشتركة بين الجميع)
- `firestore.rules` : قواعد الأمان (انسخها إلى Firebase Console > Firestore > Rules ثم Publish)
- `turns.html` w `turns.js` kay3rdo ghir tertib dyal nobat.

## Account API rollout (existing SOA project)

Do not publish the new rules before upgrading the client. A static-only server
cannot handle sign-in with this version. Use Vercel Node functions on the same origin.

1. Configure server-only Vercel secrets: `SOA_FIREBASE_ADMIN` (service account
   JSON for anarchy-86ae0, restricted to required Firestore and Firebase Auth
   operations) and `SOA_FIREBASE_WEB_KEY` (the project's Firebase Web API key).
   Never commit credentials or paste them in chat. Do not expose production
   credentials to untrusted preview branches. Rate-limit POST /api/accounts at
   the edge and exclude request bodies from logs.
2. Verify an existing leader and admin can sign in on a trusted preview.
   The endpoint verifies the password with Identity Toolkit before returning
   the generated alias; the browser signs into Firebase with that alias.
   Both calls consume sign-in quota. Verify UID continuity and deletion only
   with disposable accounts. No existing orphan accounts are auto-deleted.
3. Roll out the client and API together. Refresh installed clients before
   restricting login lookups. Run the Firestore rules dry run, then deploy
   reviewed rules separately. Test leader/admin access again. Older clients
   cannot resolve login aliases after this change.
4. On rollback keep the API available to the new client. Do not re-enable
   public login lookups. Existing staff data stays at soa/db; no migration.

## Logo
Sta3mel `logo-emblem.webp` bla background. Ila ma tchargach, lapp katsta3mel `logo.jpeg`.

## الإعداد (مرة واحدة)
1. Authentication > Sign-in method > Email/Password > Enable
2. Firestore Database > Create database
3. Firestore > Rules > الصق `firestore.rules` > Publish
4. Authentication > Settings > Authorized domains > أضف دومين Vercel

## النشر
git add . && git commit -m "update" && git push   (Vercel ينشر تلقائياً)

## الحركات (Motion)
- L7it w jouj delfat dyal lbab kaysta3mlo nafs tswira. Lmasdar kayn f `assets/PHOTO_SOURCES.md`.
- بعد الأبواب: الصفحات تدخل بتدرّج، الأرقام تعدّ تصاعدياً، شريط التنقل يتوهّج، الأزرار الذهبية تلمع، الصف المعدَّل يتلوّن بالذهب.
- كل الحركات تُوقَف تلقائياً لمن فعّل «تقليل الحركة» في جهازه (prefers-reduced-motion).
- `Splash` f `app.js` kayt7kkem f wa9t dkhla, w l7araka dyal lbab kayna f `style.css`.

## الرئيس والرتب والصلاحيات (متناسقة)
- الرئيس يظهر تلقائياً في قائمة الأعضاء (رتبة «رئيس» ويتصدر القائمة)، ويتزامن اسمه ومعرّفه مع حسابه. لا يُطرد ولا يُحذف ولا تُغيَّر رتبته.
- القائمة مرتّبة: رئيس ← شيخ ← نائب ← مشرف ← عضو، وفيها فلتر «الإدارة».
- بطاقة العضو (للرئيس): زر «الرتبة والصلاحية» لتغيير الرتبة وإنشاء/تغيير/سحب حساب الدخول في خطوة واحدة، وزر «إزالة من الإدارة» يُرجعه «عضو» ويحذف حسابه.
- الحسابات صارت نوعين فقط: «الرئيس» و«مسؤول». عند إنشاء مسؤول تختار ما يتحكم فيه: تحكم كامل، أو مهام محددة (الأعضاء إضافة/تعديل/طرد، النشاط، الصناديق، السرقات، الفعاليات والحضور). الرتبة (نائب/شيخ/مشرف) تبقى للعرض فقط.
- صفحة الحسابات: اختيار الشخص من الأعضاء بدل الكتابة، وإنشاء الحساب يضبط رتبته (أو يضيفه للقائمة إن لم يكن فيها).
- في الأنظمة القديمة يُضاف الرئيس تلقائياً عند أول دخول له.

## الألوان (الثيم)
- اللون الأساسي الآن «بلاتيني/تيتانيوم» على أسود فاحم (بدل الذهبي). الألوان كلها متغيّرات في أول `style.css`.

## تحديثات الواجهة والقائمة
- ترتيب القائمة: رئيس ← نائب ← شيخ ← مشرف ← عضو، مع أزرار ترتيب «حسب الرتبة / الأكثر نشاطاً / الأقل نشاطاً».
- الصناديق: يمكن تسليم الصندوق الواحد لأكثر من شخص (اختيار عدّة مستلمين).
- الحسابات القديمة (نائب النشاط، نائب الصناديق ...) تُحذف تلقائياً عند أول دخول للرئيس. **لازم تنشر `firestore.rules` الجديدة** لأن الصلاحيات صارت مصفوفة `perms` داخل وثيقة المستخدم.
- الموقع يمتد لآخر الشاشة (نفس اللون تحت شريط المتصفح).

## أسبوع WePlay والسرقات
- الأسبوع يبدأ **السبت 21:00** وينتهي السبت 21:00 بتوقيت المغرب (Africa/Casablanca) مهما كان توقيت الجهاز (يشمل رمضان UTC+0). الدالة: `currentWeekKey()` في `app.js`. الواجهة تنتقل للأسبوع الجديد تلقائياً بدون إعادة تحميل، والنشاط الأسبوعي يبدأ نظيفاً.
- السرقات تُسجَّل **كل أسبوع** (شيخ السرقات أو الرئيس) تحت المفتاح `w:YYYY-MM-DD` في `stealing`. البيانات القديمة (مفاتيح الأيام) تبقى وتُحسب في المجموع الكلي.
- **مجموع كل عضو لا يُمسح تلقائياً أبداً**: يظهر في صفحة السرقات وفي بطاقة العضو.
- «تصفير هذا الأسبوع» و«تصفير الكل» (ضغطتان للتأكيد، ويُسجَّل المجموع السابق في السجل).

## لماذا يبقى «المجموع الكلي» رقماً؟
المجموع الكلي = كل الأسابيع السابقة + الإدخالات القديمة (باليوم). تصفير خانات الأسبوع الحالي لا يمسحها. استعمل:
- «من أين المجموع؟» في صفحة السرقات: يعرض كل فترة ورقمها مع زر «تصفير» لكل فترة.
- «تصفير سرقات العضو» داخل بطاقة العضو.
- «تصفير الكل» لمسح كل شيء.
المجموع يحسب أعضاء القائمة الحاليين فقط، ويُنظَّف سجل الأعضاء المحذوفين عند أي حفظ.

## لوحة الأسبوع في الصناديق والنشاط
- **الصناديق**: لوحة الأسبوع (سبت 21:00 → سبت 21:00) في الأعلى. كل أسبوع له صناديقه فقط، وعند 21:00 يبدأ أسبوع جديد فارغ وتبقى صناديق الأسبوع السابق محفوظة وتظهر عند الرجوع إليه بالسهم.
- لكل صندوق: المستلمون وبجانب اسم كل واحد **نقاط نشاطه في ذلك الأسبوع**.
- تسليم صندوق يُسجَّل في الأسبوع المعروض (يمكن إدخال صندوق لأسبوع سابق بالرجوع إليه).
- **النشاط**: لوحة الأسبوع تظهر في «النقاط» و«الإنذارات». الإنذارات تُعرض لأسبوع واحد أو لكل الأسابيع. «سجل الأسابيع» هو الأرشيف الكامل.

## نقل البيانات بين الأسابيع + سجل الفائزين
- **النشاط**: زر «نقل نقاط هذا الأسبوع إلى الأسبوع السابق» (وبالعكس) لتصحيح بيانات أُدخلت في أسبوع غير صحيح. الدمج: قيم الأسبوع المنقول تستبدل الموجود.
- **الصناديق**: «نقل كل صناديق هذا الأسبوع إلى الأسبوع السابق»، ولكل صندوق «نقل للأسبوع السابق/التالي» من بطاقته.
- **سجل الفائزين**: الصناديق تظهر كبطاقات بدون أسماء (نوع، تاريخ، عدد الفائزين). اضغط الصندوق ليظهر الفائزون مرتّبين حسب نشاطهم في ذلك الأسبوع. «كل الأسابيع» تعرض الصناديق مجمّعة بالأسبوع.

## الرجوع والإلغاء
- زر «رجوع» في كل نافذة (Sheet) وزر «إلغاء» في كل نموذج، وزر الرجوع في الهاتف/المتصفح يغلق النافذة العليا أولاً ثم يرجع للصفحة السابقة.

## v3
- «نسخة احتياطية» (الرئيس): تنزيل واسترجاع JSON.
- «تقرير الأسبوع»: ملخص جاهز للنسخ أو واتساب.
- سجل العمليات: بحث وفلترة حسب المسؤول.
- تنبيهات في الرئيسية (تحت 900، بدون نشاط، معرّف تالف، فعالية اليوم/غداً).
- PWA (manifest + service worker + أيقونات) وcache offline لـ Firestore.
- `tests/`: اختبارات Playwright مع mock لـ Firebase (انظر أول `run.js`).
