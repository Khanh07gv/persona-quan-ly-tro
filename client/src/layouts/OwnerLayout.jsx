
import {
  NavLink,
  Outlet,
  useNavigate,
} from "react-router-dom";

import { useDispatch } from "react-redux";
import { logout } from "../store/authSlice";
import "../styles/layout.css";
import "../styles/dashboard-theme.css";
import ThemeToggle from "../components/common/ThemeToggle";

const menu = [
  { path: "/owner", label: "Tổng quan" },
  { path: "/owner/buildings", label: "Dãy trọ" },
  { path: "/owner/rooms", label: "Phòng trọ" },
  { path: "/owner/tenants", label: "Người thuê" },
  { path: "/owner/contracts", label: "Hợp đồng" },
  { path: "/owner/meters", label: "Điện nước" },
  { path: "/owner/invoices", label: "Hóa đơn" },
  { path: "/owner/maintenance", label: "Sửa chữa" },
  { path: "/owner/contacts", label: "Liên hệ" },
  { path: "/owner/reports", label: "Thống kê" },
];

export default function OwnerLayout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());

    navigate("/login", {
      replace: true,
    });
  };

  return (
    <div className="dashboard-layout owner-layout">
      <header className="app-header">
        <NavLink to="/owner" end className="dashboard-brand">
          <span className="dashboard-brand__mark" aria-hidden="true">BH</span>
          <span className="dashboard-brand__name">
            BOARDING HOUSE
            <small>OWNER / OPERATIONS</small>
          </span>
        </NavLink>

        <div className="dashboard-header__actions">
          <ThemeToggle />
          <button className="dashboard-logout" onClick={handleLogout}>
            Đăng xuất <span aria-hidden="true">↗</span>
          </button>
        </div>
      </header>

      <div className="dashboard-body">
        <aside className="sidebar">
          <p className="sidebar-kicker">SPACE / 01</p>
          <h3>QUẢN LÝ NHÀ TRỌ</h3>

          {menu.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/owner"}
              className={({ isActive }) =>
                isActive
                  ? "menu-link active"
                  : "menu-link"
              }
            >
              {item.label}
            </NavLink>
          ))}
        </aside>

        <main className="dashboard-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
