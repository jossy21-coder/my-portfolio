"use client";

import { useMemo, useState } from "react";
import type { NeedFilter } from "@/data/site";
import { filterProjects } from "@/data/projects";
import { CommandPalette, useCommandPalette } from "@/components/layout/CommandPalette";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ProgressNav } from "@/components/layout/ProgressNav";
import { About } from "@/components/sections/About";
import { AICapabilities } from "@/components/sections/AICapabilities";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { HowIWork } from "@/components/sections/HowIWork";
import { Journey } from "@/components/sections/Journey";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { Skills } from "@/components/sections/Skills";

export function HomePage() {
  const [needFilter, setNeedFilter] = useState<NeedFilter>("all");
  const { open, openPalette, closePalette } = useCommandPalette();

  const filteredProjects = useMemo(
    () => filterProjects(needFilter),
    [needFilter],
  );

  return (
    <>
      <Header onOpenCommand={openPalette} />
      <ProgressNav />
      <CommandPalette open={open} onClose={closePalette} />

      <main>
        <Hero />
        <Journey />
        <AICapabilities />
        <Projects
          projects={filteredProjects}
          needFilter={needFilter}
          onNeedChange={setNeedFilter}
        />
        <Services />
        <HowIWork />
        <Skills />
        <About />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
