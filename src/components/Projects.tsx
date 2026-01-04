"use client";
import { motion } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import Link from "next/link";

export default function Projects() {
    return (
        <section id="projects" className="py-24 px-6 md:px-20 max-w-7xl mx-auto">
        <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-white mb-12 flex items-center gap-3"
        >
            <span className="text-primary">02.</span> Selected Works
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map((project, index) => (
            <Link href={`/projects/${project.slug}`} key={index} className="block h-full">
                <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-surface border border-white/5 rounded-2xl p-6 h-full hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 flex flex-col"
                >
                <div className="flex justify-between items-start mb-4">
                    <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-mono font-bold">
                    {project.metric}
                    </div>
                    <ArrowRight className="w-5 h-5 text-secondary group-hover:text-primary -rotate-45 group-hover:rotate-0 transition-all duration-300" />
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                </h3>
                <p className="text-secondary text-sm mb-6 leading-relaxed line-clamp-3">
                    {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags.map((tag) => (
                    <span key={tag} className="text-xs text-secondary/80 bg-background/50 px-2 py-1 rounded">
                        {tag}
                    </span>
                    ))}
                </div>
                </motion.div>
            </Link>
            ))}
        </div>
        </section>
    );
}