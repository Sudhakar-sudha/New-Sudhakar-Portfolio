import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Instagram, MessageCircle, Mail, Download } from 'lucide-react';
import CharacterCanvas from '../components/CharacterCanvas';
import { EASE } from '../lib/motion';

const SOCIAL_LINKS = [
    { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/sudhakar89/', color: 'hover:text-royal' },
    { icon: Github, label: 'GitHub', href: 'https://github.com/Sudhakar-sudha', color: 'hover:text-royal' },
    { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/frds_call_me_sudha', color: 'hover:text-royal' },
    { icon: MessageCircle, label: 'WhatsApp', href: 'https://wa.me/917092238804', color: 'hover:text-royal' },
    { icon: Mail, label: 'Email', href: 'mailto:sudhakarsudha8672@gmail.com', color: 'hover:text-royal' },
];

const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.8, ease: EASE },
});

const ROLES = [
    'Senior Full Stack Engineer',
    'React / React Native',
    'Next.js',
    'Flask / FastAPI',
    'Laravel / MySQL',
    'Data Analyst',
];

const STACK = ['React', 'Next.js', 'React Native', 'Node', 'Python', 'Laravel'];

const NAME_LETTERS = 'Sudhakar'.split('');

function Typewriter({ words, speed = 70, pause = 1600 }) {
    const [index, setIndex] = useState(0);
    const [text, setText] = useState('');
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const word = words[index];
        let delay = deleting ? speed / 2 : speed;

        if (!deleting && text === word) delay = pause;

        const t = setTimeout(() => {
            if (!deleting && text === word) {
                setDeleting(true);
            } else if (deleting && text === '') {
                setDeleting(false);
                setIndex((i) => (i + 1) % words.length);
            } else {
                setText(word.slice(0, text.length + (deleting ? -1 : 1)));
            }
        }, delay);

        return () => clearTimeout(t);
    }, [text, deleting, index, words, speed, pause]);

    return (
        <span>
            {text}
            <span className="caret" />
        </span>
    );
}

// Navbar is 64px tall -> 80px keeps the head clearly below it
const NAVBAR_OFFSET = 15;

const Header = ({ onCharacterLoaded }) => (
    <section
        id="home"
        className="relative flex flex-col overflow-hidden bg-gray-100 xl:min-h-screen xl:flex-row xl:items-center"
    >
        {/* Character: top block on mobile, full-section background on desktop */}
        <div className="relative h-[68svh] min-h-[400px] w-full xl:absolute xl:inset-0 xl:h-auto xl:min-h-0">
            <CharacterCanvas
                desktopFocus={0.68}
                topOffset={NAVBAR_OFFSET}
                onLoaded={onCharacterLoaded}
            />
            {/* soft fade into the text block (mobile only) */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-gray-100 to-transparent xl:hidden" />
        </div>

        {/* Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-14 pt-2 sm:px-6 lg:px-8 xl:pb-10 xl:pt-24">
            <div className="mx-auto max-w-xl text-center xl:mx-0 xl:max-w-[44%] xl:text-left">

                {/* Status pill */}
                <motion.a
                    {...fadeUp(0.1)}
                    href="https://localestartup.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mb-7 inline-flex items-center gap-2.5 rounded-full bg-navy py-2 pl-3 pr-4 font-mono text-[11px]
             font-medium uppercase tracking-[0.2em] text-ivory
             transition-colors duration-300 hover:bg-royal"
                >
                    <span className="inline-flex h-1.5 w-1.5 rounded-full bg-gold" />
                    Open to freelance
                    <span className="text-gray-400">/</span>
                    <span className="text-gold">2026</span>
                </motion.a>

                {/* Name: letter by letter + hand-drawn underline */}
                <motion.div {...fadeUp(0.15)}>
                    <p className="mb-1 font-mono text-sm tracking-[0.3em] text-gray-500">
                        <span className="text-darkblue-500">&gt;</span> hello_world, I'm
                    </p>

                    <h1
                        aria-label="Sudhakar"
                        className="relative inline-block text-6xl font-black tracking-tighter text-gray-900 sm:text-7xl xl:text-8xl"
                    >
                        {NAME_LETTERS.map((ch, i) => (
                            <motion.span
                                key={i}
                                aria-hidden="true"
                                className="inline-block"
                                initial={{ opacity: 0, y: 28 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 + i * 0.04, duration: 0.8, ease: EASE }}
                            >
                                {ch}
                            </motion.span>
                        ))}
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 300 16"
                            preserveAspectRatio="none"
                            className="absolute -bottom-2 left-0 h-3 w-full"
                        >
                            <motion.path
                                d="M4 10 C 60 2, 120 14, 180 6 S 270 8, 296 5"
                                fill="none"
                                stroke="var(--color-gold)"
                                strokeWidth="3"
                                strokeLinecap="round"
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{ delay: 0.9, duration: 1, ease: EASE }}
                            />
                        </svg>
                    </h1>
                </motion.div>

                {/* Role: typewriter in code brackets */}
                <motion.h2
                    {...fadeUp(0.3)}
                    className="mt-7 font-mono text-lg font-semibold text-gray-800 sm:text-xl xl:text-2xl"
                >
                    <span className="text-darkblue-500">&lt;</span>
                    <Typewriter words={ROLES} />
                    <span className="text-darkblue-500"> /&gt;</span>
                </motion.h2>

                {/* Description with accent line + chips */}
                <motion.div {...fadeUp(0.4)} className="mx-auto mt-6 max-w-lg xl:mx-0">
                    <p className="border-l-2 border-lightblue-500/70 pl-4 text-left text-base leading-relaxed text-gray-600 md:text-lg">
                        I help students ship <strong className="font-semibold text-gray-900">final-year projects</strong> and
                        help <strong className="font-semibold text-gray-900">businesses and startups</strong> go digital
                        with websites, mobile apps and custom solutions. Got an idea? Let's turn it into something real.
                    </p>

                    <ul className="mt-4 flex flex-wrap justify-center gap-2 xl:justify-start">
                        {STACK.map((s) => (
                            <li
                                key={s}
                                className="rounded-md border border-gray-300 bg-white px-2.5 py-1 font-mono text-xs
                   font-medium text-gray-700 transition-colors hover:border-royal hover:text-royal"
                            >
                                {s}
                            </li>
                        ))}
                    </ul>
                </motion.div>

                {/* Resume */}
                <motion.div {...fadeUp(0.5)} className="mt-7 flex justify-center xl:justify-start">
                    <motion.a
                        href="/Resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="resume-btn group relative inline-flex items-center gap-2 rounded-full
               bg-royal px-7 py-3 text-base font-semibold text-ivory
               transition-colors duration-300 hover:bg-navy"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.4, ease: EASE }}
                    >
                        <Download className="relative z-10 h-5 w-5 transition-transform duration-300 group-hover:translate-y-0.5" />
                        <span className="relative z-10">Download Resume</span>
                    </motion.a>
                </motion.div>

                {/* Socials */}
                <motion.div
                    {...fadeUp(0.6)}
                    className="mt-7 flex justify-center gap-3 sm:gap-4 xl:justify-start"
                >
                    {SOCIAL_LINKS.map(({ icon: Icon, label, href, color }) => (
                        <motion.a
                            key={label}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={label}
                            className={`rounded-full border border-gray-300 bg-white p-2.5 text-gray-600
                          transition-colors duration-300 hover:border-royal sm:p-3 ${color}`}
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ duration: 0.3, ease: EASE }}
                        >
                            <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                        </motion.a>
                    ))}
                </motion.div>
            </div>
        </div>
    </section>
);

export default Header;