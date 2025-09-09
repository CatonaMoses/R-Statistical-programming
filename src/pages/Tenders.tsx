import { useEffect, useState } from "react";
import TenderService from "@/services/TenderService";
import BidService from "@/services/BidService";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Plus, Trash2, Eye } from "lucide-react";

export default function Tenders() {
  const [tenders, setTenders] = useState([]);
  const [newTender, setNewTender] = useState({
    title: "",
    description: "",
    deadline: "",
  });
  const [selectedTender, setSelectedTender] = useState(null);
  const [bids, setBids] = useState([]);
  const [bidCounts, setBidCounts] = useState({}); // { tenderId: count }

  // Load tenders on mount
  useEffect(() => {
    loadTenders();
  }, []);

  const loadTenders = async () => {
    try {
      const res = await TenderService.getAll();
      const tenderList = res.data;
      setTenders(tenderList);

      // Fetch counts for each tender
      const counts = {};
      for (const t of tenderList) {
        try {
          const countRes = await BidService.getCountByTenderId(t.id);
          counts[t.id] = countRes.data.count;
        } catch {
          counts[t.id] = 0;
        }
      }
      setBidCounts(counts);
    } catch (err) {
      console.error("Error fetching tenders:", err);
    }
  };

  const handleAddTender = async () => {
    if (!newTender.title || !newTender.deadline) return;
    try {
      await TenderService.create(newTender);
      setNewTender({ title: "", description: "", deadline: "" });
      loadTenders();
    } catch (err) {
      console.error("Error adding tender:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await TenderService.delete(id);
      if (selectedTender === id) {
        setSelectedTender(null);
        setBids([]);
      }
      loadTenders();
    } catch (err) {
      console.error("Error deleting tender:", err);
    }
  };

  const handleViewBids = async (tenderId) => {
    try {
      const res = await BidService.getByTenderId(tenderId);
      setBids(res.data);
      setSelectedTender(tenderId);
    } catch (err) {
      console.error("Error fetching bids:", err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Post & Manage Tenders */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-bold text-blue-600">
            Post & Manage Tenders
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Form */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <Input
              placeholder="Tender Title"
              value={newTender.title}
              onChange={(e) =>
                setNewTender({ ...newTender, title: e.target.value })
              }
            />
            <Input
              type="date"
              value={newTender.deadline}
              onChange={(e) =>
                setNewTender({ ...newTender, deadline: e.target.value })
              }
            />
            <Button onClick={handleAddTender}>
              <Plus className="h-4 w-4 mr-2" /> Add Tender
            </Button>
          </div>
          <Textarea
            placeholder="Tender Description..."
            value={newTender.description}
            onChange={(e) =>
              setNewTender({ ...newTender, description: e.target.value })
            }
          />

          {/* List */}
          <div className="mt-6 space-y-4">
            {tenders.map((t) => (
              <div
                key={t.id}
                className="p-4 border rounded-lg flex justify-between items-center bg-white shadow-sm"
              >
                <div>
                  <h3 className="font-semibold">{t.title}</h3>
                  <p className="text-sm text-gray-600">{t.description}</p>
                  <p className="text-xs text-gray-500">
                    Deadline: {t.deadline}
                  </p>
                  <p className="text-xs font-medium text-purple-600">
                    Bids: {bidCounts[t.id] ?? 0}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleViewBids(t.id)}
                  >
                    <Eye className="h-4 w-4 mr-1" /> View Bids
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(t.id)}
                  >
                    <Trash2 className="h-4 w-4 mr-1" /> Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Bids Section */}
      {selectedTender && (
        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-bold text-green-600">
              Bids for Tender #{selectedTender}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {bids.length === 0 ? (
              <p className="text-gray-500">No bids yet.</p>
            ) : (
              <div className="space-y-3">
                {bids.map((b) => (
                  <div
                    key={b.id}
                    className="p-4 border rounded-lg bg-gray-50 flex justify-between items-center"
                  >
                    <div>
                      <p className="font-semibold">{b.name}</p>
                      <p className="text-sm text-gray-600">
                        {b.email} | {b.phone}
                      </p>
                    </div>
                    <span className="font-bold text-green-600">
                      ${b.amount}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
