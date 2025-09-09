import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { 
  LayoutDashboard, 
  Users, 
  Calendar,
  Newspaper,
  CalendarDays,
  MessageSquare,
  Briefcase,
  Phone,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  UserCog,
  ChevronDown,
  ChevronUp,
  Image ,
   FileText,        // Tenders
  FileSpreadsheet, // Fee Structure
  GraduationCap,   // Student Showcase
  Trophy,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface AdminSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const AdminSidebar = ({ collapsed, onToggle }: AdminSidebarProps) => {
  const navigate = useNavigate();
  const { toast } = useToast();

  // Get user from localStorage (replace with proper auth context)
  const authData = JSON.parse(localStorage.getItem("ensulo-auth") || "{}");
  const user = authData.user;
  const isSuper = user?.role === "SuperAdmin";

  const handleLogout = () => {
    localStorage.removeItem("ensulo-auth");
    toast({
      title: "Logged out successfully",
      description: "See you next time!",
    });
    navigate("/login");
  };

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const navigationItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard", show: true },
    { icon: Users, label: "Students", href: "/students", show: true },


    //from here
     





    { icon: Calendar, label: "Visits", href: "/visits", show: true },
    { icon: Newspaper, label: "News", href: "/news", show: true },
  { icon: Image, label: "Gallery", href: "/gallery", show: true }, 
    { icon: MessageSquare, label: "Testimonials", href: "/testimonials", show: true },
    {
      icon: Briefcase,
      label: "Opportunities",
      show: true,
      children: [
        { label: "Leadership", href: "/opportunities/leadership" },
        { label: "Teaching", href: "/opportunities/teaching" },
        { label: "Support", href: "/opportunities/support" },
      ],
    },
    { icon: Phone, label: "Contacts", href: "/contacts", show: true },


    { icon: FileText, label: "Tenders", href: "/tenders", show: true },
  { icon: FileSpreadsheet, label: "Fee Structure", href: "/fees", show: true },
  { icon: GraduationCap, label: "Student Showcase", href: "/showcase", show: true },
  { icon: Trophy, label: "Extra Curriculum", href: "/extra", show: true },
    { icon: UserCog, label: "Admins", href: "/admins", show: isSuper },
  ];

  return (
    <motion.div
      className="relative h-full bg-card border-r border-border flex flex-col"
      initial={false}
      animate={{ width: collapsed ? 80 : 280 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <motion.div
            className="flex items-center gap-3"
            initial={false}
            animate={{ opacity: collapsed ? 0 : 1 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <img
                src="/ensulo.png" // ✅ ensure ensulo.png is in public/
                alt="Ensulo Logo"
                className="h-8 w-8 object-contain"
              />
            </div>
            {!collapsed && (
              <div>
                <h1 className="text-lg font-semibold text-foreground">Ensulo Admin</h1>
                <p className="text-xs text-muted-foreground">{user?.role || "Admin"}</p>
              </div>
            )}
          </motion.div>

          <Button
            variant="ghost"
            size="sm"
            onClick={onToggle}
            className="h-8 w-8 p-0"
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navigationItems
          .filter((item) => item.show)
          .map((item) =>
            !item.children ? (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  `sidebar-item ${isActive ? "sidebar-item-active" : "sidebar-item-inactive"} ${
                    collapsed ? "justify-center px-2" : ""
                  }`
                }
              >
                <item.icon className="h-5 w-5 shrink-0" />
                <motion.span
                  className="truncate"
                  initial={false}
                  animate={{ opacity: collapsed ? 0 : 1, width: collapsed ? 0 : "auto" }}
                  transition={{ duration: 0.2 }}
                >
                  {!collapsed && item.label}
                </motion.span>
              </NavLink>
            ) : (
              <div key={item.label}>
                {/* Parent with dropdown */}
                <button
                  className={`sidebar-item w-full flex items-center justify-between ${
                    collapsed ? "justify-center px-2" : ""
                  }`}
                  onClick={() =>
                    setOpenDropdown(openDropdown === item.label ? null : item.label)
                  }
                >
                  <div className="flex items-center gap-2">
                    <item.icon className="h-5 w-5 shrink-0" />
                    {!collapsed && <span>{item.label}</span>}
                  </div>
                  {!collapsed &&
                    (openDropdown === item.label ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    ))}
                </button>

                {/* Dropdown items */}
                {!collapsed && openDropdown === item.label && (
                  <motion.div
                    className="ml-6 mt-1 flex flex-col space-y-1"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    {item.children.map((child) => (
                      <NavLink
                        key={child.href}
                        to={child.href}
                        className={({ isActive }) =>
                          `sidebar-item text-sm ${
                            isActive ? "sidebar-item-active" : "sidebar-item-inactive"
                          }`
                        }
                      >
                        {child.label}
                      </NavLink>
                    ))}
                  </motion.div>
                )}
              </div>
            )
          )}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border space-y-1">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `sidebar-item ${isActive ? "sidebar-item-active" : "sidebar-item-inactive"} ${
              collapsed ? "justify-center px-2" : ""
            }`
          }
        >
          <Settings className="h-5 w-5 shrink-0" />
          <motion.span
            className="truncate"
            initial={false}
            animate={{ opacity: collapsed ? 0 : 1, width: collapsed ? 0 : "auto" }}
            transition={{ duration: 0.2 }}
          >
            {!collapsed && "Settings"}
          </motion.span>
        </NavLink>

        <Button
          variant="ghost"
          onClick={handleLogout}
          className={`sidebar-item text-destructive hover:bg-destructive/10 hover:text-destructive w-full justify-start ${
            collapsed ? "justify-center px-2" : ""
          }`}
        >
          <LogOut className="h-5 w-5 shrink-0" />
          <motion.span
            className="truncate"
            initial={false}
            animate={{ opacity: collapsed ? 0 : 1, width: collapsed ? 0 : "auto" }}
            transition={{ duration: 0.2 }}
          >
            {!collapsed && "Logout"}
          </motion.span>
        </Button>
      </div>
    </motion.div>
  );
};

export default AdminSidebar;
