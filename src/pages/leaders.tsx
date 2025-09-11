import React, { useEffect, useState } from "react";
import { StaffService } from "@/services/StaffService";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";

const Leaders = () => {
  const [leaders, setLeaders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [columns, setColumns] = useState<string[]>([]);

  useEffect(() => {
    fetchLeaders();
  }, []);

  const fetchLeaders = async () => {
    try {
      setLoading(true);
      const data = await StaffService.getStaffByRole("Leadership");
      const arr = Array.isArray(data) ? data : [];

      // collect all unique keys from details
      const dynamicColumns = Array.from(
        new Set(arr.flatMap((item: any) => Object.keys(item.details || {})))
      );

      setColumns(dynamicColumns);
      setLeaders(arr);
    } catch (error) {
      console.error("Failed to load Leaders:", error);
      setLeaders([]);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Update Leader
  const handleUpdate = async (id: string, updatedLeader: any) => {
    try {
      setActionLoading(true);
      await StaffService.updateStaff(id, updatedLeader);
      setEditingId(null);
      fetchLeaders();
    } catch (error) {
      console.error("Failed to update Leader:", error);
    } finally {
      setActionLoading(false);
    }
  };

  // ✅ Delete Leader
  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this Leader?")) return;
    try {
      setActionLoading(true);
      await StaffService.deleteStaff(id);
      fetchLeaders();
    } catch (error) {
      console.error("Failed to delete Leader:", error);
    } finally {
      setActionLoading(false);
    }
  };

  // ✅ Filter Leaders (search across all fields)
  const filteredLeaders = leaders.filter((leader) => {
    const details = Object.values(leader.details || {}).join(" ").toLowerCase();
    return details.includes(search.toLowerCase());
  });

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-2 text-gray-800">Leaders</h1>
      <p className="text-gray-600 mb-6">
        Number of leaders:{" "}
        <span className="font-semibold text-gray-900">{leaders.length}</span>
      </p>

      {/* 🔍 Search Bar */}
      <div className="mb-6 flex justify-between items-center">
        <Input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-72"
        />
      </div>

      {/* Leaders Table */}
      {loading ? (
        <div className="flex items-center gap-2 text-gray-500">
          <Loader2 className="h-5 w-5 animate-spin" />
          Loading Leaders...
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
                <th className="px-6 py-3 text-left">Category</th>
                <th className="px-6 py-3 text-left">Role</th>
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeaders.map((leader, idx) => (
                <tr
                  key={leader.id}
                  className={`hover:bg-gray-50 ${
                    idx % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                  }`}
                >
                  {columns.map((col) => (
                    <td key={col} className="px-6 py-3">
                      {editingId === leader.id ? (
                        <Input
                          type="text"
                          value={leader.details?.[col] || ""}
                          onChange={(e) =>
                            setLeaders((prev) =>
                              prev.map((l) =>
                                l.id === leader.id
                                  ? {
                                      ...l,
                                      details: {
                                        ...l.details,
                                        [col]: e.target.value,
                                      },
                                    }
                                  : l
                              )
                            )
                          }
                        />
                      ) : (
                        leader.details?.[col] || "N/A"
                      )}
                    </td>
                  ))}
                  <td className="px-6 py-3">{leader.category || "N/A"}</td>
                  <td className="px-6 py-3">{leader.role || "N/A"}</td>

                  {/* Actions */}
                  <td className="px-6 py-3 flex gap-2">
                    {editingId === leader.id ? (
                      <Button
                        size="sm"
                        disabled={actionLoading}
                        onClick={() => handleUpdate(leader.id, leader)}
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
                        onClick={() => setEditingId(leader.id)}
                      >
                        Edit
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="destructive"
                      disabled={actionLoading}
                      onClick={() => handleDelete(leader.id)}
                    >
                      {actionLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        "Delete"
                      )}
                    </Button>
                    {editingId === leader.id && (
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

              {filteredLeaders.length === 0 && (
                <tr>
                  <td
                    colSpan={columns.length + 3}
                    className="px-6 py-4 text-center text-gray-500 italic"
                  >
                    No leaders found.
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

export default Leaders;
