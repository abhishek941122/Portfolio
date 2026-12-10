import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_ITEMS = [
    { name: 'About', href: '#about' },
    { name: 'Profiles', href: '#profiles' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('');

    useEffect(() => {
        const sectionIds = NAV_ITEMS.map((item) => item.href.slice(1));
        const handleScroll = () => {
            const scrollY = window.scrollY + 140;
            let current = '';
            for (const id of sectionIds) {
                const el = document.getElementById(id);
                if (el && el.offsetTop <= scrollY) {
                    current = `#${id}`;
                }
            }
            setActiveSection(current);
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-neo-white border-b-3 border-black px-4 py-3 md:px-8">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <a href="#" className="text-2xl font-display font-bold italic hover:text-neo-main transition-colors">
                    Abhishek Portfolio
                </a>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-6">
                    {NAV_ITEMS.map((item) => {
                        const isActive = activeSection === item.href;
                        return (
                            <a
                                key={item.name}
                                href={item.href}
                                className={`font-bold text-lg px-2 py-1 transition-all ${
                                    isActive
                                        ? 'bg-neo-yellow border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
                                        : 'hover:text-neo-main hover:underline decoration-3 underline-offset-4'
                                }`}
                            >
                                {item.name}
                            </a>
                        );
                    })}
                </div>

                {/* Mobile Menu Button */}
                <button
                    type="button"
                    aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={isOpen}
                    className="md:hidden p-2 border-2 border-black shadow-neo active:shadow-none active:translate-x-[3px] active:translate-y-[3px] transition-all bg-neo-yellow"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 w-full bg-neo-white border-b-3 border-black shadow-neo md:hidden"
                    >
                        <div className="flex flex-col p-4 gap-3">
                            {NAV_ITEMS.map((item) => {
                                const isActive = activeSection === item.href;
                                return (
                                    <a
                                        key={item.name}
                                        href={item.href}
                                        className={`text-xl font-bold border-2 border-black p-3 transition-all text-center ${
                                            isActive ? 'bg-neo-yellow shadow-neo-hover' : 'hover:bg-neo-accent hover:shadow-neo-hover'
                                        }`}
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {item.name}
                                    </a>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
