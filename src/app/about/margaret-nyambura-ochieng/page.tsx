import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Leaf, Users, Sprout } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ButtonLink } from "@/components/ui/button-link";
import { JsonLd } from "@/components/seo/json-ld";
import { photo } from "@/data/image-library";
import { founder } from "@/data/founder";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { breadcrumbs, businessId } from "@/lib/structured-data";

const founderShareImage = "/images/founder/margaret-nyambura-ochieng-field-share.jpg";
const founderPageMetadata = pageMetadata({
  title: "Margaret Nyambura Ochieng' | Founder of GreenSprout Hydroseeding",
  description: "Meet Margaret Nyambura Ochieng', the founder of GreenSprout Hydroseeding Ltd, and discover her vision for hydroseeding, land restoration and sustainable landscapes in Kenya.",
  path: founder.path,
  image: founderShareImage,
});

export const metadata: Metadata = {
  ...founderPageMetadata,
  openGraph: {
    ...founderPageMetadata.openGraph,
    images: [{ url: absoluteUrl(founderShareImage), width: 1200, height: 630, type: "image/jpeg", alt: "Illustrative field portrait of Margaret Nyambura Ochieng’ in a safety helmet and high-visibility jacket" }],
  },
};

export default function FounderPage() {
  return <>
    <JsonLd data={breadcrumbs([{name:"About GreenSprout",path:"/about"},{name:founder.name,path:founder.path}])}/>
    <JsonLd data={{"@context":"https://schema.org","@type":"Person","@id":absoluteUrl(founder.path+"#person"),name:founder.name,jobTitle:"Founder",url:absoluteUrl(founder.path),image:absoluteUrl(photo.founderPortrait),worksFor:{"@id":businessId},description:founder.intro}} />
    <SiteHeader />
    <main className="founder-page">
      <section className="founder-hero">
        <div className="page-shell founder-hero-grid">
          <div className="founder-hero-copy">
            <Link href="/about" className="founder-back"><ArrowLeft size={17}/> About GreenSprout</Link>
            <p className="eyebrow light">The story behind GreenSprout</p>
            <h1>{founder.name}</h1>
            <p className="founder-role">{founder.role}</p>
            <p className="founder-lead">Building a greener future through innovation, collaboration and a passion for the land.</p>
            <a className="founder-scroll" href="#her-story">Her story <ArrowUpRight size={18}/></a>
          </div>
          <figure className="founder-hero-photo"><Image src={photo.founderField} alt="Illustrative portrait of Margaret Nyambura Ochieng' smiling in field safety clothing with machinery in the background" fill priority sizes="(max-width:760px) 100vw, 52vw"/></figure>
        </div>
      </section>
      <section id="her-story" className="founder-story">
        <div className="page-shell founder-story-grid">
          <div><p className="eyebrow">From an idea to a purpose</p><h2>A different way to look at the land.</h2></div>
          <div>{founder.opening.map(p=><p key={p}>{p}</p>)}</div>
        </div>
      </section>
      <section className="founder-team">
        <div className="page-shell founder-team-grid">
          <figure className="founder-team-photo"><Image src={photo.founderReflection} alt="Margaret Nyambura Ochieng' in a reflective moment" fill sizes="(max-width:760px) 100vw, 38vw" /></figure>
          <div className="founder-team-copy">
            <p className="eyebrow">People behind the purpose</p><h2>One vision. A shared commitment.</h2>
            {founder.team.map(p=><p key={p}>{p}</p>)}
          </div>
        </div>
      </section>
      <section className="founder-story founder-women">
        <div className="page-shell founder-women-grid">
          <div className="founder-women-copy">
            <p className="eyebrow">Women in enterprise</p>
            <h2>Creating space for new possibilities.</h2>
            <div className="founder-women-body">{founder.women.map(p=><p key={p}>{p}</p>)}</div>
          </div>
          <figure className="founder-women-photo">
            <Image src={photo.founderPortrait} alt="Margaret Nyambura Ochieng' smiling in a pink blazer with her arms folded" width={1004} height={1504} sizes="(max-width:760px) 90vw, 36vw" />
          </figure>
        </div>
      </section>
      <section className="founder-principles">
        <div className="page-shell">
          <div className="founder-vision-copy"><p className="eyebrow light">The road ahead</p><h2>Building for the long term.</h2><p>{founder.vision}</p></div>
          <div className="founder-principle-grid">
            {[
              {icon:Sprout,title:"Innovation with purpose",copy:"Explore practical methods that help vegetation take root and protect the soil."},
              {icon:Users,title:"People and partnerships",copy:"Bring together knowledge, experience and a shared sense of responsibility."},
              {icon:Leaf,title:"Respect for the land",copy:"Make decisions around the site, its conditions and its future needs."},
            ].map(({icon:Icon,title,copy})=><article key={title}><Icon aria-hidden="true"/><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
          <div className="founder-actions"><ButtonLink href="/contact" label="Connect with GreenSprout" variant="light"/><Link href="/investors">Explore investment & partnerships <ArrowUpRight size={18}/></Link></div>
        </div>
      </section>
    </main>
    <SiteFooter />
  </>;
}
