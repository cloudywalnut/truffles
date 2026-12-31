"use client";
import type { FormEvent } from "react";
import { services } from "@/content/services";
import { whatsappLink } from "@/content/site";

const longDate = (value: string) =>
  new Date(`${value}T12:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

/** Writes the answers as a WhatsApp message. */
function briefMessage(form: FormData) {
  const get = (name: string) => String(form.get(name) ?? "").trim();
  const date = get("date"),
    purpose = get("purpose"),
    name = get("name");
  return [
    "Hello Truffles, here is a brief for an event.",
    `Event: ${get("kind")}`,
    `Date: ${date ? longDate(date) : "not fixed yet"}`,
    `Guests: ${get("guests") || "not sure yet"}`,
    purpose && `What it is for: ${purpose}`,
    name && `From: ${name}`,
  ]
    .filter(Boolean)
    .join("\n");
}

function send(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  window.open(whatsappLink(briefMessage(new FormData(event.currentTarget))), "_blank", "noopener");
}

export function BriefForm() {
  return (
    <form className="brief" onSubmit={send}>
      <label className="wide">
        Kind of event
        <select name="kind">
          {services.map(({ id, name }) => (
            <option key={id}>{name}</option>
          ))}
          <option>Something else</option>
        </select>
      </label>
      <label>
        Date
        <input type="date" name="date" />
      </label>
      <label>
        Number of guests
        <input type="number" name="guests" min={1} inputMode="numeric" />
      </label>
      <label className="wide">
        What the event is for
        <textarea name="purpose" rows={3} required />
      </label>
      <label className="wide">
        Your name and company
        <input name="name" autoComplete="name" required />
      </label>
      <button className="button" type="submit">
        Send your brief on WhatsApp
      </button>
    </form>
  );
}
