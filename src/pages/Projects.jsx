import React from "react";
import {
  motion,
  useReducedMotion,
} from "framer-motion";
import { EASE } from "../lib/motion";
import { Globe } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const projects = [
  {
    id: 10,
    title: "Kalyana Azhaipu",
    description:
      "Interactive digital wedding invitations with six animated themes, shared with guests as one WhatsApp link.",
    tech: ["React", "MongoDB"],
    demo: "https://invitationsforall.vercel.app/",
    image: "https://res.cloudinary.com/dlfan4caj/image/upload/v1798126555/kalyana-azhaipu_atiprs.jpg",
  },
  {
    id: 1,
    title: "Evol Chat Application",
    description:
      "Evol is a simple and fast real-time chat application that allows users to send and receive messages instantly. It is designed to be easy to use, reliable, and responsive, providing a smooth communication experience for everyday use.",
    tech: ["ReactNative", "Node.js", "Express.js", "MongoDB"],
    demo: "https://drive.google.com/file/d/1fRGd5Riap_GidlLeHzQIJ86vj1SR60vm/view?usp=sharing",
    image: "https://res.cloudinary.com/dlfan4caj/image/upload/v1767320579/college_projects/chef_1767320547689.jpg",
  },
  {
    id: 2,
    title: "LesShop",
    description:
      "LesShop is a user-friendly e-commerce platform that connects local startups with customers to boost visibility and sales. It enables easy product browsing, secure ordering, and fast delivery through a dedicated seller and delivery system.",
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
    demo: "https://lesshop.vercel.app/",
    image: "https://res.cloudinary.com/dlfan4caj/image/upload/v1767203759/localestartupe_cabyfj.png",
  },
  {
    id: 3,
    title: "Pickbazar Website",
    description:
      "Pickbazar is a React e-commerce Landing Page that allows users to browse products, place orders, and manage their shopping experience seamlessly.",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    demo: "https://project-tptk.onrender.com",
    image: "https://res.cloudinary.com/dlfan4caj/image/upload/v1767204235/pickbazar_kdyhfw.png",
  },
  {
    id: 4,
    title: "V Print Tech",
    description:
      "V Print Tech is a printing offset website developed using the MERN stack in collaboration with Satheeshbabu.",
    tech: ["Reactjs", "Nodejs", "Expressjs", "Mongodb"],
    demo: "https://vprinttech.netlify.app/",
    image: "https://res.cloudinary.com/dlfan4caj/image/upload/v1767203772/vprinttech_f7nggk.png",
  },
  {
    id: 5,
    title: "Tancet Quiz",
    description:
      "The TANCET Quiz Website is an interactive platform designed to help students prepare for the Tamil Nadu Common Entrance Test with mock tests, instant results, and anti-cheating features. It offers a seamless, mobile-friendly experience with real-time assessments and performance analytics.",
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
    demo: "https://tancetquiz.vercel.app",
    image: "https://res.cloudinary.com/dlfan4caj/image/upload/v1767203758/tancet_ynnaia.png",
  },
  {
    id: 6,
    title: "Expenses Tracker",
    description:
      "An expense tracker website that uses JavaScript to manage and store user data locally in the browser's local storage for easy access and tracking.",
    tech: ["HTML", "CSS", "JavaScript"],
    demo: "https://sudhakar-portfolio.vercel.app/expensetracker",
    image: "https://res.cloudinary.com/dlfan4caj/image/upload/v1792326727/expensetracker_ykujz1.png",
  },
  {
    id: 7,
    title: "Crackers Website",
    description:
      "A Crackers Website built using HTML, CSS, and JavaScript that allows users to browse, select, and purchase various firecrackers online with an interactive and responsive design.",
    tech: ["HTML", "CSS", "JavaScript"],
    demo: "https://sudhakar-portfolio.vercel.app/jsscrackers",
    image: "https://res.cloudinary.com/dlfan4caj/image/upload/v1767203773/jsscrackers_vsocnr.png",
  },
  {
    id: 8,
    title: "TNEB Bill Calculator",
    description:
      "A TNEB Bill Calculator Website built using HTML and CSS that helps users calculate their Tamil Nadu Electricity Board (TNEB) bill based on consumption and tariff rates.",
    tech: ["HTML", "CSS", "JavaScript"],
    demo: "https://sudhakar-portfolio.vercel.app/tneb",
    image: "https://res.cloudinary.com/dlfan4caj/image/upload/v1792326727/tneb_eenbxk.png",
  },
  {
    id: 9,
    title: "Simple Calculator",
    description:
      "A Calculator Website built using HTML and CSS that provides a user-friendly interface for performing basic arithmetic operations and simple calculations.",
    tech: ["HTML", "CSS", "JavaScript"],
    demo: "https://sudhakar-portfolio.vercel.app/calculator",
    image: "https://res.cloudinary.com/dlfan4caj/image/upload/v1792326726/calculator_bj2mbd.png",
  },
];

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

const Projects = () => {
  const reduce = useReducedMotion();



  return (
    <section
      id="projects"
      className="relative isolate overflow-hidden px-6 pb-20 pt-10 text-gray-900 md:px-12"
    >
      <div className="relative z-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-14 text-center"
        >
          <p className="mb-4 flex items-center justify-center gap-3 font-mono text-xs font-medium tracking-[0.3em] text-gold" aria-hidden="true">
            <span className="h-px w-8 bg-gold/50" />03<span className="h-px w-8 bg-gold/50" />
          </p>
          <h2 className="inline-block text-4xl font-extrabold text-darkblue-800 sm:text-5xl">
            Projects
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mx-auto mt-3 h-1 w-20 origin-center rounded-full bg-gold"
          />
          <p className="mt-4 text-lg text-gray-600">
            Things I have built for real users, clients, and college work.
          </p>
        </motion.div>

        {/* Project Grid */}
        <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={reduce ? undefined : { y: -6 }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.12, ease: EASE }}
              viewport={{ once: true, amount: 0.15 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-colors duration-300 hover:border-lightblue-300"
            >
              {/* Project Image in a simple browser frame */}
              <div className="border-b border-gray-200 bg-gray-50">
                <div className="flex h-7 items-center gap-1.5 px-3" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-gray-300" />
                  <span className="h-2 w-2 rounded-full bg-gray-300" />
                  <span className="h-2 w-2 rounded-full bg-gray-300" />
                </div>
                <div className="relative h-44 overflow-hidden bg-gray-100">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-premium group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              {/* Project Details */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="mb-2 text-2xl font-semibold text-darkblue-800">{project.title}</h3>
                  <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-gray-600" title={project.description}>
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="mb-5 flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <motion.span
                        key={tech}
                        initial={reduce ? false : { opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + i * 0.06, duration: 0.6, ease: EASE }}
                        className="rounded-full border border-lightblue-200 bg-lightblue-50 px-3 py-1 text-xs font-medium text-darkblue-600"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Live button */}
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-medium text-ivory transition-colors duration-300 hover:bg-royal"
                >
                  <Globe
                    size={18}
                    className="transition-transform duration-300 group-hover/btn:-translate-y-0.5"
                  />
                  <span>View Live</span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;