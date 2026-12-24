import React, { useRef } from "react";
import {
  motion,
  useSpring,
  useScroll,
  useReducedMotion,
} from "framer-motion";
import { EASE } from "../lib/motion";
import { Briefcase, Code, Laptop, GraduationCap } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const experiences = [
  {
    id: 1,
    role: "Senior Full Stack Engineer",
    company: "AiimTech Software Systems",
    duration: "9th June 2025 – Present",
    current: true,
    description:
      "Developing and maintaining full-stack web and mobile applications using the MERN Stack and React Native. Collaborating with teams to build scalable and user-friendly solutions.",
    icon: Code,
    tone: "text-darkblue-500 bg-lightblue-50",
  },
  {
    id: 2,
    role: "Freelance, Trainer & Mentor",
    company: "Self-employed",
    duration: "17th Dec 2024 – Present",
    current: true,
    description:
      "Freelancing as a Full Stack Engineer and Technical Mentor, contributing to live and academic projects while guiding students through project development, hands-on training, and technical doubt resolution in Java, React, Node.js, MongoDB, and Python.",
    icon: Laptop,
    tone: "text-lightblue-500 bg-lightblue-100",
  },
  {
    id: 3,
    role: "Final Year Project",
    company: "College Major Project",
    duration: "2024 – 2025",
    description:
      "Developed a full-stack e-commerce platform with React.js, React Native, Node.js, Express.js, and MongoDB, featuring web apps for admins and sellers and mobile apps for users and delivery personnel. Gained practical experience in API integration, authentication, and scalable architecture.",
    icon: GraduationCap,
    tone: "text-darkblue-700 bg-lightblue-100",
  },
  {
    id: 4,
    role: "Intern - Web Developer",
    company: "Mini Projects",
    duration: "2023",
    description:
      "Developed a live website for VPrintTech Offset during my internship using React, Node.js, Express.js, and MongoDB, gaining practical experience in full-stack web development and backend integration.",
    icon: Briefcase,
    tone: "text-gray-700 bg-gray-100",
  },
];

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

const Experience = () => {
  const reduce = useReducedMotion();
  const timelineRef = useRef(null);


  // timeline fills as you scroll
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 70%", "end 70%"],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });


  return (
    <section
      id="experience"
      className="relative isolate overflow-hidden py-10 text-gray-900"
    >
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto mb-12 max-w-2xl text-center sm:mb-16"
        >
          <p className="mb-4 flex items-center justify-center gap-3 font-mono text-xs font-medium tracking-[0.3em] text-gold" aria-hidden="true">
            <span className="h-px w-8 bg-gold/50" />02<span className="h-px w-8 bg-gold/50" />
          </p>
          <h2 className="inline-block text-4xl font-extrabold text-darkblue-800 sm:text-5xl">
            Experience
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mx-auto mt-3 h-1 w-20 origin-center rounded-full bg-gold"
          />
          <p className="mt-4 text-base leading-relaxed text-gray-600 sm:text-lg">
            From internship projects to building products for real clients and mentoring students.
          </p>
        </motion.div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          {/* base line */}
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-2 top-0 w-px sm:left-6 -translate-x-1/2 bg-gray-200 md:left-1/2"
          />
          {/* progress line (fills while scrolling) */}
          <div className="absolute bottom-0 left-2 top-0 w-0.5 sm:left-6 -translate-x-1/2 md:left-1/2">
            <motion.div
              aria-hidden="true"
              style={{ scaleY: reduce ? 1 : fill }}
              className="h-full w-full origin-top rounded-full bg-royal"
            />
          </div>

          <ol className="space-y-10 sm:space-y-12">
            {experiences.map((exp, index) => {
              const Icon = exp.icon;
              const isLeft = index % 2 === 0;

              return (
                <motion.li
                  key={exp.id}
                  /* comes in one by one from the sides */
                  initial={{ opacity: 0, x: isLeft ? -100 : 100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.8, ease: EASE }}
                  className="relative pl-8 sm:pl-14 md:grid md:grid-cols-2 md:pl-0"
                >
                  {/* Dot */}
                  <span className="absolute left-2 top-7 z-10 sm:left-6 -translate-x-1/2 md:left-1/2">
                    <motion.span
                      initial={reduce ? false : { scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, ease: EASE, delay: 0.3 }}
                      className="relative block h-4 w-4 rounded-full border-[3px] border-white bg-darkblue-500"
                    />
                  </span>

                  {/* Card */}
                  <div
                    className={
                      isLeft ? "md:col-start-1 md:pr-12" : "md:col-start-2 md:pl-12"
                    }
                  >
                    <article
                      className={`group rounded-2xl border border-gray-200 bg-white p-5 transition-all duration-300
                                  hover:border-lightblue-300 sm:p-6
                                  ${isLeft ? "md:text-right" : "md:text-left"}`}
                    >
                      <div
                        className={`mb-3 flex items-center gap-3 ${isLeft ? "md:flex-row-reverse" : ""}`}
                      >
                        <span
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 ${exp.tone}`}
                        >
                          <Icon size={24} />
                        </span>
                        <h3 className="text-lg font-semibold leading-snug text-darkblue-800 sm:text-xl">
                          {exp.role}
                        </h3>
                      </div>

                      <p className="font-medium text-darkblue-500">{exp.company}</p>

                      <p
                        className={`mb-3 mt-2 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-gray-600 ${
                          isLeft ? "md:ml-auto" : ""
                        }`}
                      >
                        {exp.current && (
                          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                        )}
                        {exp.duration}
                      </p>

                      <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
                        {exp.description}
                      </p>
                    </article>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Experience;