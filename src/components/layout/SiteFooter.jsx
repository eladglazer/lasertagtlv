import React from "react";
import { Link } from "react-router-dom";
import { Zap, Phone, MessageCircle, MapPin, Clock, Instagram, Facebook } from "lucide-react";
import { PHONE_NUMBER, PHONE_HREF, WHATSAPP_HREF, ADDRESS } from "@/lib/constants";
import { trackCTA } from "@/lib/analytics";

export default function SiteFooter({ onLeaveDetails }) {
    return (
        <footer className="bg-surface border-t border-white/8" role="contentinfo" dir="rtl">
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <Zap className="w-6 h-6 text-brand-orange" aria-hidden="true" />
                            <span className="text-lg font-black text-white">
                לייזר<span className="text-brand-orange">טאג</span>
              </span>
                        </div>
                        <p className="text-white/50 text-sm leading-relaxed mb-4">
                            החוויה הכי אדרנלינית בתל אביב. לייזר טאג מקצועי לכל אירוע וגיל.
                        </p>
                        <div className="flex items-center gap-3">
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-9 h-9 rounded-full bg-white/8 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/15 transition-colors"
                                aria-label="Instagram"
                            >
                                <Instagram className="w-4 h-4" />
                            </a>
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-9 h-9 rounded-full bg-white/8 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/15 transition-colors"
                                aria-label="Facebook"
                            >
                                <Facebook className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Nav */}
                    <div>
                        <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">ניווט</h3>
                        <nav className="flex flex-col gap-2" aria-label="ניווט פוטר">
                            {[
                                { label: "בית", to: "/" },
                                { label: "חבילות ומחירים", to: "/packages" },
                                { label: "אודות", to: "/about" },
                                { label: "צור קשר", to: "/contact" },
                            ].map((l) => (
                                <Link
                                    key={l.to}
                                    to={l.to}
                                    className="text-sm text-white/55 hover:text-white transition-colors"
                                >
                                    {l.label}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">יצירת קשר</h3>
                        <div className="space-y-3 text-sm text-white/55">
                            <div className="flex items-center gap-2">
                                <Phone className="w-4 h-4 text-brand-orange shrink-0" aria-hidden="true" />
                                <a
                                    href={PHONE_HREF}
                                    dir="rtl"
                                    onClick={() => trackCTA("footer_call_click")}
                                    className="hover:text-white transition-colors font-mono"
                                    aria-label={`התקשר: ${PHONE_NUMBER}`}
                                >
                                    {PHONE_NUMBER}
                                </a>
                            </div>
                            <div className="flex items-center gap-2">
                                <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" aria-hidden="true" />
                                <a
                                    href={WHATSAPP_HREF}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => trackCTA("footer_whatsapp_click")}
                                    className="hover:text-white transition-colors"
                                >
                                    WhatsApp
                                </a>
                            </div>
                            <div className="flex items-start gap-2">
                                <MapPin className="w-4 h-4 text-white/40 shrink-0 mt-0.5" aria-hidden="true" />
                                <span>{ADDRESS}</span>
                            </div>
                        </div>
                    </div>

                    {/* Hours */}
                    <div>
                        <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
                            <Clock className="w-4 h-4 inline ml-1.5" aria-hidden="true" />
                            שעות פעילות
                        </h3>
                        <div className="space-y-1.5 text-sm text-white/55">
                            <p>ראשון–חמישי: 10:00–22:00</p>
                            <p>שישי: 10:00–15:00</p>
                            <p>שבת: 20:00–24:00</p>
                        </div>
                        <button
                            onClick={onLeaveDetails}
                            className="mt-5 px-4 py-2 text-xs font-semibold border border-brand-orange/40 text-brand-orange rounded-full hover:bg-brand-orange/10 transition-colors"
                            aria-label="השאר פרטים לקשר חזרה"
                        >
                            השאר פרטים →
                        </button>
                    </div>
                </div>
            </div>

            <div className="border-t border-white/6 py-5 text-center text-white/25 text-xs">
                © {new Date().getFullYear()} לייזרטאג תל אביב. כל הזכויות שמורות.
            </div>
        </footer>
    );
}