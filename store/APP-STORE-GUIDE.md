# מדריך: העלאת PrankDialer Tycoon ל-App Store

המדריך הזה הוא בשבילך, להמשך העבודה על ה-Mac. אפשר לעבור עליו לפי הסדר.

## 0. מה כבר תוקן במשחק

**הדברים שהיו גורמים לדחייה:**
1. **רכישות דרך Apple:** באפליקציה המטבעות נמכרים רק דרך ה-App Store (התוסף `@capgo/native-purchases`). PayPal וקודי מימוש מוסתרים באפליקציה ונשארים רק באתר.
2. **בלי עישון:** "פינת עישון" הפכה ל"פינת ההפסקה". הסיגריות, המציתים והבדלים על הרצפה הוחלפו במסטיק, מחקים, צלצול הפסקה ועטיפות ממתקים.
3. **אפליקציה אמיתית:** פרויקט Capacitor, עם תזכורת יומית (התראה), רטט בפגיעות, וזיהוי דיבור של iOS.

**סיכונים קטנים:**
- **הבהרה שזה משחק:** "אף אחד לא מקבל שיחה אמיתית, וכל הדמויות בדיוניות" מופיע במשחק, בתיאור בחנות ובהערות לבודק.
- **מותגים:** הוחלפו בשמות כלליים: טרופית ← מיץ, במבה ← חטיף, וויז ← ניווט, טיקטוק ← הרשתות, אייפון/סמסונג ← כיסויים, פורטנייט ← משחק יריות, וי-באקס ← יהלומים.
- **ראג׳:** נשאר חם וחביב. הביטוי שחיקה צורת דיבור ("Very very good") הוחלף.
- **פרטיות:** יש עמוד `privacy.html` וקישור אליו מהמשחק, ההודעות שמבקשות הרשאה למיקרופון ולזיהוי דיבור מוגדרות, ואפשר לחסום שחקנים.

