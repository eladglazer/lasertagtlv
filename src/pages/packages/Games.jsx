import React, { useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import { Check, AlertCircle } from "lucide-react";
import { CTAGroup } from "@/components/shared/CTAButtons";
import { trackPageView } from "@/lib/analytics";
import PackagePageLayout from "@/components/packages/PackagePageLayout";

const GALLERY = [
    "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80",
    "https://images.unsplash.com/photo-1511882150382-421056c89033?w=800&q=80",
    "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=800&q=80",
    "https://media.base44.com/images/public/69c4d27932cb799d80da0da0/506c657d3_generated_57e05b0a.png",
];

const PRICING = [
    { game: "משחק אחד (20 דק')", price: "65 ₪" },
    { game: "שני משחקים (15+20 דק')", price: "100 ₪" },
    { game: "שלושה משחקים (15+15+20 דק')", price: "135 ₪" },
];

export default function Games() {
    const { openLeaveDetails } = useOutletContext();
    useEffect(() => { trackPageView("package_games"); }, []);

    return (
        <PackagePageLayout
            emoji="👨‍👩‍👧‍👦"
            title="פעילות למשפחה וחברים"
            subtitle="מחפשים פעילות משותפת, מלאה באנרגיה ואקשן, שמתאימה גם לילדים וגם למבוגרים?"
            gallery={GALLERY}
            onLeaveDetails={openLeaveDetails}
        >
            <div className="space-y-10">
                <div className="p-7 rounded-2xl bg-surface-2 border border-white/8">
                    <p className="text-white/70 leading-relaxed mb-3">
                        לייזר טאג הוא חוויה דינמית, מגבשת ומלאת אדרנלין – כזו שכולם נכנסים אליה יחד ויוצאים עם חיוך.
                    </p>
                    <p className="text-white/70 leading-relaxed">
                        פעילות מושלמת למפגש משפחתי, בילוי עם חברים או חגיגה קטנה שרוצים להפוך למשהו מיוחד.
                    </p>
                </div>

                <div>
                    <h3 className="text-xl font-black text-white mb-5">🎯 למה לבחור בלייזר טאג?</h3>
                    <div className="space-y-3">
                        {[
                            "פעילות משותפת לילדים (מגיל 6) ולמבוגרים",
                            "משחקים קבוצתיים עם תחרות, צחוקים ואנרגיה",
                            "חוויה בטוחה, ללא מגע וללא כאב",
                            "מותאמת לקבוצות מעורבות ולרמות שונות",
                        ].map(i => (
                            <div key={i} className="flex items-start gap-3">
                                <Check className="w-4 h-4 text-[#84cc16] mt-0.5 shrink-0" />
                                <span className="text-white/70 text-sm">{i}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Game duration */}
                <div>
                    <h3 className="text-xl font-black text-white mb-4">⏱ משך המשחקים</h3>
                    <div className="space-y-2 text-sm text-white/65">
                        <p>משחק אחד: 20 דקות</p>
                        <p>שני משחקים: 15 + 20 דקות</p>
                        <p>שלושה משחקים: 15 + 15 + 20 דקות</p>
                    </div>
                    <p className="text-white/40 text-xs mt-3">לשהות במתחם יש לקחת בחשבון זמן נוסף לתדרוך, החלפת משחקים והפסקות קצרות.</p>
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
                    <div className="mt-4 p-4 rounded-xl bg-surface-2 border border-white/6">
                        <p className="text-white/60 text-sm font-semibold mb-2">🎖 הנחות</p>
                        <p className="text-white/50 text-sm">חיילים – 10% הנחה</p>
                        <p className="text-white/50 text-sm">סטודנטים – 10% הנחה</p>
                    </div>
                </div>

                {/* Important */}
                <div className="p-6 rounded-2xl bg-brand-orange/5 border border-brand-orange/20">
                    <h3 className="text-lg font-black text-white mb-4">👥 חשוב לדעת</h3>
                    <div className="space-y-2 text-sm text-white/65">
                        <p>סגירת זירה פרטית מחייבת 10 משתתפים ומעלה או התחייבות ל-10</p>
                        <p>מתחת ל-10 משתתפים – ייתכן חיבור לקבוצות נוספות</p>
                        <div className="flex items-start gap-2 mt-3">
                            <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                            <p>ביטול פחות מ-48 שעות מראש – דמי ביטול 300 ₪</p>
                        </div>
                    </div>
                </div>

                <div className="p-8 rounded-2xl bg-gradient-to-l from-brand-orange/10 to-transparent border border-brand-orange/20 text-center">
                    <p className="text-white font-bold text-lg mb-2">📞 מוכנים לשחק?</p>
                    <p className="text-white/55 text-sm mb-6">התיאום הסופי והזמינות נקבעים בשיחה טלפונית</p>
                    <CTAGroup onLeaveDetails={openLeaveDetails} />
                </div>
            </div>
        </PackagePageLayout>
    );
}