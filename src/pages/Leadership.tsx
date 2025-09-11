import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Plus, Trash2, Edit2, Save } from "lucide-react";
import LeadershipService from "@/services/LeadershipService";
import FormService from "@/services/FormService";

export default function LeadershipPage() {
  // ----------------- FORM STATE -----------------
  const [formTitle, setFormTitle] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formSlug, setFormSlug] = useState("");
  const [fields, setFields] = useState([
    {
      id: Date.now().toString(),
      label: "",
      name: "",
      type: "TEXT",
      required: false,
      accept: [],
      multiple: false,
      maxFileSizeBytes: 0,
    },
  ]);
  const [publishedForms, setPublishedForms] = useState([]);
  const [editingFormId, setEditingFormId] = useState(null);

  // ----------------- JOB STATE -----------------
  const [job, setJob] = useState({
    title: "",
    schoolName: "",
    campus: "",
    startDate: "",
    deadline: "",
    description: "",
    aboutSchool: "",
    aboutRole: "",
    disclaimer: "",
    howToApply: "",
    workingAtSchool: "",
    responsibilities: [""],
    qualifications: [""],
    applicationStages: [""],
    role: "Leadership",
    category: "Leadership",
  });
  const [jobs, setJobs] = useState([]);
  const [editingJobId, setEditingJobId] = useState(null);

  // ----------------- FORM CRUD -----------------
  const fetchForms = async () => {
    try {
      const res = await FormService.getAll();
      setPublishedForms(res.data || []);
    } catch (err) {
      console.error("Error fetching forms", err);
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const formData = {
      title: formTitle,
      description: formDescription,
      slug: formSlug,
      role: "Leadership",
      fields,
      published: true,
    };

    try {
      if (editingFormId) {
        await FormService.update(editingFormId, formData);
        alert("Form updated successfully!");
      } else {
        await FormService.create(formData);
        alert("Form created successfully!");
      }
      resetForm();
      fetchForms();
    } catch (err) {
      console.error(err);
      alert("Error saving form!");
    }
  };




  
  const handleEditForm = (form) => {
    setEditingFormId(form.id);
    setFormTitle(form.title);
    setFormDescription(form.description);
    setFormSlug(form.slug);
    setFields(form.fields || []);
  };

  const handleDeleteForm = async (id) => {
    if (!window.confirm("Are you sure you want to delete this form?")) return;
    try {
      await FormService.delete(id);
      alert("Form deleted successfully!");
      fetchForms();
    } catch (err) {
      console.error("Error deleting form", err);
      alert("Error deleting form");
    }
  };

  const resetForm = () => {
    setEditingFormId(null);
    setFormTitle("");
    setFormDescription("");
    setFormSlug("");
    setFields([
      {
        id: Date.now().toString(),
        label: "",
        name: "",
        type: "TEXT",
        required: false,
        accept: [],
        multiple: false,
        maxFileSizeBytes: 0,
      },
    ]);
  };

  // ----------------- JOB CRUD -----------------
const fetchJobs = async () => {
  try {
    const res = await LeadershipService.getAll();
    // Ensure we always set an array
    setJobs(res.data?.data || []);
  } catch (err) {
    console.error("Error fetching jobs", err);
    setJobs([]); // fallback to empty array
  }
};

  const handleJobChange = (e) => {
    setJob({ ...job, [e.target.name]: e.target.value });
  };

  const handleArrayChange = (field, index, value) => {
    const updated = [...job[field]];
    updated[index] = value;
    setJob({ ...job, [field]: updated });
  };

  const addArrayField = (field) => {
    setJob({ ...job, [field]: [...job[field], ""] });
  };

  const removeArrayField = (field, index) => {
    const updated = [...job[field]];
    updated.splice(index, 1);
    setJob({ ...job, [field]: updated });
  };

  const handleJobSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingJobId) {
        await LeadershipService.update(editingJobId, job);
        alert("Job updated successfully!");
      } else {
        await LeadershipService.create(job);
        alert("Job created successfully!");
      }
      resetJob();
      fetchJobs();
    } catch (err) {
      console.error(err);
      alert("Error saving job");
    }
  };

  const handleEditJob = (job) => {
    setEditingJobId(job.id);
    setJob(job);
  };

  const handleDeleteJob = async (id) => {
    if (!window.confirm("Are you sure you want to delete this job?")) return;
    try {
      await LeadershipService.delete(id);
      alert("Job deleted successfully!");
      fetchJobs();
    } catch (err) {
      console.error("Error deleting job", err);
      alert("Error deleting job");
    }
  };

  const resetJob = () => {
    setEditingJobId(null);
    setJob({
      title: "",
      schoolName: "",
      campus: "",
      startDate: "",
      deadline: "",
      description: "",
      aboutSchool: "",
      aboutRole: "",
      disclaimer: "",
      howToApply: "",
      workingAtSchool: "",
      responsibilities: [""],
      qualifications: [""],
      applicationStages: [""],
      role: "Leadership",
      category: "Leadership",
    });
  };

  // ----------------- FIELD HANDLERS -----------------
  const handleFieldChange = (index, key, value) => {
    const updated = [...fields];
    updated[index][key] = value;
    setFields(updated);
  };

  const addField = () => {
    setFields([
      ...fields,
      {
        id: Date.now().toString(),
        label: "",
        name: "",
        type: "TEXT",
        required: false,
        accept: [],
        multiple: false,
        maxFileSizeBytes: 0,
      },
    ]);
  };

  const removeField = (index) => {
    const updated = [...fields];
    updated.splice(index, 1);
    setFields(updated);
  };

  // ----------------- LIFECYCLE -----------------
  useEffect(() => {
    fetchForms();
    fetchJobs();
  }, []);

  // ----------------- UI -----------------
  return (
    <div className="p-6 min-h-screen bg-slate-100">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto space-y-6"
      >
        {/* JOB CREATION / UPDATE */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-bold text-blue-700">
              {editingJobId ? "Edit Leadership Job" : "Create Leadership Job"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleJobSubmit} className="space-y-4">
              <Input
                name="title"
                placeholder="Job Title"
                value={job.title}
                onChange={handleJobChange}
                required
              />
              <Input
                name="schoolName"
                placeholder="School Name"
                value={job.schoolName}
                onChange={handleJobChange}
              />
              <Input
                name="campus"
                placeholder="Campus"
                value={job.campus}
                onChange={handleJobChange}
              />
              <div className="flex gap-2">
                <Input
                  type="date"
                  name="startDate"
                  value={job.startDate}
                  onChange={handleJobChange}
                  required
                />
                <Input
                  type="date"
                  name="deadline"
                  value={job.deadline}
                  onChange={handleJobChange}
                  required
                />
              </div>
              <Textarea
                name="description"
                placeholder="Job Description"
                value={job.description}
                onChange={handleJobChange}
              />
              <Textarea
                name="aboutSchool"
                placeholder="About the School"
                value={job.aboutSchool}
                onChange={handleJobChange}
              />
              <Textarea
                name="aboutRole"
                placeholder="About the Role"
                value={job.aboutRole}
                onChange={handleJobChange}
              />
              <Textarea
                name="disclaimer"
                placeholder="Disclaimer"
                value={job.disclaimer}
                onChange={handleJobChange}
              />
              <Textarea
                name="howToApply"
                placeholder="How to Apply"
                value={job.howToApply}
                onChange={handleJobChange}
              />
              <Textarea
                name="workingAtSchool"
                placeholder="Working at School"
                value={job.workingAtSchool}
                onChange={handleJobChange}
              />

              {/* Dynamic Lists */}
              {["responsibilities", "qualifications", "applicationStages"].map(
                (field) => (
                  <div key={field}>
                    <h4 className="font-semibold capitalize">{field}</h4>
                    {job[field].map((item, index) => (
                      <div key={index} className="flex gap-2 mb-2">
                        <Input
                          value={item}
                          onChange={(e) =>
                            handleArrayChange(field, index, e.target.value)
                          }
                          placeholder={`Enter ${field}`}
                        />
                        <Button
                          type="button"
                          variant="destructive"
                          onClick={() => removeArrayField(field, index)}
                        >
                          Remove
                        </Button>
                      </div>
                    ))}
                    <Button type="button" onClick={() => addArrayField(field)}>
                      Add {field}
                    </Button>
                  </div>
                )
              )}

              <Button type="submit" className="w-full mt-4">
                {editingJobId ? "Update Job" : "Create Job"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* JOBS LIST */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-bold text-indigo-700">
              All Leadership Jobs
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {jobs.length === 0 ? (
              <p className="text-gray-500">No jobs available.</p>
            ) : (
              jobs.map((j) => (
                <div
                  key={j.id}
                  className="border p-3 rounded-md bg-white shadow-sm flex justify-between items-start"
                >
                  <div>
                    <h4 className="font-semibold text-blue-600">{j.title}</h4>
                    <p className="text-sm text-gray-600">{j.description}</p>
                    <p className="text-xs text-gray-400">
                      Deadline: {j.deadline}
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleEditJob(j)}
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="destructive"
                      size="icon"
                      onClick={() => handleDeleteJob(j.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* FORM CREATION / UPDATE */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-bold text-green-700">
              {editingFormId ? "Edit Leadership Form" : "Create Leadership Form"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <Input
                placeholder="Form Title"
                value={formTitle}
                onChange={(e) => setFormTitle(e.target.value)}
                required
              />
              <Textarea
                placeholder="Form Description"
                value={formDescription}
                onChange={(e) => setFormDescription(e.target.value)}
              />
              <Input
                placeholder="Slug"
                value={formSlug}
                onChange={(e) => setFormSlug(e.target.value)}
                required
              />

              {/* Fields Builder */}
              <div>
                <h4 className="font-medium">Fields</h4>
                {fields.map((field, index) => (
                  <div
                    key={field.id}
                    className="flex items-center space-x-2 mb-2"
                  >
                    <Input
                      placeholder="Label"
                      value={field.label}
                      onChange={(e) =>
                        handleFieldChange(index, "label", e.target.value)
                      }
                    />
                    <Input
                      placeholder="Name"
                      value={field.name}
                      onChange={(e) =>
                        handleFieldChange(index, "name", e.target.value)
                      }
                    />
                    <select
                      value={field.type}
                      onChange={(e) =>
                        handleFieldChange(index, "type", e.target.value)
                      }
                      className="border p-2 rounded"
                    >
                      <option value="TEXT">Text</option>
                      <option value="NUMBER">Number</option>
                      <option value="FILE">File</option>
                      <option value="DATE">Date</option>
                    </select>
                    <Button
                      type="button"
                      variant="destructive"
                      onClick={() => removeField(index)}
                    >
                      Remove
                    </Button>
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addField}
                  className="mt-2"
                >
                  <Plus className="h-4 w-4 mr-1" /> Add Field
                </Button>
              </div>

              <Button type="submit" className="bg-green-600 text-white">
                {editingFormId ? (
                  <>
                    <Save className="h-4 w-4 mr-1" /> Update Form
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4 mr-1" /> Create Form
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* PUBLISHED FORMS LIST */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-bold text-purple-700">
              All Leadership Forms
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {publishedForms.length === 0 ? (
              <p className="text-gray-500">No forms available.</p>
            ) : (
              publishedForms.map((form) => (
                <div
                  key={form.id}
                  className="border p-3 rounded-md bg-white shadow-sm flex justify-between items-start"
                >
                  <div>
                    <h4 className="font-semibold text-blue-600">{form.title}</h4>
                    <p className="text-sm text-gray-600">{form.description}</p>
                    <p className="text-xs text-gray-400">Slug: {form.slug}</p>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleEditForm(form)}
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="destructive"
                      size="icon"
                      onClick={() => handleDeleteForm(form.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
