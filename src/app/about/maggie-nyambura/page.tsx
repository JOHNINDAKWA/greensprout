import { permanentRedirect } from "next/navigation";
import { founder } from "@/data/founder";

export default function LegacyFounderPage() {
  permanentRedirect(founder.path);
}
