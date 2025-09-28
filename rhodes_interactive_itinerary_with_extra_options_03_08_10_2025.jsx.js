import React, { useState } from "react";
import { MapPin, Sun, CloudRain, CheckCircle2, Info, Umbrella, ExternalLink, Clock } from "lucide-react";

// ===== Data model (Final Merged Version + Extra Options) =====
const DAYS = [
  {
    date: "03/10/2025",
    weekday: "שישי",
    title: "יום 1 – הגעה, התמקמות והיכרות קלה",
    intro: "נחיתה בסביבות 18:00. איסוף רכב, הגעה למלון, מקלחת קלה ויציאה לסיבוב ערב קצר שלא יעמיס על הילדה.",
    schedule: [
      { time: "18:00", label: "נחיתה ואיסוף רכב" },
      { time: "19:00", label: "צ׳ק‑אין במלון" },
      { time: "20:00", label: "ארוחת ערב קלה" },
      { time: "21:00", label: "סיבוב בעיר העתיקה / בריכה" }
    ],
    activities: [
      {
        name: "העיר העתיקה של רודוס",
        description: "סמטאות מוארות, חומות ימי‑ביניים ורחוב האבירים.",
        why: "אווירה קסומה בלי עומס, מושלם לשעה‑שעתיים אחרי טיסה.",
        hours: "פתוח תמיד · חנויות עד ~22:00",
        link: "https://www.google.com/maps/search/?api=1&query=Old+Town+Rhodes",
        drive: "~20 ד׳ נסיעה",
        notes: "שמרו על קצב רגוע; גלידה/מאפה במקום ארוחת ערב מלאה אם הילדה עייפה."
      },
      {
        name: "Blue Lagoon Pirate Taverna",
        description: "מסעדה‑בר בסגנון פיראטים עם מופעים ידידותיים לילדים.",
        why: "חוויה צבעונית שמחזירה אנרגיה אחרי יום נסיעות.",
        hours: "11:00–Late · מופע סביב 20:00",
        link: "https://www.google.com/maps/search/?api=1&query=Blue+Lagoon+Rhodes",
        drive: "~20 ד׳",
        notes: "אפשרות חלופית: טברנות Yanis/Masasoura במריצה (קרוב למלון)."
      },
      // --- Extra options ---
      {
        name: "(אופציה) Romeo Restaurant – גן נעים בעיר העתיקה",
        description: "מסעדה עם חצר יפה ולעיתים מוזיקה חיה – אווירה רגועה.",
        why: "אלטרנטיבה פחות ממוסחרת מ‑Blue Lagoon, טובה לערב עדין.",
        hours: "19:00–Late · €€",
        link: "https://www.google.com/maps/search/?api=1&query=Romeo+Restaurant+Rhodes",
        drive: "~20 ד׳",
        notes: "להזמין שולחן בפנים אם קריר/רוחי."
      }
    ]
  },
  {
    date: "04/10/2025",
    weekday: "שבת",
    title: "יום 2 – יום גשום: תרבות ופעילויות מקורות",
    intro: "על‑פי התחזית יום גשום – נשארים מקורים ונינוחים. נתחיל ב‑09:30, הפסקת צהריים, ומנוחה במלון לפני ערב מוזיקלי.",
    schedule: [
      { time: "09:30", label: "מוזיאון ארכיאולוגי" },
      { time: "11:30", label: "ארמון הגראנד מאסטר" },
      { time: "13:30", label: "צהריים בעיר העתיקה" },
      { time: "16:30", label: "גלריות / קפה" },
      { time: "20:00", label: "ערב בוזוקי בטברנה" }
    ],
    weatherBadge: "צפוי גשם",
    activities: [
      {
        name: "מוזיאון ארכיאולוגי של רודוס",
        description: "פסלים, פסיפסים ובניין האבירים מהמאה ה‑15.",
        why: "עמוק, אותנטי ומושלם ליום גשום.",
        hours: "08:00–20:00 · ≈€10 (ילדים חינם לרוב)",
        link: "https://www.google.com/maps/search/?api=1&query=Archaeological+Museum+Rhodes",
        drive: "~20 ד׳",
        notes: "קנו כרטיס משולב אם זמין (חוסך זמן)."
      },
      {
        name: "ארמון הגראנד מאסטר",
        description: "מבצר גותי עם רצפות פסיפס ותצוגות היסטוריות.",
        why: "חוויה משלימה למוזיאון ובניין איקוני.",
        hours: "08:00–20:00 · ≈€15–20 (ילדים חינם)",
        link: "https://www.google.com/maps/search/?api=1&query=Palace+of+the+Grand+Master+Rhodes",
        drive: "~5 ד׳ הליכה מהמוזיאון",
        notes: "מסלולים רחבים – נוח עם עגלה."
      },
      {
        name: "האקווריום של רודוס",
        description: "תת‑קרקעי קטן עם דגים מקומיים, לעיתים צבי ים.",
        why: "בול לגיל 3; מקורה וממוזג.",
        hours: "09:00–20:00 · ≈€6–8 (פעוטות בד" + "\u05B4" + "כ חינם)",
        link: "https://www.google.com/maps/search/?api=1&query=Rhodes+Aquarium",
        drive: "~12 ד׳ נסיעה מהעיר העתיקה",
        notes: "שלבו עם קפה מול הים באלי ביץ׳."
      },
      {
        name: "ערב בוזוקי בטברנה (Koykos / Rustic)",
        description: "מוזיקה יוונית חיה, מזטים ובשרים.",
        why: "תרבות מקומית חמה ונעימה ביום גשום.",
        hours: "~20:00–23:00",
        link: "https://www.google.com/maps/search/?api=1&query=Koykos+Rhodes",
        drive: "~20 ד׳ מהמלון",
        notes: "להימנע משולחן קרוב לרמקולים עם ילדה."
      },
      // --- Extra options (indoors) ---
      {
        name: "(אופציה) מוזיאון הצעצועים של רודוס – Archipoli",
        description: "תיבות נגינה, צעצועים מכאניים ומשחקי ילדות – קסם לפעוטות.",
        why: "יום גשם מושלם עבור גיל 3.",
        hours: "10:00–18:00 · ≈€4 למבוגר · ילדים קטנים חינם",
        link: "https://www.google.com/maps/search/?api=1&query=Rhodes+Toy+Museum",
        drive: "~30 ד׳ מהעיר/מריצה",
        notes: "שלבו עם בית קפה קרוב ומנוחה."
      },
      {
        name: "(אופציה) מוזיאון ביזנטי / רובע יהודי (קהל שלום)",
        description: "אייקונוגרפיה ביזנטית ובית כנסת היסטורי מרגש.",
        why: "מקורה, קרוב לשאר אתרי העיר העתיקה.",
        hours: "בד" + "\u05B4" + "ק פתיחה; € קטנות",
        link: "https://www.google.com/maps/search/?api=1&query=Kahal+Shalom+Synagogue+Rhodes",
        drive: "הליכה בעיר העתיקה",
        notes: "מסלול קצר ולא עמוס – טוב עם עגלה."
      }
    ]
  },
  {
    date: "05/10/2025",
    weekday: "ראשון",
    title: "יום 3 – חופים וטבע",
    intro: "יום צפוי בהיר – יוצאים מוקדם כדי ליהנות ממים רגועים וצלולים, חוזרים למנוחה וערב נינוח.",
    schedule: [
      { time: "08:30", label: "חוף צמביקה" },
      { time: "11:00", label: "מנזר צמביקה (תצפית)" },
      { time: "13:30", label: "צהריים ואחה״צ רגוע" },
      { time: "17:30", label: "שקיעה / עיר עתיקה" }
    ],
    activities: [
      {
        name: "חוף צמביקה",
        description: "רצועת חול זהובה, מים רדודים ושירותי חוף למשפחות.",
        why: "אידיאלי למשפחה – משחקי חול, מקלחות, שירותים.",
        hours: "חופשי · שמשיות/מיטות €10–15",
        link: "https://www.google.com/maps/search/?api=1&query=Tsambika+Beach+Rhodes",
        drive: "~30 ד׳",
        notes: "להגיע לפני 10:00 לשקט וחניה קרובה."
      },
      {
        name: "מנזר צמביקה (תצפית)",
        description: "מנזר קטן על צוק, תצפית לכל המפרץ.",
        why: "תמונות נפלאות אחרי הים.",
        hours: "עד שקיעה · חינם",
        link: "https://www.google.com/maps/search/?api=1&query=Monastery+of+Panagia+Tsambika",
        drive: "טיפוס 15–20 ד׳ מהמגרש",
        notes: "מדרגות רבות – לא לעגלה."
      },
      {
        name: "סיור לילה בעיר העתיקה",
        description: "שווקים מוארים, גלידה וקוקטיילים.",
        why: "אוויר נעים אחרי יום ים; קניות קטנות.",
        hours: "19:00–22:00",
        link: "https://www.google.com/maps/search/?api=1&query=Old+Town+Rhodes",
        drive: "~20 ד׳",
        notes: "חנויות רבות נסגרות סביב 21:00."
      },
      // --- Extra beach options ---
      {
        name: "(אופציה) Agathi Beach – רדוד במיוחד",
        description: "מפרץ חולי ורדוד מאוד – נוח לפעוטות.",
        why: "תחושת " + "\u201C" + "בריכה טבעית" + "\u201D" + " לילדים קטנים.",
        hours: "חופשי · מיטות/צל €",
        link: "https://www.google.com/maps/search/?api=1&query=Agathi+Beach+Rhodes",
        drive: "~40 ד׳",
        notes: "בדקו רוחות/גלים קלים."
      },
      {
        name: "(אופציה) Anthony Quinn Bay – תצפית/שנורקל",
        description: "מפרץ ציורי; חוף סלעי חלקית, מים צלולים.",
        why: "לשנורקליסטים ולהורים; עם פעוטה – בעיקר לתצפית/קצר.",
        hours: "חופשי",
        link: "https://www.google.com/maps/search/?api=1&query=Anthony+Quinn+Bay",
        drive: "~35 ד׳",
        notes: "לא החוף הכי ידידותי לעגלות."
      },
      {
        name: "(שקיעה חלופית מומלצת) Monte Smith",
        description: "גבעה מעל רודוס עם מרחב פתוח להרצה ונוף מערבי.",
        why: "קרוב, חינם, נוח עם פעוטה.",
        hours: "חופשי",
        link: "https://www.google.com/maps/search/?api=1&query=Monte+Smith+Rhodes",
        drive: "~20 ד׳ מהמלון / ~20–25 ד׳ מהחופים המזרחיים",
        notes: "להביא סוודר דק."
      }
    ]
  },
  {
    date: "06/10/2025",
    weekday: "שני",
    title: "יום 4 – לינדוס ושבעת המעיינות",
    intro: "יום ארוך בדרום‑מזרח האי. יוצאים מוקדם ללינדוס, משלבים טבע מוצל בשבעת המעיינות וחוזרים בערב לשייט שקיעה.",
    schedule: [
      { time: "08:00", label: "יציאה ללינדוס" },
      { time: "09:00", label: "אקרופוליס לינדוס" },
      { time: "11:00", label: "כפר לינדוס" },
      { time: "13:30", label: "שבעת המעיינות" },
      { time: "17:00", label: "שייט שקיעה" }
    ],
    activities: [
      {
        name: "אקרופוליס לינדוס",
        description: "שרידי מקדש אתנה לינדיה ונוף מדהים מעל הכפר.",
        why: "שיא היסטורי של רודוס ונוף 360°.",
        hours: "08:00–17:00 · ≈€20 (ילדים חינם)",
        link: "https://www.google.com/maps/search/?api=1&query=Acropolis+of+Lindos",
        drive: "~45 ד׳",
        notes: "אופציית חמור לילדה ~€15–20; להגיע מוקדם."
      },
      {
        name: "כפר לינדוס ומפרץ St Paul",
        description: "סמטאות לבנות, בוטיקים וחוף קטן עם מים צלולים.",
        why: "שיטוט יפהפה + אפשרות לטבילה.",
        hours: "חופשי",
        link: "https://www.google.com/maps/search/?api=1&query=Lindos+Village",
        drive: "הליכה מהאקרופוליס",
        notes: "חניה ב‑P רשמי ושאטל למרכז."
      },
      {
        name: "שבעת המעיינות (Epta Piges)",
        description: "עמק מוצל עם מנהרת מים ~180 מ׳ ואגם ירוק.",
        why: "קריר ונעים אחרי לינדוס, חווייתי לילדים.",
        hours: "פתוח כל היום · הטברנה 09:00–18:00",
        link: "https://www.google.com/maps/search/?api=1&query=Seven+Springs+Rhodes",
        drive: "~30–35 ד׳ מלינדוס",
        notes: "סנדלים למים לפסיעה במנהרה."
      },
      {
        name: "שייט שקיעה ממנדרקי",
        description: "3 שעות לאורך החוף המזרחי + ארוחת ערב ויין.",
        why: "חוויה רומנטית שמראה את רודוס מהים.",
        hours: "~17:00–20:00 (להזמין מראש) · €50–70 למבוגר",
        link: "https://www.google.com/maps/search/?api=1&query=Mandraki+Port+Rhodes",
        drive: "~40 ד׳ משבעת המעיינות",
        notes: "סוודר קל לשעת ערב על הסיפון."
      },
      // --- Extra options for Day 4 ---
      {
        name: "(אופציה) יום לינדוס רגוע בלבד",
        description: "אקרופוליס + כפר + St Paul + חוף/צהריים, בלי נסיעות נוספות.",
        why: "פחות עומס, מתאים לקצב נינוח עם פעוטה.",
        hours: "חופשי",
        link: "https://www.google.com/maps/search/?api=1&query=Saint+Paul%27s+Bay+Lindos",
        drive: "הכל בטווח הליכה/נסיעה קצרה",
        notes: "אפשר לדחות את השייט ליום 5."
      },
      {
        name: "(אופציה) Glystra Beach / Stegna",
        description: "חופים רגועים יחסית סמוך ללינדוס/בדרך חזרה.",
        why: "עצירת רחצה רכה במקום Epta Piges.",
        hours: "חופשי",
        link: "https://www.google.com/maps/search/?api=1&query=Glystra+Beach+Rhodes",
        drive: "~20–30 ד׳ מלינדוס",
        notes: "בסטגנה יש טברנות על המים."
      },
      {
        name: "(הרפתקה) Prasonisi – קצה האי",
        description: "מפגש הים התיכון והאגאי; קייטסרפינג ונופים.",
        why: "דרמטי ושונה; מתאים אם יש חשק לנסיעה ארוכה.",
        hours: "חופשי",
        link: "https://www.google.com/maps/search/?api=1&query=Prasonisi+Rhodes",
        drive: "~60–75 ד׳ מלינדוס",
        notes: "רוחי; פחות מתאים לשכשוך עם פעוטה."
      }
    ]
  },
  {
    date: "07/10/2025",
    weekday: "שלישי",
    title: "יום 5 – עמק הפרפרים וקמירוס",
    intro: "יום אחרון מלא – בוחרים בין טבע מוצל לבין היסטוריה עתיקה על צלע ההר. אחר הצהריים רגוע עם דבש מקומי או טעימות בירה.",
    schedule: [
      { time: "09:00", label: "עמק הפרפרים" },
      { time: "12:30", label: "קמירוס העתיקה" },
      { time: "15:00", label: "דבש/בירה" },
      { time: "21:00", label: "אופציונלי: חיי לילה" }
    ],
    activities: [
      {
        name: "עמק הפרפרים (Petaloudes)",
        description: "מסלול בין גשרי עץ ומפלים קטנים עד מנזר Kalopetra.",
        why: "קריר וירוק – אך באוקטובר כמות הפרפרים נמוכה מאד.",
        hours: "09:00–18:00 · ≈€3",
        link: "https://www.google.com/maps/search/?api=1&query=Valley+of+the+Butterflies+Rhodes",
        drive: "~15 ד׳",
        notes: "לכייל ציפיות: שיא הפרפרים ביולי–אוגוסט."
      },
      {
        name: "קמירוס העתיקה",
        description: "עיר דורית עם אגורָה, מקדשים ותעלות מים.",
        why: "אתר מרשים ופחות מתויר עם נוף לים.",
        hours: "08:00–20:00 · ≈€10",
        link: "https://www.google.com/maps/search/?api=1&query=Ancient+Kamiros",
        drive: "~35 ד׳",
        notes: "חשוף לשמש – כובעים ומים."
      },
      {
        name: "מוזיאון הדבורים / מבשלת Mule’s Brew",
        description: "טעימות דבש או בירת קראפט בארחנגלוס.",
        why: "רגע רגוע לסיכום היום וקניית מזכרות אכילות.",
        hours: "דבש עד 15:30 · מבשלה עד ~17:00",
        link: "https://www.google.com/maps/search/?api=1&query=Mule%27s+Brew+Rhodes",
        drive: "10–20 ד׳",
        notes: "בדקו פתיחה ביום ג׳."
      },
      // --- Strong alternatives for Day 5 ---
      {
        name: "(מומלץ במקום העמק) Farma of Rhodes – חוות ליטוף",
        description: "למורים, יענים, גמלים והאכלה מודרכת – להיט לגיל 3.",
        why: "חוויה אינטראקטיבית ומהנה לילדה.",
        hours: "09:00–17:00 · ≈€10–12 למבוגר (ילדים הנחה)",
        link: "https://www.google.com/maps/search/?api=1&query=Farma+of+Rhodes",
        drive: "~15–20 ד׳ מהאזור",
        notes: "ידיים נקיות/מגבונים; כובע ושמש."
      },
      {
        name: "(אופציה מערבית) טירת קריטיניה + כפר אמבונה",
        description: "טירה צלבנית לנוף 360° + יקבים וכפר הררי אותנטי.",
        why: "מראה צד פחות מתויר של האי.",
        hours: "חופשי/יקבים לפי עונה",
        link: "https://www.google.com/maps/search/?api=1&query=Kritinia+Castle+Rhodes",
        drive: "~35–50 ד׳ בהתאם למסלול",
        notes: "שלבו עם ארוחה כפרית/טעימות יין."
      },
      {
        name: "חיי לילה בעיר החדשה (אורפנידו)",
        description: "ברים תוססים או טרקלינים רגועים לאורך החוף.",
        why: "סיום משחרר להורים; אפשר להשאיר את הילדה לנוח במלון.",
        hours: "21:00–Late",
        link: "https://www.google.com/maps/search/?api=1&query=Orfanidou+Street+Rhodes",
        drive: "~20 ד׳",
        notes: "בחרו מקום לא‑מעושן ככל האפשר."
      }
    ]
  },
  {
    date: "08/10/2025",
    weekday: "רביעי",
    title: "יום 6 – בוקר רגוע וחזרה",
    intro: "טיסה/יציאה סביב 10:00 – נשארים קרוב לעיר. קפה במנדרקי, קניות קטנות ונשנוש אחרון. להגיע לשדה לפחות שעתיים לפני.",
    schedule: [
      { time: "07:30", label: "הליכה בחוף אלי" },
      { time: "08:30", label: "קפה במנדרקי" },
      { time: "09:15", label: "יציאה לשדה התעופה" }
    ],
    activities: [
      {
        name: "חוף אלי (Elli Beach)",
        description: "טיילת וחוף מרכזי עם מי טורקיז.",
        why: "הליכת בוקר קצרה ותמונות אחרונות.",
        hours: "חופשי",
        link: "https://www.google.com/maps/search/?api=1&query=Elli+Beach+Rhodes",
        drive: "~20 ד׳ מהמלון",
        notes: "אל תתפתו להיכנס למים – זמן הדוק."
      },
      {
        name: "נמל מנדרקי (Néo Agora)",
        description: "טחנות רוח, מגדלור ושוק קטן לקניות אחרונות.",
        why: "קפה אחרון מול הים + מזכרות קטנות.",
        hours: "חנויות 09:00–19:00",
        link: "https://www.google.com/maps/search/?api=1&query=Mandraki+Harbour+Rhodes",
        drive: "הליכה מחוף אלי",
        notes: "לבדוק עומסי תנועה ביציאה לשדה."
      }
    ]
  }
];

