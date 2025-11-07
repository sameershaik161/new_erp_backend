import { useState } from "react";
import { Container, TextField, Button, Typography, Box, MenuItem, Paper, IconButton } from "@mui/material";
import axios from "../../api/axiosInstance";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { ArrowLeft, UserPlus } from "lucide-react";
import { motion } from "framer-motion";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "", email: "", rollNumber: "", password: "", department: "", section: "", year: ""
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/auth/register", form);
      toast.success("Registration successful!");
      navigate("/login");
    } catch {
      toast.error("Registration failed");
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#F9FAFB', display: 'flex', alignItems: 'center', justifyContent: 'center', p: 2, position: 'relative' }}>
      {/* Back Button */}
      <IconButton 
        onClick={() => navigate('/login')}
        sx={{ 
          position: 'absolute', 
          top: 32, 
          left: 32,
          color: '#6B7280',
          '&:hover': {
            backgroundColor: 'rgba(0, 0, 0, 0.05)'
          }
        }}
      >
        <ArrowLeft className="w-6 h-6" />
      </IconButton>

      <Container maxWidth="sm">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Paper 
            elevation={0}
            sx={{
              backgroundColor: 'white',
              borderRadius: '16px',
              overflow: 'hidden',
              border: '1px solid #E5E7EB',
              p: 4
            }}
          >
            {/* Header */}
            <Box sx={{ textAlign: 'center', mb: 3 }}>
              <Box sx={{ display: 'inline-flex', p: 2, backgroundColor: '#6366F1', borderRadius: '50%', mb: 2 }}>
                <UserPlus className="w-8 h-8 text-white" />
              </Box>
              <Typography variant="h4" sx={{ color: '#1F2937', fontWeight: 700, fontFamily: 'Inter', mb: 1 }}>
                Student Registration
              </Typography>
              <Typography variant="body2" sx={{ color: '#6B7280' }}>
                Create your account to get started
              </Typography>
            </Box>

            <Box component="form" onSubmit={handleSubmit}>
        <TextField fullWidth label="Full Name" name="name" value={form.name} onChange={handleChange} margin="normal" required />
        <TextField fullWidth label="Email" name="email" value={form.email} onChange={handleChange} margin="normal" required />
        <TextField fullWidth label="Roll Number" name="rollNumber" value={form.rollNumber} onChange={handleChange} margin="normal" required />
        <TextField fullWidth label="Password" name="password" type="password" value={form.password} onChange={handleChange} margin="normal" required />

        <TextField fullWidth select label="Department" name="department" value={form.department} onChange={handleChange} margin="normal" required>
          {["CSE", "ECE", "Civil", "EEE", "Mechanical", "IT", "Chemical", "Biotech"].map((dept) => (
            <MenuItem key={dept} value={dept}>{dept}</MenuItem>
          ))}
        </TextField>

        <TextField fullWidth select label="Section" name="section" value={form.section} onChange={handleChange} margin="normal" required>
          {["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S"].map((sec) => (
            <MenuItem key={sec} value={sec}>{sec}</MenuItem>
          ))}
        </TextField>

        <TextField fullWidth select label="Year" name="year" value={form.year} onChange={handleChange} margin="normal" required>
          {["I","II","III","IV"].map((yr) => (
            <MenuItem key={yr} value={yr}>{yr}</MenuItem>
          ))}
        </TextField>

              <Button 
                fullWidth 
                variant="contained" 
                type="submit"
                endIcon={<UserPlus className="w-5 h-5" />}
                sx={{
                  mt: 3,
                  py: 1.5,
                  backgroundColor: '#6366F1',
                  color: 'white',
                  fontWeight: 600,
                  borderRadius: '8px',
                  textTransform: 'none',
                  fontSize: '1rem',
                  boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)',
                  '&:hover': {
                    backgroundColor: '#4F46E5'
                  }
                }}
              >
                Create Account
              </Button>

              <Typography variant="body2" sx={{ textAlign: 'center', mt: 2, color: '#6B7280' }}>
                Already have an account?{' '}
                <Button 
                  onClick={() => navigate('/login')} 
                  sx={{ 
                    color: '#6366F1', 
                    fontWeight: 600, 
                    textTransform: 'none',
                    p: 0,
                    minWidth: 'auto',
                    '&:hover': {
                      backgroundColor: 'transparent',
                      textDecoration: 'underline'
                    }
                  }}
                >
                  Sign In
                </Button>
              </Typography>
            </Box>
          </Paper>
        </motion.div>
      </Container>
    </Box>
  );
}
