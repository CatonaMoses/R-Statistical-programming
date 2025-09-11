import React, { useEffect, useState } from "react";
import { StaffService } from "@/services/StaffService";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";

const SupportMembers = () => {
  const [supportMembers, setSupportMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [columns, setColumns] = useState<string[]>([]);

  useEffect(() => {
    fetchSupportMembers();
  }, []);

  const fetchSupportMembers = async () => {
    try {
      setLoading(true);
      const data = await StaffService.getStaffByRole("Support");
      setSupportMembers(Array.isArray(data) ? data : []);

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
      console.error("Failed to fetch support members:", error);
      setSupportMembers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (id: string, updatedMember: any) => {
    try {
      setActionLoading(true);
      await StaffService.updateStaff(id, updatedMember);
      setEditingId(null);
      fetchSupportMembers();
    } catch (error) {
      console.error("Failed to update support member:", error);
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this support member?")) return;
    try {
      setActionLoading(true);
      await StaffService.deleteStaff(id);
      fetchSupportMembers();
    } catch (error) {
      console.error("Failed to delete support member:", error);
    } finally {
      setActionLoading(false);
    }
  };

  const filteredSupportMembers = supportMembers.filter((member) => {
    const searchString = JSON.stringify(member.details || {})
      .toLowerCase()
      .concat(member.category?.toLowerCase() || "")
      .concat(member.role?.toLowerCase() || "");
    return searchString.includes(search.toLowerCase());
  });

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-2 text-gray-800">Support Members</h1>
      <p className="text-gray-600 mb-6">
        Number of support members:{" "}
        <span className="font-semibold text-gray-900">{supportMembers.length}</span>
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

      {/* Support Members Table */}
      {loading ? (
        <div className="flex items-center gap-2 text-gray-500">
          <Loader2 className="h-5 w-5 animate-spin" />
          Loading support members...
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
              {filteredSupportMembers.map((member, idx) => (
                <tr
                  key={member.id}
                  className={`hover:bg-gray-50 ${
                    idx % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                  }`}
                >
                  {columns.map((col) => (
                    <td key={col} className="px-6 py-3">
                      {editingId === member.id && col in (member.details || {}) ? (
                        <Input
                          type="text"
                          value={member.details?.[col] || ""}
                          onChange={(e) =>
                            setSupportMembers((prev) =>
                              prev.map((m) =>
                                m.id === member.id
                                  ? {
                                      ...m,
                                      details: {
                                        ...m.details,
                                        [col]: e.target.value,
                                      },
                                    }
                                  : m
                              )
                            )
                          }
                        />
                      ) : (
                        member.details?.[col] ||
                        member[col] ||
                        "N/A"
                      )}
                    </td>
                  ))}

                  {/* Actions */}
                  <td className="px-6 py-3 flex gap-2">
                    {editingId === member.id ? (
                      <Button
                        size="sm"
                        disabled={actionLoading}
                        onClick={() => handleUpdate(member.id, member)}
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
                        onClick={() => setEditingId(member.id)}
                      >
                        Edit
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="destructive"
                      disabled={actionLoading}
                      onClick={() => handleDelete(member.id)}
                    >
                      {actionLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        "Delete"
                      )}
                    </Button>
                    {editingId === member.id && (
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

              {filteredSupportMembers.length === 0 && (
                <tr>
                  <td
                    colSpan={columns.length + 1}
                    className="px-6 py-4 text-center text-gray-500 italic"
                  >
                    No support members found.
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

export default SupportMembers;
