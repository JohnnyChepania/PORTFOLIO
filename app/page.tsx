import { Header } from "@/components/portfolio/Header";
import { Hero } from "@/components/portfolio/Hero";
import { ProjectsSection } from "@/components/portfolio/ProjectsSection";
import { Services } from "@/components/portfolio/Services";
import { ContactFooter } from "@/components/portfolio/ContactFooter";
import { PortfolioAssistant } from "@/components/ai/PortfolioAssistant";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProjectsSection />
        <Services />
      </main>
      <ContactFooter />
      <PortfolioAssistant />
    </>
  );
}
