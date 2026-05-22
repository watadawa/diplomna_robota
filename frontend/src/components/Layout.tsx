import { Link, NavLink } from "react-router-dom";
import type { ReactNode } from "react";
import { useAuth } from "../hooks/useAuth";

export function Layout({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();

  return (
    <div className="shell">
      <header className="topbar">
        <Link className="brand" to="/">
          <span>EF</span>
          <strong>EventFlow</strong>
        </Link>
        <nav>
          <NavLink to="/">Events</NavLink>
          <NavLink to="/organizer">Organizer</NavLink>
          <NavLink to="/check-in">Check-in</NavLink>
        </nav>
        <div className="session">
          {user ? (
            <>
              <span>{user.fullName} · {user.role}</span>
              <button type="button" onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <NavLink to="/login">Login</NavLink>
              <NavLink to="/register">Register</NavLink>
            </>
          )}
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
