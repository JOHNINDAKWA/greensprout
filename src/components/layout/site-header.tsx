"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/data/site";
import { founder } from "@/data/founder";
import { companyProfile } from "@/data/company-profile";
import { photo } from "@/data/image-library";
import styles from "./site-chrome.module.css";

type MenuEntry = { label: string; href: string; intro?: string; image?: string; children?: { label: string; href: string }[] };
const serviceLinks = navigation.find(item => item.label === "Solutions")?.children ?? [];
const industryLinks = navigation.find(item => item.label === "Industries")?.children ?? [];

const menus: MenuEntry[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", intro: "From healthy lawns to specialist land restoration.", image: photo.hydroHero, children: [
    ...serviceLinks.map(child => ({ label: child.title, href: child.href })),
  ] },
  { label: "Industries", href: "/industries", intro: "Landscapes for homes, businesses and infrastructure.", image: photo.landscapeEstate, children: [
    ...industryLinks.map(child => ({ label: child.title, href: child.href })),
  ] },
  { label: "Consulting", href: "/consulting", intro: "Independent advice, site planning and technical support.", image: photo.soilSample, children: [
    { label: "Ways to get started", href: "/consulting#ways-to-start" },
    { label: "Individual consulting services", href: "/consulting#individual-services" },
    { label: "Technical planning & coordination", href: "/consulting#coordination" },
    { label: "Site assessment", href: "/services/site-assessment" },
    { label: "Project coordination & supervision", href: "/services/project-support" },
  ] },
  { label: "About us", href: "/about", intro: "Get to know GreenSprout, our people and our approach.", image: photo.founderPortrait, children: [
    { label: "Our founder", href: founder.path },
    { label: "Company profile", href: companyProfile.path },
    { label: "Investors", href: "/investors" },
  ] },
  { label: "Guides", href: "/guides" },
  { label: "Contact", href: "/contact" },
];

function isCurrent(pathname: string, menu: MenuEntry) {
  if (menu.href === "/") return pathname === "/";
  return pathname === menu.href || pathname.startsWith(menu.href + "/") ||
    !!menu.children?.some(child => pathname === child.href || pathname.startsWith(child.href + "/"));
}

