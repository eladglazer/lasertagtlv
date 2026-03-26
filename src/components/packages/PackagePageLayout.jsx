import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { CTAGroup } from "@/components/shared/CTAButtons";

export default function PackagePageLayout({ emoji, title, subtitle, gallery = [], children, onLeaveDetails }) {
    const [activeImg, setActiveImg] = useState(0);

    return (
        <div className="pt-20">
            {/* Hero */}
            <section className="relative py-16 bg-surface border-b border-white/8 overflow-hidden">
                <div className="absolute inset-0 arena-grid opacity-30" aria-hidden="true" />
                <div className="relative max-w-5xl mx-auto px-6">
                    <Link to="/packages" className="inline-flex items-center gap-2 text-white/40 hover:text-white text-sm mb-6 transition-colors">
                        <ArrowRight className="w-4 h-4" />
                        חזרה לכל החבילות
                    </Link>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <h1 className="text-3xl sm:text-5xl font-black text-white mb-3">
                            <span className="ml-2">{emoji}</span>{title}
                        </h1>
                        <p className="text-white/55 text-lg max-w-2xl mb-6">{subtitle}</p>
                        <p className="text-white/35 text-sm mb-8">התיאום הסופי והזמינות נקבעים בשיחה טלפונית</p>
                        <CTAGroup onLeaveDetails={onLeaveDetails} />
                    </motion.div>
                </div>
            </section>

            {/* Gallery */}
            {gallery.length > 0 && (
                <section className="py-12 bg-[#0a0a14]" aria-label="גלריית תמונות">
                    <div className="max-w-5xl mx-auto px-6">
                        {/* Main image */}
                        <div className="relative rounded-2xl overflow-hidden h-72 sm:h-96 mb-4">
                            <motion.img
                                key={activeImg}
                                src={gallery[activeImg]}
                                alt=""
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.3 }}
                                className="w-full h-full object-cover"
                            />
                            {gallery.length > 1 && (
                                <>
                                    <button
                                        onClick={() => setActiveImg(i => (i - 1 + gallery.length) % gallery.length)}
                                        className="absolute top-1/2 right-3 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors"
                                        aria-label="תמונה קודמת"
                                    >
                                        <ChevronRight className="w-5 h-5" />
                                    </button>
                                    <button
                                        onClick={() => setActiveImg(i => (i + 1) % gallery.length)}
                                        className="absolute top-1/2 left-3 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors"
                                        aria-label="תמונה הבאה"
                                    >
                                        <ChevronLeft className="w-5 h-5" />
                                    </button>
                                </>
                            )}
                        </div>
                        {/* Thumbnails */}
                        <div className="flex gap-2 overflow-x-auto pb-2">
                            {gallery.map((img, i) => (
                                <button
                                    key={i}
                                    onClick={() => setActiveImg(i)}
                                    className={`shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-all ${i === activeImg ? 'border-brand-orange' : 'border-transparent opacity-50 hover:opacity-75'}`}
                                    aria-label={`תמונה ${i + 1}`}
                                >
                                    <img src={img} alt="" className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Content */}
            <section className="py-12 bg-[#0a0a14]">
                <div className="max-w-3xl mx-auto px-6">
                    {children}
                </div>
            </section>
        </div>
    );
}