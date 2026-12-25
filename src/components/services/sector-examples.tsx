import Image from "next/image";
import { photo } from "@/data/image-library";
import common from "@/app/company-pages.module.css";
import styles from "@/app/industries/sector-examples.module.css";

type Example={title:string;copy:string;image:string};
const asset="/images/revamp-07";
const property:Example[]=[
 {title:"Homes & residential estates",copy:"Private gardens, gated communities, apartment compounds and rental developments.",image:photo.landscapeEstate},
 {title:"Hotels, resorts & event venues",copy:"Guest gardens, outdoor restaurants, wedding lawns and recreational grounds.",image:photo.eventLawn},
 {title:"Golf courses & sports clubs",copy:"Fairways, practice areas and sports turf suited to the intended use.",image:`${asset}/golf.webp`},
 {title:"Schools, colleges & universities",copy:"Playing fields, sports grounds and campus lawns.",image:`${asset}/school-alt.webp`},
 {title:"Commercial properties",copy:"Office parks, retail centres, hospitals and business campuses.",image:photo.estateLawn},
];
const infrastructure:Example[]=[
 {title:"Roads & highways",copy:"Road verges, cut slopes, embankments, interchanges and medians.",image:photo.roadsideRevegetation},
 {title:"Construction & development",copy:"Exposed soil, disturbed ground, site boundaries and temporary works.",image:photo.soilPreparation},
 {title:"Rail, airports & utilities",copy:"Trackside slopes, airport perimeter land, utility corridors and drainage easements, subject to site rules.",image:photo.hydroPortrait},
 {title:"Industrial & civil works",copy:"Industrial parks, drainage channels, dams and reservoir banks.",image:photo.erosionMatting},
];
const publicPlaces:Example[]=[
 {title:"Parks & public gardens",copy:"Recreational grounds, civic gardens and shared green spaces.",image:photo.publicGrounds},
 {title:"Schools & institutions",copy:"School playing fields, public universities, training colleges and hospital grounds.",image:photo.publicSector},
 {title:"County & municipal land",copy:"Road reserves, civic compounds, community grounds and green public spaces.",image:photo.roadsideRevegetation},
 {title:"Sports & community facilities",copy:"Stadium surroundings, pitches, recreation centres and community fields.",image:`${asset}/school-alt.webp`},
];
const conservation:Example[]=[
 {title:"Farms & working land",copy:"Farm tracks, erosion-prone fields, pasture margins and exposed land.",image:photo.agricultureConservation},
 {title:"Restoration & conservation",copy:"Degraded rangelands, wildlife conservancies and disturbed habitats, with locally appropriate species.",image:photo.landRehabilitation},
 {title:"Quarries & extractive sites",copy:"Borrow pits, spoil areas and rehabilitation around closed or disturbed sites.",image:photo.soilPreparation},
 {title:"Catchments & riparian areas",copy:"Vegetated buffers, drainage routes and erosion-prone water edges, subject to site-specific assessment and approvals.",image:photo.erosionMatting},
];

function Picture({item,className=""}:{item:Example;className?:string}){
 return <div className={`${styles.photo} ${className}`}><Image src={item.image} alt="" fill sizes="(max-width:800px) 100vw,600px"/></div>;
}
export function SectorExamples({slug}:{slug:string}){
 if(slug==="property-hospitality")return <section className={styles.property} id="sector-examples"><div className={common.narrow}>
  <header className={styles.heading}><h2>Beautiful grounds for every kind of property.</h2><p>From intimate gardens to large recreational landscapes.</p></header>
  <div className={styles.propertyGrid}><article className={styles.propertyFeature}><Picture item={property[0]}/><div><h3>{property[0].title}</h3><p>{property[0].copy}</p></div></article>{property.slice(1).map(item=><article className={styles.propertyCard} key={item.title}><Picture item={item} className={item.image===photo.eventLawn?styles.eventPhoto:""}/><h3>{item.title}</h3><p>{item.copy}</p></article>)}</div></div></section>;
 if(slug==="infrastructure")return <section className={styles.infrastructure} id="sector-examples"><div className={common.narrow}><div className={styles.infraLead}><h2>From road corridors to major developments.</h2><p>Land protection and revegetation where engineering and landscape planning meet.</p></div><div className={styles.infraStrip}>{infrastructure.slice(0,2).map(item=><article key={item.title}><Picture item={item}/><div><h3>{item.title}</h3><p>{item.copy}</p></div></article>)}</div><div className={styles.infraList}>{infrastructure.slice(2).map(item=><article key={item.title}><Picture item={item}/><div><h3>{item.title}</h3><p>{item.copy}</p></div></article>)}</div></div></section>;
 if(slug==="public-sector")return <section className={styles.public} id="sector-examples"><div className={common.narrow}><header className={styles.heading}><h2>Green spaces for public life.</h2><p>Sites where accessibility, accountability and day-to-day use matter.</p></header><div className={styles.publicGrid}><article className={styles.publicPark}><Picture item={publicPlaces[0]}/><div><h3>{publicPlaces[0].title}</h3><p>{publicPlaces[0].copy}</p></div></article><div className={styles.publicList}>{publicPlaces.slice(1).map(item=><article key={item.title}><Picture item={item}/><div><h3>{item.title}</h3><p>{item.copy}</p></div></article>)}</div></div></div></section>;
 return <section className={styles.conservation} id="sector-examples"><div className={common.narrow}><div className={styles.conservationIntro}><div><h2>Land that needs protection and recovery.</h2><p>Vegetation suited to the land, water and habitat.</p></div><Picture item={conservation[0]}/></div><div className={styles.conservationRows}>{conservation.map((item,i)=><article key={item.title}><div><h3>{item.title}</h3><p>{item.copy}</p></div>{i!==0&&<Picture item={item}/>}</article>)}</div></div></section>;
}
