import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Star, Quote, ChevronRight, ChevronLeft } from "lucide-react";

const REVIEWS = [
    { name: "דנה כהן", role: "יום הולדת לבן 12", text: "הילדים פשוט לא רצו לעזוב! הצוות היה מדהים, סידר הכל, הסביר את הכללים ואפילו צילם תמונות. יום הולדת הכי מוצלח שעשינו.", stars: 5, avatar: "ד" },
    { name: "רועי לוי", role: "גיבוש חברת הייטק", text: "ארגנו פה גיבוש ל-40 עובדים וכולם יצאו עם חיוך. המתחם גדול, הציוד עובד מושלם, והצוות ידע בדיוק איך לארגן אותנו לקבוצות.", stars: 5, avatar: "ר" },
    { name: "מיכל גרינברג", role: "מסיבת רווקות", text: "שיחקנו שעתיים ואחר כך ישבנו בחדר הפרטי. אחת מהחוויות הכי כיפיות שהיו לנו. ממליצה בחום!", stars: 5, avatar: "מ" },
    { name: "יוסי ביטון", role: "משפחה עם ילדים", text: "גם הגדולים נהנו, גם הקטנים. הסתדרנו בלי שום בעיה, המקום נקי ומסודר. נחזור בוודאי!", stars: 5, avatar: "י" },
    { name: "שרה אברהמי", role: "טיול שנתי כיתה ח׳", text: "הבאנו כיתה שלמה ויצא פצצה. הצוות ידע לעבוד עם קבוצה גדולה של מתבגרים — דבר לא קל. כל הכבוד!", stars: 5, avatar: "ש" },
    { name: "אבי נחמן", role: "יום הולדת 30", text: "רצינו משהו שונה ומיוחד לגיל 30 — וזה בדיוק מה שקיבלנו. מגניב, מהיר, מרגש. הצלחה מוחלטת.", stars: 5, avatar: "א" },
    { name: "נועה שפירא", role: "גיבוש בית ספר", text: "פעילות מדהימה לכיתה שלנו! ילדי ה-8א' היו בעננים. מומלץ בחום לכל כיתה.", stars: 5, avatar: "נ" },
    { name: "איתי ברק", role: "מסיבת רווקים", text: "הגעתי עם 15 חברים ויצאנו עם זיכרון לכל החיים. האקשן היה אמיתי, הצוות מקסים. חייבים לחזור!", stars: 5, avatar: "א" },
    { name: "תמר גולן", role: "יום הולדת לבת 10", text: "הבת שלי ביקשה לייזר טאג ולא ידעתי מה לצפות. יצאתי פה מרוצה מאוד — ארגון מושלם, ילדים מאושרים.", stars: 5, avatar: "ת" },
    { name: "גיא כהן", role: "פגישת חברים", text: "חמישה חברים שלא נפגשו שנה — ובאנו לכאן. שעתיים של ריצות, צחוקים ותחרות אמיתית. מושלם!", stars: 5, avatar: "ג" },
    { name: "רינת לוי", role: "גיבוש צוות טק", text: "אחת הפעילויות הכי טובות שעשינו כצוות. תחרות, שיתוף פעולה, ואנרגיה מטורפת.", stars: 5, avatar: "ר" },
    { name: "אורי מזרחי", role: "משפחה מורחבת", text: "הגענו 20 בני משפחה, גיל 8 עד 65. כולם נהנו! הצוות ידע בדיוק לנהל קבוצה גדולה ומעורבת.", stars: 5, avatar: "א" },
];

const CARDS_PER_PAGE = 3;

export default function TestimonialsSection() {
    const [page, setPage] = useState(0);
    const totalPages = Math.ceil(REVIEWS.length / CARDS_PER_PAGE);
    const visible = REVIEWS.slice(page * CARDS_PER_PAGE, page * CARDS_PER_PAGE + CARDS_PER_PAGE);

    return (
        <section className="py-24 bg-surface border-y border-white/6" aria-labelledby="testimonials-heading">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-14"
                >
                    <p className="text-brand-orange text-sm font-bold uppercase tracking-widest mb-3">
                        מה הלקוחות אומרים
                    </p>
                    <h2 id="testimonials-heading" className="text-4xl sm:text-5xl font-black text-white mb-4">
                        ביקורות אמיתיות
                    </h2>
                    <div className="flex items-center justify-center gap-1 mb-2" aria-label="דירוג 4.7 כוכבים">
                        {[1,2,3,4,5].map(s => (
                            <Star key={s} className={`w-5 h-5 ${s <= 4 ? 'fill-yellow-400 text-yellow-400' : 'fill-yellow-400/40 text-yellow-400/40'}`} aria-hidden="true" />
                        ))}
                    </div>
                    <p className="text-white/40 text-sm">4.7 מתוך 5 | 500+ ביקורות Google</p>
                </motion.div>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8 min-h-[280px]">
                    {visible.map((r, i) => (
                        <motion.div
                            key={r.name + page}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.07 }}
                            className="p-6 rounded-2xl bg-surface-2 border border-white/6 hover:border-white/12 transition-all flex flex-col"
                        >
                            <Quote className="w-5 h-5 text-brand-orange/40 mb-3 shrink-0" aria-hidden="true" />
                            <p className="text-white/70 text-sm leading-relaxed mb-5 flex-1">"{r.text}"</p>
                            <div className="flex items-center gap-3">
                                <div
                                    className="w-10 h-10 rounded-full bg-brand-orange/15 flex items-center justify-center text-brand-orange font-bold text-sm shrink-0"
                                    aria-hidden="true"
                                >
                                    {r.avatar}
                                </div>
                                <div>
                                    <p className="text-white font-semibold text-sm">{r.name}</p>
                                    <p className="text-white/40 text-xs">{r.role}</p>
                                </div>
                                <div className="flex gap-0.5 mr-auto" aria-label={`${r.stars} כוכבים`}>
                                    {[...Array(r.stars)].map((_, j) => (
                                        <Star key={j} className="w-3 h-3 fill-yellow-400 text-yellow-400" aria-hidden="true" />
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Pagination controls */}
                <div className="flex items-center justify-center gap-4">
                    <button
                        onClick={() => setPage(p => Math.max(0, p - 1))}
                        disabled={page === 0}
                        className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                        aria-label="ביקורות קודמות"
                    >
                        <ChevronRight className="w-4 h-4" />
                    </button>
                    <div className="flex gap-2">
                        {Array.from({ length: totalPages }).map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setPage(i)}
                                className={`w-2 h-2 rounded-full transition-all ${i === page ? 'bg-brand-orange w-5' : 'bg-white/25'}`}
                                aria-label={`עמוד ${i + 1}`}
                            />
                        ))}
                    </div>
                    <button
                        onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
                        disabled={page === totalPages - 1}
                        className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                        aria-label="ביקורות הבאות"
                    >
                        <ChevronLeft className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </section>
    );
}