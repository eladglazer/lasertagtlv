import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Phone } from "lucide-react";
import { PACKAGES, PHONE_HREF, PHONE_NUMBER } from "@/lib/constants";
import { trackCTA } from "@/lib/analytics";

const colorAccents = {
    orange: "border-brand-orange/30 hover:border-brand-orange/60",
    cyan: "border-brand-cyan/30 hover:border-brand-cyan/60",
    green: "border-green-500/30 hover:border-green-500/60",
    blue: "border-blue-500/30 hover:border-blue-500/60",
    pink: "border-pink-500/30 hover:border-pink-500/60",
};

export default function PackagesPreview() {
    return (
        <section className="py-24 bg-[#0a0a14]" aria-labelledby="packages-heading">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-14"
                >
                    <p className="text-brand-orange text-sm font-bold uppercase tracking-widest mb-3">
                        חבילות
                    </p>
                    <h2 id="packages-heading" className="text-4xl sm:text-5xl font-black text-white mb-4">
                        בחרו את האירוע שלכם
                    </h2>
                    <p className="text-white/50 text-lg max-w-lg mx-auto">
                        בחרו את החוויה שמתאימה לכם — ואנחנו נדאג לשאר
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                    {PACKAGES.map((pkg, i) => (
                        <motion.div
                            key={pkg.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.08 }}
                        >
                            <Link
                                to={`/packages/${pkg.id}`}
                                className={`group block rounded-2xl overflow-hidden border bg-surface-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40 ${colorAccents[pkg.color]}`}
                                aria-label={`חבילת ${pkg.name}`}
                            >
                                <div className="relative h-44 overflow-hidden">
                                    <img
                                        src={pkg.image}
                                        alt={pkg.nameEn}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-surface-2 via-transparent to-transparent" />
                                    <span className="absolute top-3 right-3 text-2xl" role="img" aria-label={pkg.name}>
                    {pkg.emoji}
                  </span>
                                </div>
                                <div className="p-4">
                                    <h3 className="text-white font-bold text-base mb-1">{pkg.name}</h3>
                                    <p className="text-white/45 text-xs mb-3 leading-relaxed">{pkg.tagline}</p>
                                    <div className="flex items-center justify-between">
                                        <span className="text-white/30 text-xs">{pkg.bestFor}</span>
                                        <ArrowLeft className="w-4 h-4 text-white/30 group-hover:text-white/70 transition-colors" aria-hidden="true" />
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* CTA after cards */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <p className="text-white/55 text-base">לא בטוחים מה מתאים? התקשרו ונעזור לכם לבחור</p>
                    <a
                        href={PHONE_HREF}
                        onClick={() => trackCTA("packages_preview_call")}
                        className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#84cc16] hover:bg-[#a3e635] text-black font-black text-sm rounded-full transition-all shadow-[0_0_15px_rgba(132,204,22,0.3)]"
                        aria-label={`התקשר: ${PHONE_NUMBER}`}
                    >
                        <Phone className="w-4 h-4" aria-hidden="true" />
                        {PHONE_NUMBER}
                    </a>
                </motion.div>
            </div>
        </section>
    );
}