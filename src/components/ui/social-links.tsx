import { FaInstagram, FaLinkedinIn } from "react-icons/fa";

import { socialProfiles } from "@/data/site";

const profiles = [
  { name: "Instagram", href: socialProfiles.instagram, Icon: FaInstagram },
  { name: "LinkedIn", href: socialProfiles.linkedin, Icon: FaLinkedinIn },
];

export function SocialLinks() {
  return (
    <div className="social-links" aria-label="GreenSprout social media">
      {profiles.map(({ name, href, Icon }) => (
        <a key={name} className={`social-link-${name.toLowerCase()}`} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Follow GreenSprout on ${name} (opens in a new tab)`}>
          <Icon aria-hidden="true" />
          <span>{name}</span>
        </a>
      ))}
    </div>
  );
}
