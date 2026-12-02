import { IconBrandGithub, IconBrandLinkedin, IconBrandX, IconMail } from "@tabler/icons-react";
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
      <div className="relative mx-auto flex max-w-6xl flex-col items-center overflow-hidden rounded-3xl border border-transparent bg-neutral-950 px-6 dark:border-neutral-800 py-20 text-center md:py-28">
        <BackgroundBeams />
        <div className="relative z-10 max-w-xl">
          <p className="mb-2 text-sm font-medium tracking-wide text-emerald-400 uppercase">Contact</p>
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-5xl">Let&apos;s build something</h2>
          <p className="mt-4 text-neutral-400 md:text-lg">
            Open to internships, freelance work and hackathon teams. The fastest way to reach me is email.
          </p>
          <a
            href={`mailto:${contact.email}`}
            className="mt-8 inline-flex max-w-full items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold break-all text-neutral-900 transition hover:bg-emerald-100"
          >
            <IconMail size={18} className="shrink-0" /> {contact.email}
          </a>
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
        </div>
      </div>
      <footer className="mx-auto mt-10 max-w-6xl text-center text-sm text-neutral-500">
        © {new Date().getFullYear()} {profile.name}. Built with Next.js and{" "}
        <a href="https://ui.aceternity.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
          Aceternity UI
        </a>
        .
      </footer>
    </section>
  );
}
