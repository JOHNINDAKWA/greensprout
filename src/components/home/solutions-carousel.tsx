"use client";

import { photo } from "@/data/image-library";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import heroStyles from "./hero-slider.module.css";
import styles from "./solutions-carousel.module.css";

const solutions = [
  { slug:"hydroseeding", title: "Hydroseeding", copy: "A specialist method for grass establishment on large or difficult sites.", image: photo.hydroApplication },
  { slug:"lawn-care-maintenance", title: "Lawn Care & Maintenance", copy: "Professional mowing for established lawns and larger managed grounds.", image: photo.lawnDetail },
  { slug:"sod-installation-landscaping", title: "Sod Installation & Landscaping", copy: "Natural turf and careful site preparation for a new green space.", image: photo.sodDetail },
  { slug:"site-assessment", title: "Site assessment", copy: "Understand the soil, slope, drainage, access and site risks before work begins.", image: photo.siteAssessment },
  { slug:"project-support", title: "Project support", copy: "Get help with planning, suppliers, supervision, inspections and final handover.", image: photo.projectCoordination },
  { slug:"erosion-control", title: "Erosion control", copy: "Specialist slope and exposed-soil protection.", image: photo.erosionMatting },
];

const mobileQuery = "(max-width: 760px)";
const mobileDelay = 7000;

export function SolutionsCarousel() {
  // Preserve the two-card desktop carousel and its original timing.
  const plugins = useMemo(() => [Autoplay({
    delay: 5200,
    stopOnInteraction: false,
    stopOnMouseEnter: true,
    rootNode: root => root.parentElement,
    breakpoints: {
      [mobileQuery]: { delay: mobileDelay },
      "(hover: none)": { stopOnMouseEnter: false },
      "(prefers-reduced-motion: reduce)": { active: false },
    },
  })], []);
  const [viewportRef, embla] = useEmblaCarousel({
    align: "start",
    loop: true,
    slidesToScroll: 2,
    breakpoints: { [mobileQuery]: { slidesToScroll: 1 } },
  }, plugins);
  const [active, setActive] = useState(0);
  const [timer, setTimer] = useState({ serial: 0, running: false, elapsed: 0 });

  useEffect(() => {
    if (!embla) return;

    function syncSelection() {
      if (!embla) return;
      setActive(embla.selectedScrollSnap());
    }

    function syncTimer() {
      if (!embla) return;
      const remaining = embla.plugins().autoplay?.timeUntilNext() ?? null;
      setTimer(previous => ({
        serial: previous.serial + 1,
        running: remaining !== null,
        elapsed: remaining === null ? 0 : Math.max(0, Math.min(mobileDelay, mobileDelay - remaining)),
      }));
      syncSelection();
    }

    function stopTimer() {
      setTimer(previous => ({ ...previous, running: false }));
    }

    embla.on("select", syncSelection)
      .on("reInit", syncTimer)
      .on("autoplay:timerset", syncTimer)
      .on("autoplay:timerstopped", stopTimer);
    syncTimer();
    return () => {
      embla.off("select", syncSelection)
        .off("reInit", syncTimer)
        .off("autoplay:timerset", syncTimer)
        .off("autoplay:timerstopped", stopTimer);
    };
  }, [embla]);

  const previous = useCallback(() => {
    if (!embla) return;
    embla.scrollPrev();
    embla.plugins().autoplay?.reset();
  }, [embla]);
  const next = useCallback(() => {
    if (!embla) return;
    embla.scrollNext();
    embla.plugins().autoplay?.reset();
  }, [embla]);

  return (
    <section id="solutions" className="solutions-section">
      <div className="page-shell solutions-layout">
        <div className="solutions-intro">
          <p className="eyebrow">Our services</p>
          <h2>What can we help you improve?</h2>
          <p>Explore hydroseeding, lawn care, natural turf and specialist landscape services.</p>
          <Link href="/services" className="simple-button">View all services <ArrowRight /></Link>
          <div className={`carousel-buttons ${styles.desktopControls}`}>
            <button type="button" onClick={previous} aria-label="Previous services"><ArrowLeft /></button>
            <button type="button" onClick={next} aria-label="Next services"><ArrowRight /></button>
          </div>
        </div>
        <div className={styles.carousel} role="region" aria-roledescription="carousel" aria-label="Our services">
          <div className="solution-viewport" ref={viewportRef}>
            <div className={`solution-rail ${styles.rail}`}>
              {solutions.map(solution => (
                <article className={`solution-card ${styles.card}`} key={solution.slug}>
                  <div className="solution-image">
                    <Image src={solution.image} alt={solution.title} fill sizes="(max-width:760px) 100vw, (max-width:900px) 50vw, 28vw" />
                  </div>
                  <h3>{solution.title}</h3>
                  <p>{solution.copy}</p>
                  <Link href={`/services/${solution.slug}`}>Learn more <ArrowRight /></Link>
                </article>
              ))}
            </div>
          </div>
          <div className={`${heroStyles.controls} ${styles.mobileControls}`} role="group" aria-label="Mobile service controls">
            <button type="button" className={`${heroStyles.arrow} ${heroStyles.previous}`} onClick={previous} aria-label="Previous service">
              <ChevronLeft size={14} strokeWidth={1.75} aria-hidden="true" />
            </button>
            <button type="button" className={`${heroStyles.arrow} ${heroStyles.next}`} onClick={next} aria-label="Next service">
              <ChevronRight size={14} strokeWidth={1.75} aria-hidden="true" />
            </button>
            <div className={`${heroStyles.progress} ${styles.progress}`} aria-hidden="true">
              {solutions.map((solution, index) => (
                <div className={heroStyles.segment} key={solution.slug}>
                  {index < active && <span className={heroStyles.complete} />}
                  {index === active && (
                    <span
                      key={`timer-${timer.serial}-${active}`}
                      className={heroStyles.filling}
                      style={{
                        animationDuration: `${mobileDelay}ms`,
                        animationDelay: `-${timer.elapsed}ms`,
                        animationPlayState: timer.running ? "running" : "paused",
                      }}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
