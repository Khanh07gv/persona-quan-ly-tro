import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../store/authSlice";
import "../styles/layout.css";
import "../styles/dashboard-theme.css";
import ThemeToggle from "../components/common/ThemeToggle";

const menu = [
  { path: "/tenant", label: "Tổng quan" },
  { path: "/tenant/find-room", label: "Tìm phòng trọ" },
  { path: "/tenant/rental-requests", label: "Yêu cầu thuê phòng" },
  { path: "/tenant/room", label: "Phòng của tôi" },
  { path: "/tenant/contract", label: "Hợp đồng" },
  { path: "/tenant/invoices", label: "Hóa đơn" },
  { path: "/tenant/maintenance", label: "Yêu cầu sửa chữa" },
  { path: "/tenant/profile", label: "Thông tin cá nhân" },
];

export default function TenantLayout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  return (
    <div className="dashboard-layout tenant-layout">
      <header className="app-header">
        <NavLink to="/tenant" end className="dashboard-brand">
          <span className="dashboard-brand__mark" aria-hidden="true">BH</span>
          <span className="dashboard-brand__name">
            BOARDING HOUSE
            <small>TENANT / MY SPACE</small>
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
          <p className="sidebar-kicker">SPACE / 02</p>
          <h3>NGƯỜI THUÊ TRỌ</h3>

          {menu.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/tenant"}
              className={({ isActive }) =>
                isActive ? "menu-link active" : "menu-link"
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