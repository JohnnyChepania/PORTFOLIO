import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { ContactFooter } from "@/components/portfolio/ContactFooter";
import { Faq } from "@/components/portfolio/Faq";
import { Header } from "@/components/portfolio/Header";
import { JsonLd } from "@/components/portfolio/JsonLd";
import { WorkTiles } from "@/components/portfolio/WorkTiles";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { SITE, TELEGRAM, breadcrumbs, faqPage, personId } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};
  const url = `/uslugi/${slug}`;
  const images = [{ url: "/og.jpg", width: 1200, height: 630, alt: service.h1 }];
  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: url },
    openGraph: { title: service.title, description: service.description, url, type: "website", locale: "ru_RU", siteName: "Валера Масюта", images },
    twitter: { card: "summary_large_image", title: service.title, description: service.description, images: ["/og.jpg"] },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  const url = `${SITE}/uslugi/${slug}`;

  return (
    <>
      <Header />
      <main className="inner">
        <section className="wrap inner-head" id="top">
          <nav className="crumbs" aria-label="Хлебные крошки"><Link href="/">Главная</Link><span aria-hidden="true">/</span><Link href="/#services">Услуги</Link></nav>
          <h1>{service.h1}</h1>
          <div className="inner-lead">
            <p>{service.lead}</p>
            <a href={TELEGRAM} target="_blank" rel="noopener noreferrer" className="inner-cta">Обсудить задачу <ArrowUpRight size={20} weight="bold" aria-hidden="true" /></a>
          </div>
        </section>
        <section className="wrap services inner-parts" aria-labelledby="parts-heading">
          <h2 id="parts-heading">Что входит</h2>
          <ul>{service.parts.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ul>
        </section>
        <WorkTiles title="Примеры" items={projects.filter((project) => service.works.includes(project.id))} />
        <Faq items={service.faq} />
        <nav className="wrap more" aria-labelledby="more-heading">
          <h2 id="more-heading">Другие услуги</h2>
          <ul>{services.filter((item) => item.slug !== slug).map((item) => <li key={item.slug}><Link href={`/uslugi/${item.slug}`}>{item.name}</Link></li>)}</ul>
        </nav>
      </main>
      <ContactFooter />
      <JsonLd graph={[
        { "@type": "Service", "@id": `${url}#service`, name: service.h1, serviceType: service.name, description: service.description, url, provider: { "@id": personId }, hasOfferCatalog: { "@type": "OfferCatalog", name: "Что входит", itemListElement: service.parts.map(([name, description]) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, description } })) } },
        breadcrumbs([{ name: service.h1, path: `/uslugi/${slug}` }]),
        faqPage(service.faq),
      ]} />
    </>
  );
}
