import React from "react";
import { motion } from "framer-motion";
import { MapPin, Car, Shield, Star, Zap, Users } from "lucide-react";

const REASONS = [
    {
        icon: MapPin,
        title: "מיקום מרכזי",
        desc: "קרוב לעזריאלי ולתחנת השלום, גישה נוחה, אפשרויות חנייה בשפע.",
        gradient: "from-brand-orange/20 to-brand-orange/5",
        border: "border-brand-orange/20",
        iconBg: "bg-brand-orange/15",
        iconColor: "text-brand-orange",
        num: "01",
    },
    {
        icon: Car,
        title: "חניה בשפע",
        desc: "חניון תת קרקעי צמוד עם תשלום מוזל — מגיעים בלי סטרס.",
        gradient: "from-[#84cc16]/15 to-[#84cc16]/3",
        border: "border-[#84cc16]/15",
        iconBg: "bg-[#84cc16]/15",
        iconColor: "text-[#84cc16]",
        num: "02",
    },
    {
        icon: Shield,
        title: "בטוח ומוגן",
        desc: "מרחב מוגן קומה 1-, תדריך בטיחות מלא וזירה מונגשת ובטיחותית.",
        gradient: "from-blue-500/15 to-blue-500/3",
        border: "border-blue-500/15",
        iconBg: "bg-blue-500/15",
        iconColor: "text-blue-400",
        num: "03",
    },
    {
        icon: Star,
        title: "חוויה אישית",
        desc: "הצוות שלנו מתאים כל משחק לגיל, לקבוצה ולאירוע שלכם.",
        gradient: "from-yellow-500/15 to-yellow-500/3",
        border: "border-yellow-500/15",
        iconBg: "bg-yellow-500/15",
        iconColor: "text-yellow-400",
        num: "04",
    },
];

export default function WhyUsSection() {
    return (
        <section className="py-24 bg-[#0a0a14]" aria-labelledby="why-us-heading">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-14"
                >
                    <p className="text-brand-orange text-sm font-bold uppercase tracking-widest mb-3">
                        למה אנחנו?
                    </p>
                    <h2 id="why-us-heading" className="text-4xl sm:text-5xl font-black text-white">
                        למה לבחור בנו
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {REASONS.map((r, i) => (
                        <motion.div
                            key={r.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className={`relative p-8 rounded-2xl bg-gradient-to-br ${r.gradient} border ${r.border} overflow-hidden group hover:-translate-y-1 transition-all duration-300`}
                        >
                            {/* Big number watermark */}
                            <span className="absolute top-4 left-6 text-8xl font-black text-white/3 select-none pointer-events-none leading-none" aria-hidden="true">
                {r.num}
              </span>
                            <div className={`w-12 h-12 rounded-xl ${r.iconBg} flex items-center justify-center mb-5`}>
                                <r.icon className={`w-6 h-6 ${r.iconColor}`} aria-hidden="true" />
                            </div>
                            <h3 className="text-white font-black text-xl mb-3">{r.title}</h3>
                            <p className="text-white/60 text-sm leading-relaxed">{r.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}