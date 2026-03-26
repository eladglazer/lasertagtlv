import React from "react";
import { motion } from "framer-motion";
import { ChevronDown, Phone } from "lucide-react";
import { useOutletContext } from "react-router-dom";
import { PHONE_HREF, PHONE_NUMBER, WHATSAPP_HREF } from "@/lib/constants";
import { LeaveDetailsButton } from "@/components/shared/CTAButtons";
import { trackCTA } from "@/lib/analytics";

export default function HeroSection() {
    const { openLeaveDetails } = useOutletContext();

    return (
        <section
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
            aria-label="כותרת ראשית"
        >
            {/* BG image */}
            <div className="absolute inset-0">
                <img
                    src="https://media.base44.com/images/public/69c4d27932cb799d80da0da0/506c657d3_generated_57e05b0a.png"
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a14]/70 via-[#0a0a14]/50 to-[#0a0a14]" />
            </div>

            {/* Grid overlay */}
            <div className="absolute inset-0 arena-grid opacity-50" aria-hidden="true" />

            {/* Glow orbs */}
            <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-brand-orange/8 rounded-full blur-[140px]" aria-hidden="true" />
            <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-[#84cc16]/5 rounded-full blur-[120px]" aria-hidden="true" />

            <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                >

                    {/* Two-line headline: line 1 bigger */}
                    <h1 className="mb-4 leading-tight tracking-tight">
            <span className="block text-6xl sm:text-8xl lg:text-9xl font-black text-white drop-shadow-2xl">
              לייזר טאג
            </span>
                        <span className="block text-3xl sm:text-5xl lg:text-6xl font-black bg-gradient-to-l from-brand-orange via-orange-400 to-yellow-400 bg-clip-text text-transparent mt-1">
              תל אביב
            </span>
                    </h1>

                    <p className="text-white/65 text-lg sm:text-2xl leading-relaxed mb-3 max-w-2xl mx-auto font-medium">
                        חוויה ברמה אחרת
                    </p>
                    <p className="text-white/45 text-base sm:text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
                        חוויה סוחפת, דינמית ומגבשת – הרבה מעבר למשחק
                    </p>

                    {/* CTAs – mobile: stacked, desktop: row */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a
                            href={PHONE_HREF}
                            onClick={() => trackCTA("hero_call_click")}
                            className="inline-flex items-center gap-3 px-10 py-4 bg-[#84cc16] hover:bg-[#a3e635] text-black font-black text-xl rounded-full transition-all shadow-[0_0_30px_rgba(132,204,22,0.4)] hover:shadow-[0_0_45px_rgba(132,204,22,0.6)] w-full sm:w-auto justify-center"
                            aria-label={`התקשר עכשיו: ${PHONE_NUMBER}`}
                        >
                            <Phone className="w-6 h-6" aria-hidden="true" />
                            התקשר עכשיו
                        </a>
                        <LeaveDetailsButton
                            onClick={openLeaveDetails}
                            size="lg"
                            className="w-full sm:w-auto justify-center"
                        />
                    </div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                aria-hidden="true"
            >
                <ChevronDown className="w-6 h-6 text-white/30" />
            </motion.div>
        </section>
    );
}