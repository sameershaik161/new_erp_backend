import { useState } from "react";
import { Container, Paper, TextField, Button, Typography, Box, Tab, Tabs, InputAdornment, IconButton, Divider, Chip } from "@mui/material";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import { User, Lock, Eye, EyeOff, LogIn, UserCheck, Shield, ArrowLeft, Sparkles, Mail } from "lucide-react";

export default function Login() {
  const [tab, setTab] = useState(0);
  const [studentData, setStudentData] = useState({ email: "", password: "" });
  const [adminData, setAdminData] = useState({ username: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleStudentLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(studentData.email, studentData.password, false);
      navigate("/dashboard");
      toast.success("Welcome back! Login successful 🎉");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(adminData.username, adminData.password, true);
      navigate("/admin");
      toast.success("Admin login successful! 🔐");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#F9FAFB', display: 'flex', alignItems: 'center', justifyContent: 'center', p: 2 }}>
      {/* Back Button */}
      <IconButton 
        onClick={() => navigate('/')}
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
              border: '1px solid #E5E7EB'
            }}
          >
            {/* Header */}
            <Box sx={{ backgroundColor: '#6366F1', p: 4, textAlign: 'center' }}>
              <Box sx={{ display: 'inline-flex', p: 2, backgroundColor: 'rgba(255, 255, 255, 0.2)', borderRadius: '50%', mb: 2 }}>
                <Sparkles className="w-8 h-8 text-white" />
              </Box>
              <Typography variant="h4" sx={{ color: 'white', fontWeight: 700, fontFamily: 'Inter' }}>
                Welcome Back!
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.9)', mt: 1 }}>
                Sign in to continue to your account
              </Typography>
            </Box>

            {/* Tabs */}
            <Tabs 
              value={tab} 
              onChange={(e, v) => setTab(v)} 
              variant="fullWidth"
              sx={{
                backgroundColor: '#F9FAFB',
                '& .MuiTabs-indicator': {
                  height: 3,
                  backgroundColor: '#6366F1',
                },
                '& .MuiTab-root': {
                  py: 2,
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  textTransform: 'none',
                  color: '#6B7280',
                  '&.Mui-selected': {
                    color: '#6366F1',
                  }
                }
              }}
            >
              <Tab 
                label="Student" 
                icon={<UserCheck className="w-5 h-5 mb-1" />}
                iconPosition="start"
              />
              <Tab 
                label="Admin" 
                icon={<Shield className="w-5 h-5 mb-1" />}
                iconPosition="start"
              />
            </Tabs>

            {/* Form Content */}
            <Box className="p-8">
              {tab === 0 ? (
                <motion.form 
                  onSubmit={handleStudentLogin}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <TextField
                    fullWidth
                    type="email"
                    label="Email Address"
                    variant="outlined"
                    margin="normal"
                    value={studentData.email}
                    onChange={(e) => setStudentData({ ...studentData, email: e.target.value })}
                    required
                    placeholder="student@example.com"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Mail className="w-5 h-5 text-gray-400" />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '12px',
                      },
                    }}
                  />
                  <TextField
                    fullWidth
                    type={showPassword ? "text" : "password"}
                    label="Password"
                    variant="outlined"
                    margin="normal"
                    value={studentData.password}
                    onChange={(e) => setStudentData({ ...studentData, password: e.target.value })}
                    required
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Lock className="w-5 h-5 text-gray-400" />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword(!showPassword)}
                            edge="end"
                            size="small"
                          >
                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '12px',
                      },
                    }}
                  />
                  
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button 
                      type="submit" 
                      fullWidth 
                      variant="contained"
                      disabled={loading}
                      endIcon={<LogIn className="w-5 h-5" />}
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
                      {loading ? "Signing in..." : "Sign In"}
                    </Button>
                  </motion.div>

                  <Divider className="my-4">
                    <Chip label="OR" size="small" />
                  </Divider>

                  <Typography variant="body2" className="text-center text-gray-600">
                    Don't have an account?{' '}
                    <Link 
                      to="/register" 
                      style={{ color: '#6366F1', fontWeight: 600, textDecoration: 'none' }}
                    >
                      Register Now
                    </Link>
                  </Typography>
                </motion.form>
              ) : (
                <motion.form 
                  onSubmit={handleAdminLogin}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <TextField
                    fullWidth
                    label="Admin Username"
                    variant="outlined"
                    margin="normal"
                    value={adminData.username}
                    onChange={(e) => setAdminData({ ...adminData, username: e.target.value })}
                    required
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Shield className="w-5 h-5 text-gray-400" />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '12px',
                      },
                    }}
                  />
                  <TextField
                    fullWidth
                    type={showPassword ? "text" : "password"}
                    label="Admin Password"
                    variant="outlined"
                    margin="normal"
                    value={adminData.password}
                    onChange={(e) => setAdminData({ ...adminData, password: e.target.value })}
                    required
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Lock className="w-5 h-5 text-gray-400" />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword(!showPassword)}
                            edge="end"
                            size="small"
                          >
                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '12px',
                      },
                    }}
                  />
                  
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button 
                      type="submit" 
                      fullWidth 
                      variant="contained"
                      disabled={loading}
                      endIcon={<Shield className="w-5 h-5" />}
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
                      {loading ? "Authenticating..." : "Admin Login"}
                    </Button>
                  </motion.div>

                  <Box className="mt-4 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                    <Typography variant="caption" className="text-orange-800">
                      🔒 Admin access is restricted. Please ensure you have proper authorization.
                    </Typography>
                  </Box>
                </motion.form>
              )}
            </Box>
          </Paper>
        </motion.div>
      </Container>
    </Box>
  );
}