const PACKING = [
  {
    category: "👧 לילדה",
    items: [
      "חיתולים (30)",
      "מגבונים (2)",
      "5 סטים יומיים",
      "1-2 שמלות",
      "סווטשירט/ג׳קט קל",
      "פיג׳מה",
      "בגד ים ומגבת",
      "נעלי הליכה וסנדלים",
      "כובע ומשקפי שמש",
      "קרם הגנה ודוחה יתושים",
      "בקבוק מים",
      "חטיפים",
      "בובה/ספר",
      "צמיד שם+טל׳",
      "תיק עזרה ראשונה קטן",
      "מעיל גשם ומכנס ארוך",
      "מטרייה מתקפלת"
    ]
  },
  {
    category: "🧑‍🤝‍🧑 להורים",
    items: [
      "בגדים קלים ושכבות לערב",
      "1-2 מכנסיים ארוכים",
      "נעליים נוחות",
      "בגדי ים",
      "הלבשה תחתונה וגרביים",
      "כובע ומשקפי שמש",
      "ציוד רחצה",
      "תרופות ועזרה ראשונה",
      "מתאם חשמל אירופאי",
      "מטענים ו-Power Bank",
      "מצלמה",
      "תיק יום עמיד למים",
      "מעיל גשם ומטרייה"
    ]
  },
  {
    category: "📑 מסמכים",
    items: [
      "דרכונים בתוקף (גם לילדה)",
      "כרטיסי טיסה",
      "אישורי מלון ורכב",
      "ביטוח נסיעות",
      "רישיון נהיגה (בינלאומי)",
      "צילום דרכונים במייל",
      "כתובת מלון מודפסת"
    ]
  }
];

