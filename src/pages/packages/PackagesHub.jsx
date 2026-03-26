import React, { useEffect } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { PACKAGES } from "@/lib/constants";
import { CTAGroup } from "@/components/shared/CTAButtons";
import { trackPageView } from "@/lib/analytics";

const colorAccents = {
    orange: "border-brand-orange/30 hover:border-brand-orange/60",
    cyan: "border-brand-cyan/30 hover:border-brand-cyan/60",
    green: "border-green-500/30 hover:border-green-500/60",
    blue: "border-blue-500/30 hover:border-blue-500/60",
    pink: "border-pink-500/30 hover:border-pink-500/60",
};

export default function PackagesHub() {
    const { openLeaveDetails } = useOutletContext();
    useEffect(() => { trackPageView("packages_hub"); }, []);

    return (
        <div className="pt-20">
            <section className="relative py-20 bg-surface border-b border-white/8 overflow-hidden">
                <div className="absolute inset-0 arena-grid opacity-40" aria-hidden="true" />
                <div className="relative max-w-4xl mx-auto px-6 text-center">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <h1 className="text-4xl sm:text-6xl font-black text-white mb-4">
                            חבילות <span className="text-brand-orange">ומחירים</span>
                        </h1>
                        <p className="text-white/55 text-xl max-w-xl mx-auto mb-3">
                            בחרו את החוויה שמתאימה לכם.
                        </p>
                        <p className="text-white/35 text-sm mb-8">התיאום הסופי והזמינות נקבעים בשיחה טלפונית</p>
                        <CTAGroup onLeaveDetails={openLeaveDetails} />
                    </motion.div>
                </div>
            </section>

            <section className="py-20 bg-[#0a0a14]">
                <div className="max-w-5xl mx-auto px-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
                                    className={`group block rounded-2xl overflow-hidden border bg-surface-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${colorAccents[pkg.color]}`}
                                >
                                    <div className="relative h-52 overflow-hidden">
                                        <img src={pkg.image} alt={pkg.nameEn} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-surface-2 to-transparent" />
                                        <span className="absolute top-4 right-4 text-2xl">{pkg.emoji}</span>
                                        <div className="absolute bottom-4 right-4 left-4">
                                            <h3 className="text-white font-black text-xl">{pkg.name}</h3>
                                            <p className="text-white/50 text-xs mt-0.5">{pkg.bestFor}</p>
                                        </div>
                                    </div>
                                    <div className="p-4 flex items-center justify-between">
                                        <p className="text-white/55 text-sm">{pkg.tagline}</p>
                                        <ArrowLeft className="w-4 h-4 text-white/30 group-hover:text-white/70 transition-colors shrink-0" />
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}