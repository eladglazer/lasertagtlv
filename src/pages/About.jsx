import React, { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Users, Crosshair, Trophy, Shield, Shirt, Clock, Baby, AlertTriangle, Lightbulb, ChevronDown } from "lucide-react";
import { CTAGroup, CallButton } from "@/components/shared/CTAButtons";
import { trackPageView } from "@/lib/analytics";

const STEPS = [
    { icon: Phone, num: 1, title: "מתקשרים ומשריינים", desc: "שיחה קצרה עם הצוות ואנחנו שומרים זמן ומתאימים לכם את המשחק." },
    { icon: Users, num: 2, title: "מגיעים בזמן", desc: "קבלת פנים, חלוקה לצוותים, ברפינג מהיר — ואפשר להתחיל." },
    { icon: Crosshair, num: 3, title: "למשחק", desc: "מכוונים, צוברים נקודות ומנצחים." },
    { icon: Trophy, num: 4, title: "לסיום", desc: "יוצאים מהזירה, מביטים בתוצאות ומנגבים זיעה." },
];

const INFO_CARDS = [
    { icon: Shield, title: "בטיחות", desc: "טכנולוגיית הלייזר טאג אינה מסוכנת כלל, לא לעיניים ולא לגוף, ומאושרת בכל התקנים האירופיים." },
    { icon: Shirt, title: "מה ללבוש", desc: "מומלץ להגיע עם נעליים נוחות רצוי סגורות וחולצה להחלפה. המשחק ספורטיבי ומלא אנרגיה." },
    { icon: Clock, title: "משך האירוע", desc: "רוב האירועים נמשכים בין שעה לשעתיים וחצי תלוי באופי האירוע וכמות המשחקים/שחקנים (כולל התארגנות והפסקות)." },
    { icon: Baby, title: "גיל", desc: "המשחק מתאים מגיל 6 ומעלה עד 120 כי כולם צריכים ליהנות." },
    { icon: Users, title: "כמות שחקנים", desc: "ניתן לסגור משחק מ-4 משתתפים ומעלה.\nזירה פרטית מ-10 משתתפים ומעלה או התחייבות ל-10.\nהמקום מכיל גם כמות גדולה של אנשים." },
    { icon: AlertTriangle, title: "נגישות", desc: "המקום נגיש ומותאם לכיסאות גלגלים כולל הזירה." },
];

const FAQ = [
    {
        q: "האם כואב?",
        a: "בכלל לא! לייזר טאג הוא משחק ידידותי. טכנולוגיית הלייזר טאג בטיחותית בעלת תקן אירופאי מחמיר למען בטיחות המשתתפים הקטנים והגדולים גם יחד.",
    },
    {
        q: "מינימום גיל ומספר שחקנים?",
        a: "המשחק והביטוח במתחם שלנו הוא מגיל 6 ומעלה.\n\nכמות השחקנים לסגירת משחק היא מ-4 משתתפים ומעלה.\n\nזירה פרטית ניתן לסגור רק מ-10 משתתפים ומעלה — אחרת באפשרותינו לערבב אתכם עם קבוצות נוספות.",
    },
    {
        q: "מתי אפשר להתקשר אליכם?",
        a: "מענה טלפוני בימים א׳–ה׳: 10:00–20:00\nימי שישי–שבת: מענה בנוגע למשחקים של אותו סוף שבוע בלבד.",
    },
    {
        q: "כמה זמן נמשך המשחק?",
        a: "סיבוב משחק אחד נמשך כ־20 דקות.\nהשהות הכוללת במתחם היא כ־30 דקות, כולל תדרוך והכנה.\n\nלחוויה מלאה ומעמיקה יותר, מומלץ לקחת שני סיבובי משחק – כ־35 דקות של משחק נטו, עם יותר אקשן, אסטרטגיה וכיף. השהות הכוללת במתחם היא כשעה כולל תדרוך והפסקות בין המשחקים.\n\nניתן לסגור גם 3 משחקים אבל זה לאמיצים מבניכם.",
    },
];

