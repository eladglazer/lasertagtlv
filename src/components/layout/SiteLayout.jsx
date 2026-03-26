import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import FloatingCallBar from "@/components/shared/FloatingCallBar";
import LeaveDetailsModal from "@/components/shared/LeaveDetailsModal";

export default function SiteLayout() {
    const [modalOpen, setModalOpen] = useState(false);

    return (
        <div className="min-h-screen bg-[#0a0a14] text-white font-inter" dir="rtl" lang="he">
            <SiteHeader />
            <main id="main-content" tabIndex={-1}>
                <Outlet context={{ openLeaveDetails: () => setModalOpen(true) }} />
            </main>
            <SiteFooter onLeaveDetails={() => setModalOpen(true)} />
            <FloatingCallBar onLeaveDetails={() => setModalOpen(true)} />
            <LeaveDetailsModal open={modalOpen} onOpenChange={setModalOpen} />
            {/* Bottom padding on mobile to avoid floating bar overlap */}
            <div className="md:hidden h-16" aria-hidden="true" />
        </div>
    );
}