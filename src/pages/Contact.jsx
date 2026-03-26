import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
    Phone, MessageCircle, MapPin, Clock, Car, Bus,
    ExternalLink, CheckCircle2, Accessibility
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
    PHONE_NUMBER, PHONE_HREF, WHATSAPP_HREF,
    ADDRESS, GOOGLE_MAPS_HREF, WAZE_HREF
} from "@/lib/constants";
import { trackPageView, trackCTA } from "@/lib/analytics";

export default function Contact() {
    const [submitted, setSubmitted] = useState(false);
    const [form, setForm] = useState({ name: "", phone: "", email: "", event: "", message: "" });

    useEffect(() => { trackPageView("contact"); }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        trackCTA("contact_form_submit", { event_type: form.event });
        setSubmitted(true);
    };

    return (
        <div className="pt-20">
            {/* Hero – big phone CTA */}
            <section className="relative py-20 bg-surface border-b border-white/8 overflow-hidden">
                <div className="absolute inset-0 arena-grid opacity-40" aria-hidden="true" />
                <div className="relative max-w-3xl mx-auto px-6 text-center">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <h1 className="text-4xl sm:text-6xl font-black text-white mb-3">
                            צרו <span className="text-brand-orange">קשר</span>
                        </h1>
                        <p className="text-white/55 text-lg mb-8">
                            מזמינים בטלפון — ונחזור אליכם מהר.
                        </p>
                        <a
                            href={PHONE_HREF}
                            onClick={() => trackCTA("contact_hero_call_click")}
                            className="inline-flex items-center gap-4 px-10 py-5 bg-[#84cc16] hover:bg-[#a3e635] rounded-2xl text-black font-black text-2xl sm:text-3xl transition-all shadow-[0_0_30px_rgba(132,204,22,0.4)] hover:shadow-[0_0_50px_rgba(132,204,22,0.6)] mb-3"
                            aria-label={`התקשר עכשיו: ${PHONE_NUMBER}`}
                        >
                            <Phone className="w-7 h-7" aria-hidden="true" />
                            <span dir="rtl">{PHONE_NUMBER}</span>
                        </a>
                        <p className="text-white/40 text-sm">אנחנו מזמינים בטלפון — לחצו להתקשרות ישירה</p>
                        <p className="text-white/30 text-xs mt-1">מענה אנושי בין השעות 10:00–22:00</p>
                    </motion.div>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
                    {/* Info column */}
                    <div className="lg:col-span-2 space-y-4">
                        {/* WhatsApp – active */}
                        <motion.a
                            href={WHATSAPP_HREF}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => trackCTA("contact_whatsapp_click")}
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="flex items-center gap-4 p-5 rounded-2xl bg-[#25D366]/10 border border-[#25D366]/30 hover:border-[#25D366]/60 transition-all group"
                            aria-label="שלח הודעה ב-WhatsApp"
                        >
                            <div className="w-12 h-12 rounded-xl bg-[#25D366]/20 flex items-center justify-center shrink-0">
                                <MessageCircle className="w-6 h-6 text-[#25D366]" aria-hidden="true" />
                            </div>
                            <div>
                                <p className="text-white font-bold">WhatsApp</p>
                                <p className="text-white/50 text-sm">לחצו לפתיחת שיחה ישירה</p>
                            </div>
                            <ExternalLink className="w-4 h-4 text-white/30 mr-auto group-hover:text-[#25D366] transition-colors" aria-hidden="true" />
                        </motion.a>

                        {/* Address */}
                        <motion.div
                            initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                            transition={{ delay: 0.05 }}
                            className="p-5 rounded-2xl bg-surface-2 border border-white/8"
                        >
                            <div className="flex items-start gap-3 mb-4">
                                <MapPin className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-white font-bold mb-1">כתובת</p>
                                    <p className="text-white/55 text-sm">{ADDRESS}</p>
                                    <p className="text-white/40 text-xs mt-0.5">קומה מינוס 1, בניין קדמת איילון</p>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <a href={GOOGLE_MAPS_HREF} target="_blank" rel="noopener noreferrer"
                                   onClick={() => trackCTA("google_maps_click")}
                                   className="flex-1 py-2 text-center text-xs font-semibold bg-white/8 hover:bg-white/15 text-white rounded-lg transition-colors"
                                >Google Maps</a>
                                <a href={WAZE_HREF} target="_blank" rel="noopener noreferrer"
                                   onClick={() => trackCTA("waze_click")}
                                   className="flex-1 py-2 text-center text-xs font-semibold bg-[#05C8F7]/10 hover:bg-[#05C8F7]/20 text-[#05C8F7] rounded-lg transition-colors border border-[#05C8F7]/20"
                                >Waze</a>
                            </div>
                        </motion.div>

                        {/* Hours */}
                        <motion.div
                            initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="p-5 rounded-2xl bg-surface-2 border border-white/8"
                        >
                            <div className="flex items-center gap-2 mb-3">
                                <Clock className="w-4 h-4 text-brand-orange" />
                                <p className="text-white font-bold">שעות פתיחה</p>
                            </div>
                            <div className="space-y-1.5 text-sm text-white/55">
                                <div className="flex justify-between"><span>ראשון–חמישי</span><span dir="rtl">10:00–22:00</span></div>
                                <div className="flex justify-between"><span>שישי</span><span dir="rtl">10:00 – כניסת שבת</span></div>
                                <div className="flex justify-between"><span>שבת</span><span dir="rtl">10:00–22:00</span></div>
                            </div>
                        </motion.div>

                        {/* Getting here */}
                        <motion.div
                            initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                            transition={{ delay: 0.15 }}
                            className="p-5 rounded-2xl bg-surface-2 border border-white/8 space-y-4"
                        >
                            <div className="flex items-start gap-3">
                                <span className="text-xl shrink-0 mt-0.5">🚗</span>
                                <div>
                                    <p className="text-white font-semibold text-sm mb-1">חניה</p>
                                    <p className="text-white/50 text-xs leading-relaxed">חניון תת קרקעי צמוד של סנטרל פרק בתשלום מוזל באפליקציה או בכחול לבן ברחוב</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-xl shrink-0 mt-0.5">🚌</span>
                                <div>
                                    <p className="text-white font-semibold text-sm mb-1">תחבורה ציבורית</p>
                                    <p className="text-white/50 text-xs leading-relaxed">קווים 7, 8, 9, 37, 116 — תחנה ברחוב יגאל אלון, קרוב לבניין קדמת איילון</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Accessibility className="w-4 h-4 text-white/40 shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-white font-semibold text-sm mb-1">נגישות</p>
                                    <p className="text-white/50 text-xs">המקום נגיש ומותאם לכיסאות גלגלים כולל הזירה</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Form + map */}
                    <div className="lg:col-span-3 space-y-6">
                        {/* Map */}
                        <div className="w-full h-52 rounded-2xl overflow-hidden border border-white/8" aria-label="מפת מיקום">
                            <iframe
                                title="מיקום לייזר טאג TLV"
                                src="https://maps.google.com/maps?q=יוסף+בוקסנבאום+1+תל+אביב&output=embed"
                                width="100%"
                                height="100%"
                                style={{ border: 0, filter: "invert(0.9) hue-rotate(180deg)" }}
                                loading="lazy"
                                allowFullScreen
                            />
                        </div>

                        {/* Contact form */}
                        {submitted ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                                className="p-10 rounded-2xl bg-surface-2 border border-white/8 text-center"
                            >
                                <div className="w-14 h-14 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
                                    <CheckCircle2 className="w-7 h-7 text-green-400" />
                                </div>
                                <h3 className="text-xl font-black text-white mb-2">קיבלנו! תודה 🎯</h3>
                                <p className="text-white/55 text-sm mb-5">נחזור אליכם בהקדם האפשרי.</p>
                                <Button variant="outline" className="border-white/20 text-white/60 hover:text-white"
                                        onClick={() => { setSubmitted(false); setForm({ name:"",phone:"",email:"",event:"",message:"" }); }}>
                                    שלח הודעה נוספת
                                </Button>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} className="p-8 rounded-2xl bg-surface-2 border border-white/8 space-y-4" aria-label="טופס יצירת קשר">
                                <h2 className="text-xl font-black text-white mb-2">שלחו לנו הודעה</h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="c-name" className="block text-sm text-white/60 mb-1.5">שם מלא *</label>
                                        <Input id="c-name" required value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                                               placeholder="ישראל ישראלי" className="bg-surface-3 border-white/10 text-white placeholder:text-white/25" />
                                    </div>
                                    <div>
                                        <label htmlFor="c-phone" className="block text-sm text-white/60 mb-1.5">טלפון *</label>
                                        <Input id="c-phone" required type="tel" dir="rtl" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})}
                                               placeholder="03-9600040" className="bg-surface-3 border-white/10 text-white placeholder:text-white/25" />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="c-email" className="block text-sm text-white/60 mb-1.5">אימייל</label>
                                    <Input id="c-email" type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})}
                                           placeholder="you@example.com" dir="rtl" className="bg-surface-3 border-white/10 text-white placeholder:text-white/25" />
                                </div>
                                <div>
                                    <label htmlFor="c-event" className="block text-sm text-white/60 mb-1.5">סוג אירוע</label>
                                    <Select value={form.event} onValueChange={v => setForm({...form, event: v})}>
                                        <SelectTrigger id="c-event" className="bg-surface-3 border-white/10 text-white">
                                            <SelectValue placeholder="בחר סוג אירוע..." />
                                        </SelectTrigger>
                                        <SelectContent className="bg-surface-2 border-white/10 text-white">
                                            <SelectItem value="birthday">יום הולדת</SelectItem>
                                            <SelectItem value="team-building">גיבוש צוותים</SelectItem>
                                            <SelectItem value="games">פעילות למשפחה וחברים</SelectItem>
                                            <SelectItem value="school">מסיבת כיתה / בית ספר</SelectItem>
                                            <SelectItem value="bachelor">מסיבת רווקים/ות</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div>
                                    <label htmlFor="c-message" className="block text-sm text-white/60 mb-1.5">הודעה</label>
                                    <Textarea id="c-message" rows={4} value={form.message} onChange={e => setForm({...form, message: e.target.value})}
                                              placeholder="ספרו לנו על האירוע: תאריך, מספר משתתפים, בקשות מיוחדות..."
                                              className="bg-surface-3 border-white/10 text-white placeholder:text-white/25 resize-none" />
                                </div>
                                <Button type="submit"
                                        className="w-full py-6 bg-[#84cc16] hover:bg-[#a3e635] text-black font-black text-base rounded-xl shadow-[0_0_20px_rgba(132,204,22,0.3)] hover:shadow-[0_0_30px_rgba(132,204,22,0.5)] transition-all"
                                        aria-label="שלח הודעה"
                                >
                                    שלח הודעה ←
                                </Button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}