## 1. לפני שמתחילים
- **חשבון Apple Developer:** 99$ לשנה, ב-https://developer.apple.com/programs. החשבון חייב להיות של מישהו מעל גיל 18, ואם אתה צעיר יותר, הורה פותח אותו. שם בעל החשבון יופיע בחנות כמוכר.
- **על ה-Mac:**
  - **Xcode:** מה-App Store של ה-Mac. פותחים אותו פעם אחת ומאשרים את ההתקנות.
  - **Node.js:** גרסת LTS מ-https://nodejs.org.
  - **CocoaPods:** מתקינים Homebrew (https://brew.sh) ואז מריצים `brew install cocoapods`.
- **עוסק פטור:** כדי לקבל כסף מ-Apple צריך לפתוח עוסק פטור במס הכנסה ובמע״מ. כדאי לשאול רואה חשבון.

## 2. להעלות קודם את האתר (חובה)
ל-App Store צריך כתובת למדיניות הפרטיות, וגם קישורי ההזמנה לחברים צריכים אתר.
1. מעלים את הפרויקט ל-GitHub (commit ו-push).
2. ב-GitHub נכנסים ל-Settings, ואז ל-Pages, ומגדירים Branch: `main`, תיקייה `/ (root)`.
3. אחרי דקה-שתיים האתר נמצא ב-`https://yarin9759-gif.github.io/PrankDialer-Tycoon/`, ומדיניות הפרטיות ב-`.../privacy.html`.

אם הכתובת יוצאת אחרת, משנים את `WEB_URL` בתחילת הסקריפט ב-`index.html`.

## 3. על ה-Mac: לבנות את האפליקציה
```bash
git clone https://github.com/yarin9759-gif/PrankDialer-Tycoon.git
cd PrankDialer-Tycoon
bash tools/ios-setup.sh
```
הסקריפט מתקין הכל, יוצר את פרויקט ה-iOS, מגדיר את הודעות ההרשאה ואת האייקון, ופותח את Xcode.

ב-Xcode:
1. בצד שמאל לוחצים על **App**, ואז על **Signing & Capabilities**.
2. ב-**Team** בוחרים את חשבון המפתח שלך.
3. **Bundle Identifier** צריך להיות `com.yarin.prankdialer`. אם הוא תפוס, צריך לשנות אותו בשלושה מקומות: ב-`capacitor.config.json`, ב-`IAP_PREFIX` שב-`index.html`, ובמזהי המוצרים בסעיף 4.
4. לוחצים **+ Capability** ומוסיפים **In-App Purchase**.
5. מחברים את האייפון בכבל, בוחרים אותו למעלה ולוחצים ▶. בפעם הראשונה צריך לאשר באייפון את המפתח ב: הגדרות ← כללי ← VPN וניהול מכשירים.

בודקים באייפון:
- **המיקרופון:** מחזיקים "החזק ודבר" ומדברים בעברית.
- **הקולות:** הדמויות מדברות.
- **התזכורת:** אחרי כמה שניות האפליקציה מבקשת הרשאה לשלוח התראות.
- **חנות המטבעות:** קנייה בסביבת בדיקה (Sandbox). קודם יוצרים משתמש בדיקה ב-App Store Connect, ב-Users and Access ← Sandbox.

**אם האייקון לא התחלף:** ב-Xcode פותחים את `Assets` ← `AppIcon` וגוררים פנימה את `icons/icon-1024.png`.

## 4. App Store Connect: יצירת האפליקציה
באתר https://appstoreconnect.apple.com:

**לפני הכל, באזור Business:** חותמים על **Paid Apps Agreement** וממלאים פרטי בנק ומס. בלי זה הרכישות לא עובדות.

**יוצרים אפליקציה חדשה:** My Apps ← **+** ← New App.
- **שם:** `PrankDialer Tycoon` (אם הוא תפוס, נסה `PrankDialer: מתיחות`)
- **שפה ראשית:** Hebrew
- **Bundle ID:** `com.yarin.prankdialer`
- **SKU:** `prankdialer1`

**In-App Purchases:** יוצרים 4 מוצרים מסוג **Consumable**:

| Product ID | מטבעות | מחיר מומלץ |
|---|---|---|
| `com.yarin.prankdialer.coins1000` | 1,000 | ₪4.90 |
| `com.yarin.prankdialer.coins3000` | 3,000 | ₪11.90 |
| `com.yarin.prankdialer.coins8000` | 8,000 | ₪24.90 |
| `com.yarin.prankdialer.coins20000` | 20,000 | ₪49.90 |

לכל מוצר צריך שם תצוגה (למשל "1,000 מטבעות") וצילום מסך של חנות המטבעות במשחק, בשביל הבודק. המחירים שהמשחק מציג נלקחים אוטומטית מ-Apple.

## 5. הדף בחנות
- **תיאור:** מ-`store/description-he.txt` ומ-`store/description-en.txt`.
- **מילות מפתח (עברית):** `מתיחות,שיחות,מצחיק,קומדיה,חברים,פלוצים,טלפון,הפסקה,דמויות,קולות`
- **מילות מפתח (אנגלית):** `prank,call,funny,comedy,friends,voices,phone,school,party,laugh`
- **Privacy Policy URL:** `https://yarin9759-gif.github.io/PrankDialer-Tycoon/privacy.html`
- **Support URL:** אותו קישור, או כתובת המייל שלך.
- **קטגוריה:** Games ← Casual. קטגוריה משנית: Entertainment.
- **צילומי מסך:** בסימולטור של iPhone 16 Pro Max (או מהאייפון שלך) לוחצים Cmd+S. צריך 3 עד 6 צילומים: מסך הבית, שיחה באמצע, פינת ההפסקה, משחק עם חברים, וחנות.
- **לא להזכיר בדף PayPal, את Ownage Pranks או מותגים.**

## 6. דירוג גיל (Age Rating)
עונים בכנות. התשובות המתאימות למשחק:

| שאלה | תשובה |
|---|---|
| Profanity or Crude Humor | Frequent (הומור של פלוצים ושירותים, וקללות שמצונזרות בביפ) |
| Cartoon or Fantasy Violence | Infrequent (מחליקים על חרא, סלפסטיק) |
| Alcohol, Tobacco, or Drug Use | None |
| Mature or Suggestive Themes | None |
| Horror/Fear, Gambling, Contests, Medical info | None |
| Unrestricted Web Access | No |
| Messaging and Chat | No (אין צ'אט, רק שמות של חברים שהוספת בעצמך) |
| Advertising | No |

**אל תבחר Made for Kids.** סביר שהדירוג ייצא 13+.

## 7. פרטיות (App Privacy)
- **Do you collect data?** Yes.
- **Identifiers ← User ID:** קוד החבר, שעובר לשירות החיבור כשמשחקים עם חברים.
  - Purpose: App Functionality
  - Linked to user: No
  - Tracking: No
- **User Content ← Other User Content:** השם במשחק, שחברים רואים.
  - Purpose: App Functionality
  - Linked: No
  - Tracking: No
- **מה לא מסמנים:** אודיו (זיהוי הדיבור של Apple מעבד אותו, ואנחנו לא מקבלים אותו), פרטי רכישה (Apple מטפלת בהם), מיקום, אנשי קשר.

## 8. שליחה לבדיקה
1. ב-Xcode, למעלה, בוחרים **Any iOS Device (arm64)**.
2. בתפריט: **Product ← Archive**. כשהחלון נפתח: **Distribute App ← App Store Connect ← Upload**.
3. ב-App Store Connect בוחרים את ה-Build שהעלית, מדביקים את `store/review-notes.txt` בשדה **Notes** של App Review, מצרפים את 4 המוצרים ולוחצים **Submit for Review**.

בדיקה של Apple לוקחת בדרך כלל יום עד שלושה. אם הם דוחים, הם כותבים למה. שלח לי את ההודעה ונתקן.

## 9. עדכונים בהמשך
כשמשנים משהו במשחק:
1. מריצים שוב `bash tools/ios-setup.sh` (או `npm run ios`).
2. ב-Xcode מעלים את **Build** ב-1.
3. עושים Archive ומעלים שוב, כמו בסעיף 8.

## מה לא יכולתי לבדוק מ-Windows
- **בנייה ב-Xcode:** את הבנייה, את התוספים הנייטיביים (רכישות, זיהוי דיבור, התראות, רטט) ואת הסקריפט `ios-setup.sh` אי אפשר להריץ על Windows. במשחק עצמו, בדפדפן, כל השאר נבדק.
- **אם משהו נכשל בבנייה הראשונה:** תעתיק לי את הודעת השגיאה המלאה.
