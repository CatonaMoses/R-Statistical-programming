import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Plus, Search, Filter, Download, MoreHorizontal, Eye, Edit, Trash2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getStudents, deleteStudent, updateStudentStatus } from "@/services/studentService";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

const Students = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedStudent, setSelectedStudent] = useState<any | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const data = await getStudents();
      setStudents(data);
    } catch (error) {
      console.error("Failed to fetch students:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;
    try {
      await deleteStudent(id);
      setStudents((prev) => prev.filter((s) => s.id !== id));
    } catch (error) {
      console.error("Failed to delete student:", error);
    }
  };

  const handleViewDetails = (student: any) => {
    setSelectedStudent(student);
    setOpen(true);
  };

  // Toggle status (Activate / Deactivate / Pending)
  const handleToggleStatus = async (student: any) => {
    try {
      let newStatus: "Active" | "Inactive" | "Pending" = "Active";
      const current = student.status.toLowerCase();
      if (current === "active" || current === "activate") newStatus = "Inactive";
      if (current === "inactive") newStatus = "Active";

      const updatedStudent = await updateStudentStatus(student.id, newStatus);

      setStudents((prev) =>
        prev.map((s) => (s.id === student.id ? updatedStudent : s))
      );

      alert(`Student status updated to ${updatedStudent.status}`);
    } catch (error) {
      console.error(error);
      alert("Failed to update student status");
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case "active":
      case "activate":
        return <Badge className="bg-green-100 text-green-700">Active</Badge>;
      case "inactive":
        return <Badge className="bg-red-100 text-red-700">Inactive</Badge>;
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-700">Pending</Badge>;
      default:
        return <Badge className="bg-gray-200 text-gray-700">{status}</Badge>;
    }
  };

  const getInitials = (firstName: string, surname: string) =>
    `${firstName?.charAt(0) || ""}${surname?.charAt(0) || ""}`;

  const filteredStudents = students.filter((student) =>
    `${student.firstName} ${student.surname}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.term?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-foreground">Students</h1>
          <p className="text-muted-foreground">Manage student records and information</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button size="sm">
            <Plus className="mr-2 h-4 w-4" />
            Add Student
          </Button>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex items-center gap-4"
      >
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search students..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline" size="sm">
          <Filter className="mr-2 h-4 w-4" />
          Filters
        </Button>
      </motion.div>

      {/* Students Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card className="admin-card">
          <CardHeader>
            <CardTitle>All Students ({filteredStudents.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p>Loading students...</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student</TableHead>
                    <TableHead>Year</TableHead>
                    <TableHead>Term</TableHead>
                    <TableHead>Guardian</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredStudents.map((student, index) => (
                    <motion.tr
                      key={student.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="group hover:bg-muted/50"
                    >
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={student.passportPhoto ? JSON.parse(student.passportPhoto).data : ""} />
                            <AvatarFallback className="bg-primary/10 text-primary font-medium">
                              {getInitials(student.firstName, student.surname)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-foreground">
                              {student.firstName} {student.surname}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              DOB: {student.dob}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{student.year}</TableCell>
                      <TableCell>{student.term}</TableCell>
                      <TableCell>{student.guardianName}</TableCell>
                      <TableCell>{student.guardianMobile}</TableCell>
                      <TableCell>{getStatusBadge(student.status)}</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleViewDetails(student)}>
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleToggleStatus(student)}>
                              <Check className="mr-2 h-4 w-4 text-green-600" />
                              {student.status.toLowerCase() === "active" || student.status.toLowerCase() === "activate"
                                ? "Deactivate"
                                : "Activate"} Student
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit Student
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => handleDelete(student.id)}
                              className="text-destructive"
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </motion.tr>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* View Details Modal */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Student Details</DialogTitle>
            <DialogDescription>
              Full information about the student.
            </DialogDescription>
          </DialogHeader>
          {selectedStudent && (
            <div className="space-y-4 text-sm">
              {/* Student Info */}
              <div className="grid grid-cols-2 gap-4">
                <p><strong>Name:</strong> {selectedStudent.firstName} {selectedStudent.middleName} {selectedStudent.surname}</p>
                <p><strong>DOB:</strong> {selectedStudent.dob}</p>
                <p><strong>Gender:</strong> {selectedStudent.gender}</p>
                <p><strong>Year:</strong> {selectedStudent.year}</p>
                <p><strong>Term:</strong> {selectedStudent.term}</p>
                <p><strong>Nationality:</strong> {selectedStudent.nationality}</p>
                <p><strong>County:</strong> {selectedStudent.county}</p>
                <p><strong>Sub-County:</strong> {selectedStudent.subCounty}</p>
                <p><strong>Religion:</strong> {selectedStudent.religion}</p>
                <p><strong>Language at Home:</strong> {selectedStudent.languageSpokenAtHome}</p>
                <p><strong>Current School:</strong> {selectedStudent.currentSchool}</p>
                <p><strong>Previous School:</strong> {selectedStudent.previousSchool}</p>
                <p><strong>KCPE Score:</strong> {selectedStudent.kcpeScore}</p>
                <p><strong>Special Needs:</strong> {selectedStudent.specialNeeds}</p>
                <p><strong>Medical Conditions:</strong> {selectedStudent.medicalConditions}</p>
                <p><strong>Allergies:</strong> {selectedStudent.allergies}</p>
                <p><strong>Blood Group:</strong> {selectedStudent.bloodGroup}</p>
                <p><strong>Immunization:</strong> {selectedStudent.immunizationStatus}</p>
                <p><strong>Status:</strong> {getStatusBadge(selectedStudent.status)}</p>
              </div>

              {/* Parent / Guardian Info */}
              <h3 className="font-semibold mt-4">Parent / Guardian</h3>
              <div className="grid grid-cols-2 gap-4">
                <p><strong>Father:</strong> {selectedStudent.fatherName} ({selectedStudent.fatherMobile})</p>
                <p><strong>Mother:</strong> {selectedStudent.motherName} ({selectedStudent.motherMobile})</p>
                <p><strong>Guardian:</strong> {selectedStudent.guardianName} ({selectedStudent.guardianMobile})</p>
              </div>

              {/* Other Info */}
              <h3 className="font-semibold mt-4">Other</h3>
              <p><strong>Discipline:</strong> {selectedStudent.discipline}</p>
              <p><strong>Appeal:</strong> {selectedStudent.appeal}</p>
              <p><strong>Awareness:</strong> {selectedStudent.awareness}</p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Students;
