"use client";
import { motion } from "framer-motion";
import { SKILLS } from "@/lib/data";

export default function Skills() {
    return (
        <section id="skills" className="py-24 bg-background/50">
            <div className="max-w-7xl mx-auto px-6 md:px-20">
                <h2 className="text-3xl font-bold text-white mb-12">
                    <span className="text-primary">01.</span> Technical Arsenal
                </h2>
                
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {SKILLS.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className="flex flex-col items-center justify-center p-6 bg-surface rounded-xl border border-white/5 hover:border-primary/30 transition-colors"
                        >
                            <skill.icon className="w-10 h-10 text-primary mb-4" />
                            <span className="text-secondary font-medium text-sm text-center">{skill.name}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}