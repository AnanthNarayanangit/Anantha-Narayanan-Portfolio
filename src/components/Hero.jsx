import { motion } from "framer-motion";
import { ArrowDown, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons.jsx";
import EngineeringGraphic from "./EngineeringGraphic.jsx";
import { profile } from "../data/profile.js";

const EASE = [0.22, 1, 0.36, 1];

export default function Hero() {
  const metadata = [profile.focus, profile.title];

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pb-16 pt-36"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute right-[6%] top-1/4 h-2 w-2 bg-signal"
        animate={{ opacity: [0.2, 0.9, 0.2] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container-edit relative z-10 grid gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-1.5"
          >
            {metadata.map((line) => (
              <p key={line} className="label-meta">
                <span className="text-signal">/</span> {line.toUpperCase()}
              </p>
            ))}
            <p className="label-meta flex items-center gap-1.5">
              <MapPin size={12} className="text-signal" /> Chennai, India
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            className="mt-8 font-display text-[14vw] font-medium leading-[0.92] tracking-tight text-paper sm:text-7xl md:text-7xl"
          >
            N V ANANTHA
            <br />
            NARAYANAN
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 font-display text-xl font-medium uppercase tracking-tight text-signal sm:text-2xl"
          >
            Full Stack Developer
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8 max-w-md text-muted"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center bg-paper px-6 py-3 text-sm font-medium text-ink transition hover:bg-signal"
            >
              View Projects
            </a>
            {profile.resumeUrl ? (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center border border-line px-6 py-3 text-sm font-medium text-paper transition hover:border-signal hover:text-signal"
              >
                View Resume
              </a>
            ) : (
              <span className="inline-flex items-center border border-dashed border-line px-6 py-3 text-sm text-muted">
                Resume coming soon
              </span>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-8 flex items-center gap-5"
          >
            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 label-meta hover:text-signal"
              >
                <LinkedinIcon size={14} /> LinkedIn
              </a>
            )}
            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-1.5 label-meta hover:text-signal"
              >
                <Mail size={14} /> Email
              </a>
            )}
            {profile.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 label-meta hover:text-signal"
              >
                <GithubIcon size={14} /> GitHub
              </a>
            )}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: EASE }}
          className="hidden lg:block"
        >
          <EngineeringGraphic />
        </motion.div>
      </div>

      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted"
      >
        <ArrowDown size={16} />
      </motion.div>
    </section>
  );
}
