// src/pages/Visits.jsx
import { useState, useEffect } from "react";
// import AdminSidebar from "@/components/layout/AdminSidebar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Trash2 } from "lucide-react";
import VisitService from "@/services/Visitservice";
import { useToast } from "@/hooks/use-toast";

export default function Visits() {
  const [visits, setVisits] = useState([]);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { toast } = useToast();

  // Fetch visits
  const fetchVisits = async () => {
    try {
      const data = await VisitService.getAllVisits();
      setVisits(data);
    } catch (error) {
      toast({ title: "Error fetching visits", description: error.message, variant: "destructive" });
    }
  };

  useEffect(() => {
    fetchVisits();
  }, []);

  // Status color: Pending = red, Completed = green
  const getStatusColor = (status) => {
    return status === "Pending"
      ? "bg-red-100 text-red-800"
      : "bg-green-100 text-green-800";
  };

  // Delete visit
  const deleteVisit = async (id) => {
    if (!confirm("Are you sure you want to delete this visit?")) return;
    try {
      await VisitService.deleteVisit(id);
      toast({ title: "Visit deleted successfully!" });
      fetchVisits();
    } catch (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    }
  };

  return (
    <div className="flex h-screen">
      {/* Sidebar
      <AdminSidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      /> */}

      {/* Main Content */}
      <div className="flex-1 overflow-auto bg-gray-50 p-8">
        <h1 className="text-3xl font-bold mb-2 text-gray-800">Visits</h1>
        <p className="text-gray-600 mb-6">
          Manage all parent, student, and staff visits.
        </p>

        {/* Header Row */}
        <div className="hidden md:flex bg-gray-100 border border-gray-200 rounded-t-md p-2 font-semibold text-blue-800">
          <div className="w-1/5 px-2">Name</div>
          <div className="w-1/5 px-2">Email</div>
          <div className="w-1/5 px-2">Phone</div>
          <div className="w-1/5 px-2">Date of Visit</div>
          <div className="w-1/5 px-2">Year of Interest</div>
          <div className="w-1/6 px-2">Status</div>
          <div className="w-1/12 px-2 text-center">Actions</div>
        </div>

        {/* Visits List */}
        {visits.length > 0 ? (
          visits.map((visit) => (
            <div
              key={visit.id}
              className="flex flex-col md:flex-row items-center md:items-stretch border border-gray-200 rounded-md mb-2 bg-white hover:shadow-sm transition-shadow p-2 md:p-0"
            >
              <div className="w-full md:w-1/5 px-2 py-2 md:py-4 text-gray-800">{visit.firstName} {visit.lastName}</div>
              <div className="w-full md:w-1/5 px-2 py-2 md:py-4 text-gray-700">{visit.email}</div>
              <div className="w-full md:w-1/5 px-2 py-2 md:py-4 text-gray-700">{visit.phone}</div>
              <div className="w-full md:w-1/5 px-2 py-2 md:py-4 text-gray-700">{visit.dateOfVisit}</div>
              <div className="w-full md:w-1/5 px-2 py-2 md:py-4 text-gray-700">{visit.yearOfInterest}</div>
              <div className={`w-full md:w-1/6 px-2 py-1 md:py-2 font-semibold rounded-full text-center text-sm ${getStatusColor(visit.status)}`}>
                {visit.status}
              </div>
              <div className="w-full md:w-1/12 px-2 py-2 md:py-4 text-center">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="p-1">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => deleteVisit(visit.id)}>
                      <Trash2 className="h-4 w-4 mr-2" /> Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 mt-4">No visits found.</p>
        )}
      </div>
    </div>
  );
}
