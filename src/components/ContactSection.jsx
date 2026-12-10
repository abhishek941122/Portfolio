import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Send } from 'lucide-react';

const CONTACT_EMAIL = 'abhishek949067@gmail.com';

const INITIAL_FORM = {
    name: '',
    email: '',
    subject: 'JUST SAYING HI',
    message: '',
};

const ContactSection = () => {
    const [formData, setFormData] = useState(INITIAL_FORM);
    const [error, setError] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (error) setError('');
        if (submitted) setSubmitted(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const trimmedName = formData.name.trim();
        const trimmedEmail = formData.email.trim();
        const trimmedMessage = formData.message.trim();

        if (!trimmedName || !trimmedEmail || !trimmedMessage) {
            setError('Please fill in your name, email, and message.');
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(trimmedEmail)) {
            setError('Please enter a valid email address.');
            return;
        }

        const mailtoSubject = encodeURIComponent(`[Portfolio] ${formData.subject} - ${trimmedName}`);
        const mailtoBody = encodeURIComponent(
            `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
        );
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`;

        setSubmitted(true);
        setFormData(INITIAL_FORM);
    };

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(CONTACT_EMAIL);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            setError(`Could not copy automatically. Email: ${CONTACT_EMAIL}`);
        }
    };

    return (
        <section id="contact" className="py-20 bg-neo-yellow border-b-3 border-black">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto bg-white border-3 border-black shadow-neo p-8 md:p-12">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                        <h2 className="text-4xl md:text-6xl font-display font-black uppercase">
                            Say Hello
                        </h2>

                        <button
                            type="button"
                            onClick={handleCopyEmail}
                            className="inline-flex items-center gap-2 self-start md:self-auto px-4 py-2 bg-neo-accent text-black font-bold border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all text-sm"
                        >
                            {copied ? <Check size={16} /> : <Copy size={16} />}
                            {copied ? 'EMAIL COPIED!' : CONTACT_EMAIL}
                        </button>
                    </div>

                    {error && (
                        <div className="mb-6 p-4 bg-neo-main/15 border-3 border-black font-bold text-black">
                            {error}
                        </div>
                    )}

                    {submitted && (
                        <div className="mb-6 p-4 bg-neo-accent border-3 border-black font-bold text-black">
                            Opening your email client to send the message. You can also reach me directly at {CONTACT_EMAIL}.
                        </div>
                    )}

                    <form onSubmit={handleSubmit} noValidate className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="contact-name" className="block font-bold mb-2 uppercase">
                                    Name
                                </label>
                                <input
                                    id="contact-name"
                                    name="name"
                                    type="text"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="neo-input"
                                    placeholder="Abhishek"
                                    required
                                />
                            </div>
                            <div>
                                <label htmlFor="contact-email" className="block font-bold mb-2 uppercase">
                                    Email
                                </label>
                                <input
                                    id="contact-email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="neo-input"
                                    placeholder="abhishek@example.com"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="contact-subject" className="block font-bold mb-2 uppercase">
                                Subject
                            </label>
                            <select
                                id="contact-subject"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                className="neo-input bg-white"
                            >
                                <option value="JUST SAYING HI">JUST SAYING HI</option>
                                <option value="PROJECT INQUIRY">PROJECT INQUIRY</option>
                                <option value="FREELANCE WORK">FREELANCE WORK</option>
                                <option value="OTHER">OTHER</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="contact-message" className="block font-bold mb-2 uppercase">
                                Message
                            </label>
                            <textarea
                                id="contact-message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                className="neo-input h-32 resize-none"
                                placeholder="TELL ME SOMETHING COOL..."
                                required
                            ></textarea>
                        </div>

                        <motion.button
                            type="submit"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full bg-neo-main text-white font-bold text-xl py-4 border-3 border-black shadow-neo hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all flex items-center justify-center gap-3"
                        >
                            SEND IT <Send size={24} />
                        </motion.button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
