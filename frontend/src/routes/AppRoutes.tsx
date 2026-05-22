import { Navigate, Route, Routes } from "react-router-dom";
import { AnalyticsPage } from "../pages/AnalyticsPage";
import { CheckInPage } from "../pages/CheckInPage";
import { EventDetailsPage } from "../pages/EventDetailsPage";
import { EventEditorPage } from "../pages/EventEditorPage";
import { EventsListPage } from "../pages/EventsListPage";
import { LoginPage } from "../pages/LoginPage";
import { OrganizerDashboardPage } from "../pages/OrganizerDashboardPage";
import { RegisterPage } from "../pages/RegisterPage";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<EventsListPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/events/:id" element={<EventDetailsPage />} />
      <Route path="/organizer" element={<OrganizerDashboardPage />} />
      <Route path="/organizer/events/new" element={<EventEditorPage />} />
      <Route path="/check-in" element={<CheckInPage />} />
      <Route path="/analytics/:id" element={<AnalyticsPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
