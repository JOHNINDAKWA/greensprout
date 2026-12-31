"use client";

import { useState } from "react";

export function validateEnquiry(form: HTMLFormElement) {
  for (const field of Array.from(form.elements)) {
    if (!(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement)) continue;
    if (field.required && !field.value.trim()) {
      field.setCustomValidity("Please enter a value, not just spaces.");
      field.reportValidity();
      field.addEventListener("input", () => field.setCustomValidity(""), { once: true });
      return false;
    }
    if (field.type === "tel" && field.value.trim() && (field.value.replace(/\D/g, "").length < 7 || field.value.replace(/\D/g, "").length > 15 || /[a-z]/i.test(field.value))) {
      field.setCustomValidity("Please enter a valid phone number, including the area or country code where appropriate.");
      field.reportValidity();
      field.addEventListener("input", () => field.setCustomValidity(""), { once: true });
      return false;
    }
  }
  return true;
}

export function enquiryMailto(subject: string, body: string) {
  return `mailto:greensprouthydroseedingltd@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function EnquiryEmail({ subject, body }: { subject: string; body: string }) {
  const [feedback, setFeedback] = useState("");
  const message = `Subject: ${subject}\n\n${body}`;
  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setFeedback("Enquiry copied. Paste it into your email or WhatsApp message.");
    } catch {
      setFeedback("Clipboard unavailable. Select and copy the message below.");
    }
  }
  return <div className="gs-enquiry-result">
    <p role="status"><strong>Your enquiry is prepared, not sent.</strong> If your email app did not open, copy the message and send it to GreenSprout yourself.</p>
    <div className="gs-enquiry-result-actions">
      <a href={enquiryMailto(subject, body)}>Open email app</a>
      <button type="button" onClick={copy}>Copy enquiry</button>
    </div>
    <label>Prepared enquiry<textarea readOnly rows={4} value={message} onFocus={event => event.currentTarget.select()}/></label>
    {feedback && <p role="status">{feedback}</p>}
  </div>;
}
