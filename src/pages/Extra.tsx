import { useState, useEffect } from "react";
import { Plus, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import SportsService from "@/services/SportsService";

export default function Extra() {
  const [sports, setSports] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchSports();
  }, []);

  const fetchSports = async () => {
    try {
      const res = await SportsService.getAll();
      setSports(res.data);
    } catch (error) {
      console.error("Failed to fetch sports:", error);
    }
  };

  const handleFileChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const addSport = async () => {
    if (!name.trim() || !description.trim() || !imageFile) return;

    try {
      setLoading(true);
      // Upload image to Cloudinary
      const imageUrl = await SportsService.uploadImage(imageFile);

      // Call API with name & description as query and image URL in JSON body
      await SportsService.create(name, description, imageUrl);

      setName("");
      setDescription("");
      setImageFile(null);
      fetchSports();
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.error("Failed to add sport:", error);
    }
  };

  const deleteSport = async (id) => {
    try {
      await SportsService.delete(id);
      fetchSports();
    } catch (error) {
      console.error("Failed to delete sport:", error);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-blue-600">Extra Curriculum - Sports</h1>
      <p className="mt-2 text-gray-700">Manage sports and extracurricular activities.</p>

      {/* Add Sport */}
      <div className="mt-6 grid gap-2 md:grid-cols-3">
        <Input placeholder="Sport Name" value={name} onChange={(e) => setName(e.target.value)} />
        <Input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
        <div className="flex items-center gap-2">
          <input type="file" accept="image/*" onChange={handleFileChange} className="border rounded p-2 w-full" />
          <Button onClick={addSport} disabled={loading} className="flex items-center gap-2">
            <Plus size={16} /> {loading ? "Adding..." : "Add Sport"}
          </Button>
        </div>
      </div>

      {/* Sports List */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sports.map((sport) => (
          <Card key={sport.id} className="border border-gray-200">
            <CardHeader className="flex justify-between items-center">
              <CardTitle className="text-lg font-semibold">{sport.name}</CardTitle>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex items-center gap-1" onClick={() => alert("Edit feature coming soon!")}>
                  <Edit size={14} /> Edit
                </Button>
                <Button variant="destructive" size="sm" className="flex items-center gap-1" onClick={() => deleteSport(sport.id)}>
                  <Trash2 size={14} /> Delete
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription>{sport.description}</CardDescription>
              {sport.image && <img src={sport.image} alt={sport.name} className="mt-2 w-full h-40 object-cover rounded" />}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
