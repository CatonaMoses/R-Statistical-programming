import { useEffect, useState } from "react";
import StudentShowcaseService, { ArtSubmission } from "@/services/ArtService";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Plus, Trash2, Edit } from "lucide-react";

export default function Showcase() {
  const [submissions, setSubmissions] = useState<ArtSubmission[]>([]);
  const [newSubmission, setNewSubmission] = useState<ArtSubmission>({
    title: "",
    image: "", // local preview
  });
  const [file, setFile] = useState<File | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadSubmissions();
  }, []);

  const loadSubmissions = async () => {
    try {
      const res = await StudentShowcaseService.getAll();
      setSubmissions(res.data);
    } catch (err) {
      console.error("Error fetching submissions:", err);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;
    setFile(selectedFile);

    const reader = new FileReader();
    reader.onloadend = () => {
      setNewSubmission({ ...newSubmission, image: reader.result as string });
    };
    reader.readAsDataURL(selectedFile);
  };

  const handleAddOrUpdateSubmission = async () => {
    if (!newSubmission.title || !file) return;
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("image", file);

      if (editingId) {
        await StudentShowcaseService.update(editingId, newSubmission.title, formData);
        setEditingId(null);
      } else {
        await StudentShowcaseService.create(newSubmission.title, formData);
      }

      setNewSubmission({ title: "", image: "" });
      setFile(null);
      loadSubmissions();
    } catch (err) {
      console.error("Error submitting art:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    try {
      await StudentShowcaseService.delete(id);
      if (editingId === id) setEditingId(null);
      loadSubmissions();
    } catch (err) {
      console.error("Error deleting submission:", err);
    }
  };

  const handleEdit = (submission: ArtSubmission) => {
    setNewSubmission({ ...submission });
    setEditingId(submission.id || null);
    setFile(null);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-bold text-blue-600">
            Manage Student Art Showcase
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Form */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <Input
              placeholder="Art Title"
              value={newSubmission.title}
              onChange={(e) =>
                setNewSubmission({ ...newSubmission, title: e.target.value })
              }
              disabled={loading}
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Upload Art
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="border rounded p-1 w-full"
                disabled={loading}
              />
            </div>
          </div>

          {newSubmission.image && (
            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-1">Preview:</p>
              <img
                src={newSubmission.image}
                alt="Preview"
                className="w-40 h-auto rounded border"
              />
            </div>
          )}

          <Button
            className="mt-2"
            onClick={handleAddOrUpdateSubmission}
            disabled={loading}
          >
            {loading
              ? "Uploading..."
              : editingId
              ? <><Edit className="h-4 w-4 mr-2" /> Update Submission</>
              : <><Plus className="h-4 w-4 mr-2" /> Add Submission</>
            }
          </Button>

          {/* Grid of submissions */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {submissions.map((s) => (
              <div
                key={s.id}
                className="p-4 border rounded-lg bg-white shadow hover:shadow-md flex flex-col items-center"
              >
                {s.imageUrl && (
                  <img
                    src={s.imageUrl}
                    alt={s.title}
                    className="w-full h-48 object-cover rounded mb-2"
                  />
                )}
                <h3 className="font-semibold text-center">{s.title}</h3>
                <div className="flex gap-2 mt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(s)}
                    disabled={loading}
                  >
                    <Edit className="h-4 w-4 mr-1" /> Edit
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(s.id)}
                    disabled={loading}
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
