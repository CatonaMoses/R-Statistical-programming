import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Trash2, PhoneCall, Reply } from "lucide-react";
import ContactService from "@/services/ContactService";

export default function ContactsPage() {
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [replyingTo, setReplyingTo] = useState<any | null>(null);
  const [replyMessage, setReplyMessage] = useState("");

  const fetchMessages = async () => {
    try {
      const res = await ContactService.getAll();
      setMessages(res.data.data || []);
    } catch (err) {
      console.error("Error fetching contacts", err);
      alert("Failed to fetch contacts");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this message?")) return;
    try {
      await ContactService.delete(id);
      alert("Message deleted successfully!");
      fetchMessages();
    } catch (err) {
      console.error("Error deleting message", err);
      alert("Failed to delete message");
    }
  };

  const handleReplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyingTo) return;

    try {
      // example: call backend to send reply
      await ContactService.reply(replyingTo.id, {
        email: replyingTo.email,
        message: replyMessage,
      });
      alert("Reply sent successfully!");
      setReplyingTo(null);
      setReplyMessage("");
    } catch (err) {
      console.error("Error sending reply", err);
      alert("Failed to send reply");
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const filteredMessages = messages.filter(
    (msg) =>
      msg.firstName?.toLowerCase().includes(search.toLowerCase()) ||
      msg.lastName?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 min-h-screen bg-slate-100">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto space-y-6"
      >
        <Card>
          <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <CardTitle className="text-lg font-bold text-blue-700">
              Contact Messages
            </CardTitle>
            <Input
              placeholder="Search by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full sm:w-64"
            />
          </CardHeader>
          <CardContent>
            {loading ? (
              <p>Loading messages...</p>
            ) : filteredMessages.length === 0 ? (
              <p className="text-gray-500">No contact messages found.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-200">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-200 p-2">First Name</th>
                      <th className="border border-gray-200 p-2">Last Name</th>
                      <th className="border border-gray-200 p-2">Email</th>
                      <th className="border border-gray-200 p-2">Phone</th>
                      <th className="border border-gray-200 p-2">Subject</th>
                      <th className="border border-gray-200 p-2">Message</th>
                      <th className="border border-gray-200 p-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredMessages.map((msg) => (
                      <tr key={msg.id} className="hover:bg-gray-50">
                        <td className="border border-gray-200 p-2">{msg.firstName}</td>
                        <td className="border border-gray-200 p-2">{msg.lastName}</td>
                        <td className="border border-gray-200 p-2">{msg.email}</td>
                        <td className="border border-gray-200 p-2">{msg.phone}</td>
                        <td className="border border-gray-200 p-2">{msg.subject}</td>
                        <td className="border border-gray-200 p-2">{msg.message}</td>
                        <td className="border border-gray-200 p-2 flex gap-2 justify-center">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => setReplyingTo(msg)}
                          >
                            <Reply className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => (window.location.href = `tel:${msg.phone}`)}
                          >
                            <PhoneCall className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="destructive"
                            size="icon"
                            onClick={() => handleDelete(msg.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Reply Form */}
        {replyingTo && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-bold text-green-700">
                Reply to {replyingTo.firstName} {replyingTo.lastName} ({replyingTo.email})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleReplySubmit} className="space-y-4">
                <Textarea
                  placeholder="Type your reply..."
                  value={replyMessage}
                  onChange={(e) => setReplyMessage(e.target.value)}
                  required
                />
                <div className="flex gap-2">
                  <Button type="submit" className="bg-green-600 text-white">
                    Send Reply
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setReplyingTo(null)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}
      </motion.div>
    </div>
  );
}
