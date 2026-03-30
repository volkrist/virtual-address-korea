"use client";

import { type FormEvent, useState } from "react";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xpqoprbb";

const inputClass =
  "w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-950 outline-none placeholder:text-neutral-400 focus:border-neutral-400 focus:ring-2 focus:ring-neutral-950/10";

export function ContactForm() {
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setSubmitting(true);
    try {
      const formData = new FormData(form);
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        errors?: Array<{ message: string }>;
      };

      if (res.ok) {
        alert("Message sent");
        form.reset();
      } else if (data.errors?.length) {
        alert(data.errors.map((err) => err.message).join("\n"));
      } else {
        alert(data.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      alert("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      action={FORMSPREE_ENDPOINT}
      method="POST"
      className="contact-form mt-8 space-y-4"
      onSubmit={handleSubmit}
    >
      <input type="text" name="name" placeholder="Your name" required className={inputClass} />
      <input type="email" name="email" placeholder="you@example.com" required className={inputClass} />
      <input
        type="text"
        name="company"
        placeholder="Company or project (optional)"
        className={inputClass}
      />
      <input type="text" name="country" placeholder="Country" className={inputClass} />
      <textarea
        name="message"
        placeholder="How can we help?"
        required
        rows={5}
        className={`${inputClass} resize-y`}
      />

      <div className="flex justify-center pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="rounded-full bg-neutral-950 px-10 py-3.5 text-sm font-semibold text-white transition hover:bg-neutral-800 disabled:opacity-60"
        >
          Send Message
        </button>
      </div>
    </form>
  );
}
