import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../services/api";
import type { Analytics } from "../services/types";

export function AnalyticsPage() {
  const { id } = useParams();
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (id) {
      api.getAnalytics(id).then(setAnalytics).catch((err) => setError(err.message));
    }
  }, [id]);

  if (error) {
    return <p className="error">{error}</p>;
  }
  if (!analytics) {
    return <p className="empty">Loading analytics...</p>;
  }

  return (
    <section className="panel">
      <h1>Event analytics</h1>
      <div className="kpi-grid">
        <div className="kpi"><span>Total registrations</span><strong>{analytics.totalRegistrations}</strong></div>
        <div className="kpi"><span>Confirmed</span><strong>{analytics.confirmedRegistrations}</strong></div>
        <div className="kpi"><span>Checked-in</span><strong>{analytics.checkedIn}</strong></div>
        <div className="kpi"><span>Capacity usage</span><strong>{analytics.capacityUsage}%</strong></div>
      </div>
      <div className="progress"><span style={{ width: `${analytics.capacityUsage}%` }} /></div>
      <p>Remaining seats: {analytics.remainingSeats}</p>
    </section>
  );
}