// ===== UI helpers =====

const Section = ({ title, icon, children, badge }) => (
  <section className="bg-gradient-to-br from-white via-sky-50 to-emerald-50 rounded-3xl shadow-xl border p-5 md:p-6 space-y-4">
    <div className="flex items-center justify-between">
      <h2 className="text-2xl md:text-3xl font-bold flex items-center gap-3 text-indigo-800">
        {icon} <span>{title}</span>
      </h2>
      {badge && <span className="text-xs bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full shadow-sm font-semibold">{badge}</span>}
    </div>
    {children}
  </section>
);

const Card = ({ title, subtitle, children }) => (
  <div className="rounded-2xl border border-gray-200 shadow-sm bg-white/80 backdrop-blur-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
    <div className="p-4 md:p-5 space-y-3">
      <div>
        <h3 className="text-lg md:text-xl font-semibold text-indigo-900 leading-tight">{title}</h3>
        {subtitle && <p className="text-sm text-gray-600 mt-1 leading-snug">{subtitle}</p>}
      </div>
      {children}
    </div>
  </div>
);

const DetailRow = ({ icon, label, children }) => (
  <div className="flex items-start gap-3 text-sm leading-6 py-2 border-t border-gray-100">
    <span className="mt-1 text-indigo-500 shrink-0">{icon}</span>
    <div>
      <div className="font-semibold text-gray-800">{label}</div>
      <div className="text-gray-700 leading-snug">{children}</div>
    </div>
  </div>
);

