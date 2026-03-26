import React from "react";
import { motion } from "framer-motion";

const LOGOS = [
    { name: "Google", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/1200px-Google_2015_logo.svg.png" },
    { name: "Waze", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Waze_icon.svg/800px-Waze_icon.svg.png" },
    { name: "Wix", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Wix.com_website_logo.svg/1280px-Wix.com_website_logo.svg.png" },
    { name: "Walt", src: null }, // text fallback
    { name: "Check Point", src: null }, // text fallback
];

export default function CorporateLogosSection() {
    return (
        <section className="py-16 bg-[#0a0a14] border-t border-white/6" aria-labelledby="corporate-heading">
            <div className="max-w-5xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-10"
                >
                    <p id="corporate-heading" className="text-white/40 text-sm font-semibold uppercase tracking-widest">
                        חוויה שגם חברות מובילות חוזרות אליה
                    </p>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="flex flex-wrap items-center justify-center gap-8 sm:gap-14"
                >
                    {LOGOS.map((logo) =>
                        logo.src ? (
                            <div key={logo.name} className="h-8 opacity-25 hover:opacity-40 transition-opacity grayscale flex items-center">
                                <img
                                    src={logo.src}
                                    alt={logo.name}
                                    className="max-h-8 max-w-[100px] object-contain"
                                    loading="lazy"
                                />
                            </div>
                        ) : (
                            <div
                                key={logo.name}
                                className="px-5 py-2.5 rounded-xl bg-surface-2 border border-white/6 text-white/25 text-sm font-bold tracking-wide"
                                aria-label={logo.name}
                            >
                                {logo.name}
                            </div>
                        )
                    )}
                </motion.div>
            </div>
        </section>
    );
}