export function SiteHeader() {
  const [openDesktop, setOpenDesktop] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const pathname = usePathname();
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      if (!nav.current?.contains(event.target as Node)) setOpenDesktop(null);
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);

  function closeMenu() {
    setOpenDesktop(null);
    setMobileOpen(false);
    setMobileGroup(null);
  }

  return (
    <header id="top" className={styles.header}>
      <a href="#main-content" className={styles.skip}>Skip to content</a>
      <div className={styles.utilityBar}>
        <div className={styles.chromeContainer}>
          <span className={styles.location}>Hydroseeding &amp; landscaping · Kenya</span>
          <div className={styles.utilityLinks}>
            <a href="mailto:greensprouthydroseedingltd@gmail.com" className={styles.utilityEmail}><Mail size={15} aria-hidden="true" /> Email us</a>
            <a href="tel:+254700355113"><Phone size={14} aria-hidden="true" /> 0700 355 113</a>
            <a href="https://wa.me/254700355113" className={styles.whatsapp}><FaWhatsapp aria-hidden="true" /> WhatsApp</a>
          </div>
        </div>
      </div>
      <div className={styles.navBar}>
        <div className={styles.chromeContainer}>
          <Link href="/" onClick={closeMenu} className={styles.logo} aria-label="GreenSprout home">
            <Image src="/brand/greensprout-logo.png" alt="GreenSprout Hydroseeding" width={104} height={96} priority />
          </Link>
          <nav ref={nav} className={styles.desktopNav} aria-label="Primary navigation" onKeyDown={event => {
            if (event.key === "Escape" && openDesktop) {
              const trigger = nav.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]');
              setOpenDesktop(null);
              trigger?.focus();
            }
          }}>
            {menus.map((entry, index) => {
              const active = isCurrent(pathname, entry);
              return <div key={entry.label} className={styles.navItem}>
                {entry.children ? <>
                  <button type="button" className={`${styles.navLink} ${active ? styles.active : ""}`} aria-expanded={openDesktop === entry.label} aria-controls={`gs-menu-${index}`} onClick={() => setOpenDesktop(openDesktop === entry.label ? null : entry.label)}>
                    {entry.label}<ChevronDown size={14} aria-hidden="true" />
                  </button>
                  <div id={`gs-menu-${index}`} hidden={openDesktop !== entry.label} className={styles.dropdown}>
                    <div className={styles.megaFeature} data-menu={entry.label}>
                      <div className={styles.megaImage}>{entry.image && <Image src={entry.image} alt={entry.label === "About us" ? founder.name : ""} fill sizes="(max-width: 1180px) 340px, 450px" />}</div>
                      <div className={styles.megaIntro}><h2>{entry.label}</h2><p>{entry.intro}</p><Link href={entry.href} onClick={closeMenu}>{entry.label === "Services" ? "Explore All Services" : entry.label === "Industries" ? "Explore All Industries" : entry.label === "About us" ? "About GreenSprout" : "Explore Consulting"}</Link></div>
                    </div>
                    <div className={styles.megaLinks}>
                      {entry.children.map(child => <Link href={child.href} key={child.href} onClick={closeMenu} aria-current={pathname === child.href ? "page" : undefined}>{child.label}</Link>)}
                    </div>
                  </div>
                </> : <Link className={`${styles.navLink} ${active ? styles.active : ""}`} href={entry.href} aria-current={active ? "page" : undefined} onClick={closeMenu}>{entry.label}</Link>}
              </div>;
            })}
          </nav>
          <Link href="/quote" className={styles.quoteButton} onClick={closeMenu}>Get a quote</Link>
          <Dialog.Root open={mobileOpen} onOpenChange={open => { setMobileOpen(open); if (!open) setMobileGroup(null); }}>
            <Dialog.Trigger asChild><button className={styles.menuTrigger} type="button" aria-label="Open navigation"><Menu size={26} strokeWidth={1.8} /></button></Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className={styles.mobileOverlay} />
              <Dialog.Content className={styles.mobileDrawer} aria-describedby={undefined}>
                <div className={styles.drawerHead}>
                  <Dialog.Title>Menu</Dialog.Title>
                  <Dialog.Close asChild><button type="button" aria-label="Close navigation" className={styles.drawerClose}><X size={25} /></button></Dialog.Close>
                </div>
                <nav aria-label="Mobile navigation" className={styles.mobileNav}>
                  {menus.map(entry => <div key={entry.label}>
                    {entry.children ? <>
                      <button type="button" className={styles.mobileNavLink} aria-expanded={mobileGroup === entry.label} onClick={() => setMobileGroup(mobileGroup === entry.label ? null : entry.label)}>{entry.label}<ChevronDown size={18} aria-hidden="true" /></button>
                      {mobileGroup === entry.label && <div className={styles.mobileSubnav}><Link href={entry.href} onClick={closeMenu}>{entry.label === "Services" ? "Explore All Services" : entry.label === "Industries" ? "Explore All Industries" : entry.label === "About us" ? "About GreenSprout" : "Explore Consulting"}</Link>{entry.children.map(child => <Link href={child.href} key={child.href} onClick={closeMenu} aria-current={pathname === child.href ? "page" : undefined}>{child.label}</Link>)}</div>}
                    </> : <Link href={entry.href} className={styles.mobileNavLink} onClick={closeMenu} aria-current={pathname === entry.href ? "page" : undefined}>{entry.label}</Link>}
                  </div>)}
                </nav>
                <div className={styles.drawerBottom}>
                  <Link className={styles.quoteButton} href="/quote" onClick={closeMenu}>Request a quote</Link>
                  <a href="tel:+254700355113"><Phone size={16} aria-hidden="true" /> 0700 355 113</a>
                  <a href="https://wa.me/254700355113"><FaWhatsapp aria-hidden="true" /> WhatsApp us</a>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
