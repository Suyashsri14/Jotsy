import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <div
      className="flex flex-row gap-6 justify-center py-4 px-8"
      style={{
        background: "rgba(14, 24, 12, 0.85)",
        borderBottom: "1px solid rgba(120, 160, 100, 0.15)",
        backdropFilter: "blur(12px)",
        boxShadow: "0 2px 20px rgba(20, 50, 15, 0.4)",
      }}
    >
      {[
        { to: "/", label: "Home" },
        { to: "/pastes", label: "Jots" },
      ].map(({ to, label }) => (
        <NavLink
          key={to}
          to={to}
          style={({ isActive }) => ({
            color: isActive ? "#b8d9a0" : "#6a8a5a",
            fontWeight: isActive ? "600" : "400",
            fontSize: "14px",
            textDecoration: "none",
            letterSpacing: "0.02em",
            padding: "4px 14px",
            borderRadius: "999px",
            transition: "all 0.2s ease",
            background: isActive
              ? "rgba(90, 140, 75, 0.18)"
              : "transparent",
            border: isActive
              ? "1px solid rgba(140, 190, 100, 0.25)"
              : "1px solid transparent",
          })}
        >
          {label}
        </NavLink>
      ))}
    </div>
  );
};

export default Navbar;