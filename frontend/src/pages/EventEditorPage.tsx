import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";

export function EventEditorPage() {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    try {
      const created = await api.createEvent({
        title: String(form.get("title")),
        description: String(form.get("description")),
        category: String(form.get("category")),
        location: String(form.get("location")),
        startAt: String(form.get("startAt")),
        endAt: String(form.get("endAt")),
        capacity: Number(form.get("capacity")),
      });
      await api.publishEvent(created.id);
      navigate(`/events/${created.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Event save failed");
    }
  }

  return (
    <section className="panel">
      <h1>Create event</h1>
      <form className="form two-columns" onSubmit={onSubmit}>
        <label>Title<input name="title" required /></label>
        <label>Category<input name="category" required /></label>
        <label>Location<input name="location" required /></label>
        <label>Capacity<input name="capacity" type="number" min={1} required /></label>
        <label>Start<input name="startAt" type="datetime-local" required /></label>
        <label>End<input name="endAt" type="datetime-local" required /></label>
        <label className="wide-field">Description<textarea name="description" required /></label>
        {error && <p className="error wide-field">{error}</p>}
        <button type="submit">Save and publish</button>
      </form>
    </section>
  );
}
