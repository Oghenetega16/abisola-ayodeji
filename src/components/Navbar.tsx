"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Search, Command } from "lucide-react"; // Import icons

export default function Navbar() {
  const links = ["About", "Skills", "Projects"]; // Removed "Contact" to save space

  // Function to trigger the Command Menu
  const openCmdK = () => {
    document.dispatchEvent(new Event("open-cmd-k"));
  };

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4"
    >
      <div className="flex items-center gap-6 px-6 py-3 bg-surface/80 backdrop-blur-md border border-white/10 rounded-full shadow-2xl">
        
        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-6">
            {links.map((link) => (
            <Link 
                key={link} 
                href={`#${link.toLowerCase()}`}
                className="text-sm font-medium text-secondary hover:text-primary transition-colors"
            >
                {link}
            </Link>
            ))}
        </div>

        {/* THE NEW SEARCH TRIGGER */}
        <button 
            onClick={openCmdK}
            className="flex items-center gap-3 bg-background/50 hover:bg-background/80 border border-white/5 hover:border-primary/30 px-3 py-1.5 rounded-lg transition-all group"
        >
            <Search className="w-4 h-4 text-secondary group-hover:text-primary" />
            <span className="text-sm text-secondary group-hover:text-slate-200">Search...</span>
            <div className="hidden md:flex items-center gap-1 bg-white/5 px-1.5 py-0.5 rounded border border-white/5 text-[10px] text-secondary font-mono">
                <Command className="w-3 h-3" />
                <span>K</span>
            </div>
        </button>

        <button className="hidden md:block px-4 py-1.5 text-sm font-semibold text-background bg-primary rounded-full hover:bg-accent transition-colors">
          Download CV
        </button>
      </div>
    </motion.nav>
  );
}