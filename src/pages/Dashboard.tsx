import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { 
  Users, 
  Calendar as CalendarIcon, 
  CalendarCheck, 
  MessageSquare,
  TrendingUp,
  Plus,
  Eye
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { NewsService, NewsItem } from "@/services/NewsService";

const Dashboard = () => {
  // Stats
  const stats = [
    { title: "Total Students", value: "1,248", change: "+12%", changeType: "positive" as const, icon: Users },
    { title: "Visits Today", value: "8", change: "+2", changeType: "positive" as const, icon: CalendarIcon },
    { title: "Active Events", value: "5", change: "0", changeType: "neutral" as const, icon: CalendarCheck },
    { title: "Pending Testimonials", value: "12", change: "+3", changeType: "neutral" as const, icon: MessageSquare },
  ];

  // Recent Activities
  const recentActivities = [
    { id: 1, action: "New student enrolled", details: "Sarah Johnson joined Grade 8A", time: "2 minutes ago", type: "student" },
    { id: 2, action: "News article published", details: "Annual Science Fair announcement", time: "1 hour ago", type: "news" },
    { id: 3, action: "Visit scheduled", details: "Parent meeting for Grade 7 students", time: "3 hours ago", type: "visit" },
    { id: 4, action: "Event created", details: "Sports Day preparations", time: "5 hours ago", type: "event" },
  ];

  // Quick Actions
  const quickActions = [
    { label: "Add Student", icon: Users, href: "/students/new", variant: "default" as const },
    { label: "Post News", icon: Plus, href: "/news/new", variant: "secondary" as const },
    { label: "Create Event", icon: CalendarCheck, href: "/events/new", variant: "secondary" as const },
    { label: "View Visits", icon: Eye, href: "/visits", variant: "outline" as const },
  ];

  // Calendar states
  const [newsDates, setNewsDates] = useState<string[]>([]);
  const [calendarDate, setCalendarDate] = useState<Date>(new Date());

  // Fetch news dates
  useEffect(() => {
    const fetchNewsDates = async () => {
      try {
        const news: NewsItem[] = await NewsService.getAll();
        const dates = news.map(n => new Date(n.date).toDateString());
        setNewsDates(dates);
      } catch (err) {
        console.error("Failed to fetch news dates", err);
      }
    };
    fetchNewsDates();
  }, []);

  // Calendar tile styling (manual typing)
  const tileClassName = ({ date, view }: { date: Date; view: string }) => {
    if (view === "month" && newsDates.includes(date.toDateString())) {
      return "bg-blue-200 rounded-full text-blue-800 font-bold";
    }
    return "";
  };

  // Click on a calendar day
  const handleDateClick = (date: Date) => {
    if (newsDates.includes(date.toDateString())) {
      window.location.href = "/news";
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground">Welcome back! Here's what's happening at Ensulo School.</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-sm">
              <TrendingUp className="mr-1 h-3 w-3" />
              All systems operational
            </Badge>
          </div>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map(stat => (
          <Card key={stat.title} className="admin-card-hover">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className={`text-sm mt-1 ${
                    stat.changeType === "positive" ? "text-success" :
                    stat.changeType === "neutral" ? "text-muted-foreground" : "text-destructive"
                  }`}>
                    {stat.change} from last month
                  </p>
                </div>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activities */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="lg:col-span-2">
          <Card className="admin-card">
            <CardHeader>
              <CardTitle>Recent Activities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <motion.div key={activity.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3, delay: index * 0.1 }} className="flex items-start gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm text-foreground">{activity.action}</p>
                      <p className="text-sm text-muted-foreground truncate">{activity.details}</p>
                      <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}>
          <Card className="admin-card">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {quickActions.map((action, index) => (
                  <motion.div key={action.label} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}>
                    <Button variant={action.variant} className="w-full justify-start h-auto py-3" onClick={() => window.location.href = action.href}>
                      <action.icon className="mr-3 h-4 w-4" />
                      {action.label}
                    </Button>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Events Calendar */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle>Events Calendar</CardTitle>
          </CardHeader>
          <CardContent>
            <Calendar
              onChange={(date) => setCalendarDate(date as Date)}
              value={calendarDate}
              tileClassName={tileClassName}
              onClickDay={handleDateClick}
            />
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default Dashboard;
