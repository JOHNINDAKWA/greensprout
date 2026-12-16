export function trackLeadIntent(event: "quote_email_prepared" | "contact_email_prepared" | "whatsapp_click" | "phone_click" | "email_click") {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("greensprout:lead-intent", { detail: { event, page_path: window.location.pathname } }));
}
