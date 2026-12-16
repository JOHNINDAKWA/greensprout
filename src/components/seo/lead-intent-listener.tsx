"use client";
import { useEffect } from "react";
import { trackLeadIntent } from "@/lib/lead-events";
export function LeadIntentListener() {
  useEffect(() => {
    function handle(event: MouseEvent) {
      const anchor = event.target instanceof Element ? event.target.closest("a[href]") : null;
      const href = anchor?.getAttribute("href") ?? "";
      if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) trackLeadIntent("whatsapp_click");
      else if (href.startsWith("tel:")) trackLeadIntent("phone_click");
      else if (href.startsWith("mailto:")) trackLeadIntent("email_click");
    }
    document.addEventListener("click", handle);
    return () => document.removeEventListener("click", handle);
  }, []);
  return null;
}
