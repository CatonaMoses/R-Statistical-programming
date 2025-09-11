import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Layouts & Pages
import AdminLayout from "./components/layout/AdminLayout";
import ProtectedRoute from "./components/ProtectedRoute"; // ✅ import ProtectedRoute
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import NotFound from "./pages/NotFound";
import Visits from "@/pages/Visits";
import NewsPage from "@/pages/NewsPage";
import Testimonials from "@/pages/Testimonials";
import LeadershipPage from "@/pages/Leadership";
import TeachingPage from "@/pages/Teaching";
import SupportPage from "@/pages/Support";
import ContactsPage from "@/pages/Contacts";
import Gallery from "./pages/Gallery";
import Tenders from "./pages/Tenders";
import FeeStructure from "./pages/FeeStructure";
import Showcase from "./pages/Showcase";
import Extra from "./pages/Extra";
import Settings from "./pages/Settings";
import LeadershipApplicants from "@/pages/LeadershipApplicants";
import TeachingApplicants from "@/pages/TeachingApplicants";
import SupportApplicants from "@/pages/SupportApplicants";
import Leaders from "./pages/leaders";
import Teachers from "./pages/teachers";
import SupportMembers from "./pages/support-members";




const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Public Routes (accessible without login) */}
          <Route path="/login" element={<Login />} />
   

          {/* Protected Routes (require login) */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            {/* Nested Routes inside AdminLayout */}
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="students" element={<Students />} />
            <Route path="news" element={<NewsPage />} />
            <Route path="opportunities/leadership" element={<LeadershipPage />} />
            <Route path="opportunities/teaching" element={<TeachingPage />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="tenders" element={<Tenders />} />
            <Route path="fees" element={<FeeStructure />} />
            <Route path="showcase" element={<Showcase />} />
            <Route path="extra" element={<Extra />} />
            <Route path="contacts" element={<ContactsPage />} />
            <Route path="opportunities/support" element={<SupportPage />} />
            <Route path="settings" element={<Settings />} />
            <Route path="/opportunities/leadership/applicants" element={<LeadershipApplicants />} />
            <Route path="/opportunities/teaching/applicants" element={<TeachingApplicants />} />
            <Route path="/opportunities/support/applicants" element={<SupportApplicants/>} />
        <Route path="/leaders" element={<Leaders />} />
        <Route path="/teachers" element={<Teachers />} />
        <Route path="/support-members" element={<SupportMembers />} />






          <Route path="/visits" element={<Visits />} />
          <Route path="/testimonials" element={<Testimonials />} />
          </Route>

          {/* Catch-all 404 Page */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