const ActivityCard = ({ activity }) => (
  <Card title={activity.name} subtitle={activity.description}>
    <div className="space-y-1 pt-2">
      {activity.hours && (
        <DetailRow icon={<Clock size={16} />} label="שעות ועלות">
            {activity.hours}
        </DetailRow>
      )}
      <DetailRow icon={<Info size={16} />} label="למה שווה">{activity.why}</DetailRow>
      <DetailRow icon={<MapPin size={16} />} label="מפה ומרחק">
        <a href={activity.link} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline inline-flex items-center gap-1">
          פתח ב-Google Maps <ExternalLink size={12} />
        </a>
        <span className="text-gray-500">{" · "}</span>{activity.drive}
      </DetailRow>
      {activity.notes && <DetailRow icon={<Umbrella size={16} />} label="טיפים">{activity.notes}</DetailRow>}
    </div>
  </Card>
);

const Timeline = ({ items }) => (
  <div className="relative pr-8">
    <div className="absolute left-auto right-3 top-2 bottom-0 w-0.5 bg-indigo-200 rounded-full" />
    <ul className="grid grid-cols-1 gap-3">
      {items.map((it, i) => (
        <li key={i} className="relative flex items-center">
          <div className="absolute top-1/2 -translate-y-1/2 -right-[1.65rem] w-3 h-3 bg-indigo-600 rounded-full ring-4 ring-white" />
          <div className="w-full flex items-center gap-4 bg-indigo-50/60 border border-indigo-100 rounded-xl px-4 py-3 text-indigo-900 transition-colors hover:bg-indigo-100/50">
             <span className="font-bold text-lg min-w-[4.5rem]">{it.time}</span>
             <span className="opacity-90">{it.label}</span>
          </div>
        </li>
      ))}
    </ul>
  </div>
);

