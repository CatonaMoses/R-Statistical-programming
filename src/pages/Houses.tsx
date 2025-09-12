import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Plus, Trash2, Search, Pencil, Repeat } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

import {
  getHouses,
  assignHouse,
  deleteHouse,
  transferHouse,
  updateHouse,
  getByHouseName,
  getByAdmissionNumber,
  deleteByAdmissionNumber,
} from "@/services/houseService";

const Houses = () => {
  const [houses, setHouses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Dialog states
  const [openAssign, setOpenAssign] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [openTransfer, setOpenTransfer] = useState(false);

  // Forms
  const [formData, setFormData] = useState({ studentId: "", houseName: "" });
  const [editData, setEditData] = useState<any>(null);
  const [transferData, setTransferData] = useState({ admissionNumber: "", newHouse: "" });

  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchHouses();
  }, []);

  const fetchHouses = async () => {
    try {
      setLoading(true);
      const data = await getHouses();
      setHouses(data);
    } catch (error) {
      console.error("Failed to fetch houses:", error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Assign new
  const handleAssign = async () => {
    try {
      const newAllocation = await assignHouse(formData.studentId, formData.houseName);
      setHouses((prev) => [...prev, newAllocation]);
      setOpenAssign(false);
      setFormData({ studentId: "", houseName: "" });
    } catch (error) {
      console.error("Failed to assign house:", error);
    }
  };

  // ✅ Edit existing
  const handleEdit = async () => {
    try {
      const updated = await updateHouse(editData.id, editData);
      setHouses((prev) => prev.map((h) => (h.id === updated.id ? updated : h)));
      setOpenEdit(false);
      setEditData(null);
    } catch (error) {
      console.error("Failed to update house:", error);
    }
  };

  // ✅ Transfer
  const handleTransfer = async () => {
    try {
      const updated = await transferHouse(transferData.admissionNumber, transferData.newHouse);
      setHouses((prev) => prev.map((h) => (h.admissionNumber === updated.admissionNumber ? updated : h)));
      setOpenTransfer(false);
      setTransferData({ admissionNumber: "", newHouse: "" });
    } catch (error) {
      console.error("Failed to transfer student:", error);
    }
  };

  // ✅ Delete
  const handleDelete = async (id: string) => {
    if (!window.confirm("Remove this house allocation?")) return;
    try {
      await deleteHouse(id);
      setHouses((prev) => prev.filter((h) => h.id !== id));
    } catch (error) {
      console.error("Failed to delete allocation:", error);
    }
  };

  // ✅ Delete by Admission No
  const handleDeleteByAdmission = async (admissionNumber: string) => {
    if (!window.confirm(`Remove allocation for ${admissionNumber}?`)) return;
    try {
      await deleteByAdmissionNumber(admissionNumber);
      setHouses((prev) => prev.filter((h) => h.admissionNumber !== admissionNumber));
    } catch (error) {
      console.error("Failed to delete by admission:", error);
    }
  };

  // ✅ Filter client-side (could also call getByHouseName / getByAdmissionNumber directly if needed)
  const filteredHouses = houses.filter(
    (h) =>
      h.admissionNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      h.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      h.houseName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between flex-wrap gap-4"
      >
        <h1 className="text-3xl font-bold">House Allocations</h1>

        {/* Search bar */}
        <div className="flex items-center gap-2">
          <Input
            placeholder="Search by Admission No, Student or House"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-72"
          />
          <Search className="text-gray-400" size={20} />
        </div>

        <Button onClick={() => setOpenAssign(true)}>
          <Plus className="mr-2 h-4 w-4" /> Assign House
        </Button>
      </motion.div>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Allocations ({filteredHouses.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p>Loading house allocations...</p>
          ) : filteredHouses.length === 0 ? (
            <p className="text-gray-500">No matching records found.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Admission No</TableHead>
                  <TableHead>Student</TableHead>
                  <TableHead>House</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredHouses.map((h, index) => (
                  <motion.tr
                    key={h.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="hover:bg-muted/50"
                  >
                    <TableCell>{h.admissionNumber}</TableCell>
                    <TableCell>{h.fullName}</TableCell>
                    <TableCell>{h.houseName}</TableCell>
                    <TableCell className="flex gap-2">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => {
                          setEditData(h);
                          setOpenEdit(true);
                        }}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setTransferData({ admissionNumber: h.admissionNumber, newHouse: "" });
                          setOpenTransfer(true);
                        }}
                      >
                        <Repeat className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDelete(h.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Dialog for Assign */}
      <Dialog open={openAssign} onOpenChange={setOpenAssign}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign House to Student</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <Input
              placeholder="Student ID"
              value={formData.studentId}
              onChange={(e) =>
                setFormData({ ...formData, studentId: e.target.value })
              }
            />
            <Input
              placeholder="House Name"
              value={formData.houseName}
              onChange={(e) =>
                setFormData({ ...formData, houseName: e.target.value })
              }
            />
            <Button onClick={handleAssign} className="w-full">
              Save
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Dialog for Edit */}
      <Dialog open={openEdit} onOpenChange={setOpenEdit}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit House Allocation</DialogTitle>
          </DialogHeader>
          {editData && (
            <div className="space-y-4">
              <Input
                placeholder="Admission Number"
                value={editData.admissionNumber}
                onChange={(e) =>
                  setEditData({ ...editData, admissionNumber: e.target.value })
                }
              />
              <Input
                placeholder="Full Name"
                value={editData.fullName}
                onChange={(e) =>
                  setEditData({ ...editData, fullName: e.target.value })
                }
              />
              <Input
                placeholder="House Name"
                value={editData.houseName}
                onChange={(e) =>
                  setEditData({ ...editData, houseName: e.target.value })
                }
              />
              <Button onClick={handleEdit} className="w-full">
                Update
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Dialog for Transfer */}
      <Dialog open={openTransfer} onOpenChange={setOpenTransfer}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Transfer Student to Another House</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <Input
              placeholder="Admission Number"
              value={transferData.admissionNumber}
              disabled
            />
            <Input
              placeholder="New House"
              value={transferData.newHouse}
              onChange={(e) =>
                setTransferData({ ...transferData, newHouse: e.target.value })
              }
            />
            <Button onClick={handleTransfer} className="w-full">
              Transfer
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Houses;
