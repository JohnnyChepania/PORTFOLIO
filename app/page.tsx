import { Header } from "@/components/portfolio/Header";
import { Hero } from "@/components/portfolio/Hero";
import { ProjectsSection } from "@/components/portfolio/ProjectsSection";
import { Services } from "@/components/portfolio/Services";
import { ContactFooter } from "@/components/portfolio/ContactFooter";
import { Faq } from "@/components/portfolio/Faq";
import { JsonLd } from "@/components/portfolio/JsonLd";
import { homeFaq, services } from "@/data/services";
import { projects } from "@/data/projects";
import { SITE, UPDATED, faqPage, personId } from "@/lib/site";
import { PortfolioAssistant } from "@/components/ai/PortfolioAssistant";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProjectsSection />
        <Services />
        <Faq items={homeFaq} />
      </main>
      <ContactFooter />
      <PortfolioAssistant />
      <JsonLd graph={[
        { "@type": "ProfilePage", "@id": `${SITE}/#webpage`, url: SITE, name: "Создание сайтов под ключ, Telegram-ботов и AI-сервисов", inLanguage: "ru", dateModified: UPDATED, mainEntity: { "@id": personId }, isPartOf: { "@id": `${SITE}/#website` } },
        { "@type": "ItemList", name: "Услуги", itemListElement: services.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.h1, url: `${SITE}/uslugi/${item.slug}` })) },
        { "@type": "ItemList", name: "Работы", itemListElement: projects.map((project, index) => ({ "@type": "ListItem", position: index + 1, name: `${project.kind} ${project.title}`, url: `${SITE}/raboty/${project.id}` })) },
        faqPage(homeFaq),
      ]} />
    </>
  );
}
