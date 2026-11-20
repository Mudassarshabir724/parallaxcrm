"use client";

import { useState } from "react";

export default function ContactForm({ compact = false }) {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err.message || "Something went wrong. Please try again.");
    }
  }

  if (status === "sent") {
    return (
      <div className="form-success" role="status">
        <h3>Thank you, we have your message</h3>
        <p>A member of the ParallaxRCM team will contact you within one business day.</p>
        <button type="button" className="btn btn-outline" onClick={() => setStatus("idle")}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className={`form${compact ? " form-compact" : ""}`} onSubmit={onSubmit} noValidate={false}>
      <div className="form-row">
        <div className="field">
          <label htmlFor="cf-name">Your name</label>
          <input id="cf-name" name="name" type="text" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor="cf-email">Your email</label>
          <input id="cf-email" name="email" type="email" autoComplete="email" required />
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="cf-phone">Your phone</label>
          <input id="cf-phone" name="phone" type="tel" autoComplete="tel" required />
        </div>
        <div className="field">
          <label htmlFor="cf-subject">Specialty or subject</label>
          <input id="cf-subject" name="subject" type="text" placeholder="For example, cardiology billing" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="cf-message">How can we help?</label>
        <textarea id="cf-message" name="message" rows={compact ? 4 : 5} />
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="cf-website">Leave this field empty</label>
        <input id="cf-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {status === "error" && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
        {status === "sending" ? "Sending" : "Request a free billing review"}
      </button>
      <p className="form-fine">
        Please do not include patient information. We use your details only to respond to your
        request.
      </p>
    </form>
  );
}
