import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  Newspaper,
  MessageSquare,
  Briefcase,
  Phone,
  ChevronLeft,
  ChevronRight,
  UserCog,
  ChevronDown,
  ChevronUp,
  ImageIcon,
  FileText,
  FileSpreadsheet,
  GraduationCap,
  Trophy,
  School,
  House,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface AdminSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const AdminSidebar = ({ collapsed, onToggle }: AdminSidebarProps) => {
  const navigate = useNavigate();
  const { toast } = useToast();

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
  const [openSubDropdown, setOpenSubDropdown] = useState<string | null>(null);

  const navigationItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard", show: true },
    { icon: School, label: "Students", href: "/students", show: true },
    { icon: House, label: "Houses", href: "/houses", show: true },
    {
      icon: Users,
      label: "Staff",
      show: true,
      children: [
        { label: "Leaders", href: "/leaders" },
        { label: "Teachers", href: "/teachers" },
        { label: "Support Team", href: "/support-members" },
      ],
    },
    { icon: CalendarDays, label: "Visits", href: "/visits", show: true },
    { icon: Newspaper, label: "News", href: "/news", show: true },
    { icon: ImageIcon, label: "Gallery", href: "/gallery", show: true },
    { icon: MessageSquare, label: "Testimonials", href: "/testimonials", show: true },
    {
      icon: Briefcase,
      label: "Opportunities",
      show: true,
      children: [
        {
          label: "Leadership",
          href: "/opportunities/leadership",
          children: [
            { label: "Leadership Forms", href: "/opportunities/leadership" },
            { label: "Leadership Applicants", href: "/opportunities/leadership/applicants" },
          ],
        },
        {
          label: "Teaching",
          href: "/opportunities/teaching",
          children: [
            { label: "Teaching Forms", href: "/opportunities/teaching" },
            { label: "Teaching Applicants", href: "/opportunities/teaching/applicants" },
          ],
        },
        {
          label: "Support",
          href: "/opportunities/support",
          children: [
            { label: "Support Forms", href: "/opportunities/support" },
            { label: "Support Applicants", href: "/opportunities/support/applicants" },
          ],
        },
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
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      {/* Header (sticky) */}
      <div className="p-3 border-b border-border sticky top-0 bg-card z-10">
        <div className="flex items-center justify-between">
          <motion.div
            className="flex items-center gap-2"
            initial={false}
            animate={{ opacity: collapsed ? 0 : 1 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <img
                src="/ensulo.png"
                alt="Ensulo Logo"
                className="h-7 w-7 object-contain"
              />
            </div>
            {!collapsed && (
              <div>
                <h1 className="text-base font-semibold text-primary leading-tight">
                  Ensulo Admin
                </h1>
                <p className="text-[11px] text-muted-foreground">
                  {user?.role || "Admin"}
                </p>
              </div>
            )}
          </motion.div>

          <Button
            variant="ghost"
            size="sm"
            onClick={onToggle}
            className="h-7 w-7 p-0 text-primary"
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>

      {/* Navigation (scrollable) */}
      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto scrollbar-thin scrollbar-thumb-muted-foreground/30 scrollbar-track-transparent">
        {navigationItems
          .filter((item) => item.show)
          .map((item) =>
            !item.children ? (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  `sidebar-item ${
                    isActive ? "text-primary font-semibold" : "text-foreground"
                  } ${collapsed ? "justify-center px-1.5" : ""}`
                }
              >
                <item.icon className="h-4.5 w-4.5 shrink-0 text-primary" />
                <motion.span
                  className="truncate text-sm"
                  initial={false}
                  animate={{
                    opacity: collapsed ? 0 : 1,
                    width: collapsed ? 0 : "auto",
                  }}
                  transition={{ duration: 0.2 }}
                >
                  {!collapsed && item.label}
                </motion.span>
              </NavLink>
            ) : (
              <div key={item.label}>
                <button
                  className={`sidebar-item w-full flex items-center justify-between ${
                    collapsed ? "justify-center px-1.5" : ""
                  }`}
                  onClick={() =>
                    setOpenDropdown(openDropdown === item.label ? null : item.label)
                  }
                >
                  <div className="flex items-center gap-2">
                    <item.icon className="h-4.5 w-4.5 shrink-0 text-primary" />
                    {!collapsed && <span className="text-sm">{item.label}</span>}
                  </div>
                  {!collapsed &&
                    (openDropdown === item.label ? (
                      <ChevronUp className="h-3.5 w-3.5 text-primary" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5 text-primary" />
                    ))}
                </button>

                {!collapsed && openDropdown === item.label && (
                  <motion.div
                    className="ml-5 mt-0.5 flex flex-col space-y-0.5"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    {item.children.map((child) =>
                      !child.children ? (
                        <NavLink
                          key={child.href}
                          to={child.href}
                          className={({ isActive }) =>
                            `sidebar-item text-xs ${
                              isActive
                                ? "text-primary font-medium"
                                : "text-muted-foreground"
                            }`
                          }
                        >
                          {child.label}
                        </NavLink>
                      ) : (
                        <div key={child.label}>
                          <button
                            className="sidebar-item text-xs w-full flex items-center justify-between"
                            onClick={() =>
                              setOpenSubDropdown(
                                openSubDropdown === child.label ? null : child.label
                              )
                            }
                          >
                            <span>{child.label}</span>
                            {openSubDropdown === child.label ? (
                              <ChevronUp className="h-3.5 w-3.5 text-primary" />
                            ) : (
                              <ChevronDown className="h-3.5 w-3.5 text-primary" />
                            )}
                          </button>
                          {openSubDropdown === child.label && (
                            <motion.div
                              className="ml-5 mt-0.5 flex flex-col space-y-0.5"
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                            >
                              {child.children.map((sub) => (
                                <NavLink
                                  key={sub.href}
                                  to={sub.href}
                                  className={({ isActive }) =>
                                    `sidebar-item text-[11px] ${
                                      isActive
                                        ? "text-primary font-medium"
                                        : "text-muted-foreground"
                                    }`
                                  }
                                >
                                  {sub.label}
                                </NavLink>
                              ))}
                            </motion.div>
                          )}
                        </div>
                      )
                    )}
                  </motion.div>
                )}
              </div>
            )
          )}
      </nav>
    </motion.div>
  );
};

export default AdminSidebar;
