import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { ContactFooter } from "@/components/portfolio/ContactFooter";
import { Header } from "@/components/portfolio/Header";
import { JsonLd } from "@/components/portfolio/JsonLd";
import { WorkTiles } from "@/components/portfolio/WorkTiles";
import { cases } from "@/data/cases";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { SITE, UPDATED, breadcrumbs, personId } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ id }) => ({ slug: id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.id === slug);
  if (!project) return {};
  const { title, description } = cases[slug];
  const url = `/raboty/${slug}`;
  const image = `/work/${project.shot}-og.jpg`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "article", locale: "ru_RU", siteName: "Валера Масюта", images: [{ url: image, width: 1200, height: 630, alt: title }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.id === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const story = cases[slug];
  const service = services.find((item) => item.slug === story.service);
  const url = `${SITE}/raboty/${slug}`;
  const next = [1, 2, 3].map((step) => projects[(index + step) % projects.length]);

  return (
    <>
      <Header />
      <main className="inner">
        <section className="case" id="top" style={{ "--bg": project.bg, "--fg": project.fg } as React.CSSProperties}>
          <div className="wrap inner-head">
            <nav className="crumbs" aria-label="Хлебные крошки"><Link href="/">Главная</Link><span aria-hidden="true">/</span><Link href="/#projects">Работы</Link></nav>
            <h1>{project.title}</h1>
            <div className="inner-lead">
              <p>{story.lead}</p>
              <div className="work-links">
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="work-open">Открыть сайт <ArrowUpRight size={18} weight="bold" aria-hidden="true" /></a>
                {project.secondary && <a href={project.secondary.url} target="_blank" rel="noopener noreferrer" className="work-second">{project.secondary.label}</a>}
              </div>
            </div>
            <div className="work-media">
              <div className="screen"><Image src={`/work/${project.shot}-cover.webp`} alt={`${story.title}, главная страница`} fill priority sizes="(max-width: 899px) 92vw, 84vw" /></div>
              <div className="phone"><Image src={`/work/${project.shot}-phone.webp`} alt={`${project.title} на телефоне`} fill sizes="(max-width: 899px) 22vw, 17vw" /></div>
            </div>
          </div>
        </section>
        <section className="wrap services inner-parts" aria-labelledby="parts-heading">
          <h2 id="parts-heading">Что внутри</h2>
          <ul>{story.parts.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ul>
          <p className="case-made">{project.kind}{project.concept ? ", концепт" : ""}. Сделано на: {project.stack.join(", ")}.{service && <> Нужен похожий? <Link href={`/uslugi/${service.slug}`}>{service.h1}</Link></>}</p>
        </section>
        <WorkTiles title="Ещё работы" items={next} />
      </main>
      <ContactFooter />
      <JsonLd graph={[
        { "@type": "CreativeWork", "@id": `${url}#work`, name: story.title, headline: story.title, description: story.description, url, sameAs: project.url, genre: project.kind, keywords: project.stack.join(", "), inLanguage: "ru", dateModified: UPDATED, creator: { "@id": personId }, image: `${SITE}/work/${project.shot}-og.jpg` },
        breadcrumbs([{ name: project.title, path: `/raboty/${slug}` }]),
      ]} />
    </>
  );
}
