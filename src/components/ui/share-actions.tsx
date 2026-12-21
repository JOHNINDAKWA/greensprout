"use client";

import { usePathname } from "next/navigation";
import { Link2, Share2, Copy, ArrowUpRight, X } from "lucide-react";
import { FaFacebookF, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { useId, useRef, useState } from "react";
import { companyProfile } from "@/data/company-profile";
import { buildShareLinks } from "@/lib/share-links";
import styles from "./share-actions.module.css";

export function ShareActions({ label = "Share this page" }: { label?: string }) {
  const pathname = usePathname();
  const panelId = useId();
  const captionRef = useRef<HTMLTextAreaElement>(null);
  const linkedInTrigger = useRef<HTMLButtonElement>(null);
  const [feedback, setFeedback] = useState("");
  const [linkedinShare, setLinkedinShare] = useState<ReturnType<typeof buildShareLinks> | null>(null);

  const getLinks = () => buildShareLinks(window.location.origin, pathname, document.title, companyProfile.pdfPath);

  function openShare(platform: "whatsapp" | "facebook") {
    window.open(getLinks()[platform], "_blank", "noopener,noreferrer");
  }

  function toggleLinkedIn() {
    setFeedback("");
    setLinkedinShare(previous => previous ? null : getLinks());
  }

  function closeLinkedIn() {
    setLinkedinShare(null);
    setFeedback("");
    linkedInTrigger.current?.focus();
  }

  async function copyText(text: string, successMessage: string, caption = false) {
    try {
      await navigator.clipboard.writeText(text);
      setFeedback(successMessage);
    } catch {
      if (caption && captionRef.current) {
        captionRef.current.focus();
        captionRef.current.select();
        setFeedback("Select and copy the caption manually.");
      } else {
        window.prompt(caption ? "Copy the sharing caption" : "Copy this page link", text);
      }
    }
  }

  async function copyLink() {
    await copyText(getLinks().pageUrl, "Page link copied.");
  }

  async function share() {
    const links = getLinks();
    if (!navigator.share) {
      await copyText(links.caption, "Share message with both links copied.", true);
      return;
    }
    try {
      // Put both URLs in the text. Apps decide how to display the text.
      await navigator.share({ title: document.title, text: links.caption });
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      await copyText(links.caption, "Share message with both links copied.", true);
    }
  }

  return <div className="share-actions" aria-label={label}>
    <span className="share-actions-label">{label}</span>
    <div className="share-actions-buttons">
      <button type="button" onClick={() => openShare("whatsapp")} aria-label="Share on WhatsApp with company profile" title="Share page and company profile on WhatsApp"><FaWhatsapp aria-hidden="true" /></button>
      <button type="button" ref={linkedInTrigger} onClick={toggleLinkedIn} aria-expanded={!!linkedinShare} aria-controls={linkedinShare ? panelId : undefined} aria-label="Share on LinkedIn with company profile" title="Share on LinkedIn with company profile"><FaLinkedinIn aria-hidden="true" /></button>
      <button type="button" onClick={() => openShare("facebook")} aria-label="Share on Facebook"><FaFacebookF aria-hidden="true" /></button>
      <button type="button" onClick={share} aria-label="Share using your device with company profile"><Share2 aria-hidden="true" /></button>
      <button type="button" onClick={copyLink} aria-label="Copy page link"><Link2 aria-hidden="true" /></button>
    </div>
    {linkedinShare && (
      <div className={styles.panel} id={panelId}>
        <div className={styles.panelHeading}>
          <strong>Share on LinkedIn</strong>
          <button type="button" className={styles.close} onClick={closeLinkedIn} aria-label="Close LinkedIn sharing options"><X size={17} aria-hidden="true" /></button>
        </div>
        <p className={styles.instructions}>Copy this caption, open LinkedIn and paste it into your post to include the PDF download link.</p>
        <textarea
          ref={captionRef}
          readOnly
          value={linkedinShare.caption}
          aria-label="LinkedIn sharing caption"
          className={styles.caption}
          rows={7}
        />
        <div className={styles.panelActions}>
          <button type="button" className={styles.copy} onClick={() => copyText(linkedinShare.caption, "Caption copied. Paste it into your LinkedIn post.", true)}><Copy size={15} aria-hidden="true" /> Copy caption</button>
          <a href={linkedinShare.linkedin} className={styles.linkedin} target="_blank" rel="noopener noreferrer">Open LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </div>
    )}
    <span className="share-actions-feedback" role="status">{feedback}</span>
  </div>;
}
