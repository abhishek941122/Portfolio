import { ArrowUp, Mail, Phone } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
    const socialLinks = [
        { label: "GitHub", icon: FaGithub, href: "https://github.com/abhishek941122" },
        { label: "LinkedIn", icon: FaLinkedin, href: "https://www.linkedin.com/in/abhishek-193513386/" },
        { label: "Email", icon: Mail, href: "mailto:abhishek949067@gmail.com" }
    ];

    return (
        <footer className="bg-neo-dark text-white py-12 border-t-3 border-black">
            <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="text-center md:text-left">
                    <h2 className="text-3xl font-display font-bold mb-2">Abhishek Portfolio</h2>
                    <p className="text-gray-400 mb-2">© {new Date().getFullYear()} Abhishek. All rights reserved.</p>
                    <div className="flex items-center justify-center md:justify-start gap-2 text-gray-300">
                        <Phone size={16} />
                        <span>+91 8448914169</span>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    {socialLinks.map((social, index) => {
                        const IconComponent = social.icon;
                        return (
                            <a
                                key={index}
                                href={social.href}
                                aria-label={social.label}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 bg-white text-black border-2 border-black shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
                            >
                                <IconComponent size={24} />
                            </a>
                        );
                    })}
                    <a
                        href="#"
                        aria-label="Back to top"
                        className="p-3 bg-neo-yellow text-black border-2 border-black shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
                    >
                        <ArrowUp size={24} />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;