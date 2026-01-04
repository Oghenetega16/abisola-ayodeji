"use client";
import { motion } from "framer-motion";
import { EXPERIENCE } from "@/lib/data";

export default function Timeline() {
    return (
        <section id="resume" className="py-20 max-w-4xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-white mb-12 flex items-center gap-3">
                <span className="text-primary">03.</span> Career History
            </h2>
            <div className="relative border-l-2 border-white/10 ml-3 md:ml-6 space-y-12">
                {EXPERIENCE.map((item, index) => (
                <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="relative pl-8 md:pl-12"
                >
                    <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-surface border-2 border-primary" />
                    
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                    <h3 className="text-xl font-bold text-white">{item.role}</h3>
                    <span className="text-sm font-mono text-primary bg-primary/10 px-2 py-1 rounded">
                        {item.year}
                    </span>
                    </div>
                    <h4 className="text-lg text-secondary mb-2">{item.company}</h4>
                    <p className="text-slate-400 text-sm leading-relaxed max-w-2xl">
                    {item.description}
                    </p>
                </motion.div>
                ))}
            </div>
        </section>
    );
}