import React from "react";
import { Phone, MessageCircle, ClipboardList } from "lucide-react";
import { PHONE_HREF, WHATSAPP_HREF } from "@/lib/constants";
import { trackCTA } from "@/lib/analytics";

export default function FloatingCallBar({ onLeaveDetails }) {
    return (
        <div
            className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-surface-2/95 backdrop-blur-xl border-t border-white/10 safe-area-inset"
            role="navigation"
            aria-label="פעולות מהירות"
        >
            <div className="grid grid-cols-3 divide-x divide-white/10">
                {/* Call */}
                <a
                    href={PHONE_HREF}
                    onClick={() => trackCTA("floating_call_click")}
                    className="flex flex-col items-center justify-center gap-1 py-3 px-2 text-white hover:bg-brand-orange/10 transition-colors"
                    aria-label="התקשר עכשיו"
                >
                    <div className="w-9 h-9 rounded-full bg-brand-orange flex items-center justify-center animate-pulse-orange">
                        <Phone className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-[10px] font-semibold text-white/80">התקשר</span>
                </a>

                {/* WhatsApp */}
                <a
                    href={WHATSAPP_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackCTA("floating_whatsapp_click")}
                    className="flex flex-col items-center justify-center gap-1 py-3 px-2 text-white hover:bg-[#25D366]/10 transition-colors"
                    aria-label="WhatsApp"
                >
                    <div className="w-9 h-9 rounded-full bg-[#25D366] flex items-center justify-center">
                        <MessageCircle className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-[10px] font-semibold text-white/80">WhatsApp</span>
                </a>

                {/* Leave details */}
                <button
                    onClick={() => { trackCTA("floating_leave_details_click"); onLeaveDetails(); }}
                    className="flex flex-col items-center justify-center gap-1 py-3 px-2 text-white hover:bg-white/5 transition-colors"
                    aria-label="השאר פרטים"
                >
                    <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
                        <ClipboardList className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-[10px] font-semibold text-white/80">פרטים</span>
                </button>
            </div>
        </div>
    );
}