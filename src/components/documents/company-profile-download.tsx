import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Download, FileText } from "lucide-react";
import { companyProfile } from "@/data/company-profile";
import styles from "./company-profile-download.module.css";

type Props = {
  standalone?: boolean;
};

export function CompanyProfileDownload({ standalone = false }: Props) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className={styles.section} aria-labelledby="company-profile-heading">
      <div className={`page-shell ${styles.shell}`}>
        <div className={styles.panel}>
          <div className={styles.copy}>
            <p className={styles.eyebrow}><FileText size={17} aria-hidden="true" /> Company profile</p>
            <Heading id="company-profile-heading" className={styles.heading}>
              {standalone ? "GreenSprout Hydroseeding Ltd Company Profile" : "Get to know GreenSprout."}
            </Heading>
            <p className={styles.description}>
              Our company profile introduces GreenSprout, our landscape and land rehabilitation solutions, our approach to projects, and how we support clients across Kenya.
            </p>
            <div className={styles.fileMeta}>
              <span>PDF document</span><span>{companyProfile.pages} pages</span><span>{companyProfile.size}</span>
            </div>
            <div className={styles.actions}>
              <a className={styles.download} href={companyProfile.pdfPath} download={companyProfile.filename}>
                <Download size={21} aria-hidden="true" /> Download company profile
              </a>
              {!standalone && (
                <Link className={styles.details} href={companyProfile.path}>
                  About the document <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
          <div className={styles.coverArea}>
            <a className={styles.coverLink} href={companyProfile.pdfPath} download={companyProfile.filename} aria-label="Download GreenSprout Hydroseeding Ltd Company Profile (PDF)">
              <Image
                src={companyProfile.cover}
                alt="Cover of the GreenSprout Hydroseeding Ltd company profile"
                width={990}
                height={1400}
                sizes="(max-width: 760px) 225px, (max-width: 1100px) 40vw, 390px"
                className={styles.cover}
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
