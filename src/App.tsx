// src/App.tsx
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Layouts & Pages
import AdminLayout from "./components/layout/AdminLayout";
import ProtectedRoute from "./components/ProtectedRoute";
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
 import Teachers from "./pages/Teachers";

import SupportMembers from "./pages/support-members";
 import Houses from "./pages/Houses";


const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        {/* ✅ Toast notifications */}
        <Toaster />
        <Sonner />

        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />

            {/* Protected Routes (inside AdminLayout) */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              {/* Dashboard */}
              <Route index element={<Dashboard />} />
              <Route path="dashboard" element={<Dashboard />} />

              {/* Core Management */}
              <Route path="students" element={<Students />} />
              <Route path="gallery" element={<Gallery />} />
              <Route path="tenders" element={<Tenders />} />
              <Route path="fees" element={<FeeStructure />} />
              <Route path="showcase" element={<Showcase />} />
              <Route path="extra" element={<Extra />} />

              {/* Opportunities */}
              <Route path="opportunities/leadership" element={<LeadershipPage />} />
              <Route path="opportunities/teaching" element={<TeachingPage />} />
              <Route path="opportunities/support" element={<SupportPage />} />

              {/* Applicants */}
              <Route path="opportunities/leadership/applicants" element={<LeadershipApplicants />} />
              <Route path="opportunities/teaching/applicants" element={<TeachingApplicants />} />
              <Route path="opportunities/support/applicants" element={<SupportApplicants />} />

              {/* Members */}
              <Route path="leaders" element={<Leaders />} />
              <Route path="teachers" element={<Teachers />} />
              <Route path="support-members" element={<SupportMembers />} />
              <Route path="houses" element={<Houses />} />




              {/* Other Pages */}
              <Route path="contacts" element={<ContactsPage />} />
              <Route path="visits" element={<Visits />} />
              <Route path="testimonials" element={<Testimonials />} />
              <Route path="news" element={<NewsPage />} />
              <Route path="settings" element={<Settings />} />
            </Route>

            {/* Catch-all 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
