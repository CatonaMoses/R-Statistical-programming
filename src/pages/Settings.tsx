// src/pages/Settings.tsx
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Moon, Sun, Plus, Trash2 } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const Settings = () => {
  const { toast } = useToast();

  // State examples
  const [darkMode, setDarkMode] = useState(false);
  const [admins, setAdmins] = useState([
    { id: 1, name: "Super Admin", email: "super@ensulo.com" },
    { id: 2, name: "John Doe", email: "admin@ensulo.com" },
  ]);

  const handleAddAdmin = () => {
    const newAdmin = {
      id: Date.now(),
      name: "New Admin",
      email: "newadmin@ensulo.com",
    };
    setAdmins([...admins, newAdmin]);
    toast({ title: "Admin Added", description: "A new admin has been added." });
  };

  const handleDeleteAdmin = (id: number) => {
    setAdmins(admins.filter((a) => a.id !== id));
    toast({ title: "Admin Removed", description: "Admin deleted successfully." });
  };

  return (
    <div className="p-6">
      {/* Tabs Navigation */}
      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="grid grid-cols-5 w-full">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="admins">Admins & Roles</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
          <TabsTrigger value="system">System</TabsTrigger>
        </TabsList>

        {/* General Settings */}
        <TabsContent value="general">
          <Card>
            <CardHeader>
              <CardTitle>School Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>School Name</Label>
                <Input defaultValue="Ensulo Schools" />
              </div>
              <div>
                <Label>Contact Email</Label>
                <Input defaultValue="info@ensulo.com" />
              </div>
              <div>
                <Label>School Logo</Label>
                <Input type="file" />
              </div>
              <Button>Save</Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Admins & Roles */}
        <TabsContent value="admins">
          <Card>
            <CardHeader className="flex justify-between items-center">
              <CardTitle>Manage Admins</CardTitle>
              <Button onClick={handleAddAdmin}>
                <Plus className="h-4 w-4 mr-1" /> Add Admin
              </Button>
            </CardHeader>
            <CardContent>
              {admins.map((admin) => (
                <div
                  key={admin.id}
                  className="flex justify-between items-center border p-2 rounded mb-2"
                >
                  <span>{admin.name} - {admin.email}</span>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDeleteAdmin(admin.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security */}
        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle>Security Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Password Policy</Label>
                <Input defaultValue="Minimum 8 characters, 1 number" />
              </div>
              <div>
                <Label>Session Timeout (minutes)</Label>
                <Input type="number" defaultValue={30} />
              </div>
              <Button>Save</Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Appearance */}
        <TabsContent value="appearance">
          <Card>
            <CardHeader>
              <CardTitle>Appearance</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center space-x-4">
              <span>Theme</span>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setDarkMode(!darkMode)}
              >
                {darkMode ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
              </Button>
              <span>{darkMode ? "Dark Mode" : "Light Mode"}</span>
            </CardContent>
          </Card>
        </TabsContent>

        {/* System */}
        <TabsContent value="system">
          <Card>
            <CardHeader>
              <CardTitle>System Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button>Backup Database</Button>
              <Button variant="secondary">Export Students Data</Button>
              <Button variant="secondary">Export Fees Records</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Settings;
