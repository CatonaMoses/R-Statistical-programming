// src/pages/Settings.tsx
import { useEffect, useState } from "react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Plus,
  Trash2,
  UserMinus,
  UserCheck,
  Loader2,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { AdminService } from "@/services/AdminService";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";

const Settings = () => {
  const { toast } = useToast();

  const [admins, setAdmins] = useState<any[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // ✅ Load saved theme on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      setDarkMode(false);
      document.documentElement.classList.remove("dark");
    }
  }, []);

  // ✅ Persist theme when toggled
  useEffect(() => {
    if (darkMode) {
      localStorage.setItem("theme", "dark");
      document.documentElement.classList.add("dark");
    } else {
      localStorage.setItem("theme", "light");
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // ✅ Get token from localStorage
  const getAuthToken = () => {
    const stored = localStorage.getItem("ensulo-auth");
    if (!stored) return null;
    try {
      const parsed = JSON.parse(stored);
      return parsed?.token || null;
    } catch {
      return null;
    }
  };

  // ✅ Fetch all admins
  const fetchAdmins = async () => {
    const token = getAuthToken();
    if (!token) return;
    try {
      const res = await AdminService.getAllAdmins(token);
      setAdmins(res.data || []);
    } catch {
      toast({
        title: "Error",
        description: "Could not fetch admins",
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddAdmin = async () => {
    const token = getAuthToken();
    if (!token) {
      toast({
        title: "Unauthorized",
        description: "No valid token found. Please log in again.",
        variant: "destructive",
      });
      return;
    }

    try {
      setLoading(true);
      const res = await AdminService.addAdmin(form, token);

      toast({
        title: "Success",
        description: res.message || "Admin created successfully.",
      });

      if (res.data) {
        setAdmins((prev) => [...prev, res.data]);
      }

      setForm({ username: "", email: "", password: "" });
      setShowAddForm(false);
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.response?.data?.message || "Could not add admin",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAdmin = async (id: string) => {
    const token = getAuthToken();
    if (!token) return;

    try {
      await AdminService.deleteAdmin(id, token);
      setAdmins((prev) => prev.filter((a) => a.id !== id));
      toast({ title: "Deleted", description: "Admin removed successfully." });
    } catch {
      toast({
        title: "Error",
        description: "Could not delete admin",
        variant: "destructive",
      });
    }
  };

  const handleDeactivate = async (id: string) => {
    const token = getAuthToken();
    if (!token) return;

    try {
      const res = await AdminService.deactivateAdmin(id, token);
      setAdmins((prev) =>
        prev.map((a) => (a.id === id ? { ...a, active: false } : a))
      );
      toast({ title: "Deactivated", description: res.message });
    } catch {
      toast({
        title: "Error",
        description: "Could not deactivate admin",
        variant: "destructive",
      });
    }
  };

  const handleActivate = async (id: string) => {
    const token = getAuthToken();
    if (!token) return;

    try {
      const res = await AdminService.activateAdmin(id, token);
      setAdmins((prev) =>
        prev.map((a) => (a.id === id ? { ...a, active: true } : a))
      );
      toast({ title: "Activated", description: res.message });
    } catch {
      toast({
        title: "Error",
        description: "Could not activate admin",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="p-8 space-y-6">
      <Tabs defaultValue="admins" className="space-y-6">
        <TabsList className="grid grid-cols-2 w-full">
          <TabsTrigger value="admins">Admins & Roles</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
        </TabsList>

        {/* Admins & Roles */}
        <TabsContent value="admins">
          <Card className="shadow-lg border-blue-200">
            <CardHeader className="flex justify-between items-center bg-blue-600 text-white rounded-t-lg">
              <CardTitle>Manage Admins</CardTitle>
              <Button
                variant="secondary"
                onClick={() => setShowAddForm(!showAddForm)}
              >
                <Plus className="h-4 w-4 mr-1" /> Add Admin
              </Button>
            </CardHeader>

            <CardContent className="p-6">
              {showAddForm && (
                <div className="space-y-3 border p-4 rounded mb-6 bg-gray-50 dark:bg-gray-800">
                  <div>
                    <Label>Username</Label>
                    <Input
                      name="username"
                      value={form.username}
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <Label>Email</Label>
                    <Input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <Label>Password</Label>
                    <Input
                      type="password"
                      name="password"
                      value={form.password}
                      onChange={handleChange}
                    />
                  </div>
                  <Button disabled={loading} onClick={handleAddAdmin}>
                    {loading ? (
                      <Loader2 className="animate-spin h-4 w-4 mr-2" />
                    ) : null}
                    {loading ? "Adding..." : "Submit"}
                  </Button>
                </div>
              )}

              {admins.length === 0 ? (
                <p className="text-gray-500">No admins found</p>
              ) : (
                <div className="space-y-3">
                  {admins.map((admin) => (
                    <div
                      key={admin.id}
                      className="flex justify-between items-center border p-3 rounded-lg shadow-sm bg-white dark:bg-gray-900"
                    >
                      <div>
                        <p className="font-medium">{admin.username}</p>
                        <p className="text-sm text-gray-500">{admin.email}</p>
                        <Badge
                          variant={admin.active ? "default" : "secondary"}
                          className="mt-1"
                        >
                          {admin.active ? "Active" : "Inactive"}
                        </Badge>
                      </div>
                      <div className="flex gap-2">
                        {admin.active ? (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDeactivate(admin.id)}
                          >
                            <UserMinus className="h-4 w-4 mr-1" /> Deactivate
                          </Button>
                        ) : (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleActivate(admin.id)}
                          >
                            <UserCheck className="h-4 w-4 mr-1" /> Activate
                          </Button>
                        )}
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDeleteAdmin(admin.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Appearance Settings */}
        <TabsContent value="appearance">
          <Card className="shadow-lg border-blue-200">
            <CardHeader className="bg-blue-600 text-white rounded-t-lg">
              <CardTitle>Appearance Settings</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <span className="font-medium">Dark Mode</span>
                <Switch
                  checked={darkMode}
                  onCheckedChange={setDarkMode}
                  className="ml-2"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Settings;
