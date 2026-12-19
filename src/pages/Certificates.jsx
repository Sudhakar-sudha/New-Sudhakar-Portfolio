import React from "react";
import {
  motion,
  useReducedMotion,
} from "framer-motion";
import { EASE } from "../lib/motion";
import { Award, ExternalLink, Calendar } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const certificates = [
  {
    title: "Diploma in Computer Application",
    issuer: "Mannivel Institute",
    date: "2022",
    image: "./Certificates/DCA.jpg",
    description:
      "Learned basic C and C++ programming along with Microsoft Word, Excel, and PowerPoint.",
    link: "https://drive.google.com/file/d/1UmEue6JSl7zBooJiwNnUA4k2tkRiWgkw/view",
  },
  {
    title: "Diploma in Computer Hardware and Servicing",
    issuer: "Ayya Nadar Janaki Ammal College, Sivakasi",
    date: "2023",
    image: "./Certificates/ANJAC.jpg",
    description:
      "Gained practical knowledge in computer hardware and basic software servicing.",
    link: "https://drive.google.com/file/d/1_ODQjOKBf1ODgLzRgK5T-g_N0UcSVCoy/view",
  },
  {
    title: "Diploma in Desktop Publishing",
    issuer: "Easy Computers, Sivakasi",
    date: "2023",
    image: "./Certificates/DTP.jpg",
    description:
      "Learned Coral Draw and Adobe Photoshop for professional graphic design projects.",
    link: "https://drive.google.com/file/d/12S8eTWqCqVX_rS9WJdxJBLvn67c8ZmRr/view",
  },
  {
    title: "Python",
    issuer: "Ayya Nadar Janaki Ammal College",
    date: "2023",
    image: "./Certificates/python.jpg",
    description:
      "Explored Python basics, including libraries like NumPy and Matplotlib.",
    link: "https://drive.google.com/file/d/18Ztt7jbIgvprVPQjxrRRHldV8NDS2UN6/view?usp=sharing",
  },
  {
    title: "Data Structures and Algorithms using Java",
    issuer: "NPTEL",
    date: "2024",
    image: "./Certificates/DSA.jpg",
    description:
      "Learned core data structures and algorithms and applied them with Java.",
    link: "https://drive.google.com/file/d/1jfzDARPlOOqKqvzyRsgZaF03qMAl2VEA/view?usp=sharing",
  },
  {
    title: "Cloud Computing",
    issuer: "NPTEL",
    date: "2025",
    image: "./Certificates/CloudComputing.jpg",
    description:
      "Learned core cloud computing concepts such as virtualization, cloud service models, scalability, and secure deployment of cloud-based applications.",
    link: "https://drive.google.com/file/d/1-neLF14ZfKIBPBr9TbyyKlPvH8X7ws_3/view?usp=sharing",
  },
];

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

const Certificates = () => {
  const reduce = useReducedMotion();



  return (
    <section
      id="certificates"
      className="relative isolate overflow-hidden px-4 pb-20 pt-10 text-gray-900 sm:px-6"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          className="mb-14 text-center"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-4 flex items-center justify-center gap-3 font-mono text-xs font-medium tracking-[0.3em] text-gold" aria-hidden="true">
            <span className="h-px w-8 bg-gold/50" />06<span className="h-px w-8 bg-gold/50" />
          </p>
          <h2 className="inline-block text-4xl font-extrabold text-darkblue-800 sm:text-5xl">
            Certificates &amp; Achievements
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mx-auto mt-3 h-1 w-24 origin-center rounded-full bg-gold"
          />
          <p className="mt-4 text-lg text-gray-600">
            Courses and diplomas I have completed to build my skills.
          </p>
        </motion.div>

        {/* Certificates Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, index) => (
            <motion.article
              key={cert.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={reduce ? undefined : { y: -6 }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.12, ease: EASE }}
              viewport={{ once: true, amount: 0.15 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-colors duration-300 hover:border-lightblue-300"
            >
              {/* Certificate Image (opens the certificate) */}
              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${cert.title} certificate`}
                className="relative block h-52 overflow-hidden border-b border-gray-100 bg-gray-100"
              >
                <img
                  src={cert.image}
                  alt={`${cert.title} certificate`}
                  loading="lazy"
                  className="h-full w-full object-contain p-2 transition-transform duration-700 ease-premium group-hover:scale-[1.03]"
                />
                <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-white">
                  <Award className="h-5 w-5 text-darkblue-500" />
                </span>
              </a>

              {/* Certificate Content */}
              <div className="flex flex-1 flex-col p-5">
                <span className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-lightblue-200 bg-lightblue-50 px-3 py-1 text-xs font-medium text-darkblue-600">
                  <Calendar className="h-3.5 w-3.5" />
                  {cert.date}
                </span>

                <h3 className="mb-1 text-lg font-bold leading-snug text-darkblue-800">
                  {cert.title}
                </h3>
                <p className="mb-3 text-sm font-semibold text-darkblue-500">{cert.issuer}</p>

                <p className="mb-5 text-sm leading-relaxed text-gray-600">
                  {cert.description}
                </p>

                <motion.a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={reduce ? undefined : { scale: 0.98 }}
                  className="group/btn mt-auto inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-medium text-ivory transition-colors duration-300 hover:bg-royal"
                >
                  <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  <span>View Certificate</span>
                </motion.a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;