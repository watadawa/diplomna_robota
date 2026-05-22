import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../services/api";
import type { EventItem } from "../services/types";
import { StatusBadge } from "../components/StatusBadge";

export function EventsListPage() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api.listEvents().then(setEvents).catch((err) => setError(err.message));
  }, []);

  return (
    <section>
      <div className="page-title">
        <div>
          <p>Published events</p>
          <h1>Event catalog</h1>
        </div>
        <Link className="button" to="/organizer/events/new">Create event</Link>
      </div>
      {error && <p className="error">{error}</p>}
      <div className="grid">
        {events.map((event) => (
          <article className="card" key={event.id}>
            <div className="card-head">
              <span>{event.category}</span>
              <StatusBadge value={event.status} />
            </div>
            <h2>{event.title}</h2>
            <p>{event.description}</p>
            <dl className="meta">
              <div><dt>Date</dt><dd>{new Date(event.startAt).toLocaleString()}</dd></div>
              <div><dt>Location</dt><dd>{event.location}</dd></div>
              <div><dt>Capacity</dt><dd>{event.registrations?.length ?? 0}/{event.capacity}</dd></div>
            </dl>
            <Link className="button secondary" to={`/events/${event.id}`}>View details</Link>
          </article>
        ))}
      </div>
      {!events.length && !error && <p className="empty">No published events yet.</p>}
    </section>
  );
}
