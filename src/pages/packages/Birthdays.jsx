import React, { useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, Phone, AlertCircle } from "lucide-react";
import { CTAGroup } from "@/components/shared/CTAButtons";
import { PHONE_HREF, PHONE_NUMBER } from "@/lib/constants";
import { trackPageView, trackCTA } from "@/lib/analytics";
import PackagePageLayout from "@/components/packages/PackagePageLayout";

const GALLERY = [
    "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80",
    "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&q=80",
    "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&q=80",
    "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80",
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80",
];

const PRICING = [
    { range: "עד 10 משתתפים", price: "1,500 ₪" },
    { range: "11–15 משתתפים", price: "2,000 ₪" },
    { range: "16–20 משתתפים", price: "2,600 ₪" },
    { range: "21–28 משתתפים", price: "3,500 ₪" },
    { range: "29–35 משתתפים", price: "4,200 ₪" },
    { range: "36–42 משתתפים", price: "4,600 ₪" },
    { range: "43–50 משתתפים", price: "5,200 ₪" },
    { range: "51+ משתתפים", price: "6,000 ₪" },
];

const INCLUDED = [
    "חדר אירועים מקושט",
    "חטיפים ועמדת מיץ חופשי",
    "שני משולשי פיצה לכל ילד",
    "תמונת מגנט משותפת לכל ילד",
    "הזמנה ממותגת לשליחה לחברים",
    "צוות מקצועי שילווה אתכם לאורך האירוע",
];

export default function Birthdays() {
    const { openLeaveDetails } = useOutletContext();
    useEffect(() => { trackPageView("package_birthdays"); }, []);

    return (
        <PackagePageLayout
            emoji="🎉"
            title="יום הולדת בלייזר טאג TLV"
            subtitle="מחפשים דרך מקורית, מלאת אקשן ואדרנלין לחגוג יום הולדת?"
            gallery={GALLERY}
            onLeaveDetails={openLeaveDetails}
        >
            <div className="space-y-10">
                {/* Intro */}
                <div className="p-7 rounded-2xl bg-surface-2 border border-white/8">
                    <p className="text-white/70 leading-relaxed mb-4">
                        אירוע לייזר טאג הוא חוויה סוחפת, מגבשת וכיפית במיוחד – כזו שהילדים לא מפסיקים לדבר עליה גם אחרי שהחגיגה נגמרת.
                    </p>
                    <p className="text-white/70 leading-relaxed">
                        זה הרבה יותר ממשחק: תחרות, אסטרטגיה, אנרגיה וצחוקים – באירוע שמרגיש כמו עולם אחר.
                    </p>
                </div>

                {/* Why */}
                <div>
                    <h3 className="text-xl font-black text-white mb-5">🎯 למה יום הולדת לייזר טאג?</h3>
                    <div className="space-y-3">
                        {["חוויה פעילה ומלאת אדרנלין", "משחקים קבוצתיים שמגבשים את כל החברים", "אירוע מאורגן ומודרך מההתחלה ועד הסוף"].map(i => (
                            <div key={i} className="flex items-start gap-3">
                                <Check className="w-4 h-4 text-[#84cc16] mt-0.5 shrink-0" aria-hidden="true" />
                                <span className="text-white/70 text-sm">{i}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Included */}
                <div>
                    <h3 className="text-xl font-black text-white mb-2">🎁 מה כוללת חבילת יום ההולדת?</h3>
                    <p className="text-white/50 text-sm mb-5">חבילת VIP הכל כלול, כדי שאתם תוכלו פשוט ליהנות:</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {INCLUDED.map(i => (
                            <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-surface-3 border border-white/6">
                                <Check className="w-4 h-4 text-[#84cc16] mt-0.5 shrink-0" aria-hidden="true" />
                                <span className="text-white/75 text-sm">{i}</span>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 space-y-2">
                        <p className="text-white/50 text-sm">מגש נוסף כרוך בעלות נוספת</p>
                        <p className="text-white/50 text-sm">תוספת ברד חופשי – 200 ₪</p>
                        <p className="text-[#84cc16] text-sm font-semibold">💡 כל מה שאתם צריכים להביא זה עוגה ונרות</p>
                        <p className="text-white/40 text-xs flex items-start gap-1.5">
                            <AlertCircle className="w-3.5 h-3.5 mt-0.5 shrink-0 text-red-400" aria-hidden="true" />
                            חל איסור להביא קונפטי וזיקוקים!
                        </p>
                    </div>
                </div>

                {/* Important details */}
                <div className="p-6 rounded-2xl bg-brand-orange/5 border border-brand-orange/20">
                    <h3 className="text-lg font-black text-white mb-4">👥 פרטים חשובים</h3>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                        {[
                            { k: "מינימום", v: "10 משתתפים" },
                            { k: "גיל", v: "7 ומעלה" },
                            { k: "משך", v: "שעתיים – שעתיים וחצי" },
                            { k: "ליווי", v: "צוות מקצועי + בטיחות" },
                        ].map(d => (
                            <div key={d.k}>
                                <p className="text-white/40 text-xs mb-0.5">{d.k}</p>
                                <p className="text-white font-semibold">{d.v}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-white/50 text-xs mt-3">אנחנו מנהלים את כל האירוע – ההורים יכולים להירגע</p>
                </div>

                {/* Pricing */}
                <div>
                    <h3 className="text-xl font-black text-white mb-5">💰 מחירים</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {PRICING.map(p => (
                            <div key={p.range} className="p-4 rounded-xl bg-surface-2 border border-white/8 text-center">
                                <p className="text-white/50 text-xs mb-1">{p.range}</p>
                                <p className="text-[#84cc16] font-black text-lg">{p.price}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-white/30 text-xs mt-3">המחירים אינם כוללים מע"מ</p>
                </div>

                {/* Bottom CTA */}
                <div className="p-8 rounded-2xl bg-gradient-to-l from-brand-orange/10 to-transparent border border-brand-orange/20 text-center">
                    <p className="text-white font-bold text-lg mb-1">📞 האקשן מחכה, החוויה מוכנה</p>
                    <p className="text-white/55 text-sm mb-2">התיאום הסופי והזמינות נקבעים בשיחה טלפונית</p>
                    <p className="text-white/55 text-sm mb-6">כל מה שנשאר זה להתקשר ולקבוע תאריך.</p>
                    <CTAGroup onLeaveDetails={openLeaveDetails} />
                </div>
            </div>
        </PackagePageLayout>
    );
}