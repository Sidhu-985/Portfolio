import {
  IconBriefcase,
  IconCode,
  IconHome,
  IconMail,
  IconUser,
} from "@tabler/icons-react";
import { FloatingNav } from "@/components/ui/floating-navbar";
import { ThemeToggle } from "@/components/theme-toggle";
import { Hero } from "@/components/sections/hero";
import { Highlights } from "@/components/sections/highlights";
import { About } from "@/components/sections/about";
import { Projects } from "@/components/sections/projects";
import { Experience } from "@/components/sections/experience";
import { Contact } from "@/components/sections/contact";
import { Book } from "@/components/ui/book-page";
import { profile } from "@/data/portfolio";

const pages = [
  <Hero key="hero" />,
  <Highlights key="highlights" />,
  <About key="about" />,
  <Projects key="projects" />,
  <Experience key="experience" />,
  <Contact key="contact" />,
];

const navItems = [
  { name: "Home", link: "#home", icon: <IconHome size={18} /> },
  { name: "About", link: "#about", icon: <IconUser size={18} /> },
  { name: "Work", link: "#projects", icon: <IconCode size={18} /> },
  { name: "Journey", link: "#experience", icon: <IconBriefcase size={18} /> },
  { name: "Contact", link: "#contact", icon: <IconMail size={18} /> },
];

const brand = (
  <a
    href="#home"
    className="flex items-center gap-2"
    aria-label={`${profile.name}, back to top`}
  >
    <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-emerald-400 to-cyan-600 font-mono text-xs font-bold text-white">
      {profile.initials}
    </span>
  </a>
);

export default function Home() {
  return (
    <>
      <FloatingNav navItems={navItems} brand={brand} action={<ThemeToggle />} />
      {/* the sections are pages of a book: scrolling turns them over in place */}
      <Book pages={pages} />
    </>
  );
}