function FAQItem({ q, a }) {
    const [open, setOpen] = useState(false);
    return (
        <div className="border border-white/8 rounded-xl overflow-hidden">
            <button
                onClick={() => setOpen(o => !o)}
                className="w-full flex items-center justify-between gap-4 p-5 text-right hover:bg-white/3 transition-colors"
                aria-expanded={open}
            >
                <span className="text-white font-semibold text-sm">{q}</span>
                <ChevronDown className={`w-4 h-4 text-white/40 shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                    >
                        <p className="px-5 pb-5 text-white/60 text-sm leading-relaxed whitespace-pre-line">{a}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default function About() {
    const { openLeaveDetails } = useOutletContext();
    useEffect(() => { trackPageView("about"); }, []);

    return (
        <div className="pt-20">
            {/* Hero */}
            <section className="relative py-20 bg-surface border-b border-white/8 overflow-hidden">
                <div className="absolute inset-0 arena-grid opacity-40" aria-hidden="true" />
                <div className="relative max-w-4xl mx-auto px-6 text-center">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <h1 className="text-4xl sm:text-6xl font-black text-white mb-4">
                            לייזר טאג <span className="text-brand-orange">TLV</span> the beautiful
                        </h1>
                        <p className="text-white/55 text-xl max-w-2xl mx-auto">
                            חווית משחקי לייזר טאג ברמה שלא הכרתם
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Who we are */}
            <section className="py-20 bg-[#0a0a14]">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                            <p className="text-brand-orange text-sm font-bold uppercase tracking-widest mb-3">מי אנחנו</p>
                            <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">המתחם הכי מקצועי לייזר טאג בישראל</h2>
                            <div className="text-white/65 leading-relaxed space-y-4 text-base">
                                <p>בא לכם על משחק לייזר טאג מטריף עם המון אסטרטגיה?</p>
                                <p>לייזר טאג TLV הוא המקום בשבילכם! אצלינו במתחם תקבלו סוגי משחקים שונים הכוללים נשק ואפוד חלליתיים ומשוכללים, ועוד אלמנטים נוספים כמו מטרות, בסיסים, ורימונים המשדרגים את חווית המשחק ומייצרים אסטרטגיה ואדרנלין משוגע בגוף.</p>
                                <p>אנחנו מציעים סוגים שונים של משחקי לייזר מטריפי חושים כגון – "תפוס את הדגל", "ארנב", "זומבים", "דומיניישן" ועוד רבים אחרים! ברגע שתגיעו למתחם שלנו נעזור לכם לבחור משחק שיתאים לגילכם, לאופי הקבוצה ולחשק שלכם.</p>
                                <p>יש הכל מהכל ושחקנים בכל הגילאים נהנים ומשתוללים, מפעילים חשיבה אסטרטגית ומסתתרים… ויוצאים עם חוויה מטריפת חושים שקשה להשתחרר ממנה למשך שעות אחרי המשחק.</p>
                                <p>מתחם הלייזר טאג שלנו הוא ייחודי, חדשני, מתקדם ופורץ גבולות.</p>
                                <p className="text-white font-semibold">אז אם אתם מחפשים חוויה ברמה שלא הכרתם – מהרו והזמינו משחק!</p>
                            </div>
                            <div className="mt-6">
                                <CTAGroup onLeaveDetails={openLeaveDetails} />
                            </div>
                        </motion.div>

                        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                            {/* YouTube / video embed */}
                            <div className="rounded-2xl overflow-hidden bg-surface-2 border border-white/8 aspect-video flex flex-col items-center justify-center gap-3 relative">
                                {/* Fallback always visible; replace with actual YouTube iframe */}
                                <img
                                    src="https://media.base44.com/images/public/69c4d27932cb799d80da0da0/506c657d3_generated_57e05b0a.png"
                                    alt="מתחם לייזר טאג"
                                    className="absolute inset-0 w-full h-full object-cover opacity-40"
                                />
                                <div className="relative z-10 text-center">
                                    <div className="w-16 h-16 rounded-full bg-brand-orange/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-3 border border-brand-orange/30">
                                        <div className="w-0 h-0 border-t-[10px] border-b-[10px] border-l-[18px] border-t-transparent border-b-transparent border-l-brand-orange mr-[-4px]" aria-hidden="true" />
                                    </div>
                                    <p className="text-white/70 text-sm font-semibold">סרטון סיור במתחם</p>
                                    <p className="text-white/35 text-xs mt-1">להוסיף קישור YouTube</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* First-time callout */}
            <section className="py-6 px-6">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                        className="p-7 rounded-2xl bg-gradient-to-l from-brand-cyan/8 to-brand-orange/5 border border-brand-cyan/20"
                        role="note"
                    >
                        <div className="flex items-start gap-4">
                            <Lightbulb className="w-6 h-6 text-brand-cyan shrink-0 mt-1" aria-hidden="true" />
                            <div>
                                <p className="text-white font-bold text-lg mb-2">🎯 פעם ראשונה? אל תדאגו!</p>
                                <p className="text-white/65 leading-relaxed">
                                    אין צורך בשום ניסיון קודם. הצוות שלנו מסביר הכל בתחילת כל משחק,
                                    מחלק לקבוצות מאוזנות, ומתאים את עוצמת המשחק לגיל ולקבוצה.
                                    ילדים, מבוגרים ושחקנים ראשונים — כולם נכנסים בקלות ויוצאים עם חשק לעוד!
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Process steps */}
            <section className="py-20 bg-[#0a0a14]" aria-labelledby="about-steps">
                <div className="max-w-5xl mx-auto px-6">
                    <div className="text-center mb-14">
                        <h2 id="about-steps" className="text-3xl sm:text-4xl font-black text-white">תהליך המשחק</h2>
                    </div>
                    <div className="space-y-5">
                        {STEPS.map((step, i) => (
                            <motion.div
                                key={step.num}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08 }}
                                className="flex items-start gap-5 p-6 rounded-2xl bg-surface-2 border border-white/6"
                            >
                                <div className="shrink-0 w-12 h-12 rounded-full bg-brand-orange/10 border-2 border-brand-orange/30 flex items-center justify-center">
                                    <step.icon className="w-5 h-5 text-brand-orange" aria-hidden="true" />
                                </div>
                                <div>
                                    <span className="text-brand-orange text-xs font-bold block mb-1">שלב {step.num}</span>
                                    <h3 className="text-white font-bold text-lg mb-1">{step.title}</h3>
                                    <p className="text-white/55 text-sm leading-relaxed">{step.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Info grid */}
            <section className="py-20 bg-surface border-t border-white/8" aria-labelledby="about-info">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 id="about-info" className="text-3xl sm:text-4xl font-black text-white">כל מה שצריך לדעת</h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
                        {INFO_CARDS.map((card, i) => (
                            <motion.div
                                key={card.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.07 }}
                                className="p-6 rounded-2xl bg-surface-2 border border-white/6"
                            >
                                <card.icon className="w-5 h-5 text-brand-orange mb-3" aria-hidden="true" />
                                <h3 className="text-white font-bold text-base mb-2">{card.title}</h3>
                                <p className="text-white/50 text-sm leading-relaxed whitespace-pre-line">{card.desc}</p>
                            </motion.div>
                        ))}
                    </div>

                    {/* CTA */}
                    <div className="text-center mb-20">
                        <h3 className="text-2xl font-black text-white mb-2">מוכנים להתחיל?</h3>
                        <p className="text-white/50 mb-6">התקשרו ונקבע מועד לפעילות</p>
                        <CTAGroup onLeaveDetails={openLeaveDetails} />
                    </div>

                    {/* FAQ */}
                    <div className="max-w-3xl mx-auto">
                        <div className="text-center mb-10">
                            <h2 className="text-3xl font-black text-white">שאלות נפוצות</h2>
                        </div>
                        <div className="space-y-3">
                            {FAQ.map(item => (
                                <FAQItem key={item.q} q={item.q} a={item.a} />
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}