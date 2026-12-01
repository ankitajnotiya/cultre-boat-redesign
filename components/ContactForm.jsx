"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>Your name<input name="name" autoComplete="name" required placeholder="How should we say hello?" /></label>
        <label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
      </div>
      <label>What would you like to share?<textarea name="message" rows="5" required placeholder="A question, a thought, or just a hello..." /></label>
      <button className="button button-primary" type="submit">Send a little note <ArrowRight size={17} /></button>
      {submitted && <p className="form-feedback" role="status">Thanks for reaching out. This demo form is not connected to a submission service.</p>}
      <p className="form-disclaimer">Demo only — your message stays on this page.</p>
    </form>
  );
}
