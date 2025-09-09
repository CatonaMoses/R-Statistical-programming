import { useEffect, useState } from "react";
import AdminSidebar from "@/components/layout/AdminSidebar";
import TestimonialService from "@/services/TestimonialService";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";

const Testimonials = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [testimonials, setTestimonials] = useState([]);
  const [newTestimonial, setNewTestimonial] = useState({ text: "", author: "", role: "" });
  const [editing, setEditing] = useState(null); // testimonial being edited
  const { toast } = useToast();

  const toggleSidebar = () => setCollapsed(!collapsed);

  // Fetch all testimonials
  const fetchTestimonials = async () => {
    try {
      const res = await TestimonialService.getAll();
      setTestimonials(res.data.data || []);
    } catch (err) {
      toast({ title: "Error fetching testimonials", description: err.message });
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  // Add new testimonial
  const handleAdd = async () => {
    if (!newTestimonial.text || !newTestimonial.author) return;
    try {
      await TestimonialService.create(newTestimonial);
      toast({ title: "Testimonial added successfully" });
      setNewTestimonial({ text: "", author: "", role: "" });
      fetchTestimonials();
    } catch (err) {
      toast({ title: "Error adding testimonial", description: err.message });
    }
  };

  // Delete testimonial
  const handleDelete = async (id) => {
    try {
      await TestimonialService.delete(id);
      toast({ title: "Testimonial deleted successfully" });
      fetchTestimonials();
    } catch (err) {
      toast({ title: "Error deleting testimonial", description: err.message });
    }
  };

  // Open edit modal
  const handleEdit = (testimonial) => {
    setEditing(testimonial);
  };

  // Update testimonial
  const handleUpdate = async () => {
    if (!editing.text || !editing.author) return;
    try {
      await TestimonialService.update(editing.id, editing);
      toast({ title: "Testimonial updated successfully" });
      setEditing(null);
      fetchTestimonials();
    } catch (err) {
      toast({ title: "Error updating testimonial", description: err.message });
    }
  };

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <AdminSidebar collapsed={collapsed} onToggle={toggleSidebar} />

      {/* Main content */}
      <main className="flex-1 p-6 overflow-auto">
        <h1 className="text-2xl font-bold mb-6">Testimonials</h1>

        {/* Add New Testimonial */}
        <Card className="mb-6 p-4 bg-white shadow-md">
          <h2 className="text-lg font-semibold mb-4">Add New Testimonial</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              placeholder="Author"
              value={newTestimonial.author}
              onChange={(e) => setNewTestimonial({ ...newTestimonial, author: e.target.value })}
            />
            <Input
              placeholder="Role"
              value={newTestimonial.role}
              onChange={(e) => setNewTestimonial({ ...newTestimonial, role: e.target.value })}
            />
            <Input
              placeholder="Text"
              value={newTestimonial.text}
              onChange={(e) => setNewTestimonial({ ...newTestimonial, text: e.target.value })}
            />
          </div>
          <Button className="mt-4" onClick={handleAdd}>
            Add Testimonial
          </Button>
        </Card>

        {/* Testimonials List */}
        <div className="grid gap-4">
          {testimonials.map((t) => (
            <Card key={t.id} className="bg-white shadow-md">
              <CardHeader className="flex justify-between items-start">
                <div>
                  <CardTitle>
                    {t.author} - <span className="text-sm text-muted-foreground">{t.role}</span>
                  </CardTitle>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => handleEdit(t)}>Edit</Button>
                  <Button variant="destructive" size="sm" onClick={() => handleDelete(t.id)}>Delete</Button>
                </div>
              </CardHeader>
              <CardContent>{t.text}</CardContent>
            </Card>
          ))}
        </div>
      </main>

      {/* Edit Modal */}
      {editing && (
        <Dialog open={!!editing} onOpenChange={() => setEditing(null)}>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Edit Testimonial</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4">
              <Input
                placeholder="Author"
                value={editing.author}
                onChange={(e) => setEditing({ ...editing, author: e.target.value })}
              />
              <Input
                placeholder="Role"
                value={editing.role}
                onChange={(e) => setEditing({ ...editing, role: e.target.value })}
              />
              <Input
                placeholder="Text"
                value={editing.text}
                onChange={(e) => setEditing({ ...editing, text: e.target.value })}
              />
            </div>
            <DialogFooter className="mt-4 flex justify-end gap-2">
              <Button variant="outline" onClick={() => setEditing(null)}>Cancel</Button>
              <Button onClick={handleUpdate}>Update</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};

export default Testimonials;
