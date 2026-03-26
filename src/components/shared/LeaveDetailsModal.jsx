import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle2, X } from "lucide-react";
import { trackCTA } from "@/lib/analytics";

export default function LeaveDetailsModal({ open, onOpenChange }) {
    const [submitted, setSubmitted] = useState(false);
    const [form, setForm] = useState({ name: "", phone: "", eventType: "" });

    const handleSubmit = (e) => {
        e.preventDefault();
        trackCTA("leave_details_form_submit", { event_type: form.eventType });
        setSubmitted(true);
    };

    const handleClose = () => {
        onOpenChange(false);
        setTimeout(() => setSubmitted(false), 400);
    };

    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <DialogContent
                className="bg-surface-2 border border-white/10 text-white max-w-md rounded-2xl p-0 overflow-hidden"
                aria-label="השארת פרטים לקשר חזרה"
            >
                {/* Header strip */}
                <div className="h-1.5 w-full bg-gradient-to-r from-brand-orange via-orange-400 to-brand-orange" />

                <div className="p-8">
                    {!submitted ? (
                        <>
                            <DialogHeader className="mb-6">
                                <DialogTitle className="text-2xl font-black text-white">
                                    השאר פרטים 📞
                                </DialogTitle>
                                <p className="text-white/60 text-sm mt-1">
                                    נחזור אליך תוך שעה בשעות הפעילות
                                </p>
                            </DialogHeader>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-white/70 mb-1.5" htmlFor="modal-name">
                                        שם מלא *
                                    </label>
                                    <Input
                                        id="modal-name"
                                        required
                                        placeholder="ישראל ישראלי"
                                        value={form.name}
                                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                                        className="bg-surface-3 border-white/10 text-white placeholder:text-white/30 focus:border-brand-orange/60"
                                        aria-required="true"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-white/70 mb-1.5" htmlFor="modal-phone">
                                        טלפון *
                                    </label>
                                    <Input
                                        id="modal-phone"
                                        required
                                        type="tel"
                                        dir="rtl"
                                        placeholder="054-000-0000"
                                        value={form.phone}
                                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                        className="bg-surface-3 border-white/10 text-white placeholder:text-white/30 focus:border-brand-orange/60"
                                        aria-required="true"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-white/70 mb-1.5" htmlFor="modal-event">
                                        סוג אירוע
                                    </label>
                                    <Select value={form.eventType} onValueChange={(v) => setForm({ ...form, eventType: v })}>
                                        <SelectTrigger
                                            id="modal-event"
                                            className="bg-surface-3 border-white/10 text-white"
                                        >
                                            <SelectValue placeholder="בחר סוג אירוע..." />
                                        </SelectTrigger>
                                        <SelectContent className="bg-surface-2 border-white/10 text-white">
                                            <SelectItem value="birthday">יום הולדת</SelectItem>
                                            <SelectItem value="team-building">גיבוש צוותים</SelectItem>
                                            <SelectItem value="games">משחקים חופשיים</SelectItem>
                                            <SelectItem value="school">כיתה / בית ספר</SelectItem>
                                            <SelectItem value="bachelor">מסיבת רווקים/ות</SelectItem>
                                            <SelectItem value="other">אחר</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <Button
                                    type="submit"
                                    className="w-full py-6 bg-brand-orange hover:bg-brand-orange-light text-white font-bold text-base rounded-xl glow-orange glow-orange-hover transition-all mt-2"
                                    aria-label="שליחת פרטים"
                                >
                                    שלח פרטים ←
                                </Button>
                            </form>
                        </>
                    ) : (
                        <div className="text-center py-8">
                            <div className="w-16 h-16 rounded-full bg-green-500/15 flex items-center justify-center mx-auto mb-4">
                                <CheckCircle2 className="w-8 h-8 text-green-400" />
                            </div>
                            <h3 className="text-2xl font-black text-white mb-2">תודה! 🎯</h3>
                            <p className="text-white/60 text-sm mb-6">
                                קיבלנו את הפרטים שלך. נחזור אליך בהקדם האפשרי.
                            </p>
                            <Button
                                onClick={handleClose}
                                variant="outline"
                                className="border-white/20 text-white/70 hover:text-white"
                            >
                                סגור
                            </Button>
                        </div>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}