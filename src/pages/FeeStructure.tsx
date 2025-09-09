import { useEffect, useState } from "react";
import FeeService from "@/services/FeeService";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Plus, Trash2, Edit } from "lucide-react";

interface Fee {
  id?: string;
  academicYear: string;
  term: string;
  gradeLevel: string;
  currency: string;
  tuition: number;
  transport: number;
  boarding: number;
  activity: number;
  exam: number;
  totalAmount: number;
}

export default function FeeStructure() {
  const [fees, setFees] = useState<Fee[]>([]);
  const [newFee, setNewFee] = useState<Fee>({
    academicYear: "",
    term: "",
    gradeLevel: "",
    currency: "KSH", // Fixed currency
    tuition: 0,
    transport: 0,
    boarding: 0,
    activity: 0,
    exam: 0,
    totalAmount: 0,
  });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [convertedTotal, setConvertedTotal] = useState<number | null>(null); // For future converter

  useEffect(() => {
    loadFees();
  }, []);

  const loadFees = async () => {
    try {
      const res = await FeeService.getAll();
      setFees(res.data);
    } catch (err) {
      console.error("Error fetching fees:", err);
    }
  };

  const calculateTotal = () =>
    newFee.tuition +
    newFee.transport +
    newFee.boarding +
    newFee.activity +
    newFee.exam;

  const handleAddOrUpdateFee = async () => {
    try {
      const feeToSubmit = { ...newFee, totalAmount: calculateTotal() };

      if (editingId) {
        await FeeService.update(editingId, feeToSubmit);
        setEditingId(null);
      } else {
        await FeeService.create(feeToSubmit);
      }

      setNewFee({
        academicYear: "",
        term: "",
        gradeLevel: "",
        currency: "KSH",
        tuition: 0,
        transport: 0,
        boarding: 0,
        activity: 0,
        exam: 0,
        totalAmount: 0,
      });

      setConvertedTotal(null); // reset converter
      loadFees();
    } catch (err) {
      console.error("Error submitting fee:", err);
    }
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    try {
      await FeeService.delete(id);
      if (editingId === id) setEditingId(null);
      loadFees();
    } catch (err) {
      console.error("Error deleting fee:", err);
    }
  };

  const handleEdit = (fee: Fee) => {
    setNewFee({ ...fee });
    setEditingId(fee.id || null);
  };

  // Placeholder for future currency conversion
  const handleConvertCurrency = async (targetCurrency: string) => {
    // TODO: Call the conversion API when provided
    // Example: setConvertedTotal(await convertAPI(newFee.totalAmount, targetCurrency));
    console.log(`Convert ${calculateTotal()} KSH to ${targetCurrency}`);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-bold text-blue-600">
            Post & Manage Fee Structure
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Academic Info */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Academic Year *</label>
              <Input
                placeholder="e.g. 2025/2026"
                value={newFee.academicYear}
                onChange={(e) =>
                  setNewFee({ ...newFee, academicYear: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Term *</label>
              <Input
                placeholder="e.g. Term 1"
                value={newFee.term}
                onChange={(e) =>
                  setNewFee({ ...newFee, term: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Grade Level *</label>
              <Input
                placeholder="e.g. Grade 5"
                value={newFee.gradeLevel}
                onChange={(e) =>
                  setNewFee({ ...newFee, gradeLevel: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Currency</label>
              <Input value="KSH" readOnly />
            </div>
          </div>

          {/* Fee Components */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4">
            {[
              { key: "tuition", label: "Tuition", helper: "Main tuition fee" },
              { key: "transport", label: "Transport", helper: "Transport/Bus fee" },
              { key: "boarding", label: "Boarding", helper: "Boarding fee if applicable" },
              { key: "activity", label: "Activity", helper: "Sports & extracurricular activities" },
              { key: "exam", label: "Exam", helper: "Examination fees" },
            ].map((field) => (
              <div key={field.key}>
                <label className="block text-sm font-medium text-gray-700">{field.label}</label>
                <Input
                  type="number"
                  placeholder="0"
                  value={newFee[field.key as keyof Fee]}
                  onChange={(e) =>
                    setNewFee({
                      ...newFee,
                      [field.key]: Number(e.target.value),
                    })
                  }
                />
                <p className="text-xs text-gray-400">{field.helper}</p>
              </div>
            ))}
          </div>

          {/* Total Amount */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Total Amount (KSH)</label>
            <Input value={calculateTotal()} readOnly />
            <p className="text-xs text-gray-400">Automatically calculated</p>
          </div>

          {/* Currency Converter (placeholder) */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Convert to other currency</label>
            <div className="flex gap-2">
              <Input
                value={convertedTotal ?? ""}
                placeholder="Converted amount"
                readOnly
              />
              <Button onClick={() => handleConvertCurrency("USD")}>Convert to USD</Button>
            </div>
            <p className="text-xs text-gray-400">Conversion API will be integrated here later</p>
          </div>

          {/* Add/Update Fee Button */}
          <Button className="mt-2" onClick={handleAddOrUpdateFee}>
            {editingId ? (
              <> <Edit className="h-4 w-4 mr-2" /> Update Fee </>
            ) : (
              <> <Plus className="h-4 w-4 mr-2" /> Add Fee </>
            )}
          </Button>

          {/* List of Fees */}
          <div className="mt-6 space-y-4">
            {fees.map((f) => (
              <div
                key={f.id}
                className="p-4 border rounded-lg flex justify-between items-center bg-white shadow-sm"
              >
                <div>
                  <h3 className="font-semibold">
                    {f.gradeLevel} - {f.term} ({f.academicYear})
                  </h3>
                  <p className="text-sm text-gray-600">Currency: KSH</p>
                  <p className="text-xs text-gray-600">
                    Tuition: KSH {f.tuition} | Transport: KSH {f.transport} | Boarding: KSH {f.boarding} | Activity: KSH {f.activity} | Exam: KSH {f.exam}
                  </p>
                  <p className="text-xs font-medium text-purple-600">
                    Total: KSH {f.totalAmount}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(f)}
                  >
                    <Edit className="h-4 w-4 mr-1" /> Edit
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(f.id)}
                  >
                    <Trash2 className="h-4 w-4 mr-1" /> Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
