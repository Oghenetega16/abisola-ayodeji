"use client";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { PERSONAL_INFO } from "@/lib/data";

export default function Hero() {
    return (
        <section className="h-screen flex flex-col justify-center items-center text-center px-4 relative overflow-hidden">
        {/* Background Gradient Blob */}
        <div className="absolute top-1/4 -z-10 w-125 h-125 bg-primary/20 rounded-full blur-[120px]" />
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <h2 className="text-primary font-mono mb-4 text-lg tracking-wide">
                    HI, I&apos;M {PERSONAL_INFO.name.toUpperCase()}
                </h2>
                <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
                    Turning Raw Data into <br />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-purple-400">
                    Business Intelligence.
                </span>
                </h1>
                <p className="text-secondary max-w-2xl mx-auto text-lg md:text-xl leading-relaxed">
                {PERSONAL_INFO.bio}
                </p>
            </motion.div>

            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10"
            >
                <ArrowDown className="text-secondary animate-bounce w-6 h-6" />
            </motion.div>
        </section>
    );
}