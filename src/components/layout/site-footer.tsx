import { companyProfile } from "@/data/company-profile";
import { founder } from "@/data/founder";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { footerGroups } from "@/data/site";
import { ShareActions } from "@/components/ui/share-actions";
import { SocialLinks } from "@/components/ui/social-links";

export function SiteFooter() {
  const footerHref = (label: string) => {
    if (label === "Home") return "/";
    if (label === "Get a quote") return "/quote";
    if (label === "About GreenSprout") return "/about";
    if (label === "Meet our founder") return founder.path;
    if (label === "Investors") return "/investors";
    if (label === "Contact") return "/contact";
    if (["Bronze package", "Silver package", "Gold package"].includes(label)) return `/consulting#${label.split(" ")[0].toLowerCase()}`;
    if (["Consultation", "Site assessment"].includes(label)) return "/consulting#ways-to-start";
    if (label === "Industries") return "/industries";
    if (label === "Guides & Advice") return "/guides";
    if (label === "Lawn Care & Maintenance") return "/services/lawn-care-maintenance";
    if (label === "Sod Installation & Landscaping") return "/services/sod-installation-landscaping";
    if (label === "Hydroseeding") return "/services/hydroseeding";
    if (label === "Erosion control") return "/services/erosion-control";
    if (label === "Land rehabilitation") return "/services/land-rehabilitation";
    return "/services";
  };

  return (
    <footer className="site-footer">
      <div className="page-shell footer-top">
        <div className="footer-lead">
          <Image src="/brand/greensprout-logo.png" alt="GreenSprout Hydroseeding" width={178} height={164} />
          <p>Hydroseeding, erosion control and landscaping services in Kenya.</p>
          <Link href="mailto:greensprouthydroseedingltd@gmail.com" className="footer-email">greensprouthydroseedingltd@gmail.com <ArrowUpRight /></Link>
          <div className="footer-social"><h2>Follow GreenSprout</h2><SocialLinks /></div>
        </div>
        <div className="footer-links">
          {footerGroups.map((group) => (
            <div key={group.title}>
              <h2>{group.title}</h2>
              {group.links.map((link) => link === "Company profile (PDF)" ? <a key={link} href={companyProfile.pdfPath} download={companyProfile.filename}>{link}</a> : <Link href={footerHref(link)} key={link}>{link}</Link>)}
            </div>
          ))}
        </div>
      </div>
      <div className="page-shell footer-office">
        <div><span>Based in Kenya</span><p>Working across residential, commercial, institutional and public landscapes.</p></div>
        <div><span>Start a conversation</span><p><a href="tel:+254700355113">0700 355 113</a></p></div>
        <ShareActions />
      </div>
      <div className="page-shell footer-legal">
        <div className="footer-copyright"><p>© {new Date().getFullYear()} GreenSprout Hydroseeding. All rights reserved.</p><p className="footer-image-note">Service and landscape images are illustrative, not documentation of completed GreenSprout projects or staff. Founder portraits are identified separately.</p></div>
        <div><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="#top">Back to top ↑</Link></div>
      </div>
    </footer>
  );
}
