import React, { useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import { Check, AlertCircle } from "lucide-react";
import { CTAGroup } from "@/components/shared/CTAButtons";
import { trackPageView } from "@/lib/analytics";
import PackagePageLayout from "@/components/packages/PackagePageLayout";

const GALLERY = [
    "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80",
    "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80",
    "https://images.unsplash.com/photo-1543083477-4f785aeafaa9?w=800&q=80",
    "https://images.unsplash.com/photo-1541516460-7ad89f4388a8?w=800&q=80",
];

const PRICING = [
    { game: "משחק אחד – 20 דקות", price: "65 ₪" },
    { game: "שני משחקים – 15 + 20 דקות", price: "100 ₪" },
    { game: "שלושה משחקים – 15 + 15 + 20 דקות", price: "135 ₪" },
];

export default function Bachelor() {
    const { openLeaveDetails } = useOutletContext();
    useEffect(() => { trackPageView("package_bachelor"); }, []);

    return (
        <PackagePageLayout
            emoji="🎉"
            title="מסיבות רווקים / רווקות"
            subtitle="לפני החתונה – עושים משהו שאתם באמת תיהנו ממנו."
            gallery={GALLERY}
            onLeaveDetails={openLeaveDetails}
        >
            <div className="space-y-10">
                <div className="p-7 rounded-2xl bg-surface-2 border border-white/8">
                    <p className="text-white/70 leading-relaxed">
                        לייזר טאג הוא חוויה דינמית, תחרותית ומלאת אנרגיה, שמוציאה את כולם מהשגרה ומכניסה אקשן לערב.
                    </p>
                    <div className="mt-4 p-3 rounded-lg bg-brand-orange/8 border border-brand-orange/20">
                        <p className="text-brand-orange text-sm font-semibold">🍹 צ'ייסר און דה האוס</p>
                    </div>
                    <p className="text-white/45 text-sm mt-3 italic">
                        אם אתם מחפשים חוויה שקטה ורגועה – כנראה שזה לא המקום 😉<br />
                        אבל אם בא לכם אקשן אמיתי – הגעתם בול.
                    </p>
                </div>

                <div>
                    <h3 className="text-xl font-black text-white mb-5">🔫 למה מסיבת רווקים בלייזר טאג?</h3>
                    <div className="space-y-3">
                        {[
                            "אקשן אמיתי ואדרנלין גבוה",
                            "תחרות קבוצתית עם הרבה צחוקים",
                            "חוויה שוברת שגרה",
                            "ללא כאב, ללא לכלוך – רק כיף",
                        ].map(i => (
                            <div key={i} className="flex items-start gap-3">
                                <Check className="w-4 h-4 text-[#84cc16] mt-0.5 shrink-0" />
                                <span className="text-white/70 text-sm">{i}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* How it works */}
                <div>
                    <h3 className="text-xl font-black text-white mb-4">🧩 איך זה עובד?</h3>
                    <div className="space-y-3">
                        {["מקבלים תדריך", "מתחלקים לקבוצות", "נכנסים לזירה", "נלחמים עד שהחתן ינצח"].map((s, i) => (
                            <div key={s} className="flex items-center gap-3 p-3 rounded-xl bg-surface-2 border border-white/6">
                                <span className="w-6 h-6 rounded-full bg-brand-orange text-white text-xs font-black flex items-center justify-center shrink-0">{i + 1}</span>
                                <span className="text-white/70 text-sm">{s}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Pricing */}
                <div>
                    <h3 className="text-xl font-black text-white mb-5">💰 מחירון משחקים</h3>
                    <div className="space-y-3">
                        {PRICING.map(p => (
                            <div key={p.game} className="flex items-center justify-between p-4 rounded-xl bg-surface-2 border border-white/8">
                                <span className="text-white/70 text-sm">{p.game}</span>
                                <span className="text-[#84cc16] font-black text-lg">{p.price} למשתתף</span>
                            </div>
                        ))}
                    </div>
                    <p className="text-white/50 text-sm mt-3">💡 מומלץ לבחור לפחות שני משחקים לחוויה מלאה.</p>
                </div>

                {/* Details */}
                <div className="p-6 rounded-2xl bg-brand-orange/5 border border-brand-orange/20">
                    <h3 className="text-lg font-black text-white mb-4">👥 חשוב לדעת</h3>
                    <div className="space-y-2 text-sm text-white/65">
                        <p>ניתן להזמין משחק מ-4 משתתפים ומעלה</p>
                        <p>זירה פרטית ניתן לסגור רק מ-10 משתתפים ומעלה</p>
                        <p>קבוצות מתחת ל-10 עשויות להשתלב עם שחקנים נוספים</p>
                        <div className="flex items-start gap-2 mt-3">
                            <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                            <p>ביטול פחות מ-48 שעות – דמי ביטול 300 ₪</p>
                        </div>
                    </div>
                </div>

                <div className="p-8 rounded-2xl bg-gradient-to-l from-brand-orange/10 to-transparent border border-brand-orange/20 text-center">
                    <p className="text-white font-bold text-lg mb-2">📞 אז איך מזמינים?</p>
                    <p className="text-white/55 text-sm mb-6">התיאום הסופי והזמינות נקבעים בשיחה טלפונית</p>
                    <CTAGroup onLeaveDetails={openLeaveDetails} />
                </div>
            </div>
        </PackagePageLayout>
    );
}