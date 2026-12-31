import Image from "next/image";
import Link from "next/link";
import type { Guide } from "@/data/guides";
import styles from "@/app/guides/guides-design.module.css";
export function GuideCards({items}:{items:Guide[]}){
  return <div className={styles.cards}>{items.map(guide=><article className={styles.card} key={guide.slug}><Link href={`/guides/${guide.slug}`} className={styles.cardPhoto} aria-label={guide.title}><Image src={guide.image} alt="" fill sizes="(max-width:650px) 100vw,(max-width:1000px) 50vw,33vw"/></Link><div className={styles.cardCopy}><span className={styles.category}>{guide.category}</span><h2><Link href={`/guides/${guide.slug}`}>{guide.title}</Link></h2><p>{guide.summary}</p><Link className={styles.readLink} href={`/guides/${guide.slug}`} aria-label={`Read article: ${guide.title}`}>Read article <span aria-hidden="true">→</span></Link></div></article>)}</div>;
}
