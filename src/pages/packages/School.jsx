import React, { useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import { Check, AlertCircle, MapPin } from "lucide-react";
import { CTAGroup } from "@/components/shared/CTAButtons";
import { trackPageView } from "@/lib/analytics";
import PackagePageLayout from "@/components/packages/PackagePageLayout";

const GALLERY = [
    "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80",
    "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800&q=80",
    "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80",
    "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80",
];

export default function School() {
    const { openLeaveDetails } = useOutletContext();
    useEffect(() => { trackPageView("package_school"); }, []);

    return (
        <PackagePageLayout
            emoji="🏫"
            title="מסיבות כיתה / בתי ספר – לייזר טאג"
            subtitle="מחפשים פעילות מגבשת, אנרגטית ובלתי נשכחת לכל הכיתה?"
            gallery={GALLERY}
            onLeaveDetails={openLeaveDetails}
        >
            <div className="space-y-10">
                <div className="p-7 rounded-2xl bg-surface-2 border border-white/8">
                    <p className="text-white/70 leading-relaxed mb-4">
                        מסיבת כיתה בלייזר טאג היא הדרך המושלמת לחגוג סיום שנה, יום כיף או מסיבת כיתה – עם אקשן, צחוקים וחוויה שהילדים יזכרו עוד הרבה אחרי.
                    </p>
                    <p className="text-white/70 leading-relaxed">
                        זו חגיגה שמצליחה לשלב כיף, תנועה וגיבוש – במקום אחד.
                    </p>
                </div>

                <div>
                    <h3 className="text-xl font-black text-white mb-5">🎯 למה מסיבת כיתה בלייזר טאג?</h3>
                    <div className="space-y-3">
                        {[
                            "פעילות קבוצתית מגבשת לכל הכיתה",
                            "משחקים דינמיים עם הרבה אקשן ואדרנלין",
                            "אירוע מאורגן, מודרך ובטוח",
                            "מתאים לילדים ובני נוער",
                            "מושלם למסיבות אמצע וסיום שנה",
                        ].map(i => (
                            <div key={i} className="flex items-start gap-3">
                                <Check className="w-4 h-4 text-[#84cc16] mt-0.5 shrink-0" />
                                <span className="text-white/70 text-sm">{i}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Package */}
                <div>
                    <h3 className="text-xl font-black text-white mb-4">🎁 חבילת מסיבת כיתה – מה כלול?</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {[
                            { emoji: "🏁", item: "שני משחקי לייזר טאג – 20 דקות כל משחק" },
                            { emoji: "🍿", item: "פופקורן חופשי" },
                            { emoji: "🎤", item: "חדר עם עמדת קריוקי" },
                            { emoji: "🥤", item: "עמדת מיץ חופשית" },
                            { emoji: "🍕", item: "משולש פיצה לכל משתתף" },
                        ].map(i => (
                            <div key={i.item} className="flex items-start gap-3 p-4 rounded-xl bg-surface-3 border border-white/6">
                                <span className="text-lg shrink-0">{i.emoji}</span>
                                <span className="text-white/75 text-sm">{i.item}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Details */}
                <div className="p-6 rounded-2xl bg-brand-orange/5 border border-brand-orange/20">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        {[
                            { k: "משך", v: "שעתיים – שעתיים וחצי" },
                            { k: "מינימום", v: "15 משתתפים" },
                        ].map(d => (
                            <div key={d.k}>
                                <p className="text-white/40 text-xs mb-0.5">{d.k}</p>
                                <p className="text-white font-semibold">{d.v}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Pricing */}
                <div>
                    <h3 className="text-xl font-black text-white mb-4">💰 מחיר</h3>
                    <div className="p-5 rounded-xl bg-surface-2 border border-white/8 mb-3">
                        <p className="text-[#84cc16] font-black text-3xl mb-1">120 ₪ למשתתף</p>
                        <p className="text-white/50 text-xs">התשלום לפי כמות המשתתפים שהגיעו בפועל</p>
                    </div>
                    <div className="p-5 rounded-xl bg-surface-2 border border-[#84cc16]/20">
                        <p className="text-white font-bold mb-1">🔥 שדרוג מומלץ – 130 ₪ למשתתף</p>
                        <p className="text-white/60 text-sm">שני משולשי פיצה לכל משתתף + ברד חופשי</p>
                    </div>
                    <p className="text-white/30 text-xs mt-3">המחירים אינם כוללים מע"מ</p>
                </div>

                {/* Cancelation */}
                <div className="p-5 rounded-xl bg-surface-2 border border-white/8">
                    <div className="flex items-start gap-3">
                        <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                        <div className="text-sm text-white/60">
                            <p className="font-semibold text-white mb-1">מדיניות ביטולים</p>
                            <p>ביטול או שינוי פחות מ-48 שעות ממועד האירוע – דמי ביטול 500 ₪</p>
                        </div>
                    </div>
                </div>

                {/* Location */}
                <div className="p-5 rounded-xl bg-surface-2 border border-white/8">
                    <div className="flex items-start gap-3">
                        <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                        <div className="text-sm text-white/60">
                            <p className="font-semibold text-white mb-1">מיקום</p>
                            <p>יוסף בוקסנבאום 1, תל אביב</p>
                            <p>קומה מינוס 1, בניין קדמת איילון</p>
                            <p className="mt-1">🚗 חניה ברחוב או בחניונים סמוכים</p>
                        </div>
                    </div>
                </div>

                <div className="p-8 rounded-2xl bg-gradient-to-l from-brand-orange/10 to-transparent border border-brand-orange/20 text-center">
                    <p className="text-white font-bold text-lg mb-2">🚀 בואו לחוויית אקשן וכיף בלתי נשכחת!</p>
                    <p className="text-white/55 text-sm mb-6">התיאום הסופי והזמינות נקבעים בשיחה טלפונית</p>
                    <CTAGroup onLeaveDetails={openLeaveDetails} />
                </div>
            </div>
        </PackagePageLayout>
    );
}