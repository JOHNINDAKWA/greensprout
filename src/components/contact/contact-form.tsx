"use client";
import { EnquiryEmail, enquiryMailto, validateEnquiry } from "@/components/ui/enquiry-email";
import { trackLeadIntent } from "@/lib/lead-events";

import Select, { type SingleValue } from "react-select";
import { FormEvent, useState } from "react";

const serviceOptions = ["Hydroseeding", "Lawn Care & Maintenance", "Sod Installation & Landscaping", "Site assessment", "Consulting or project support", "Erosion Control & Slope Protection", "Land rehabilitation", "Not sure yet"].map((label) => ({ label, value: label }));

export function ContactForm() {
  const [service, setService] = useState<SingleValue<(typeof serviceOptions)[number]>>(null);
  const [prepared, setPrepared] = useState<{ subject: string; body: string } | null>(null);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validateEnquiry(event.currentTarget)) return;
    const form = new FormData(event.currentTarget);
    const subject = `GreenSprout enquiry from ${form.get("name")}`;
    const body = [
      `Name: ${form.get("name")}`,
      `Phone: ${form.get("phone")}`,
      `Email: ${form.get("email")}`,
      `Location: ${form.get("location")}`,
      `Service: ${form.get("service")}`,
      "",
      String(form.get("message")),
    ].join("\n");
    trackLeadIntent("contact_email_prepared");
    setPrepared({ subject, body });
    window.location.href = enquiryMailto(subject, body);
  }

  return <form className="contact-form" onSubmit={submit}>
    <div className="form-row"><label>Full name *<input name="name" required autoComplete="name" /></label><label>Phone number *<input type="tel" name="phone" required autoComplete="tel" /></label></div>
    <div className="form-row"><label>Email address<input name="email" type="email" autoComplete="email" /></label><label>Project location *<input name="location" required placeholder="Town or county" /></label></div>
    <div className="p5-select-field"><label htmlFor="service-select">What do you need help with?</label><Select inputId="service-select" instanceId="contact-service" classNamePrefix="service-select" options={serviceOptions} value={service} onChange={setService} placeholder="Select a service" isSearchable={false} /><input type="hidden" name="service" value={service?.value ?? "Not selected"} /></div>
    <label>Tell us about the site *<textarea name="message" required rows={6} placeholder="Approximate size, current condition and the result you want" /></label>
    <button type="submit" className="form-submit">Prepare email enquiry</button>
    <p className="form-note">Opens your email app with the enquiry ready to review and send.</p>
  <p className="form-note"><a href="https://wa.me/254700355113">Enquire on WhatsApp</a></p>
    {prepared && <EnquiryEmail key={prepared.subject+prepared.body} {...prepared}/>}
  </form>;
}
