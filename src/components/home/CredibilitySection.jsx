import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

export default function CredibilitySection() {
    return (
        <section className="py-16 bg-surface border-y border-white/6" aria-labelledby="credibility-heading">
            <div className="max-w-7xl mx-auto px-6">

                {/* Social proof bar: 4.7 | 500+ reviews | 8 years */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 mb-14"
                >
                    {/* Google rating */}
                    <div className="flex items-center gap-2">
                        <div className="flex gap-0.5" aria-label="4.7 כוכבים">
                            {[1,2,3,4,5].map(s => (
                                <Star key={s} className={`w-5 h-5 ${s <= 4 ? 'fill-yellow-400 text-yellow-400' : 'fill-yellow-400/40 text-yellow-400/40'}`} aria-hidden="true" />
                            ))}
                        </div>
                        <span className="text-white font-bold text-lg">4.7 ב-Google</span>
                    </div>
                    <span className="text-white/20 hidden sm:block">|</span>
                    {/* Reviews */}
                    <div className="flex items-center gap-2">
                        <span className="text-2xl font-black text-[#84cc16]">500+</span>
                        <span className="text-white/65 text-sm">ביקורות מאומתות</span>
                    </div>
                    <span className="text-white/20 hidden sm:block">|</span>
                    {/* Years */}
                    <div className="flex items-center gap-2">
                        <span className="text-2xl font-black text-brand-orange">8</span>
                        <span className="text-white/65 text-sm">שנים בתל אביב</span>
                    </div>
                </motion.div>

                {/* 4 highlight stats */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="grid grid-cols-2 lg:grid-cols-4 gap-4"
                >
                    {[
                        { value: "500,000+", label: "משתתפים מרוצים", color: "text-[#84cc16]" },
                        { value: "המתחם היחיד", label: "בתל אביב", color: "text-brand-orange" },
                        { value: "צוות", label: "מקצועי", color: "text-[#84cc16]" },
                        { value: "אקשן", label: "ברמה אחרת", color: "text-brand-orange" },
                    ].map((s, i) => (
                        <div
                            key={s.label}
                            className="text-center p-6 rounded-2xl bg-surface-2 border border-white/6 hover:border-white/12 transition-all"
                        >
                            <p className={`text-2xl sm:text-3xl font-black ${s.color} mb-1`}>{s.value}</p>
                            <p className="text-white/50 text-sm">{s.label}</p>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}