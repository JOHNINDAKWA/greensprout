"use client";
import { trackLeadIntent } from "@/lib/lead-events";

import Select, { type SingleValue } from "react-select";
import { FormEvent, useState } from "react";

const serviceOptions = ["Hydroseeding", "Lawn Care & Maintenance", "Sod Installation & Landscaping", "Site assessment", "Consulting or project support", "Erosion control", "Land rehabilitation", "Landscape establishment", "Not sure yet"].map((label) => ({ label, value: label }));

export function ContactForm() {
  const [service, setService] = useState<SingleValue<(typeof serviceOptions)[number]>>(null);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`GreenSprout enquiry from ${form.get("name")}`);
    const body = encodeURIComponent([
      `Name: ${form.get("name")}`,
      `Phone: ${form.get("phone")}`,
      `Email: ${form.get("email")}`,
      `Location: ${form.get("location")}`,
      `Service: ${form.get("service")}`,
      "",
      String(form.get("message")),
    ].join("\n"));
    trackLeadIntent("contact_email_prepared");
    window.location.href = `mailto:greensprouthydroseedingltd@gmail.com?subject=${subject}&body=${body}`;
  }

  return <form className="contact-form" onSubmit={submit}>
    <div className="form-row"><label>Full name<input name="name" required autoComplete="name" /></label><label>Phone number<input name="phone" required autoComplete="tel" /></label></div>
    <div className="form-row"><label>Email address<input name="email" type="email" autoComplete="email" /></label><label>Project location<input name="location" required placeholder="Town or county" /></label></div>
    <label>What do you need help with?<Select inputId="service-select" classNamePrefix="service-select" options={serviceOptions} value={service} onChange={setService} placeholder="Select a service" isSearchable={false} /><input type="hidden" name="service" value={service?.value ?? "Not selected"} /></label>
    <label>Tell us about the site<textarea name="message" required rows={6} placeholder="Approximate size, current condition and the result you want" /></label>
    <button type="submit" className="form-submit"><span>Prepare email enquiry</span><span>↗</span></button>
    <p className="form-note">This opens your email application. Review and send the prepared enquiry there, or contact us directly on WhatsApp.</p>
  <p className="form-note"><a href="https://wa.me/254700355113">Enquire on WhatsApp</a></p>
  </form>;
}
