import React, { useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import { Check } from "lucide-react";
import { CTAGroup } from "@/components/shared/CTAButtons";
import { trackPageView } from "@/lib/analytics";
import PackagePageLayout from "@/components/packages/PackagePageLayout";

const GALLERY = [
    "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80",
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
    "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80",
    "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=800&q=80",
    "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80",
];

const LOGOS = ["Waze", "Wix"];

export default function TeamBuilding() {
    const { openLeaveDetails } = useOutletContext();
    useEffect(() => { trackPageView("package_team_building"); }, []);

    return (
        <PackagePageLayout
            emoji="🏢"
            title="אירועי חברה וימי גיבוש בלייזר טאג"
            subtitle="מחפשים פעילות ייחודית, מגבשת ושוברת שגרה לצוות שלכם?"
            gallery={GALLERY}
            onLeaveDetails={openLeaveDetails}
        >
            <div className="space-y-10">
                <div className="p-7 rounded-2xl bg-surface-2 border border-white/8">
                    <p className="text-white/70 leading-relaxed mb-4">
                        לייזר טאג הוא שילוב מושלם של אקשן, כיף ושיתוף פעולה – חוויה שמוציאה אנשים מהמשרד ומכניסה אנרגיה חדשה לצוות.
                    </p>
                    <p className="text-white/70 leading-relaxed">
                        זו לא עוד פעילות – זו חוויה שמניעה אנשים לפעול יחד.
                    </p>
                    <div className="mt-4 p-3 rounded-lg bg-[#84cc16]/8 border border-[#84cc16]/20">
                        <p className="text-[#84cc16] text-sm font-semibold">ניסיון באירועי צוות, ימי גיבוש וקבוצות גדולות</p>
                    </div>
                </div>

                <div>
                    <h3 className="text-xl font-black text-white mb-5">🎯 למה לייזר טאג מתאים לצוותים?</h3>
                    <div className="space-y-3">
                        {[
                            "פעילות דינמית ומלאת אדרנלין",
                            "מחזקת עבודת צוות ושיתוף פעולה",
                            "מעודדת חשיבה אסטרטגית וקבלת החלטות",
                            "שוברת מחסומים ומחברת בין אנשים",
                            "מתאימה לקבוצות קטנות וגדולות",
                        ].map(i => (
                            <div key={i} className="flex items-start gap-3">
                                <Check className="w-4 h-4 text-[#84cc16] mt-0.5 shrink-0" />
                                <span className="text-white/70 text-sm">{i}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Details */}
                <div className="p-6 rounded-2xl bg-brand-orange/5 border border-brand-orange/20">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        {[
                            { k: "כמות שחקנים", v: "5 עד 100+" },
                            { k: "משך", v: "2–3 שעות" },
                        ].map(d => (
                            <div key={d.k}>
                                <p className="text-white/40 text-xs mb-0.5">{d.k}</p>
                                <p className="text-white font-semibold">{d.v}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="text-xl font-black text-white mb-4">🧩 שדרוגים אפשריים</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {[
                            { emoji: "🎤", title: "קריוקי", desc: "לשחרור אנרגיות וצחוקים אחרי המשחק" },
                            { emoji: "🍹", title: "סדנת קוקטיילים", desc: "חוויה חברתית קלילה ומהנה" },
                            { emoji: "🍽", title: "אוכל", desc: "אפשרויות שונות להזמנה דרכנו" },
                        ].map(a => (
                            <div key={a.title} className="p-4 rounded-xl bg-surface-2 border border-white/6 text-center">
                                <div className="text-2xl mb-2">{a.emoji}</div>
                                <p className="text-white font-bold text-sm mb-1">{a.title}</p>
                                <p className="text-white/50 text-xs">{a.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Trusted logos */}
                <div className="p-6 rounded-2xl bg-surface-2 border border-white/8 text-center">
                    <p className="text-white/50 text-sm font-semibold mb-4">חברות מובילות שכבר בחרו בנו</p>
                    <div className="flex items-center justify-center gap-8">
                        {LOGOS.map(l => (
                            <span key={l} className="text-white/25 font-bold text-lg grayscale">{l}</span>
                        ))}
                    </div>
                </div>

                <div className="p-8 rounded-2xl bg-gradient-to-l from-brand-orange/10 to-transparent border border-brand-orange/20 text-center">
                    <p className="text-white font-bold text-lg mb-2">📞 מוכנים לגיבוש הבא?</p>
                    <p className="text-white/55 text-sm mb-2">התיאום הסופי והזמינות נקבעים בשיחה טלפונית</p>
                    <p className="text-white/40 text-xs mb-6">המחירים אינם כוללים מע"מ</p>
                    <CTAGroup onLeaveDetails={openLeaveDetails} />
                </div>
            </div>
        </PackagePageLayout>
    );
}