import { useState, useEffect } from "react";
import { useNavigate, Outlet, NavLink } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import { Button } from "@/components/ui/button";
import { Settings, LogOut } from "lucide-react";

const AdminLayout = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const authData = localStorage.getItem("ensulo-auth");
    if (!authData) {
      navigate("/login");
    } else {
      try {
        const parsed = JSON.parse(authData);
        setUser(parsed?.user || parsed);
      } catch {
        setUser(null);
      }
    }
  }, [navigate]);

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const handleLogout = () => {
    localStorage.removeItem("ensulo-auth");
    navigate("/login");
  };

  return (
    <div className="h-screen flex bg-background">
      {/* Sidebar (fixed) */}
      <div className="fixed top-0 left-0 h-full">
        <AdminSidebar collapsed={sidebarCollapsed} onToggle={toggleSidebar} />
      </div>

      {/* Main content area (shifted by sidebar width) */}
      <div
        className={`flex-1 flex flex-col transition-all duration-300 ${
          sidebarCollapsed ? "ml-20" : "ml-60"
        }`}
      >
        {/* Header */}
       <header className="flex items-center justify-between bg-white shadow px-6 py-3">
  <h1 className="text-lg font-semibold text-gray-700 pl-4">
    Ensulo Admin
  </h1>
          {/* Right actions */}
          <div className="flex items-center gap-4">
            {/* Settings */}
            <NavLink
              to="/settings"
              className={({ isActive }) =>
                `p-2 rounded-md transition-colors ${
                  isActive
                    ? "text-primary bg-primary/10"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              <Settings className="h-5 w-5" />
            </NavLink>

            {/* Logout */}
            <Button
              variant="ghost"
              onClick={handleLogout}
              className="p-2 text-destructive hover:bg-destructive/10 hover:text-destructive"
            >
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </header>

        {/* Page content */}
        <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
