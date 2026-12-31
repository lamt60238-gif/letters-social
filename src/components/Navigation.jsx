import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Bảng tin", end: true },
  { to: "/create", label: "Tạo bài viết" },
  { to: "/map", label: "Bản đồ" },
  { to: "/profile", label: "Trang cá nhân" },
  { to: "/about", label: "Giới thiệu" }
];

function Navigation() {
  return (
    <nav className="route-navigation" aria-label="Điều hướng ứng dụng">
      {links.map(({ to, label, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) => `route-navigation-link ${isActive ? "is-active" : ""}`}
        >
          {label}
        </NavLink>
      ))}
    </nav>
  );
}

export default Navigation;
