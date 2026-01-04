"use client";
import { TESTIMONIALS } from "@/lib/data";
import { Quote } from "lucide-react";

export default function Testimonials() {
    return (
        <section className="py-20 bg-surface/30">
            <div className="max-w-6xl mx-auto px-6">
                <h2 className="text-3xl font-bold text-white mb-12 text-center">Endorsements</h2>
                <div className="grid md:grid-cols-2 gap-8">
                    {TESTIMONIALS.map((t, i) => (
                        <div key={i} className="bg-background border border-white/5 p-8 rounded-2xl relative">
                            <Quote className="absolute top-6 right-6 text-white/5 w-12 h-12" />
                            <p className="text-slate-300 italic mb-6 text-lg">"{t.text}"</p>
                            <div>
                                <div className="font-bold text-white">{t.name}</div>
                                <div className="text-sm text-primary">{t.role}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}