import { FormEvent, useState } from "react";
import { api } from "../services/api";
import type { Ticket } from "../services/types";

export function CheckInPage() {
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    try {
      const response = await api.checkIn(String(form.get("ticketCode")));
      setTicket(response);
      setMessage("Ticket is valid. Check-in completed.");
    } catch (err) {
      setTicket(null);
      setMessage(err instanceof Error ? err.message : "Ticket check failed");
    }
  }

  return (
    <section className="panel narrow">
      <h1>Ticket check-in</h1>
      <form className="form" onSubmit={onSubmit}>
        <label>Ticket code<input name="ticketCode" placeholder="EVT-..." required /></label>
        <button type="submit">Check ticket</button>
      </form>
      {message && <p className={ticket ? "notice" : "error"}>{message}</p>}
      {ticket && <p>Current status: <strong>{ticket.status}</strong></p>}
    </section>
  );
}
