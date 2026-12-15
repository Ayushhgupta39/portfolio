import About from "@/components/about";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import Header from "@/components/header";
import Hero from "@/components/hero";
import Projects from "@/components/projects";
import Services from "@/components/Services";
import Skills from "@/components/Skills";
import Timeline from "@/components/Timeline";
import { Portfolio } from "@/utils/interface";

export default async function Home() {
  const portfolio = (await import("@/data.json")).default;

  const {
    about,
    services,
    skills,
    projects,
    achievements,
    social_handles,
    timeline,
    email,
  } = portfolio as Portfolio;

  return (
    <main className="relative">
      <Header social={social_handles} />
      <Hero about={about} />
      <About about={about} timeline={timeline} />
      <Projects projects={projects} />
      <Timeline timeline={timeline} />
      <Skills skills={skills} />
      <Achievements achievements={achievements} />
      <Services services={services} />
      <Contact email={email} social_handle={social_handles} about={about} />
    </main>
  );
}
