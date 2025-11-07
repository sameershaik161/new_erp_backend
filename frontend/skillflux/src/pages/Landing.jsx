import React, { useState, useEffect } from "react";
import { Box, Button, Container, Typography, Stack, Grid, Card, IconButton, Chip, Avatar } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Trophy, Award, Users, TrendingUp, Star, ArrowRight, CheckCircle, School, Target, Sparkles } from "lucide-react";
import bg from "../assets/bg.jpg";

export default function Landing() {
  const navigate = useNavigate();
  const [currentStat, setCurrentStat] = useState(0);

  const stats = [
    { icon: Trophy, value: "500+", label: "Achievements", color: "#1E3A8A" },
    { icon: Users, value: "1000+", label: "Active Students", color: "#1E3A8A" },
    { icon: Award, value: "50+", label: "Categories", color: "#1E3A8A" },
    { icon: TrendingUp, value: "95%", label: "Success Rate", color: "#10B981" },
  ];

  const features = [
    { icon: Trophy, title: "Track Achievements", desc: "Record and showcase your academic and extracurricular accomplishments" },
    { icon: Target, title: "ERP Integration", desc: "Complete student profile with academic records and personal details" },
    { icon: Sparkles, title: "AI-Powered Analysis", desc: "Get intelligent insights and recommendations for your certificates" },
    { icon: School, title: "Career Opportunities", desc: "Stay updated with placement drives and academic announcements" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % stats.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#F9FAFB' }}>

      {/* Hero Section */}
      <Container maxWidth="xl" sx={{ pt: 12, pb: 8 }}>
        <Grid container spacing={4} alignItems="center" className="min-h-[80vh]">
          <Grid item xs={12} lg={6}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Chip 
                label="🎓 Student Achievement Portal" 
                sx={{ 
                  fontSize: '0.9rem', 
                  py: 2.5, 
                  px: 2,
                  mb: 3,
                  backgroundColor: '#6366F1',
                  color: 'white',
                  fontWeight: 500
                }}
              />
              
              <Typography 
                variant="h2" 
                sx={{ 
                  fontSize: { xs: '2.5rem', md: '3.5rem', lg: '3.75rem' }, 
                  fontFamily: 'Inter',
                  fontWeight: 800,
                  color: '#1F2937',
                  mb: 3,
                  lineHeight: 1.2
                }}
              >
                VIGNAN'S INSTITUTE OF
                <Box component="span" sx={{ display: 'block', color: '#6366F1' }}>
                  INFORMATION TECHNOLOGY
                </Box>
              </Typography>
              
              <Typography variant="h6" sx={{ color: '#6B7280', mb: 5, lineHeight: 1.6, fontWeight: 400 }}>
                Empowering Innovation • Celebrating Achievements • Inspiring Excellence
              </Typography>

              {/* CTA Buttons */}
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2} className="mb-8">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    variant="contained"
                    size="large"
                    onClick={() => navigate("/login")}
                    endIcon={<ArrowRight />}
                    sx={{
                      backgroundColor: '#6366F1',
                      color: 'white',
                      px: 4,
                      py: 1.5,
                      borderRadius: '8px',
                      fontWeight: 600,
                      textTransform: 'none',
                      fontSize: '1rem',
                      boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)',
                      '&:hover': {
                        backgroundColor: '#4F46E5'
                      }
                    }}
                  >
                    Student Login
                  </Button>
                </motion.div>

                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    variant="outlined"
                    size="large"
                    onClick={() => navigate("/register")}
                    sx={{
                      borderColor: '#6366F1',
                      color: '#6366F1',
                      px: 4,
                      py: 1.5,
                      borderRadius: '8px',
                      fontWeight: 600,
                      textTransform: 'none',
                      fontSize: '1rem',
                      '&:hover': {
                        borderColor: '#4F46E5',
                        backgroundColor: 'rgba(99, 102, 241, 0.05)'
                      }
                    }}
                  >
                    Register Now
                  </Button>
                </motion.div>
              </Stack>

              {/* Admin Access */}
              <Typography variant="body2" sx={{ color: '#6B7280', mt: 3 }}>
                Administrator? 
                <Button 
                  onClick={() => navigate("/login")} 
                  sx={{ 
                    color: '#6366F1',
                    textTransform: 'none',
                    textDecoration: 'underline',
                    '&:hover': {
                      backgroundColor: 'transparent',
                      textDecoration: 'underline'
                    }
                  }}
                >
                  Access Admin Panel
                </Button>
              </Typography>
            </motion.div>
          </Grid>

          <Grid item xs={12} lg={6}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              {/* Stats Cards */}
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    whileHover={{ y: -5 }}
                  >
                    <Card 
                      elevation={0}
                      sx={{
                        p: 3,
                        backgroundColor: 'white',
                        border: '1px solid #E5E7EB',
                        borderRadius: '12px',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
                          borderColor: '#6366F1'
                        }
                      }}
                    >
                      <Box sx={{ display: 'inline-flex', p: 1.5, borderRadius: '8px', backgroundColor: stat.color, mb: 2 }}>
                        <stat.icon className="w-6 h-6 text-white" />
                      </Box>
                      <Typography variant="h4" sx={{ fontWeight: 700, color: '#1F2937', mb: 0.5 }}>
                        {stat.value}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#6B7280' }}>
                        {stat.label}
                      </Typography>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </Grid>
        </Grid>
      </Container>

      {/* Features Section */}
      <Box sx={{ backgroundColor: 'white', py: 10 }}>
        <Container maxWidth="xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Typography variant="h4" sx={{ textAlign: 'center', color: '#1F2937', fontWeight: 700, mb: 6, fontFamily: 'Inter' }}>
              Why Choose Our Portal?
            </Typography>
            
            <Grid container spacing={3}>
              {features.map((feature, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -5 }}
                  >
                    <Card 
                      elevation={0}
                      sx={{
                        height: '100%',
                        p: 3,
                        backgroundColor: '#F9FAFB',
                        border: '1px solid #E5E7EB',
                        borderRadius: '12px',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
                          borderColor: '#6366F1'
                        }
                      }}
                    >
                      <Box sx={{ display: 'inline-flex', p: 1.5, borderRadius: '8px', backgroundColor: '#6366F1', mb: 2 }}>
                        <feature.icon className="w-8 h-8 text-white" />
                      </Box>
                      <Typography variant="h6" sx={{ color: '#1F2937', fontWeight: 600, mb: 1 }}>
                        {feature.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#6B7280' }}>
                        {feature.desc}
                      </Typography>
                    </Card>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </motion.div>
        </Container>
      </Box>

      {/* Footer */}
      <Box className="border-t border-white/10 py-6 mt-auto">
        <Container>
          <Typography variant="body2" className="text-center text-gray-500">
            {new Date().getFullYear()} Vignan's Institute of Information Technology. All Rights Reserved.
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}
