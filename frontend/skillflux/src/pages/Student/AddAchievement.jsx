import { useState } from "react";
import axios from "../../api/axiosInstance";
import { Container, TextField, Button, Typography, Stack, MenuItem, CircularProgress } from "@mui/material";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function AddAchievement() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", description: "", category: "", level: "College", date: "" });
  const [files, setFiles] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!form.title || !form.category || !form.date) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      setSubmitting(true);
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      
      // Append multiple files
      files.forEach(file => {
        fd.append("proofFiles", file);
      });

      const res = await axios.post("/achievements/add", fd);
      toast.success(res.data.message || "Achievement submitted successfully!");
      
      // Reset form
      setForm({ title: "", description: "", category: "", level: "College", date: "" });
      setFiles([]);
      
      // Navigate to dashboard after a short delay
      setTimeout(() => navigate("/dashboard"), 1500);
    } catch (err) {
      console.error("Submission failed:", err);
      toast.error(err.response?.data?.message || "Failed to submit achievement");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Typography variant="h5" gutterBottom>Add Achievement</Typography>
      <Stack spacing={2} component="form" onSubmit={handleSubmit}>
        <TextField 
          label="Title" 
          required 
          value={form.title} 
          onChange={e => setForm({ ...form, title: e.target.value })} 
          disabled={submitting}
        />
        
        <TextField 
          label="Category" 
          required 
          placeholder="e.g., Hackathon, Project, Competition"
          value={form.category} 
          onChange={e => setForm({ ...form, category: e.target.value })} 
          disabled={submitting}
        />
        
        <TextField 
          select
          label="Level" 
          required
          value={form.level} 
          onChange={e => setForm({ ...form, level: e.target.value })} 
          disabled={submitting}
        >
          <MenuItem value="College">College</MenuItem>
          <MenuItem value="State">State</MenuItem>
          <MenuItem value="National">National</MenuItem>
          <MenuItem value="International">International</MenuItem>
        </TextField>
        
        <TextField 
          type="date" 
          label="Date" 
          required
          InputLabelProps={{ shrink: true }} 
          value={form.date} 
          onChange={e => setForm({ ...form, date: e.target.value })} 
          disabled={submitting}
        />
        
        <TextField 
          label="Description" 
          multiline 
          rows={3} 
          value={form.description} 
          onChange={e => setForm({ ...form, description: e.target.value })} 
          disabled={submitting}
        />
        
        <Button variant="outlined" component="label" disabled={submitting}>
          {files.length > 0 ? `${files.length} file(s) selected` : "Upload Proof Files"}
          <input 
            type="file" 
            hidden 
            multiple
            accept="image/*,.pdf"
            onChange={(e) => setFiles(Array.from(e.target.files))} 
          />
        </Button>
        
        <Button 
          type="submit" 
          variant="contained" 
          disabled={submitting}
          startIcon={submitting ? <CircularProgress size={20} /> : null}
        >
          {submitting ? "Submitting..." : "Submit Achievement"}
        </Button>
      </Stack>
    </Container>
  );
}
