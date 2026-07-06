import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FiHome,
  FiList,
  FiPieChart,
  FiPlusCircle,
  FiSend,
  FiTarget,
  FiUser,
  FiLogOut,
  FiMenu,
  FiX,
  FiSun,
  FiMoon,
} from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

const links = [
  { to: "/", label: "Dashboard", icon: <FiHome /> },
  { to: "/transactions", label: "Transactions", icon: <FiList /> },
  { to: "/analytics", label: "Analytics", icon: <FiPieChart /> },
  { to: "/add-money", label: "Add Money", icon: <FiPlusCircle /> },
  { to: "/send-money", label: "Send Money", icon: <FiSend /> },
  { to: "/budgets", label: "Budgets", icon: <FiTarget /> },
  { to: "/profile", label: "Profile", icon: <FiUser /> },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="mobile-topbar">
        <div className="sidebar-logo">
          <span className="dot" />
          Nimbus
        </div>
        <button className="btn btn-ghost" onClick={() => setOpen(true)} aria-label="Open menu">
          <FiMenu />
        </button>
      </div>

      {open && <div className="overlay" onClick={() => setOpen(false)} />}

      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div className="sidebar-logo">
            <span className="dot" />
            Nimbus
          </div>
          <button
            className="btn btn-ghost"
            style={{ display: open ? "flex" : "none", padding: "8px" }}
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <FiX />
          </button>
        </div>

        <nav className="sidebar-nav">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}
              onClick={() => setOpen(false)}
            >
              {l.icon}
              {l.label}
            </NavLink>
          ))}
        </nav>

        <button
          className="sidebar-link"
          onClick={toggleTheme}
          style={{ border: "none", background: "none", width: "100%", textAlign: "left" }}
        >
          {theme === "dark" ? <FiSun /> : <FiMoon />}
          {theme === "dark" ? "Light mode" : "Dark mode"}
        </button>

        <div className="sidebar-footer">
          <img
            className="sidebar-avatar"
            src={user?.photoURL || "https://api.dicebear.com/7.x/initials/svg?seed=U"}
            alt={user?.displayName || "User"}
          />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="sidebar-user-name">{user?.displayName || "User"}</div>
            <div className="sidebar-user-email">{user?.email}</div>
          </div>
          <button className="btn btn-ghost" style={{ padding: "8px" }} onClick={logout} title="Sign out">
            <FiLogOut />
          </button>
        </div>
      </aside>
    </>
  );
}
