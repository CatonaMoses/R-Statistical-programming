import React, { useEffect, useState } from "react";
import { StaffService } from "@/services/StaffService";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";

const Teachers = () => {
  const [teachers, setTeachers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [columns, setColumns] = useState<string[]>([]);

  useEffect(() => {
    fetchTeachers();
  }, []);

  const fetchTeachers = async () => {
    try {
      setLoading(true);
      const data = await StaffService.getStaffByRole("Teaching");
      setTeachers(Array.isArray(data) ? data : []);

      // Dynamically extract column keys from first record
      if (Array.isArray(data) && data.length > 0) {
        const sample = data[0];
        const keys = [
          ...new Set([
            ...Object.keys(sample.details || {}),
            "category",
            "role",
          ]),
        ];
        setColumns(keys);
      }
    } catch (error) {
      console.error("Failed to fetch teachers:", error);
      setTeachers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (id: string, updatedTeacher: any) => {
    try {
      setActionLoading(true);
      await StaffService.updateStaff(id, updatedTeacher);
      setEditingId(null);
      fetchTeachers();
    } catch (error) {
      console.error("Failed to update teacher:", error);
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this teacher?")) return;
    try {
      setActionLoading(true);
      await StaffService.deleteStaff(id);
      fetchTeachers();
    } catch (error) {
      console.error("Failed to delete teacher:", error);
    } finally {
      setActionLoading(false);
    }
  };

  // ✅ Search through all available fields
  const filteredTeachers = teachers.filter((teacher) => {
    const searchString = JSON.stringify(teacher.details || {})
      .toLowerCase()
      .concat(teacher.category?.toLowerCase() || "")
      .concat(teacher.role?.toLowerCase() || "");
    return searchString.includes(search.toLowerCase());
  });

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-2 text-gray-800">Teachers</h1>
      <p className="text-gray-600 mb-6">
        Number of teachers:{" "}
        <span className="font-semibold text-gray-900">{teachers.length}</span>
      </p>

      {/* 🔍 Search Bar */}
      <div className="mb-6 flex justify-between items-center">
        <Input
          type="text"
          placeholder="Search by any field..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-72"
        />
      </div>

      {/* Teachers Table */}
      {loading ? (
        <div className="flex items-center gap-2 text-gray-500">
          <Loader2 className="h-5 w-5 animate-spin" />
          Loading teachers...
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl shadow border border-gray-200 bg-white">
          <table className="min-w-full text-sm text-gray-700">
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
              <tr>
                {columns.map((col) => (
                  <th key={col} className="px-6 py-3 text-left">
                    {col}
                  </th>
                ))}
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTeachers.map((teacher, idx) => (
                <tr
                  key={teacher.id}
                  className={`hover:bg-gray-50 ${
                    idx % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                  }`}
                >
                  {columns.map((col) => (
                    <td key={col} className="px-6 py-3">
                      {editingId === teacher.id && col in (teacher.details || {}) ? (
                        <Input
                          type="text"
                          value={teacher.details?.[col] || ""}
                          onChange={(e) =>
                            setTeachers((prev) =>
                              prev.map((t) =>
                                t.id === teacher.id
                                  ? {
                                      ...t,
                                      details: {
                                        ...t.details,
                                        [col]: e.target.value,
                                      },
                                    }
                                  : t
                              )
                            )
                          }
                        />
                      ) : (
                        teacher.details?.[col] ||
                        teacher[col] ||
                        "N/A"
                      )}
                    </td>
                  ))}

                  {/* Actions */}
                  <td className="px-6 py-3 flex gap-2">
                    {editingId === teacher.id ? (
                      <Button
                        size="sm"
                        disabled={actionLoading}
                        onClick={() => handleUpdate(teacher.id, teacher)}
                      >
                        {actionLoading ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          "Save"
                        )}
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        disabled={actionLoading}
                        onClick={() => setEditingId(teacher.id)}
                      >
                        Edit
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="destructive"
                      disabled={actionLoading}
                      onClick={() => handleDelete(teacher.id)}
                    >
                      {actionLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        "Delete"
                      )}
                    </Button>
                    {editingId === teacher.id && (
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => setEditingId(null)}
                        disabled={actionLoading}
                      >
                        Cancel
                      </Button>
                    )}
                  </td>
                </tr>
              ))}

              {filteredTeachers.length === 0 && (
                <tr>
                  <td
                    colSpan={columns.length + 1}
                    className="px-6 py-4 text-center text-gray-500 italic"
                  >
                    No teachers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Teachers;
