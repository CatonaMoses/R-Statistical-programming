import { useEffect, useState } from "react";
import { Loader2, CheckCircle, UserPlus, Trash2, Edit2 } from "lucide-react";
import {
  getApplicantsByRole,
  approveApplicant,
  deleteApplicant,
  addApplicantToStaff,
} from "@/services/ApplicantService";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const LeadershipApplicants = () => {
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchApplicants = async () => {
    setLoading(true);
    const data = await getApplicantsByRole("Leadership");
    setApplicants(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchApplicants();
  }, []);

  const handleApprove = async (id) => {
    try {
      await approveApplicant(id);
      setApplicants((prev) =>
        prev.map((a) =>
          a.id === id ? { ...a, status: "Approved for Interview" } : a
        )
      );
    } catch {
      alert("Failed to approve applicant.");
    }
  };

  const handleAddToStaff = async (id) => {
    try {
      await addApplicantToStaff(id);
      await fetchApplicants();
    } catch {
      alert("Failed to add applicant to staff.");
    }
  };

  const handleEdit = (id) => {
    console.log("Edit applicant:", id);
    // TODO: implement edit modal or navigation to edit form
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this applicant?")) return;
    try {
      await deleteApplicant(id);
      setApplicants((prev) => prev.filter((a) => a.id !== id));
    } catch {
      alert("Failed to delete applicant.");
    }
  };

  // Determine all possible dynamic fields from backend
  const allFields = Array.from(
    new Set(
      applicants.flatMap((a) => (a.answers ? Object.keys(a.answers) : []))
    )
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Leadership Applicants</h1>

      {loading ? (
        <div className="flex items-center gap-2">
          <Loader2 className="h-6 w-6 animate-spin" />
          <span>Loading applicants...</span>
        </div>
      ) : applicants.length === 0 ? (
        <p className="text-gray-500">No applicants yet for Leadership.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border shadow-sm">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Role</TableHead>
                {allFields.map((field) => (
                  <TableHead key={field}>{field}</TableHead>
                ))}
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {applicants.map((applicant) => {
                const isApproved =
                  applicant.status === "Approved" ||
                  applicant.status === "Approved for Interview";

                return (
                  <TableRow
                    key={applicant.id}
                    className={isApproved ? "bg-green-100" : ""}
                  >
                    <TableCell>
                      {applicant.answers?.Name ||
                        applicant.answers?.FullName ||
                        "Unnamed"}
                    </TableCell>
                    <TableCell>{applicant.role}</TableCell>
                    {allFields.map((field) => (
                      <TableCell key={field}>
                        {applicant.answers?.[field] ?? "-"}
                      </TableCell>
                    ))}
                    <TableCell className="flex gap-2 justify-end">
                      <Button
                        size="sm"
                        variant="outline"
                        className={
                          isApproved
                            ? "bg-green-500 text-white hover:bg-green-600"
                            : ""
                        }
                        disabled={isApproved}
                        onClick={() => handleApprove(applicant.id)}
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />{" "}
                        {isApproved ? "Approved" : "Approve"}
                      </Button>

                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleAddToStaff(applicant.id)}
                      >
                        <UserPlus className="h-4 w-4 mr-1" /> Add to Staff
                      </Button>

                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleEdit(applicant.id)}
                      >
                        <Edit2 className="h-4 w-4 mr-1" /> Edit
                      </Button>

                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDelete(applicant.id)}
                      >
                        <Trash2 className="h-4 w-4 mr-1" /> Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
};

export default LeadershipApplicants;
