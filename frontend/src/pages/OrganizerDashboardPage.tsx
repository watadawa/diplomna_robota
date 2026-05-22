import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../services/api";
import type { EventItem } from "../services/types";

export function OrganizerDashboardPage() {
  const [events, setEvents] = useState<EventItem[]>([]);

  useEffect(() => {
    api.listEvents().then(setEvents).catch(() => setEvents([]));
  }, []);

  const totalCapacity = events.reduce((sum, event) => sum + event.capacity, 0);
  const registered = events.reduce((sum, event) => sum + (event.registrations?.length ?? 0), 0);

  return (
    <section>
      <div className="page-title">
        <div>
          <p>Organizer workspace</p>
          <h1>Dashboard</h1>
        </div>
        <Link className="button" to="/organizer/events/new">Create event</Link>
      </div>
      <div className="kpi-grid">
        <div className="kpi"><span>Events</span><strong>{events.length}</strong></div>
        <div className="kpi"><span>Registered</span><strong>{registered}</strong></div>
        <div className="kpi"><span>Capacity</span><strong>{totalCapacity}</strong></div>
        <div className="kpi"><span>Usage</span><strong>{totalCapacity ? Math.round((registered / totalCapacity) * 100) : 0}%</strong></div>
      </div>
      <div className="panel">
        <h2>Organizer events</h2>
        <table>
          <thead>
            <tr><th>Event</th><th>Status</th><th>Capacity</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr key={event.id}>
                <td>{event.title}</td>
                <td>{event.status}</td>
                <td>{event.registrations?.length ?? 0}/{event.capacity}</td>
                <td><Link to={`/analytics/${event.id}`}>Analytics</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
