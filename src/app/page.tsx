import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Timeline from "@/components/Timeline";
import GitHubActivity from "@/components/GitHubActivity";
import Testimonials from "@/components/Testimonials";
import { CommandMenu } from "@/components/CommandMenu";

export default function Home() {
    return (
        <main className="bg-background min-h-screen text-slate-200 selection:bg-primary/30">
            <CommandMenu />
            <Navbar />
            <Hero />
            <Skills />
            <Projects />
            <Timeline />
            <GitHubActivity />
            <Testimonials />
            
            <section id="contact" className="py-24 text-center">
                <h2 className="text-3xl font-bold text-white mb-6">Ready to collaborate?</h2>
                <a 
                href="mailto:hello@example.com" 
                className="inline-block px-8 py-4 bg-primary text-background font-bold rounded-lg hover:bg-accent transition-all hover:scale-105"
                >
                Get in Touch
                </a>
            </section>
            
            <footer className="py-8 text-center text-secondary text-sm border-t border-white/5">
                <p>© {new Date().getFullYear()} Abisola Ayodeji. All Rights Reserved.</p>
            </footer>
        </main>
    );
}