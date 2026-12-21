"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { LOCATIONS } from "@/lib/hearth-data";

export function BasicContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [spaceType, setSpaceType] = useState("Private Meeting Room (4–12 guests)");
  const [location, setLocation] = useState(LOCATIONS[0].name);
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-[12px] border border-line bg-stone p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-charcoal text-white">
          <CheckCircle2 className="h-6 w-6 text-terracotta-light" aria-hidden="true" />
        </div>
        <h3 className="mt-4 font-serif text-xl font-bold text-charcoal">
          Inquiry received (Demo Mode)
        </h3>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted-ink">
          Thank you, {name}. In a live hospitality build, our {location} front
          desk would email {email} with availability for {spaceType}. No real
          booking or email was sent.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setNotes("");
          }}
          className="mt-6 rounded-[8px] border border-line-strong bg-white px-5 py-2.5 text-sm font-medium text-charcoal transition-colors hover:bg-charcoal hover:text-white"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-[12px] border border-line bg-stone p-6 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="basic-hearth-name"
            className="mb-1.5 block font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-charcoal"
          >
            Full name
          </label>
          <input
            id="basic-hearth-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Hannah Mercer"
            className="w-full rounded-[8px] border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-muted-ink/60 outline-none transition-colors focus:border-terracotta"
          />
        </div>
        <div>
          <label
            htmlFor="basic-hearth-email"
            className="mb-1.5 block font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-charcoal"
          >
            Email address
          </label>
          <input
            id="basic-hearth-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="hannah@example.com"
            className="w-full rounded-[8px] border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-muted-ink/60 outline-none transition-colors focus:border-terracotta"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="basic-hearth-space"
            className="mb-1.5 block font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-charcoal"
          >
            Space needed
          </label>
          <select
            id="basic-hearth-space"
            value={spaceType}
            onChange={(e) => setSpaceType(e.target.value)}
            className="w-full rounded-[8px] border border-line bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-terracotta"
          >
            <option>Private Meeting Room (4–12 guests)</option>
            <option>Full Day Pass ($32 / day)</option>
            <option>Solo Soundproof Booth ($18 / hr)</option>
            <option>Monthly Desk Membership</option>
          </select>
        </div>
        <div>
          <label
            htmlFor="basic-hearth-location"
            className="mb-1.5 block font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-charcoal"
          >
            Preferred location
          </label>
          <select
            id="basic-hearth-location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full rounded-[8px] border border-line bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-terracotta"
          >
            {LOCATIONS.map((loc) => (
              <option key={loc.id}>{loc.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="basic-hearth-notes"
          className="mb-1.5 block font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-charcoal"
        >
          Date, headcount, or coffee request (optional)
        </label>
        <textarea
          id="basic-hearth-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Example: Next Thursday 9 AM–1 PM for 6 guests, plus a batch brew carafe."
          className="w-full resize-none rounded-[8px] border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-muted-ink/60 outline-none transition-colors focus:border-terracotta"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-[8px] bg-terracotta px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover sm:w-auto"
      >
        Request room availability
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>

      <p className="font-mono text-[12px] text-muted-ink">
        Static brochure demo form · No real reservation or email is transmitted.
      </p>
    </form>
  );
}
