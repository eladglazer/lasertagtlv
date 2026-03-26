import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Zap, Phone, MessageCircle, ClipboardList } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { PHONE_NUMBER, PHONE_HREF, WHATSAPP_HREF } from "@/lib/constants";
import { trackCTA } from "@/lib/analytics";
import LeaveDetailsModal from "@/components/shared/LeaveDetailsModal";

const NAV_LINKS = [
    { label: "בית", to: "/" },
    { label: "חבילות ומחירים", to: "/packages" },
    { label: "אודות", to: "/about" },
    { label: "צור קשר", to: "/contact" },
];

export default function SiteHeader() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const fn = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", fn);
        return () => window.removeEventListener("scroll", fn);
    }, []);

    useEffect(() => setMobileOpen(false), [location.pathname]);

    return (
        <>
            <header
                dir="rtl"
                role="banner"
                className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
                    scrolled
                        ? "bg-[#0a0a14]/96 backdrop-blur-xl border-b border-white/8 shadow-xl shadow-black/40"
                        : "bg-transparent"
                }`}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <div className="flex items-center justify-between h-16 sm:h-18 gap-4">
                        {/* Logo – left (RTL: right side) */}
                        <Link
                            to="/"
                            className="flex items-center gap-2 group shrink-0"
                            aria-label="לייזר טאג TLV - דף הבית"
                        >
                            <div className="relative">
                                <Zap className="w-7 h-7 text-brand-orange group-hover:text-brand-orange-light transition-colors" aria-hidden="true" />
                                <div className="absolute inset-0 blur-md bg-brand-orange/30 group-hover:bg-brand-orange/50 transition-colors" />
                            </div>
                            <span className="text-lg sm:text-xl font-black tracking-tight text-white">
                לייזר טאג <span className="text-brand-orange">TLV</span>
              </span>
                        </Link>

                        {/* Desktop nav – center */}
                        <nav className="hidden lg:flex items-center gap-6 flex-1 justify-center" role="navigation" aria-label="ניווט ראשי">
                            {NAV_LINKS.map((link) => (
                                <Link
                                    key={link.to}
                                    to={link.to}
                                    className={`text-sm font-medium transition-colors tracking-wide ${
                                        location.pathname === link.to
                                            ? "text-brand-orange"
                                            : "text-white/70 hover:text-white"
                                    }`}
                                    aria-current={location.pathname === link.to ? "page" : undefined}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>

                        {/* Desktop CTA group – RIGHT corner */}
                        <div className="hidden lg:flex items-center gap-2 shrink-0">
                            {/* WhatsApp icon */}
                            <a
                                href={WHATSAPP_HREF}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => trackCTA("header_whatsapp_click")}
                                className="w-9 h-9 rounded-full bg-[#25D366]/15 border border-[#25D366]/30 flex items-center justify-center text-[#25D366] hover:bg-[#25D366]/25 transition-colors"
                                aria-label="WhatsApp"
                            >
                                <MessageCircle className="w-4 h-4" />
                            </a>

                            {/* Leave details */}
                            <button
                                onClick={() => { trackCTA("header_leave_details_click"); setModalOpen(true); }}
                                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold border border-white/20 text-white/80 rounded-full hover:border-white/40 hover:text-white transition-all"
                                aria-label="להשארת פרטים"
                            >
                                <ClipboardList className="w-3.5 h-3.5" aria-hidden="true" />
                                להשארת פרטים
                            </button>

                            {/* Call Now – most prominent, far right */}
                            <div className="flex flex-col items-center">
                                <a
                                    href={PHONE_HREF}
                                    onClick={() => trackCTA("header_call_click")}
                                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#84cc16] hover:bg-[#a3e635] text-black font-black text-sm rounded-full transition-all shadow-[0_0_15px_rgba(132,204,22,0.3)] hover:shadow-[0_0_25px_rgba(132,204,22,0.5)]"
                                    aria-label={`התקשר עכשיו: ${PHONE_NUMBER}`}
                                >
                                    <Phone className="w-4 h-4" aria-hidden="true" />
                                    התקשר עכשיו
                                </a>
                                <span className="text-[10px] text-white/40 mt-1 font-mono" dir="rtl" aria-label={`מספר טלפון: ${PHONE_NUMBER}`}>

                </span>
                            </div>
                        </div>

                        {/* Mobile: call icon + hamburger */}
                        <div className="flex lg:hidden items-center gap-2">
                            <a
                                href={PHONE_HREF}
                                onClick={() => trackCTA("mobile_header_call_click")}
                                className="w-9 h-9 rounded-full bg-[#84cc16] flex items-center justify-center shadow-[0_0_12px_rgba(132,204,22,0.4)]"
                                aria-label={`התקשר: ${PHONE_NUMBER}`}
                            >
                                <Phone className="w-4 h-4 text-black" />
                            </a>
                            <button
                                onClick={() => setMobileOpen(!mobileOpen)}
                                className="w-9 h-9 rounded-full bg-white/8 flex items-center justify-center text-white"
                                aria-label={mobileOpen ? "סגור תפריט" : "פתח תפריט"}
                                aria-expanded={mobileOpen}
                            >
                                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile menu */}
                <AnimatePresence>
                    {mobileOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="lg:hidden bg-[#0a0a14]/98 backdrop-blur-xl border-b border-white/10 overflow-hidden"
                            dir="rtl"
                        >
                            <nav className="px-6 py-5 flex flex-col gap-1" role="navigation" aria-label="תפריט נייד">
                                {NAV_LINKS.map((link) => (
                                    <Link
                                        key={link.to}
                                        to={link.to}
                                        className={`py-3 text-base font-semibold border-b border-white/5 last:border-0 transition-colors ${
                                            location.pathname === link.to ? "text-brand-orange" : "text-white/80 hover:text-white"
                                        }`}
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                                <div className="pt-4 flex flex-col gap-3">
                                    <a
                                        href={WHATSAPP_HREF}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center gap-2 py-3 bg-[#25D366] text-white font-bold rounded-xl"
                                        onClick={() => trackCTA("mobile_menu_whatsapp")}
                                    >
                                        <MessageCircle className="w-4 h-4" /> WhatsApp
                                    </a>
                                    <button
                                        onClick={() => { setMobileOpen(false); setModalOpen(true); }}
                                        className="py-3 border border-white/20 text-white/80 font-semibold rounded-xl flex items-center justify-center gap-2"
                                    >
                                        <ClipboardList className="w-4 h-4" /> להשארת פרטים
                                    </button>
                                </div>
                            </nav>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>

            <LeaveDetailsModal open={modalOpen} onOpenChange={setModalOpen} />
        </>
    );
}