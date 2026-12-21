"use client";

import { photo } from "@/data/image-library";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import styles from "./hero-slider.module.css";

import { ButtonLink } from "@/components/ui/button-link";

const slides = [
  {
    image: photo.hydroHero,
    alt: "Hydroseeding equipment applying a slurry to prepared ground",
    label: "Hydroseeding",
    title: <>Hydroseeding in Kenya<br /><em>fast green cover.</em></>,
    copy: "Professional hydroseeding in Kenya for large landscapes, lawns, slopes and difficult sites.",
  },
  {
    image: photo.lawnHero,
    alt: "Large lawn being professionally mowed",
    label: "Lawn care for larger grounds",
    title: <>Lawn care for<br /><em>larger grounds.</em></>,
    copy: "Professional mowing and grass management for accessible lawns, residential estates and managed grounds.",
  },
  {
    image: photo.sodHero,
    alt: "Natural turf being laid on prepared soil",
    label: "Traditional sod installation",
    title: <>Sod installation &amp;<br /><em>site preparation.</em></>,
    copy: "Natural turf installation with careful ground preparation, a considered finish and guidance for the first weeks of care.",
  },
];

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribeMotion(callback: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}
const reducedMotionSnapshot = () => window.matchMedia(motionQuery).matches;
const subscribeVisibility = (callback: () => void) => {
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
};
const hiddenSnapshot = () => document.hidden;
const serverSnapshot = () => false;

export function HeroSlider() {
  const [active, setActive] = useState(0);
  const [playingOverride, setPlayingOverride] = useState<boolean | null>(null);
  const [hovered, setHovered] = useState(false);
  const reducedMotion = useSyncExternalStore(subscribeMotion, reducedMotionSnapshot, serverSnapshot);
  const hidden = useSyncExternalStore(subscribeVisibility, hiddenSnapshot, serverSnapshot);
  const playing = playingOverride ?? !reducedMotion;
  const running = playing && !hovered && !hidden;

  function move(direction: -1 | 1) {
    setActive(current => (current + direction + slides.length) % slides.length);
  }

  return (
    <section
      className={`hero-section ${styles.slider}`}
      aria-label="GreenSprout services"
      aria-roledescription="carousel"
      onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={event => { if (event.pointerType === "mouse") setHovered(false); }}
      onFocusCapture={event => {
        // Keyboard users control the carousel deliberately instead of losing their place.
        if (event.target.matches(":focus-visible")) setPlayingOverride(false);
      }}
    >
      <div className="hero-frame">
        {slides.map((slide, index) => (
          <div className={`hero-slide ${index === active ? "active" : ""}`} key={slide.label} aria-hidden={index !== active} aria-roledescription="slide" aria-label={slide.label} inert={index !== active}>
            <Image src={slide.image} alt={slide.alt} fill priority={index === 0} sizes="100vw" />
            <div className="hero-shade" />
            <div className="hero-content">
              <p className="hero-kicker"><span />{slide.label}</p>
              {index === 0 ? <h1>{slide.title}</h1> : <h2 className="hero-slide-heading">{slide.title}</h2>}
              <p>{slide.copy}</p>
              <div className="hero-actions"><ButtonLink href="/quote?service=site-assessment" label="Request a site visit" variant="light" /><ButtonLink href="#solutions" label="See our services" variant="outline" /></div>
            </div>
          </div>
        ))}
        <div className={styles.controls} role="group" aria-label="Slide controls">
          <button type="button" className={`${styles.arrow} ${styles.previous}`} onClick={() => move(-1)} aria-label="Previous slide" title="Previous slide"><ChevronLeft size={21} strokeWidth={1.8} aria-hidden="true" /></button>
          <button type="button" className={`${styles.arrow} ${styles.next}`} onClick={() => move(1)} aria-label="Next slide" title="Next slide"><ChevronRight size={21} strokeWidth={1.8} aria-hidden="true" /></button>
          <button type="button" className={styles.playback} onClick={() => setPlayingOverride(!playing)} aria-label={playing ? "Pause slideshow" : "Play slideshow"} title={playing ? "Pause slideshow" : "Play slideshow"}>
            {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
          </button>
          <div className={styles.progress} aria-hidden="true">
            {slides.map((slide, index) => (
              <div className={styles.segment} key={slide.label}>
                {index < active && <span className={styles.complete} />}
                {index === active && (
                  <span
                    key={`progress-${active}`}
                    className={styles.filling}
                    style={{ animationPlayState: running ? "running" : "paused" }}
                    onAnimationEnd={() => move(1)}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
