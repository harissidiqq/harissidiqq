import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";

const linkClass = "text-muted transition-colors hover:text-ink";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="page-container flex flex-col items-start justify-between gap-4 py-8 sm:flex-row sm:items-center">
        <p className="font-mono text-sm text-muted">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <div className="flex items-center gap-5">
          <a href={profile.socials.linkedin} aria-label="LinkedIn" className={linkClass} target="_blank" rel="noreferrer">
            <Linkedin size={18} />
          </a>
         <a
            href={`https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(profile.email)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Mail size={20} className="transition-transform group-hover:-rotate-6" />
          </a>
        </div>
      </div>
    </footer>
  );
}
