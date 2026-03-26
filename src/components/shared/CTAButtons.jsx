import React from "react";
import { Phone, MessageCircle, ClipboardList } from "lucide-react";
import { PHONE_HREF, PHONE_NUMBER, WHATSAPP_HREF } from "@/lib/constants";
import { trackCTA } from "@/lib/analytics";

// Lime green = CTA color. Pink/orange = text accent (not used here).
const CTA_GREEN = "bg-[#84cc16] hover:bg-[#a3e635] text-black";
const CTA_GREEN_GLOW = "shadow-[0_0_20px_rgba(132,204,22,0.35)] hover:shadow-[0_0_30px_rgba(132,204,22,0.55)]";

export function CallButton({ size = "default", className = "" }) {
    const base =
        size === "sm"
            ? "px-4 py-2 text-sm"
            : size === "lg"
                ? "px-8 py-4 text-base"
                : "px-6 py-3 text-sm";

    return (
        <a
            href={PHONE_HREF}
            onClick={() => trackCTA("call_now_click")}
            className={`inline-flex items-center gap-2 ${CTA_GREEN} ${CTA_GREEN_GLOW} font-black rounded-full transition-all ${base} ${className}`}
            aria-label={`התקשר עכשיו: ${PHONE_NUMBER}`}
        >
            <Phone className="w-4 h-4" />
            <span>התקשר עכשיו</span>
        </a>
    );
}

export function WhatsAppButton({ size = "default", className = "" }) {
    const base =
        size === "sm"
            ? "px-4 py-2 text-sm"
            : size === "lg"
                ? "px-8 py-4 text-base"
                : "px-6 py-3 text-sm";

    return (
        <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCTA("whatsapp_click")}
            className={`inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold rounded-full transition-all ${base} ${className}`}
            aria-label="שלח הודעה ב-WhatsApp"
        >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp</span>
        </a>
    );
}

export function LeaveDetailsButton({ onClick, size = "default", className = "", variant = "outline" }) {
    const base =
        size === "sm"
            ? "px-4 py-2 text-sm"
            : size === "lg"
                ? "px-8 py-4 text-base"
                : "px-6 py-3 text-sm";

    const variants = {
        outline: "border border-white/25 text-white/80 hover:border-white/50 hover:text-white bg-transparent",
        solid: "bg-white/10 text-white hover:bg-white/20",
    };

    return (
        <button
            onClick={() => { trackCTA("leave_details_open"); onClick(); }}
            className={`inline-flex items-center gap-2 font-semibold rounded-full transition-all ${base} ${variants[variant]} ${className}`}
            aria-label="להשארת פרטים"
        >
            <ClipboardList className="w-4 h-4" />
            <span>להשארת פרטים</span>
        </button>
    );
}

export function CTAGroup({ onLeaveDetails, layout = "row", size = "default" }) {
    const flex = layout === "col" ? "flex-col" : "flex-row flex-wrap";
    return (
        <div className={`flex ${flex} items-center gap-3`}>
            <CallButton size={size} />
            <WhatsAppButton size={size} />
            <LeaveDetailsButton size={size} onClick={onLeaveDetails} />
        </div>
    );
}