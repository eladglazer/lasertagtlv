import React, { useEffect } from "react";
import { trackPageView } from "@/lib/analytics";
import HeroSection from "@/components/home/HeroSection";
import PackagesPreview from "@/components/home/PackagesPreview";
import CredibilitySection from "@/components/home/CredibilitySection";
import WhyUsSection from "@/components/home/WhyUsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CorporateLogosSection from "@/components/home/CorporateLogosSection";
import HowItWorksSection from "@/components/home/HowItWorksSection";

export default function Home() {
    useEffect(() => { trackPageView("home"); }, []);

    return (
        <>
            <HeroSection />
            <CredibilitySection />
            <PackagesPreview />
            <WhyUsSection />
            <HowItWorksSection />
            <TestimonialsSection />
            <CorporateLogosSection />
        </>
    );
}