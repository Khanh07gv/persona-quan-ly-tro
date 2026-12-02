import { Link, Outlet } from "react-router-dom";
import "../styles/layout.css";
import ThemeToggle from "../components/common/ThemeToggle";

export default function GuestLayout() {
  return (
    <div className="guest-layout">
      <header className="app-header">
        <Link to="/" className="brand" aria-label="Boarding House - Trang chủ">
          <span className="brand__mark" aria-hidden="true">B</span>
          <span className="brand__name">
            BOARDING<span>HOUSE / RENTAL</span>
          </span>
        </Link>
        <nav className="guest-nav" aria-label="Điều hướng chính">
          <Link to="/#rooms">Tìm phòng</Link>
          <Link to="/login">Đăng nhập</Link>
          <Link to="/register" className="guest-nav__cta">
            Đăng ký <span aria-hidden="true">↗</span>
          </Link>
        </nav>
        <ThemeToggle />
      </header>

      <main className="guest-content">
        <Outlet />
      </main>

      <footer className="app-footer">
        © 2026 - Boarding House Management - Nhóm 13
      </footer>
    </div>
  );
}