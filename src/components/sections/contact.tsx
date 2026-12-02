import {
  IconArrowUpRight,
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandX,
  IconFileText,
  IconMail,
} from "@tabler/icons-react";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { contact, profile } from "@/data/portfolio";

export function Contact() {
  const links = [
    { label: "GitHub", href: contact.github, icon: IconBrandGithub },
    { label: "LinkedIn", href: contact.linkedin, icon: IconBrandLinkedin },
    { label: "X", href: contact.twitter, icon: IconBrandX },
  ].filter((l) => l.href);

  return (
    <section id="contact" className="px-5 pb-12">
      <div className="relative mx-auto flex max-w-6xl flex-col items-center overflow-hidden rounded-3xl border border-transparent bg-neutral-950 px-6 py-20 text-center md:py-28 dark:border-neutral-800">
        <BackgroundBeams />
        <div className="relative z-10 max-w-xl">
          <p className="mb-3 flex items-center justify-center gap-3 font-mono text-xs tracking-widest text-emerald-400 uppercase">
            <span className="text-neutral-600">05</span>
            <span className="h-px w-8 bg-emerald-400/40" />
            Next steps
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-balance text-white md:text-5xl">
            Have a problem worth solving?
          </h2>
          <p className="mt-4 text-neutral-400 md:text-lg">
            Internships, freelance work, research or a hackathon team: my inbox is open, and email is the fastest way
            to reach me.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex max-w-full items-center gap-2 rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-emerald-300"
            >
              <IconMail size={18} className="shrink-0" /> Get in touch
            </a>
            {contact.github && (
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-700 px-5 py-3 text-sm font-medium text-neutral-200 transition hover:border-emerald-400 hover:text-white"
              >
                <IconBrandGithub size={18} /> GitHub profile <IconArrowUpRight size={14} />
              </a>
            )}
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                className="inline-flex items-center gap-2 rounded-full border border-neutral-700 px-5 py-3 text-sm font-medium text-neutral-200 transition hover:border-emerald-400 hover:text-white"
              >
                <IconFileText size={18} /> Résumé (PDF)
              </a>
            )}
          </div>
          <p className="mt-5 font-mono text-xs break-all text-neutral-500">{contact.email}</p>

          {links.length > 1 && (
            <div className="mt-6 flex justify-center gap-3">
              {links.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${profile.name} on ${label}`}
                  className="grid size-11 place-items-center rounded-full border border-neutral-700 text-neutral-300 transition hover:border-emerald-400 hover:text-white"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
      <footer className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-2 font-mono text-xs text-neutral-500 sm:flex-row">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>
          Built with Next.js &amp;{" "}
          <a href="https://ui.aceternity.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
            Aceternity UI
          </a>
        </span>
      </footer>
    </section>
  );
}
