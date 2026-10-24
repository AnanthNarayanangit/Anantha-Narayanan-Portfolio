import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons.jsx";
import { profile } from "../data/profile.js";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-line">
      <span
        aria-hidden="true"
        className="monogram-mark pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 text-[22vw] font-semibold leading-none text-paper/[0.03] sm:text-[14rem]"
      >
        NV
      </span>

      <div className="container-edit relative flex flex-col gap-8 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-xl text-paper">{profile.name}</p>
          <p className="label-meta mt-2">{profile.title}</p>
        </div>

        <div className="flex items-center gap-5">
          {profile.github && (
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-muted transition hover:text-signal"
            >
              <GithubIcon size={18} />
            </a>
          )}
          {profile.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-muted transition hover:text-signal"
            >
              <LinkedinIcon size={18} />
            </a>
          )}
          {profile.email && (
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="text-muted transition hover:text-signal"
            >
              <Mail size={18} />
            </a>
          )}
        </div>
      </div>
      <div className="container-edit flex flex-col gap-2 border-t border-line py-6 text-xs text-muted md:flex-row md:items-center md:justify-between">
        <p>© {year} {profile.name}</p>
        <p className="font-mono">Designed &amp; built with code.</p>
      </div>
    </footer>
  );
}
