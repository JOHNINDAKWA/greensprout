"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { photo } from "@/data/image-library";
import styles from "@/app/home-v2.module.css";

const slides = [
  { title: "Hydroseeding & landscaping in Kenya.", copy: "Grass establishment, lawn care, erosion control and land rehabilitation for homes, businesses and infrastructure.", image: photo.landscapeEstate, alt: "Established landscaped grounds and lawn", label: "Explore our services", href: "#solutions", tone: "green" },
  { title: "Fast green cover with hydroseeding.", copy: "Establish grass on bare ground, large sites and difficult terrain with an efficient spray application.", image: photo.hydroHero, alt: "Illustrative FINN T90 hydroseeding application", label: "Explore hydroseeding", href: "/services/hydroseeding", tone: "green" },
  { title: "A new lawn with natural turf.", copy: "Sod installation and landscape preparation for a beautiful, ready-to-use outdoor space.", image: photo.sodHero, alt: "Natural turf being laid on prepared ground", label: "Explore sod installation", href: "/services/sod-installation-landscaping", tone: "green" },
  { title: "Professional lawn care & maintenance.", copy: "Reliable mowing and maintenance for lawns, estates, commercial grounds and institutions.", image: photo.lawnMower, alt: "Red tractor-mounted Winton finishing mower on a lawn", label: "Explore lawn care", href: "/services/lawn-care-maintenance", tone: "green" },
] as const;

export function HomeRevampHero() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update(); query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (hovered || focused || reduced) return;
    const timer = setTimeout(() => setActive(previous => (previous + 1) % slides.length), 8500);
    return () => clearTimeout(timer);
  }, [active, hovered, focused, reduced]);
  const slide = slides[active];
  const move = (direction: number) => setActive(previous => (previous + direction + slides.length) % slides.length);
  return <section className={styles.hero} aria-label="GreenSprout services" aria-roledescription="carousel">
    <div className={styles.container}>
      <div className={styles.heroPanel} data-tone={slide.tone} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setFocused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setFocused(false); }}>
        <div className={styles.heroCopy}>
          <div className={styles.heroMessage} key={active}>
            <h1>{slide.title}</h1>
            <p>{slide.copy}</p>
            <div className={styles.heroActions}><Link href="/quote?service=site-assessment" className={styles.heroButton}>Request a site visit</Link><Link href={slide.href} className={styles.heroTextLink}>{slide.label}</Link></div>
          </div>
          <div className={styles.heroControls} aria-label="Slideshow controls">
            <div className={styles.heroDots}>{slides.map((item, index) => <button type="button" key={item.href} aria-label={`Show slide ${index + 1}: ${item.title}`} aria-pressed={active === index} onClick={() => setActive(index)} />)}</div>
            <div className={styles.heroArrows}><button type="button" aria-label="Previous slide" onClick={() => move(-1)}><ChevronLeft size={23}/></button><button type="button" aria-label="Next slide" onClick={() => move(1)}><ChevronRight size={23}/></button></div>
          </div>
        </div>
        <div className={styles.heroPhotos}>
          {slides.map((item, index) => <div key={item.image} className={styles.heroPhoto} data-active={index === active} aria-hidden={index !== active} data-slide={index}>
            <Image src={item.image} alt={item.alt} fill sizes="(max-width: 800px) 100vw, 760px" priority={index === 0} loading={index === 0 ? undefined : "eager"} />
          </div>)}
        </div>
      </div>
    </div>
  </section>;
}
