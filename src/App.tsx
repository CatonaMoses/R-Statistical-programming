import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminLayout from "./components/layout/AdminLayout";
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
 import ContactsPage from "@/pages/Contacts"; // ✅ import new page
 import Gallery from "./pages/Gallery"; // ✅ import gallery page
 import Tenders from "./pages/Tenders";
import FeeStructure from "./pages/FeeStructure";
import Showcase from "./pages/Showcase";
import Extra from "./pages/Extra";










const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
                
          <Route path="/visits" element={<Visits />} />
                  
                  <Route path="/testimonials" element={<Testimonials />} />


          <Route path="/" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="students" element={<Students />} />
                <Route path="/news" element={<NewsPage />} />
                <Route path="/opportunities/leadership" element={<LeadershipPage />} />
                <Route path="/opportunities/teaching" element={<TeachingPage />} />
                        <Route path="/gallery" element={<Gallery />} />
                           <Route path="/tenders" element={<Tenders />} />
        <Route path="/fees" element={<FeeStructure />} />
        <Route path="/showcase" element={<Showcase />} />
        <Route path="/extra" element={<Extra />} />



                          <Route path="contacts" element={<ContactsPage />} /> {/* ✅ new route */}


 
                                <Route path="/opportunities/support" element={<SupportPage/>} />



          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
