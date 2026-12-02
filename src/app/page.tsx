import { IconBriefcase, IconCode, IconHome, IconMail, IconUser } from "@tabler/icons-react";
import { FloatingNav } from "@/components/ui/floating-navbar";
import { ThemeToggle } from "@/components/theme-toggle";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Projects } from "@/components/sections/projects";
import { Experience } from "@/components/sections/experience";
import { Contact } from "@/components/sections/contact";

const navItems = [
  { name: "Home", link: "#home", icon: <IconHome size={18} /> },
  { name: "About", link: "#about", icon: <IconUser size={18} /> },
  { name: "Projects", link: "#projects", icon: <IconCode size={18} /> },
  { name: "Experience", link: "#experience", icon: <IconBriefcase size={18} /> },
  { name: "Contact", link: "#contact", icon: <IconMail size={18} /> },
];

export default function Home() {
  return (
    <>
      <FloatingNav navItems={navItems} action={<ThemeToggle />} />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
