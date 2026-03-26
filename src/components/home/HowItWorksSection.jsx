import React from "react";
import { motion } from "framer-motion";
import { Phone, Users, Crosshair, Trophy } from "lucide-react";

const STEPS = [
    {
        icon: Phone,
        title: "מתקשרים ומשריינים",
        desc: "שיחה קצרה — ואנחנו שומרים לכם זמן ומתחילים לתאם את החוויה לפי הקבוצה שלכם.",
    },
    {
        icon: Users,
        title: "מגיעים ומתחממים",
        desc: "הצוות שלנו מקבל אתכם, מחלק לקבוצות ומסביר את כללי המשחק. פשוט, מהיר, מהנה.",
    },
    {
        icon: Crosshair,
        title: "משחקים ונהנים",
        desc: "מכוונים, צוברים נקודות ומנצחים.",
    },
    {
        icon: Trophy,
        title: "תוצאות ותמונות",
        desc: "בסיום — לוח תוצאות, צילומים ואם אתם במסיבה: חדר פרטי, אוכל ועוד.",
    },
];

export default function HowItWorksSection() {
    return (
        <section className="py-24 bg-[#0a0a14]" aria-labelledby="how-it-works-heading">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <p className="text-brand-orange text-sm font-bold uppercase tracking-widest mb-3">
                        איך זה עובד
                    </p>
                    <h2 id="how-it-works-heading" className="text-4xl sm:text-5xl font-black text-white">
                        4 צעדים פשוטים
                    </h2>
                </motion.div>

                <div className="relative">
                    {/* Connector line (desktop) */}
                    <div
                        className="hidden lg:block absolute top-8 right-[12.5%] left-[12.5%] h-px bg-gradient-to-l from-transparent via-brand-orange/30 to-transparent"
                        aria-hidden="true"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {STEPS.map((step, i) => (
                            <motion.div
                                key={step.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="relative text-center"
                            >
                                <div className="relative inline-flex mb-6">
                                    <div className="w-16 h-16 rounded-full bg-brand-orange/10 border-2 border-brand-orange/30 flex items-center justify-center mx-auto">
                                        <step.icon className="w-7 h-7 text-brand-orange" aria-hidden="true" />
                                    </div>
                                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-brand-orange text-white text-xs font-black flex items-center justify-center">
                    {i + 1}
                  </span>
                                </div>
                                <h3 className="text-white font-bold text-lg mb-2">{step.title}</h3>
                                <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}