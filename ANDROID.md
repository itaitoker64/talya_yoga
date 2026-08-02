# אפליקציית אנדרואיד — בנייה ופרסום ב‑Google Play

האתר עטוף ב‑[Capacitor](https://capacitorjs.com/). `scripts/build-www.mjs` מרכיב את
האתר הסטטי לתוך `www/`, ו‑Capacitor אורז אותו ל‑WebView נייטיבי שמוגש
מ‑`https://localhost`.

## לפני שמגישים — שיקול אמיתי

מדיניות ה‑[Minimum Functionality](https://support.google.com/googleplay/android-developer/answer/9898820)
של גוגל דוחה אפליקציות שהן בעיקר אתר תדמית ארוז. האתר הזה **לא** נופל בקטגוריה הזו
לגמרי — יש בו הרשמה לשיעורים שכותבת שורה לגיליון, ולוח שיעורים חי — אבל הוא כן קרוב
לגבול, ורוב המסכים הם תוכן שיווקי.

מה שמחזק הגשה כזו:

- להדגיש ב‑listing את **ההרשמה לשיעורים** ואת **לוח הזמנים המתעדכן**, לא את הגלריה.
- להוסיף משהו שדפדפן לא נותן — תזכורת לפני שיעור, שמירת השיעורים שנרשמתם אליהם,
  או כרטיסייה. כל אחד מהם הופך את זה לאפליקציה ולא לחוברת.

אם המטרה היא רק "אייקון במסך הבית", PWA עם `manifest.webmanifest` נותן בדיוק את זה
בלי סיכון אישור בכלל.

## דרישות מקדימות

Node 20+ · JDK 17 או 21 · Android SDK Platform 36 + Build‑Tools 36.
הגדירו `ANDROID_HOME` או `android/local.properties` עם `sdk.dir=...` (ב‑gitignore).

## פקודות

```bash
npm run android:sync     # בניית www/ והעתקה לפרויקט הנייטיבי
npm run android:apk      # APK ל-debug
npm run android:bundle   # AAB חתום ל-release
npm run android:open     # פתיחה ב-Android Studio
```

הפלט: `android/app/build/outputs/bundle/release/app-release.aab`.

## הגדרת endpoint ההרשמה

באתר, הדף ו‑`/api/signup` יושבים על אותו origin, ולכן קריאה יחסית עובדת. באפליקציה
ה‑origin הוא `https://localhost` ואין בו `/api`. הגדירו את כתובת הפריסה
ב‑[`native-config.js`](native-config.js):

```js
window.TY_API_BASE = "https://your-deployment.vercel.app";
```

אם משאירים ריק, ההרשמה עדיין עובדת — הטופס נופל חזרה ל‑WhatsApp בדיוק כמו באתר —
אבל היא לא תיכתב לגיליון.

## חתימה

`android/app/build.gradle` קורא את `android/keystore.properties`, ואם אינו קיים —
ממשתני סביבה (`ANDROID_KEYSTORE_FILE` · `ANDROID_KEYSTORE_PASSWORD` ·
`ANDROID_KEY_ALIAS` · `ANDROID_KEY_PASSWORD`). **שניהם ב‑gitignore.**

```bash
keytool -genkeypair -v -keystore ~/talya-upload.jks \
  -alias talya -keyalg RSA -keysize 4096 -validity 10000
```

> **גבו את ה‑keystore.** מי שמאבד אותו לא יוכל לעדכן את האפליקציה שלו.

## מה כבר מוגדר

- **`targetSdk` 36** — הרף שגוגל דורשת מהגשות חדשות החל מ‑31.8.2026.
- **כפתור "חזור"** — סוגר קודם את חלון ההרשמה הפתוח, ורק אחר כך יוצא מהאפליקציה.
- **סרגל סטטוס** — אייקונים כהים, שייראו על הרקע הבהיר (`#F7F6F2`).
- **ערכת נושא נייטיבית** בצבע רקע האתר, בלי הבזק לבן בהפעלה.
- **RTL** — `supportsRtl=true`.
- **אייקון adaptive** עם שכבת רקע מלאה.
- **R8 + shrinkResources** ב‑release.
- **`api/` ו‑`screenshots/` לא נכנסים ל‑APK** — רשימת ההיתר ב‑`scripts/build-www.mjs`.

## מה דורש רשת

הגופנים (Google Fonts), לוח השיעורים (Google Sheets CSV) וההרשמה. בלי חיבור האתר
נטען ומוצג — התמונות והתוכן ארוזים ב‑APK — אבל הגופנים יוחלפו בגופני מערכת ולוח
השיעורים יציג את ברירת המחדל המובנית.

## יצירת האייקונים מחדש

`assets_src/` לא נשמר בריפו (כדי לא להתבלבל עם `assets/`, תמונות האתר). הסקריפט
ליצירתו נמצא בהיסטוריית הקומיט של השינוי הזה, ואפשר להריץ שוב
`npx capacitor-assets generate --android --assetPath assets_src`.

## מה נשאר לעשות ב‑Play Console

חשבון (25$) · Play App Signing · מדיניות פרטיות · טופס Data Safety (טופס ההרשמה
אוסף שם וטלפון — יש להצהיר) · נכסי listing (אייקון 512×512, feature graphic
1024×500, ≥2 צילומי מסך) · דירוג תוכן · מסלול בדיקה סגור לפני production.