// ===== App =====
export default function App() {
  const [checked, setChecked] = useState({});
  const toggle = (key) => setChecked((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div dir="rtl" className="min-h-screen bg-gradient-to-b from-indigo-100 via-sky-50 to-emerald-100">
      <header className="max-w-6xl mx-auto p-4 md:p-8">
        <div className="rounded-3xl p-6 md:p-10 bg-white/85 backdrop-blur-xl shadow-2xl border">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-3 text-indigo-900">רודוס – מסלול אינטראקטיבי (03–08/10/2025)</h1>
          <p className="text-gray-700 max-w-4xl text-base md:text-lg">
            תוכנית מותאמת למשפחה עם ילדה: לכל יום פתיח ברור, לוח זמנים, פירוט אטרקציות, טיפים וגיבוי ליום גשום. הוספנו \"עוד אופציות\" לכל יום – ידידותיות לפעוטה, כולל מחירים וטיפים.
          </p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4 md:p-8 space-y-12">
        {DAYS.map((day, i) => (
          <Section
            key={i}
            title={`${day.title} (${day.weekday} ${day.date})`}
            icon={day.weatherBadge ? <CloudRain className="w-6 h-6" /> : <Sun className="w-6 h-6" />}
            badge={day.weatherBadge}
          >
            <Card title="תכנית היום" subtitle={day.intro}>
              <div className="pt-4 pb-2">
                <Timeline items={day.schedule} />
              </div>
            </Card>
            <div className="grid md:grid-cols-2 gap-4 pt-2">
              {day.activities.map((act, j) => (
                <ActivityCard key={j} activity={act} />
              ))}
            </div>
          </Section>
        ))}

        <Section title="📦 רשימת ציוד" icon={<CheckCircle2 className="w-6 h-6" />}>
          <div className="grid md:grid-cols-3 gap-4">
            {PACKING.map((cat, i) => (
              <Card key={i} title={cat.category}>
                <ul className="space-y-1">
                  {cat.items.map((item, j) => (
                    <li key={j} className="p-1 rounded-md hover:bg-indigo-50 transition-colors">
                      <label className="flex items-center gap-3 text-sm cursor-pointer">
                        <input
                          type="checkbox"
                          checked={!!checked[item]}
                          onChange={() => toggle(item)}
                          className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
                        />
                        <span className="text-gray-800 transition-all" style={{ textDecoration: checked[item] ? 'line-through' : 'none', opacity: checked[item] ? 0.6 : 1 }}>{item}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </Section>
      </main>

      <footer className="max-w-6xl mx-auto p-8 text-center text-xs md:text-sm text-gray-600">
          נבנה במיוחד עבור Lior • עיצוב נקי ורספונסיבי מבוסס Tailwind CSS
      </footer>
    </div>
  );
}
