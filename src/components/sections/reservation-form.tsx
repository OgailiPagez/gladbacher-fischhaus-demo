"use client";

import { useState, type FormEvent } from "react";
import { Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "success";

const field =
  "w-full rounded-lg border border-navy/15 bg-white px-4 py-3 text-sm text-slate outline-none transition-colors placeholder:text-slate-soft/60 focus:border-teal focus:ring-1 focus:ring-teal";
const label = "mb-1.5 block text-sm font-medium text-navy";

export function ReservationForm() {
  const [status, setStatus] = useState<Status>("idle");

  // Hinweis: aktuell ohne Backend. Anbindung an Mail-Service / Reservierungs-
  // tool (z. B. resmio, OpenTable, Formspree) an dieser Stelle ergänzen.
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    await new Promise((r) => setTimeout(r, 900));
    setStatus("success");
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-teal/20 bg-white p-10 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-teal/10 text-teal">
          <Check className="h-7 w-7" />
        </span>
        <h3 className="mt-5 text-2xl">Vielen Dank!</h3>
        <p className="mt-2 max-w-sm text-slate-soft">
          Ihre Reservierungsanfrage ist eingegangen. Wir melden uns in Kürze zur
          Bestätigung bei Ihnen.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-navy/10 bg-white p-7 shadow-[0_1px_3px_rgba(10,31,47,0.06)] sm:p-9"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>
            Name
          </label>
          <input id="name" name="name" required className={field} placeholder="Ihr Name" />
        </div>
        <div>
          <label htmlFor="phone" className={label}>
            Telefon
          </label>
          <input id="phone" name="phone" type="tel" required className={field} placeholder="Für Rückfragen" />
        </div>
        <div>
          <label htmlFor="date" className={label}>
            Datum
          </label>
          <input id="date" name="date" type="date" required className={field} />
        </div>
        <div>
          <label htmlFor="time" className={label}>
            Uhrzeit
          </label>
          <input id="time" name="time" type="time" required className={field} />
        </div>
        <div>
          <label htmlFor="guests" className={label}>
            Personen
          </label>
          <select id="guests" name="guests" required className={field} defaultValue="2">
            {Array.from({ length: 10 }).map((_, i) => (
              <option key={i + 1} value={i + 1}>
                {i + 1} {i === 0 ? "Person" : "Personen"}
              </option>
            ))}
            <option value="11+">11+ Personen</option>
          </select>
        </div>
        <div>
          <label htmlFor="email" className={label}>
            E-Mail
          </label>
          <input id="email" name="email" type="email" className={field} placeholder="Optional" />
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="message" className={label}>
          Anmerkung
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          className={cn(field, "resize-none")}
          placeholder="Besondere Wünsche, Anlass, Allergien …"
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-medium text-pearl transition-all duration-200 hover:bg-navy-700 disabled:opacity-60 cursor-pointer sm:w-auto"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Wird gesendet …
          </>
        ) : (
          "Reservierung anfragen"
        )}
      </button>
      <p className="mt-4 text-xs text-slate-soft">
        Mit dem Absenden stimmen Sie der Verarbeitung Ihrer Angaben zur
        Bearbeitung der Anfrage zu. Siehe Datenschutz.
      </p>
    </form>
  );
}
