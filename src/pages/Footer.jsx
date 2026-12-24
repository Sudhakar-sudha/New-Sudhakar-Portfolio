import React, { Suspense, lazy } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Instagram,
  Phone,
  MapPin,
  MessageCircle,
  Home,
  User,
  Briefcase,
  Folder,
  Code,
  BookOpen,
  Award,
} from "lucide-react";

const DotWave = lazy(() => import("../components/DotWave"));

const Footer = () => {
  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/Sudhakar-sudha",
      label: "GitHub - Sudhakar",
      color: "hover:text-gold",
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/sudhakar89/",
      label: "LinkedIn - Sudhakar",
      color: "hover:text-gold",
    },
    {
      icon: MessageCircle,
      href: "https://wa.me/917092238804",
      label: "WhatsApp - Sudhakar",
      color: "hover:text-gold",
    },
    {
      icon: Mail,
      href: "mailto:sudhakarsudha8672@gmail.com",
      label: "Email Sudhakar",
      color: "hover:text-gold",
    },
    {
      icon: Instagram,
      href: "https://www.instagram.com/frds_call_me_sudha",
      label: "Instagram - Sudhakar",
      color: "hover:text-gold",
    },
  ];

  const quickLinks = [
    { name: "Home", href: "#home", icon: Home },
    { name: "About", href: "#about", icon: User },
    { name: "Experience", href: "#experience", icon: Briefcase },
    { name: "Projects", href: "#projects", icon: Folder },
    { name: "Skills", href: "#skills", icon: Code },
    { name: "Education", href: "#education", icon: BookOpen },
    { name: "Certificates", href: "#certificates", icon: Award },
    { name: "Contact", href: "#contact", icon: Mail },
  ];

  return (
    <footer className="relative bg-navy text-gray-300 pt-10 pb-24 sm:pb-10 px-6 overflow-hidden">
      {/* Rolling dot field (Three.js) */}
      <Suspense fallback={null}>
        <DotWave color="#f7f6f2" opacity={0.14} size={1.8} />
      </Suspense>

      {/* Main Footer Grid (left aligned on phone, same as before on laptop) */}
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 text-left">
        {/* Section 1 - About */}
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-ivory mb-4">
            Sudhakar
          </h2>
          <p className="text-gray-400 leading-relaxed text-sm md:text-base">
            <span className="text-ivory font-medium">Senior Full Stack Engineer</span> from Sivakasi, building web and mobile
            apps with React, React Native, Node.js and the MERN stack for startups,
            local businesses and students.
          </p>

          <a
            href="mailto:sudhakarsudha8672@gmail.com"
            className="mt-6 inline-block px-6 py-2 rounded-lg border border-gold text-gold text-sm font-medium transition-colors duration-300 hover:bg-gold hover:text-navy"
          >
            Let’s work together
          </a>
        </div>

        {/* Section 2 - Quick Links */}
        <div>
          <h4 className="text-lg font-semibold text-ivory mb-4">Quick Links</h4>
          <ul className="space-y-3">
            {quickLinks.map((link, index) => (
              <li
                key={index}
                className="transition-transform duration-500 ease-premium hover:translate-x-1"
              >
                <a
                  href={link.href}
                  className="flex items-center gap-2 text-gray-400 hover:text-gold transition-colors justify-start text-sm md:text-base"
                >
                  <link.icon className="w-4 h-4" />
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Section 3 - Contact & Social */}
        <div>
          <h4 className="text-lg font-semibold text-ivory mb-4">Let’s Connect</h4>

          <div className="border border-white/10 p-6 rounded-2xl">
            <div className="space-y-4 text-sm md:text-base">

              <div className="flex items-center gap-3 justify-start">
                <MapPin className="text-gold w-5 h-5 shrink-0" />
                <p>Sivakasi, Virudhunagar, Tamil Nadu, India</p>
              </div>
              <div className="flex items-center gap-3 justify-start">
                <Phone className="text-gold w-5 h-5 shrink-0" />
                <a href="tel:+917092238804" className="hover:text-gold transition">
                  +91 70922 38804
                </a>
              </div>

              <div className="flex items-center gap-3 justify-start">
                <Mail className="text-gold w-5 h-5 shrink-0" />
                <a
                  href="mailto:sudhakarsudha8672@gmail.com"
                  className="min-w-0 hover:text-gold transition [overflow-wrap:anywhere]"
                >
                  sudhakarsudha8672@gmail.com
                </a>
              </div>
            </div>

            {/* Social Icons - Fully Responsive Grid */}
            <div className="mt-8 grid grid-cols-6 gap-3 w-full max-w-md mx-0">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className={`
          group flex items-center justify-center
          w-full aspect-square max-w-[56px] mx-0 md:mx-auto
          rounded-xl
          border border-white/10
          text-gray-300
          ${social.color}
          transition-colors duration-300
          hover:border-gold
          active:scale-95
        `}
                  >
                    <Icon
                      className="w-5 h-5 sm:w-6 sm:h-6 "
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="w-full h-px bg-white/10 my-10"></div>

      {/* Bottom Note */}
      <div className="text-center text-gray-400 text-sm px-4">
        © {new Date().getFullYear()}{" "}
        <span className="text-ivory font-medium">Sudhakar</span>. All rights
        reserved.
      </div>
    </footer>
  );
};

export default Footer;