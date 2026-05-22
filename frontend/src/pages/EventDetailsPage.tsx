import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { StatusBadge } from "../components/StatusBadge";
import { api } from "../services/api";
import type { EventItem, Ticket } from "../services/types";

export function EventDetailsPage() {
  const { id } = useParams();
  const [event, setEvent] = useState<EventItem | null>(null);
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (id) {
      api.getEvent(id).then(setEvent).catch((err) => setMessage(err.message));
    }
  }, [id]);

  async function register() {
    if (!id) return;
    try {
      const response = await api.registerForEvent(id);
      setTicket(response.ticket);
      setMessage("Registration confirmed and ticket generated.");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Registration failed");
    }
  }

  if (!event) {
    return <p className="empty">{message || "Loading event..."}</p>;
  }

  const confirmed = event.registrations?.length ?? 0;

  return (
    <section className="panel">
      <div className="event-hero">
        <div>
          <StatusBadge value={event.status} />
          <h1>{event.title}</h1>
          <p>{event.description}</p>
        </div>
        <button type="button" onClick={register}>Register for event</button>
      </div>
      <dl className="meta wide">
        <div><dt>Category</dt><dd>{event.category}</dd></div>
        <div><dt>Date</dt><dd>{new Date(event.startAt).toLocaleString()}</dd></div>
        <div><dt>Location</dt><dd>{event.location}</dd></div>
        <div><dt>Seats left</dt><dd>{Math.max(event.capacity - confirmed, 0)}</dd></div>
      </dl>
      {message && <p className="notice">{message}</p>}
      {ticket && (
        <div className="ticket">
          <h2>Electronic ticket</h2>
          <strong>{ticket.ticketCode}</strong>
          <span>{ticket.status}</span>
        </div>
      )}
    </section>
  );
}
