"use client";

import { type FormEvent } from "react";
import { Input } from "@/components/ui/input";
import { contactDraftUrl } from "@/lib/contact";

export function ContactForm() {
  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.location.href = contactDraftUrl(new FormData(event.currentTarget));
  }
  return (
    <form className="contact-form" onSubmit={openDraft}>
      <h2 className="font-display text-4xl">Write to Ceynavera</h2>
      <p className="mt-3 text-muted-foreground">Prepare your message here and send it from your email app.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label>Full name<Input autoComplete="name" name="name" required /></label>
        <label>Company <small>(optional)</small><Input autoComplete="organization" name="company" /></label>
        <label>Email address<Input name="email" type="email" autoComplete="email" required /></label>
        <label>Order type<select name="orderType" defaultValue="General"><option>General</option><option>Retail</option><option>Wholesale</option><option>Private label</option><option>Export</option></select></label>
      </div>
      <label className="mt-4">Your message<textarea required name="message" rows={5} /></label>
      <button className="house-button mt-5 bg-cinnamon-900 text-white hover:bg-cinnamon-700" type="submit">Open email draft</button>
    </form>
  );
}
