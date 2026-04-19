import { useAuth } from "../context/AuthContext";
import UserCard from "../components/UserCard";
import AdminCard from "../components/AdminCard";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import "../styles/Dashboard.css";

export default function Dashboard() {
  const { role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/login");
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <div className="dashboard-header">
          <h1 className="dashboard-title">Dashboard</h1>
          <button
            onClick={handleLogout}
            className="logout-button"
          >
            Logout
          </button>
        </div>

        <div className="dashboard-info">
          <p>
            Logged in as: <span className="role-badge">{role}</span>
          </p>
        </div>

        <div className="content-section">
          {/* USER SECTION */}
          {role === "USER" && <UserCard />}

          {/* ADMIN SECTION */}
          {role === "ADMIN" && <AdminCard />}
        </div>
      </div>
    </div>
  );
}