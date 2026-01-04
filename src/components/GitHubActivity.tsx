"use client";
import { GitHubCalendar } from 'react-github-calendar';
import { PERSONAL_INFO } from "@/lib/data";

export default function GitHubActivity() {
    return (
        <section className="py-12 flex flex-col items-center">
            <h3 className="text-lg font-mono text-secondary mb-6">Code Contribution Activity</h3>
            <div className="bg-surface p-6 rounded-xl border border-white/5 shadow-xl overflow-hidden hover:border-primary/20 transition-colors">
                <GitHubCalendar 
                    username={PERSONAL_INFO.social.github}
                    colorScheme="dark"
                    blockSize={12}
                    blockMargin={4}
                    fontSize={12}
                    theme={{
                        dark: ['#1e293b', '#0c4a6e', '#0284c7', '#38bdf8', '#bae6fd'],
                    }}
                />
        </div>
        </section>
    );
}