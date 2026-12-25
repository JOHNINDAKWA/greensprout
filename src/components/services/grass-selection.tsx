import Image from "next/image";
import Link from "next/link";
import styles from "@/app/services/grass-selection.module.css";

const base="/images/revamp-07";
const grasses=[
 {name:"Kikuyu grass",image:"kikuyu.webp",climate:"Kenyan highlands",copy:"Vigorous, spreading turf for family lawns, estates and frequently used grounds."},
 {name:"Bermuda grass",image:"bermuda.webp",climate:"Warm, sunny sites",copy:"Dense, durable turf for sports grounds and sunny lawns; tolerates heat and dry periods once established."},
 {name:"Fescue (tall & fine)",image:"fescue.webp",climate:"Cooler or partly shaded sites",copy:"Options for cooler highland conditions and lawns where shade tolerance is important."},
 {name:"Perennial ryegrass",image:"perennial-ryegrass.webp",climate:"Cooler climates",copy:"Quick germination and a fine appearance; often selected for overseeding or suitable mixed lawns."},
 {name:"Indigenous grass blends",image:"indigenous-blends.webp",climate:"Site-selected native grasses",copy:"Locally adapted species for suitable restoration, low-rainfall sites and soil protection."},
];

export function GrassSelection({sod=false}:{sod?:boolean}){
 if(sod)return <section className={styles.sod} id="grass-types"><div className={styles.container}>
  <div className={styles.sodIntro}><div><h2>Choose the right turf.</h2><p>Grass selection depends on sunlight, altitude, drainage, use and maintenance. We confirm which grown turf is available for your site.</p><Link href="/quote?service=sod-installation-landscaping" className={styles.button}>Get advice on turf</Link></div><div className={styles.sodHero}><Image src={`${base}/home-lawn.webp`} alt="Well-kept natural lawn" fill sizes="(max-width:800px) 100vw,660px"/></div></div>
  <div className={styles.turfRows}>{grasses.map(g=><article key={g.name}><div className={styles.rowPhoto}><Image src={`${base}/${g.image}`} alt="" fill sizes="180px"/></div><div><h3>{g.name}</h3><span>{g.climate}</span></div><p>{g.copy}{g.name==="Indigenous grass blends"?" Usually established from seed rather than supplied as standard sod.":g.name==="Perennial ryegrass"?" Sod availability varies.":""}</p></article>)}</div>
  </div></section>;
 return <section className={styles.hydro} id="grass-types"><div className={styles.container}><div className={styles.heading}><h2>Grasses for Kenya’s different climates.</h2><p>From the cooler highlands to warmer and drier regions, we select seed for your site, intended use and aftercare.</p></div><div className={styles.speciesLayout}><article className={styles.featured}><div className={styles.featurePhoto}><Image src={`${base}/${grasses[0].image}`} alt="Kikuyu grass blades" fill sizes="(max-width:800px) 100vw,540px"/></div><div className={styles.featureCopy}><h3>{grasses[0].name}</h3><p className={styles.climate}>{grasses[0].climate}</p><p>{grasses[0].copy}</p></div></article><div className={styles.otherSpecies}>{grasses.slice(1).map(g=><article key={g.name}><div className={styles.speciesPhoto}><Image src={`${base}/${g.image}`} alt="" fill sizes="(max-width:600px) 100vw,340px"/></div><h3>{g.name}</h3><p className={styles.climate}>{g.climate}</p><p>{g.copy}</p></article>)}</div></div><div className={styles.bottom}><p>Seed availability and the appropriate mix are confirmed during assessment.</p><Link href="/quote?service=hydroseeding" className={styles.button}>Discuss grass selection</Link></div></div></section>;
}
