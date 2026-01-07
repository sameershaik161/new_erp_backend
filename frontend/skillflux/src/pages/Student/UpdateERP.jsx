import { useState, useEffect } from "react";
import axios from "../../api/axiosInstance";
import {
  Container, Typography, Button, Box, Paper, Accordion, AccordionSummary, AccordionDetails,
  TextField, Grid, MenuItem, IconButton, Chip, CircularProgress, Radio,
  RadioGroup, FormControlLabel, FormControl, FormLabel, Divider
} from "@mui/material";
import { Add, Delete, ExpandMore, Edit, Save, CheckCircle, Warning, Lock } from "@mui/icons-material";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import ViewUploadedFiles from "../../components/ViewUploadedFiles";
import { useAuth } from "../../context/AuthContext";

export default function UpdateERP() {
  const navigate = useNavigate();
  const { user } = useAuth(); // Get user registration data
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [erp, setErp] = useState(null);
  
  // Section editing states
  const [editingPersonal, setEditingPersonal] = useState(false);
  const [editingAcademic, setEditingAcademic] = useState(false);
  const [editingTraining, setEditingTraining] = useState(false);
  
  // Accordion expansion states
  const [personalExpanded, setPersonalExpanded] = useState(true);
  const [academicExpanded, setAcademicExpanded] = useState(false);
  const [trainingExpanded, setTrainingExpanded] = useState(false);
  
  // Section completion states
  const [personalComplete, setPersonalComplete] = useState(false);
  const [academicComplete, setAcademicComplete] = useState(false);
  const [trainingComplete, setTrainingComplete] = useState(false);

  useEffect(() => {
    fetchERP();
  }, []);

  const fetchERP = async () => {
    try {
      const res = await axios.get("/erp/my-erp");
      let erpData = res.data;
      
      // Auto-fill name from registration if ERP exists but name is empty
      if (erpData && (!erpData.fullName || erpData.fullName.trim() === '') && user?.name) {
        erpData.fullName = user.name;
      }
      
      setErp(erpData);
      
      // Check completion status
      if (res.data) {
        setPersonalComplete(isPersonalComplete(res.data));
        setAcademicComplete(isAcademicComplete(res.data));
        setTrainingComplete(isTrainingComplete(res.data));
        
        // Set accordion states based on completion
        const personalCompleted = isPersonalComplete(res.data);
        const academicCompleted = isAcademicComplete(res.data);
        
        if (personalCompleted && academicCompleted) {
          setPersonalExpanded(false); // Close personal when completed
          setAcademicExpanded(false); // Close academic when completed
          setTrainingExpanded(true);  // Open training when both previous are completed
        } else if (personalCompleted) {
          setPersonalExpanded(false); // Close personal when completed
          setAcademicExpanded(true); // Open academic when personal is completed
          setTrainingExpanded(false);
        } else {
          setPersonalExpanded(true); // Keep personal open if not completed
          setAcademicExpanded(false);
          setTrainingExpanded(false); // Training starts closed
        }
      }
      
      setLoading(false);
    } catch (err) {
      // If no ERP exists, create new one with user's registration data
      if (err.response?.status === 404 && user?.name) {
        setErp({
          fullName: user.name, // Auto-fill from registration
          projects: [],
          internships: [],
          researchWorks: [],
          certifications: [],
          technicalSkills: [],
          semesters: []
        });
        toast.info("New ERP profile created with your registration details");
      } else {
        toast.error("Failed to load ERP");
      }
      setLoading(false);
    }
  };

  // Check if sections are complete
  const isPersonalComplete = (data) => {
    if (!data) return false;
    
    const basicComplete = data?.fullName && data?.phoneNumber && data?.email && data?.collegeTotalFee;
    const educationComplete = data?.tenthPercentage && data?.tenthBoard && data?.tenthSchoolName && 
                             (data?.tenthProof || data?.tenthProofUrl) &&
                             data?.intermediatePercentage && data?.intermediateBoard && 
                             data?.intermediateCollegeName && (data?.intermediateProof || data?.intermediateProofUrl);
    const yearsComplete = data?.collegeStartingYear && data?.expectedPassingYear;
    
    if (!basicComplete || !educationComplete || !yearsComplete) return false;
    
    // If university scholarship is selected, validate scholarship fields
    if (data?.universityScholarship === true) {
      return data?.scholarshipBasis && 
             (data?.scholarshipAmount > 0 || data?.scholarshipPercentage > 0) &&
             (data?.scholarshipProof || data?.scholarshipProofUrl);
    }
    
    return true;
  };

  const isAcademicComplete = (data) => {
    return data?.currentSemester && data?.semesters && data?.semesters.length > 0;
  };

  const isTrainingComplete = (data) => {
    if (!data) return false;
    
    // Check if at least one of the training fields has data
    const hasProjects = data.projects && data.projects.length > 0;
    const hasInternships = data.internships && data.internships.length > 0;
    const hasCertifications = data.certifications && data.certifications.length > 0;
    const hasSkills = data.technicalSkills && data.technicalSkills.length > 0;
    
    // Require at least one project/internship/certification AND technical skills
    return (hasProjects || hasInternships || hasCertifications) && hasSkills;
  };

  // Save individual sections
  const savePersonalInfo = async () => {
    try {
      const formData = new FormData();
      
      // Add basic personal data
      const personalData = {
        fullName: erp.fullName,
        phoneNumber: erp.phoneNumber,
        email: erp.email,
        fatherName: erp.fatherName,
        fatherPhone: erp.fatherPhone,
        fatherOccupation: erp.fatherOccupation,
        motherName: erp.motherName,
        motherPhone: erp.motherPhone,
        motherOccupation: erp.motherOccupation,
        accommodationType: erp.accommodationType,
        address: erp.address,
        whereFrom: erp.whereFrom,
        residentialAddress: erp.residentialAddress,
        
        // Education Details
        tenthPercentage: erp.tenthPercentage,
        tenthBoard: erp.tenthBoard,
        tenthSchoolName: erp.tenthSchoolName,
        intermediatePercentage: erp.intermediatePercentage,
        intermediateBoard: erp.intermediateBoard,
        intermediateCollegeName: erp.intermediateCollegeName,
        
        // College Years
        collegeStartingYear: erp.collegeStartingYear,
        expectedPassingYear: erp.expectedPassingYear,
        
        // Financial information
        collegeTotalFee: erp.collegeTotalFee,
        universityScholarship: erp.universityScholarship,
        scholarshipBasis: erp.scholarshipBasis,
        // scholarshipType: erp.scholarshipType, // Removed - field no longer exists
        scholarshipAmount: erp.scholarshipAmount,
        scholarshipPercentage: erp.scholarshipPercentage,
        finalAmountToPay: erp.finalAmountToPay,
        
        // External scholarship
        externalScholarship: erp.externalScholarship,
        externalScholarshipName: erp.externalScholarshipName,
        externalScholarshipAmount: erp.externalScholarshipAmount
      };
      
      // Append JSON data
      formData.append('personalData', JSON.stringify(personalData));
      
      // Add scholarship proof file if exists
      if (erp.scholarshipProof) {
        formData.append('scholarshipProof', erp.scholarshipProof);
      }
      
      // Add 10th proof file if exists
      if (erp.tenthProof) {
        formData.append('tenthProof', erp.tenthProof);
      }
      
      // Add intermediate proof file if exists
      if (erp.intermediateProof) {
        formData.append('intermediateProof', erp.intermediateProof);
      }
      
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      };
      
      await axios.put("/erp/personal-info", formData, config);
      setPersonalComplete(isPersonalComplete({ ...erp, ...personalData }));
      setEditingPersonal(false);
      toast.success("Personal information saved successfully");
      
      // Auto-collapse personal section and open academic section when personal is completed
      const isComplete = isPersonalComplete({ ...erp, ...personalData });
      if (isComplete) {
        setPersonalExpanded(false);
        setAcademicExpanded(true);
      }
    } catch (err) {
      console.error('Save personal info error:', err);
      toast.error(err.response?.data?.message || "Failed to save personal information");
    }
  };

  const saveAcademicInfo = async () => {
    try {
      const academicData = {
        currentSemester: erp.currentSemester,
        semesters: erp.semesters,
        overallCGPA: erp.overallCGPA
      };
      
      await axios.put("/erp/my-erp", academicData);
      setAcademicComplete(isAcademicComplete({ ...erp, ...academicData }));
      
      // Update accordion states when academic is completed
      const isAcademicCompleted = isAcademicComplete({ ...erp, ...academicData });
      if (isAcademicCompleted) {
        setAcademicExpanded(false); // Close academic when completed
        setTrainingExpanded(true);  // Open training when academic is completed
      }
      
      // Check if all sections are complete for auto-submission
      const updatedErp = { ...erp, ...academicData };
      const allComplete = isPersonalComplete(updatedErp) && 
                         isAcademicCompleted && 
                         isTrainingComplete(updatedErp);
      
      if (allComplete && updatedErp.status !== 'submitted') {
        try {
          await axios.put("/erp/my-erp", { status: "submitted", submittedAt: new Date() });
          toast.success("🎉 ERP Profile completed and submitted to admin for verification!");
        } catch (err) {
          console.error("Auto-submission error:", err);
        }
      }
      
      setEditingAcademic(false);
      toast.success("Academic information saved successfully");
    } catch (err) {
      toast.error("Failed to save academic information");
    }
  };

  const saveTrainingInfo = async () => {
    try {
      const trainingData = {
        projects: erp.projects,
        internships: erp.internships,
        certifications: erp.certifications,
        technicalSkills: erp.technicalSkills
      };
      
      await axios.put("/erp/my-erp", trainingData);
      setTrainingComplete(isTrainingComplete({ ...erp, ...trainingData }));
      
      // Check if all sections are complete for auto-submission
      const updatedErp = { ...erp, ...trainingData };
      const allComplete = isPersonalComplete(updatedErp) && 
                         isAcademicComplete(updatedErp) && 
                         isTrainingComplete(updatedErp);
      
      if (allComplete && updatedErp.status !== 'submitted') {
        try {
          await axios.put("/erp/my-erp", { status: "submitted", submittedAt: new Date() });
          toast.success("🎉 ERP Profile completed and submitted to admin for verification!");
        } catch (err) {
          console.error("Auto-submission error:", err);
        }
      }
      
      setEditingTraining(false);
      toast.success("Training information saved successfully");
    } catch (err) {
      toast.error("Failed to save training information");
    }
  };

  // File upload handlers
  const handleFileUpload = (field, file) => {
    setErp({ ...erp, [field]: file });
  };

  const handleScholarshipAmountChange = (value) => {
    const amount = parseFloat(value) || 0;
    const totalFee = parseFloat(erp.collegeTotalFee) || 0;
    const percentage = totalFee > 0 ? ((amount / totalFee) * 100).toFixed(2) : 0;
    
    setErp({
      ...erp,
      scholarshipAmount: amount,
      scholarshipPercentage: parseFloat(percentage),
      finalAmountToPay: totalFee - amount
    });
  };

  const handleScholarshipPercentageChange = (value) => {
    const percentage = parseFloat(value) || 0;
    const totalFee = parseFloat(erp.collegeTotalFee) || 0;
    const amount = (totalFee * percentage) / 100;
    
    setErp({
      ...erp,
      scholarshipPercentage: percentage,
      scholarshipAmount: parseFloat(amount.toFixed(2)),
      finalAmountToPay: totalFee - amount
    });
  };

  // Utility functions
  const addItem = (field, newItem) => {
    setErp({ ...erp, [field]: [...(erp[field] || []), newItem] });
  };

  const removeItem = (field, index) => {
    const items = [...(erp[field] || [])];
    items.splice(index, 1);
    setErp({ ...erp, [field]: items });
  };

  const updateItem = (field, index, updatedItem) => {
    const items = [...(erp[field] || [])];
    items[index] = updatedItem;
    setErp({ ...erp, [field]: items });
  };

  const handleInputChange = (field, value) => {
    setErp({ ...erp, [field]: value });
  };

  const handleSubmit = async () => {
    try {
      setSubmitting(true);
      await axios.put("/erp/my-erp", erp);
      await axios.post("/erp/my-erp/submit");
      toast.success("ERP submitted for verification!");
      setTimeout(() => navigate("/profile"), 1500);
    } catch (err) {
      toast.error(err.response?.data?.message || "Submission failed");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Container sx={{ mt: 4, textAlign: "center" }}><CircularProgress /></Container>;
  if (!erp) return <Container sx={{ mt: 4 }}><Typography>Error loading ERP</Typography></Container>;

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Professional Header Section */}
      <Box sx={{ mb: 4 }}>
        <Typography 
          variant="h3" 
          sx={{ 
            fontWeight: 700, 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            mb: 1
          }}
        >
          Update My ERP Profile
        </Typography>
        <Typography 
          variant="h6" 
          color="text.secondary" 
          sx={{ mb: 3, maxWidth: '600px' }}
        >
          Complete your Educational Record Profile with comprehensive information for admin verification
        </Typography>
        
        {/* Progress Indicator */}
        <Paper sx={{ p: 2, mb: 3, backgroundColor: '#f8f9fa', border: '1px solid #e9ecef' }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2, color: '#495057' }}>
            Completion Progress
          </Typography>
          <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CheckCircle color={personalComplete ? 'success' : 'disabled'} />
              <Typography 
                variant="body2" 
                sx={{ 
                  fontWeight: personalComplete ? 600 : 400,
                  color: personalComplete ? '#28a745' : '#6c757d'
                }}
              >
                Personal Details
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CheckCircle color={(academicComplete && personalComplete) ? 'success' : 'disabled'} />
              <Typography 
                variant="body2" 
                sx={{ 
                  fontWeight: (academicComplete && personalComplete) ? 600 : 400,
                  color: (academicComplete && personalComplete) ? '#28a745' : '#6c757d'
                }}
              >
                Academic Details
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CheckCircle color={(trainingComplete && personalComplete) ? 'success' : 'disabled'} />
              <Typography 
                variant="body2" 
                sx={{ 
                  fontWeight: (trainingComplete && personalComplete) ? 600 : 400,
                  color: (trainingComplete && personalComplete) ? '#28a745' : '#6c757d'
                }}
              >
                Training & Projects
              </Typography>
            </Box>
            <Box sx={{ ml: 'auto' }}>
              <Chip 
                label={`${[personalComplete, academicComplete, trainingComplete].filter(Boolean).length}/3 Complete`}
                color={[personalComplete, academicComplete, trainingComplete].every(Boolean) ? 'success' : 'primary'}
                variant="outlined"
              />
            </Box>
          </Box>
        </Paper>
      </Box>

        {/* Uploaded Files Section */}\n        <ViewUploadedFiles erpData={erp} />\n\n        {/* Personal Information Section */}
        <Paper 
          elevation={personalComplete ? 3 : 1} 
          sx={{ 
            mb: 3, 
            overflow: 'hidden',
            border: personalComplete ? '2px solid #28a745' : '1px solid #e0e0e0',
            borderRadius: 2
          }}
        >
          <Accordion 
            expanded={personalExpanded} 
            onChange={(event, isExpanded) => setPersonalExpanded(isExpanded)}
            sx={{ 
              boxShadow: 'none',
              '&:before': { display: 'none' }
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMore />}
              sx={{
                backgroundColor: personalComplete 
                  ? 'linear-gradient(135deg, #d4edda 0%, #c3e6cb 100%)' 
                  : 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
                borderBottom: '1px solid #dee2e6',
                minHeight: 64,
                '& .MuiAccordionSummary-content': {
                  alignItems: 'center',
                  gap: 2,
                  my: 2
                }
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }}>
                <Box 
                  sx={{ 
                    width: 40, 
                    height: 40, 
                    borderRadius: '50%',
                    backgroundColor: personalComplete ? '#28a745' : '#6c757d',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: 'bold'
                  }}
                >
                  1
                </Box>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, color: '#212529' }}>
                    Personal Information
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Complete your personal & financial information
                  </Typography>
                </Box>
                {personalComplete && (
                  <Chip 
                    icon={<CheckCircle />} 
                    label="Complete" 
                    color="success" 
                    size="small"
                  />
                )}
                <Box sx={{ flex: 1 }} />
                {editingPersonal ? (
                  <Button
                    size="small"
                    startIcon={<Save />}
                    variant="contained"
                    color="success"
                    onClick={(e) => {
                    e.stopPropagation();
                    savePersonalInfo();
                  }}
                  sx={{ mr: 1 }}
                >
                  Save Section
                </Button>
              ) : (
                <Button
                  size="small"
                  startIcon={<Edit />}
                  variant="outlined"
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditingPersonal(true);
                  }}
                  sx={{ mr: 1 }}
                >
                  Edit Section
                </Button>
              )}
            </Box>
          </AccordionSummary>
          <AccordionDetails>
            <PersonalInfoForm 
              erp={erp} 
              setErp={setErp}
              disabled={!editingPersonal}
              onFileUpload={handleFileUpload}
              onScholarshipAmountChange={handleScholarshipAmountChange}
              onScholarshipPercentageChange={handleScholarshipPercentageChange}
            />
          </AccordionDetails>
        </Accordion>

        </Paper>

        {/* Academic Details Section */}
        <Paper 
          elevation={(academicComplete && personalComplete) ? 3 : 1} 
          sx={{ 
            mb: 3, 
            overflow: 'hidden',
            border: (academicComplete && personalComplete) ? '2px solid #28a745' : '1px solid #e0e0e0',
            borderRadius: 2,
            opacity: personalComplete ? 1 : 0.6,
            position: 'relative'
          }}
        >
          {!personalComplete && (
            <Box 
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(255,255,255,0.8)',
                zIndex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backdropFilter: 'blur(2px)'
              }}
            >
              <Paper 
                sx={{ 
                  p: 3, 
                  textAlign: 'center',
                  backgroundColor: '#fff3cd',
                  border: '1px solid #ffeaa7',
                  borderRadius: 2,
                  maxWidth: 400
                }}
              >
                <Warning color="warning" sx={{ fontSize: 40, mb: 2 }} />
                <Typography variant="h6" sx={{ fontWeight: 600, color: '#856404', mb: 1 }}>
                  Complete Personal Information First
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Please complete all personal information fields before accessing academic details
                </Typography>
              </Paper>
            </Box>
          )}
          
          <Accordion 
            expanded={academicExpanded}
            onChange={(event, isExpanded) => personalComplete && setAcademicExpanded(isExpanded)}
            disabled={!personalComplete}
            sx={{ 
              boxShadow: 'none',
              '&:before': { display: 'none' }
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMore />}
              sx={{
                backgroundColor: (academicComplete && personalComplete)
                  ? 'linear-gradient(135deg, #d4edda 0%, #c3e6cb 100%)' 
                  : personalComplete 
                    ? 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)'
                    : 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
                borderBottom: '1px solid #dee2e6',
                minHeight: 64,
                '& .MuiAccordionSummary-content': {
                  alignItems: 'center',
                  gap: 2,
                  my: 2
                }
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }}>
                <Box 
                  sx={{ 
                    width: 40, 
                    height: 40, 
                    borderRadius: '50%',
                    backgroundColor: (academicComplete && personalComplete) ? '#28a745' : personalComplete ? '#007bff' : '#6c757d',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: 'bold'
                  }}
                >
                  2
                </Box>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, color: '#212529' }}>
                    Academic Details
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Educational background, CGPA, and academic achievements
                  </Typography>
                </Box>
                {(academicComplete && personalComplete) && (
                  <Chip 
                    icon={<CheckCircle />} 
                    label="Complete" 
                    color="success" 
                    size="small"
                  />
                )}
                <Box sx={{ flex: 1 }} />
                {editingAcademic && personalComplete ? (
                  <Button
                    size="small"
                    startIcon={<Save />}
                    variant="contained"
                    color="success"
                    onClick={(e) => {
                    e.stopPropagation();
                    saveAcademicInfo();
                  }}
                    sx={{ mr: 1 }}
                  >
                    Save Section
                  </Button>
                ) : personalComplete ? (
                  <Button
                    size="small"
                    startIcon={<Edit />}
                    variant="outlined"
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditingAcademic(true);
                    }}
                    sx={{ mr: 1 }}
                  >
                    Edit Section
                  </Button>
                ) : (
                  <Chip 
                    label="Locked" 
                    color="default" 
                    size="small"
                    icon={<Lock />}
                  />
                )}
              </Box>
            </AccordionSummary>
            <AccordionDetails>
              <AcademicDetailsForm 
                erp={erp} 
                setErp={setErp}
                disabled={!editingAcademic || !personalComplete}
                addItem={addItem}
                removeItem={removeItem}
                updateItem={updateItem}
              />
            </AccordionDetails>
          </Accordion>
        </Paper>

        {/* Training & Skills Section */}
        <Paper 
          elevation={(trainingComplete && personalComplete) ? 3 : 1} 
          sx={{ 
            mb: 3, 
            overflow: 'hidden',
            border: (trainingComplete && personalComplete) ? '2px solid #28a745' : '1px solid #e0e0e0',
            borderRadius: 2,
            opacity: personalComplete ? 1 : 0.6,
            position: 'relative'
          }}
        >
          {!personalComplete && (
            <Box 
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(255,255,255,0.8)',
                zIndex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backdropFilter: 'blur(2px)'
              }}
            >
              <Paper 
                sx={{ 
                  p: 3, 
                  textAlign: 'center',
                  backgroundColor: '#fff3cd',
                  border: '1px solid #ffeaa7',
                  borderRadius: 2,
                  maxWidth: 400
                }}
              >
                <Warning color="warning" sx={{ fontSize: 40, mb: 2 }} />
                <Typography variant="h6" sx={{ fontWeight: 600, color: '#856404', mb: 1 }}>
                  Complete Personal Information First
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Please complete all personal information fields before accessing training details
                </Typography>
              </Paper>
            </Box>
          )}
          
          <Accordion 
            expanded={trainingExpanded}
            onChange={(event, isExpanded) => (personalComplete && academicComplete) && setTrainingExpanded(isExpanded)}
            disabled={!personalComplete || !academicComplete}
            sx={{ 
              boxShadow: 'none',
              '&:before': { display: 'none' }
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMore />}
              sx={{
                backgroundColor: (trainingComplete && personalComplete)
                  ? 'linear-gradient(135deg, #d4edda 0%, #c3e6cb 100%)' 
                  : personalComplete 
                    ? 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)'
                    : 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
                borderBottom: '1px solid #dee2e6',
                minHeight: 64,
                '& .MuiAccordionSummary-content': {
                  alignItems: 'center',
                  gap: 2,
                  my: 2
                }
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }}>
                <Box 
                  sx={{ 
                    width: 40, 
                    height: 40, 
                    borderRadius: '50%',
                    backgroundColor: (trainingComplete && personalComplete) ? '#28a745' : personalComplete ? '#007bff' : '#6c757d',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: 'bold'
                  }}
                >
                  3
                </Box>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, color: '#212529' }}>
                    Training & Projects
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Skills, certifications, projects, and professional training
                  </Typography>
                </Box>
                {(trainingComplete && personalComplete) && (
                  <Chip 
                    icon={<CheckCircle />} 
                    label="Complete" 
                    color="success" 
                    size="small"
                  />
                )}
                <Box sx={{ flex: 1 }} />
                {editingTraining && personalComplete ? (
                  <Button
                    size="small"
                    startIcon={<Save />}
                    variant="contained"
                    color="success"
                    onClick={(e) => {
                      e.stopPropagation();
                      saveTrainingInfo();
                    }}
                    sx={{ mr: 1 }}
                  >
                    Save Section
                  </Button>
                ) : personalComplete ? (
                  <Button
                    size="small"
                    startIcon={<Edit />}
                    variant="outlined"
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditingTraining(true);
                    }}
                    sx={{ mr: 1 }}
                  >
                    Edit Section
                  </Button>
                ) : (
                  <Chip 
                    label="Locked" 
                    color="default" 
                    size="small"
                    icon={<Lock />}
                  />
                )}
              </Box>
          </AccordionSummary>
          <AccordionDetails>
            <CRTTrainingForm 
              erp={erp} 
              setErp={setErp}
              disabled={!editingTraining}
              addItem={addItem}
              removeItem={removeItem}
              updateItem={updateItem}
            />
          </AccordionDetails>
        </Accordion>

        {/* Review & Status */}
        <Box sx={{ mt: 4, p: 3, backgroundColor: '#f8f9fa', borderRadius: 2 }}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
            Profile Completion Status
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                {personalComplete ? <CheckCircle color="success" /> : <div style={{ width: 24, height: 24, borderRadius: '50%', backgroundColor: '#ccc' }} />}
                <Typography>Personal Information</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                {academicComplete ? <CheckCircle color="success" /> : <div style={{ width: 24, height: 24, borderRadius: '50%', backgroundColor: '#ccc' }} />}
                <Typography>Academic Details</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                {trainingComplete ? <CheckCircle color="success" /> : <div style={{ width: 24, height: 24, borderRadius: '50%', backgroundColor: '#ccc' }} />}
                <Typography>Training & Skills</Typography>
              </Box>
            </Grid>
          </Grid>
          
          {personalComplete && academicComplete && trainingComplete && (
            <Box sx={{ mt: 3, textAlign: 'center' }}>
              <Typography variant="h6" color="success.main" sx={{ mb: 2 }}>
                🎉 Profile Complete! Ready for Admin Verification
              </Typography>
              <Button 
                variant="contained" 
                size="large"
                onClick={() => navigate('/student/dashboard')}
              >
                Back to Dashboard
              </Button>
            </Box>
          )}
        </Box>
      </Paper>
    </Container>
  );
}

// Academic Details Component
function AcademicDetailsForm({ erp, setErp, disabled, addItem, removeItem, updateItem }) {
  // Calculate total semesters based on current semester (e.g., "2-1" = 3 semesters: 1-1, 1-2, 2-1)
  const getTotalSemestersAllowed = () => {
    if (!erp.currentSemester) return 1;
    const [year, sem] = erp.currentSemester.split("-").map(Number);
    return (year - 1) * 2 + sem;
  };

  const generateSemesterName = (index) => {
    const year = Math.floor(index / 2) + 1;
    const sem = (index % 2) + 1;
    return `${year}-${sem}`;
  };

  const addSemester = () => {
    const totalAllowed = getTotalSemestersAllowed();
    const currentCount = (erp.semesters || []).length;
    
    if (currentCount >= totalAllowed) {
      toast.warning(`You can only add up to ${totalAllowed} semesters for current semester ${erp.currentSemester}`);
      return;
    }

    const newSem = {
      semesterName: generateSemesterName(currentCount),
      year: Math.floor(currentCount / 2) + 1,
      semesterNumber: (currentCount % 2) + 1,
      courses: [],
      numberOfCourses: 0,
      sgpa: 0
    };
    setErp({ ...erp, semesters: [...(erp.semesters || []), newSem] });
  };

  const updateSemester = (idx, field, value) => {
    const updated = [...erp.semesters];
    updated[idx][field] = value;
    
    // If number of courses changed, adjust courses array
    if (field === "numberOfCourses") {
      const numCourses = parseInt(value) || 0;
      const currentCourses = updated[idx].courses || [];
      
      if (numCourses > currentCourses.length) {
        // Add more courses
        const toAdd = numCourses - currentCourses.length;
        for (let i = 0; i < toAdd; i++) {
          currentCourses.push({ courseName: "", gpa: 0, grade: "O" });
        }
      } else if (numCourses < currentCourses.length) {
        // Remove extra courses
        currentCourses.length = numCourses;
      }
      updated[idx].courses = currentCourses;
    }
    
    setErp({ ...erp, semesters: updated });
  };

  const updateCourse = (semIdx, courseIdx, field, value) => {
    const updated = [...erp.semesters];
    updated[semIdx].courses[courseIdx][field] = value;
    
    // Auto-calculate SGPA when course GPA changes
    if (field === "gpa") {
      const courses = updated[semIdx].courses;
      const validGPAs = courses.filter(c => c.gpa && c.gpa > 0).map(c => parseFloat(c.gpa));
      if (validGPAs.length > 0) {
        const avgGPA = validGPAs.reduce((sum, gpa) => sum + gpa, 0) / validGPAs.length;
        updated[semIdx].sgpa = parseFloat(avgGPA.toFixed(2));
      }
    }
    
    setErp({ ...erp, semesters: updated });
  };

  return (
    <Box>
      <Typography variant="h6" gutterBottom>B.Tech Academic Details</Typography>
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12}>
          <TextField 
            fullWidth 
            label="Currently Studying Semester (e.g., 2-1, 3-2)" 
            value={erp.currentSemester || ""}
            placeholder="e.g., 2-1"
            onChange={(e) => setErp({ ...erp, currentSemester: e.target.value })}
            helperText="Enter as Year-Semester (e.g., 1-1, 1-2, 2-1, 2-2, etc.)"
          />
        </Grid>
      </Grid>

      {erp.currentSemester && (
        <Typography variant="body2" color="primary" sx={{ mb: 2 }}>
          You can add details for {getTotalSemestersAllowed()} semester(s): {
            Array.from({ length: getTotalSemestersAllowed() }, (_, i) => generateSemesterName(i)).join(", ")
          }
        </Typography>
      )}

      {(erp.semesters || []).map((sem, idx) => (
        <Paper key={idx} sx={{ p: 3, mb: 2, bgcolor: "grey.50" }}>
          <Typography variant="h6" color="primary" gutterBottom>
            Semester {sem.semesterName}
          </Typography>
          
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField 
                fullWidth 
                type="number" 
                label="Number of Courses"
                value={sem.numberOfCourses || 0}
                onChange={(e) => updateSemester(idx, "numberOfCourses", e.target.value)}
                inputProps={{ min: 0, max: 15 }}
              />
            </Grid>

            {/* Show course fields based on number of courses */}
            {(sem.courses || []).map((course, courseIdx) => (
              <Grid item xs={12} key={courseIdx}>
                <Paper sx={{ p: 2, bgcolor: "white" }}>
                  <Typography variant="subtitle2" gutterBottom>Course {courseIdx + 1}</Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <TextField 
                        fullWidth 
                        label="Course Name"
                        value={course.courseName || ""}
                        onChange={(e) => updateCourse(idx, courseIdx, "courseName", e.target.value)}
                      />
                    </Grid>
                    <Grid item xs={6} sm={3}>
                      <TextField 
                        fullWidth 
                        type="number" 
                        label="GPA"
                        value={course.gpa || 0}
                        onChange={(e) => updateCourse(idx, courseIdx, "gpa", parseFloat(e.target.value))}
                        inputProps={{ min: 0, max: 10, step: 0.1 }}
                      />
                    </Grid>
                    <Grid item xs={6} sm={3}>
                      <TextField 
                        fullWidth
                        select
                        label="Grade"
                        value={course.grade || "O"}
                        onChange={(e) => updateCourse(idx, courseIdx, "grade", e.target.value)}
                      >
                        <MenuItem value="O">O - Outstanding</MenuItem>
                        <MenuItem value="S">S - Super</MenuItem>
                        <MenuItem value="I">I - Incomplete</MenuItem>
                        <MenuItem value="R">R - Repeat</MenuItem>
                      </TextField>
                    </Grid>
                  </Grid>
                </Paper>
              </Grid>
            ))}

            <Grid item xs={12}>
              <TextField 
                fullWidth 
                label="SGPA (Auto-calculated from course GPAs)" 
                type="number" 
                value={sem.sgpa || 0}
                onChange={(e) => updateSemester(idx, "sgpa", parseFloat(e.target.value))}
                inputProps={{ min: 0, max: 10, step: 0.01 }}
                helperText="Automatically calculated as average of all course GPAs"
                InputProps={{
                  style: { backgroundColor: sem.courses?.length > 0 ? '#e3f2fd' : 'white' }
                }}
              />
            </Grid>
          </Grid>
        </Paper>
      ))}
      
      {erp.currentSemester && (erp.semesters || []).length < getTotalSemestersAllowed() && (
        <Button variant="outlined" onClick={addSemester} startIcon={<Add />}>
          Add Semester {generateSemesterName((erp.semesters || []).length)}
        </Button>
      )}
    </Box>
  );
}

// Personal Info Component
function PersonalInfoForm({ erp, setErp, disabled, onFileUpload, onScholarshipAmountChange, onScholarshipPercentageChange }) {
  return (
    <Box>
      <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', fontWeight: 600 }}>
        Complete Personal & Financial Information
      </Typography>
      
      <Grid container spacing={3}>
        {/* Basic Personal Info */}
        <Grid item xs={12}>
          <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600, color: 'text.primary' }}>
            Basic Information
          </Typography>
        </Grid>
        
        <Grid item xs={12} md={6}>
          <TextField 
            fullWidth 
            required
            label="Full Name" 
            value={erp.fullName || ""}
            onChange={(e) => setErp({ ...erp, fullName: e.target.value })}
            disabled={disabled}
            variant="outlined"
            helperText="Auto-filled from your registration details"
            InputProps={{
              style: { 
                backgroundColor: erp.fullName ? '#f8fffe' : 'inherit',
                borderColor: erp.fullName ? '#10b981' : 'inherit'
              }
            }}
          />
        </Grid>
        
        <Grid item xs={12} md={6}>
          <TextField 
            fullWidth 
            required
            label="Phone Number" 
            value={erp.phoneNumber || ""}
            onChange={(e) => setErp({ ...erp, phoneNumber: e.target.value })}
            disabled={disabled}
            inputProps={{ maxLength: 10 }}
            variant="outlined"
          />
        </Grid>
        
        <Grid item xs={12}>
          <TextField 
            fullWidth 
            required
            label="Email" 
            type="email"
            value={erp.email || ""}
            onChange={(e) => setErp({ ...erp, email: e.target.value })}
            disabled={disabled}
            variant="outlined"
          />
        </Grid>

        {/* Family Details */}
        <Grid item xs={12}>
          <Divider sx={{ my: 2 }}>
            <Chip label="Family Details" color="primary" variant="outlined" />
          </Divider>
        </Grid>

        <Grid item xs={12} md={4}>
          <TextField 
            fullWidth 
            label="Father Name" 
            value={erp.fatherName || ""}
            onChange={(e) => setErp({ ...erp, fatherName: e.target.value })}
            disabled={disabled}
            variant="outlined"
          />
        </Grid>
        
        <Grid item xs={12} md={4}>
          <TextField 
            fullWidth 
            label="Father Phone" 
            value={erp.fatherPhone || ""}
            onChange={(e) => setErp({ ...erp, fatherPhone: e.target.value })}
            disabled={disabled}
            inputProps={{ maxLength: 10 }}
            variant="outlined"
          />
        </Grid>
        
        <Grid item xs={12} md={4}>
          <TextField 
            fullWidth 
            label="Father Occupation" 
            value={erp.fatherOccupation || ""}
            onChange={(e) => setErp({ ...erp, fatherOccupation: e.target.value })}
            disabled={disabled}
            variant="outlined"
          />
        </Grid>

        <Grid item xs={12} md={4}>
          <TextField 
            fullWidth 
            label="Mother Name" 
            value={erp.motherName || ""}
            onChange={(e) => setErp({ ...erp, motherName: e.target.value })}
            disabled={disabled}
            variant="outlined"
          />
        </Grid>
        
        <Grid item xs={12} md={4}>
          <TextField 
            fullWidth 
            label="Mother Phone" 
            value={erp.motherPhone || ""}
            onChange={(e) => setErp({ ...erp, motherPhone: e.target.value })}
            disabled={disabled}
            inputProps={{ maxLength: 10 }}
            variant="outlined"
          />
        </Grid>
        
        <Grid item xs={12} md={4}>
          <TextField 
            fullWidth 
            label="Mother Occupation" 
            value={erp.motherOccupation || ""}
            onChange={(e) => setErp({ ...erp, motherOccupation: e.target.value })}
            disabled={disabled}
            variant="outlined"
          />
        </Grid>

        {/* Address & Accommodation */}
        <Grid item xs={12}>
          <Divider sx={{ my: 2 }}>
            <Chip label="Address & Accommodation" color="primary" variant="outlined" />
          </Divider>
        </Grid>

        <Grid item xs={12}>
          <FormControl component="fieldset">
            <FormLabel component="legend">Accommodation Type</FormLabel>
            <RadioGroup
              row
              value={erp.accommodationType || "day_scholar"}
              onChange={(e) => setErp({ ...erp, accommodationType: e.target.value })}
              disabled={disabled}
            >
              <FormControlLabel value="day_scholar" control={<Radio />} label="Day Scholar" />
              <FormControlLabel value="residential" control={<Radio />} label="Residential" />
            </RadioGroup>
          </FormControl>
        </Grid>
        
        <Grid item xs={12}>
          <TextField 
            fullWidth 
            multiline
            rows={2}
            label={erp.accommodationType === "residential" ? "Residential Address" : "Home Address"} 
            value={erp.accommodationType === "residential" ? (erp.residentialAddress || "") : (erp.address || "")}
            onChange={(e) => setErp({ 
              ...erp, 
              [erp.accommodationType === "residential" ? "residentialAddress" : "address"]: e.target.value 
            })}
            disabled={disabled}
            variant="outlined"
          />
        </Grid>
        
        {erp.accommodationType === "day_scholar" && (
          <Grid item xs={12}>
            <TextField 
              fullWidth 
              label="Where are you from?" 
              placeholder="City/Town/Village name"
              value={erp.whereFrom || ""}
              onChange={(e) => setErp({ ...erp, whereFrom: e.target.value })}
              disabled={disabled}
              variant="outlined"
            />
          </Grid>
        )}

        {/* Education Background */}
        <Grid item xs={12}>
          <Divider sx={{ my: 2 }}>
            <Chip label="Education Background" color="primary" variant="outlined" />
          </Divider>
        </Grid>

        {/* 10th Standard Details */}
        <Grid item xs={12}>
          <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
            10th Standard Details
          </Typography>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <TextField 
            fullWidth 
            required
            label="10th Percentage" 
            type="number"
            value={erp.tenthPercentage || ""}
            onChange={(e) => setErp({ ...erp, tenthPercentage: parseFloat(e.target.value) })}
            disabled={disabled}
            inputProps={{ min: 0, max: 100, step: 0.01 }}
            variant="outlined"
          />
        </Grid>
        
        <Grid item xs={12} md={4}>
          <TextField 
            fullWidth 
            required
            label="10th Board" 
            value={erp.tenthBoard || ""}
            onChange={(e) => setErp({ ...erp, tenthBoard: e.target.value })}
            disabled={disabled}
            placeholder="e.g., AP Board, CBSE, ICSE"
            variant="outlined"
          />
        </Grid>
        
        <Grid item xs={12} md={4}>
          <TextField 
            fullWidth 
            required
            label="10th School Name" 
            value={erp.tenthSchoolName || ""}
            onChange={(e) => setErp({ ...erp, tenthSchoolName: e.target.value })}
            disabled={disabled}
            variant="outlined"
          />
        </Grid>

        {/* 10th Proof Upload */}
        <Grid item xs={12}>
          <Box sx={{ p: 2, border: '1px dashed #ccc', borderRadius: 1, backgroundColor: '#f9f9f9' }}>
            <Typography variant="subtitle2" sx={{ mb: 1 }}>
              10th Certificate/Marks Memo *
            </Typography>
            <input
              type="file"
              accept="image/*,.pdf"
              onChange={(e) => onFileUpload('tenthProof', e.target.files[0])}
              disabled={disabled}
              style={{ marginBottom: 8 }}
            />
            {erp.tenthProof && (
              <Box sx={{ mt: 1 }}>
                <Typography variant="caption" color="success.main">
                  ✓ Document uploaded successfully
                </Typography>
              </Box>
            )}
            {erp.tenthProofUrl && !erp.tenthProof && (
              <Box sx={{ mt: 1 }}>
                <Typography variant="caption" color="info.main">
                  📎 Previously uploaded document available
                </Typography>
              </Box>
            )}
          </Box>
        </Grid>

        {/* Intermediate Details */}
        <Grid item xs={12}>
          <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600, mt: 2 }}>
            Intermediate Details
          </Typography>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <TextField 
            fullWidth 
            required
            label="Intermediate Percentage" 
            type="number"
            value={erp.intermediatePercentage || ""}
            onChange={(e) => setErp({ ...erp, intermediatePercentage: parseFloat(e.target.value) })}
            disabled={disabled}
            inputProps={{ min: 0, max: 100, step: 0.01 }}
            variant="outlined"
          />
        </Grid>
        
        <Grid item xs={12} md={4}>
          <TextField 
            fullWidth 
            required
            label="Intermediate Board" 
            value={erp.intermediateBoard || ""}
            onChange={(e) => setErp({ ...erp, intermediateBoard: e.target.value })}
            disabled={disabled}
            placeholder="e.g., AP Board, CBSE, ICSE"
            variant="outlined"
          />
        </Grid>
        
        <Grid item xs={12} md={4}>
          <TextField 
            fullWidth 
            required
            label="Intermediate College Name" 
            value={erp.intermediateCollegeName || ""}
            onChange={(e) => setErp({ ...erp, intermediateCollegeName: e.target.value })}
            disabled={disabled}
            variant="outlined"
          />
        </Grid>

        {/* Intermediate Proof Upload */}
        <Grid item xs={12}>
          <Box sx={{ p: 2, border: '1px dashed #ccc', borderRadius: 1, backgroundColor: '#f9f9f9' }}>
            <Typography variant="subtitle2" sx={{ mb: 1 }}>
              Intermediate Certificate/Marks Memo *
            </Typography>
            <input
              type="file"
              accept="image/*,.pdf"
              onChange={(e) => onFileUpload('intermediateProof', e.target.files[0])}
              disabled={disabled}
              style={{ marginBottom: 8 }}
            />
            {erp.intermediateProof && (
              <Box sx={{ mt: 1 }}>
                <Typography variant="caption" color="success.main">
                  ✓ Document uploaded successfully
                </Typography>
              </Box>
            )}
            {erp.intermediateProofUrl && !erp.intermediateProof && (
              <Box sx={{ mt: 1 }}>
                <Typography variant="caption" color="info.main">
                  📎 Previously uploaded document available
                </Typography>
              </Box>
            )}
          </Box>
        </Grid>

        {/* College Years */}
        <Grid item xs={12}>
          <Divider sx={{ my: 2 }}>
            <Chip label="College Duration" color="primary" variant="outlined" />
          </Divider>
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField 
            fullWidth 
            required
            label="College Starting Year" 
            type="number"
            value={erp.collegeStartingYear || ""}
            onChange={(e) => setErp({ ...erp, collegeStartingYear: parseInt(e.target.value) })}
            disabled={disabled}
            inputProps={{ min: 2020, max: new Date().getFullYear() }}
            variant="outlined"
          />
        </Grid>
        
        <Grid item xs={12} md={6}>
          <TextField 
            fullWidth 
            required
            label="Expected Passing Out Year" 
            type="number"
            value={erp.expectedPassingYear || ""}
            onChange={(e) => setErp({ ...erp, expectedPassingYear: parseInt(e.target.value) })}
            disabled={disabled}
            inputProps={{ min: new Date().getFullYear(), max: new Date().getFullYear() + 10 }}
            variant="outlined"
          />
        </Grid>

        {/* Financial Information */}
        <Grid item xs={12}>
          <Divider sx={{ my: 2 }}>
            <Chip label="Financial Information" color="primary" variant="outlined" />
          </Divider>
        </Grid>

        <Grid item xs={12}>
          <TextField 
            fullWidth 
            required
            label="Total College Fee (₹)" 
            type="number"
            value={erp.collegeTotalFee || ""}
            onChange={(e) => setErp({ ...erp, collegeTotalFee: parseFloat(e.target.value) })}
            disabled={disabled}
            inputProps={{ min: 0 }}
            variant="outlined"
            helperText="Enter the total fee for your complete course duration"
          />
        </Grid>

        {/* University Scholarship */}
        <Grid item xs={12}>
          <FormControl component="fieldset">
            <FormLabel component="legend">University Scholarship Status</FormLabel>
            <RadioGroup
              row
              value={erp.universityScholarship ? "yes" : "no"}
              onChange={(e) => setErp({ ...erp, universityScholarship: e.target.value === "yes" })}
              disabled={disabled}
            >
              <FormControlLabel value="yes" control={<Radio />} label="Yes, I have scholarship" />
              <FormControlLabel value="no" control={<Radio />} label="No scholarship" />
            </RadioGroup>
          </FormControl>
        </Grid>
        
        {erp.universityScholarship && (
          <>
            <Grid item xs={12} md={6}>
              <TextField 
                fullWidth 
                required
                select
                label="Scholarship Basis" 
                value={erp.scholarshipBasis || ""}
                onChange={(e) => setErp({ ...erp, scholarshipBasis: e.target.value })}
                disabled={disabled}
                variant="outlined"
              >
                <MenuItem value="vsat">VSAT</MenuItem>
                <MenuItem value="emect">EMECT</MenuItem>
                <MenuItem value="ipe">IPE</MenuItem>
                <MenuItem value="jee_mains">JEE Mains</MenuItem>
                <MenuItem value="jee_advance">JEE Advance</MenuItem>
              </TextField>
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField 
                fullWidth 
                label="Scholarship Amount (₹)" 
                type="number"
                value={erp.scholarshipAmount || ""}
                onChange={(e) => onScholarshipAmountChange(e.target.value)}
                disabled={disabled}
                inputProps={{ min: 0 }}
                variant="outlined"
                helperText={`Percentage: ${erp.scholarshipPercentage || 0}%`}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField 
                fullWidth 
                label="Scholarship Percentage (%)" 
                type="number"
                value={erp.scholarshipPercentage || ""}
                onChange={(e) => onScholarshipPercentageChange(e.target.value)}
                disabled={disabled}
                inputProps={{ min: 0, max: 100, step: 0.01 }}
                variant="outlined"
                helperText={`Amount: ₹${erp.scholarshipAmount || 0}`}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField 
                fullWidth 
                label="Final Amount to Pay (₹)" 
                type="number"
                value={erp.finalAmountToPay || ""}
                disabled={true}
                variant="outlined"
                helperText="Automatically calculated: Total Fee - Scholarship Amount"
                sx={{ backgroundColor: '#f5f5f5' }}
              />
            </Grid>

            {/* Scholarship Proof Upload */}
            <Grid item xs={12}>
              <Box sx={{ p: 2, border: '1px dashed #ccc', borderRadius: 1, backgroundColor: '#f9f9f9' }}>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>
                  Scholarship Certificate/Proof *
                </Typography>
                <input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => onFileUpload('scholarshipProof', e.target.files[0])}
                  disabled={disabled}
                  style={{ marginBottom: 8 }}
                />
                {erp.scholarshipProof && (
                  <Box sx={{ mt: 1 }}>
                    <Typography variant="caption" color="success.main">
                      ✓ Document uploaded successfully
                    </Typography>
                  </Box>
                )}
              </Box>
            </Grid>
          </>
        )}

        {/* External Scholarships */}
        <Grid item xs={12}>
          <FormControl component="fieldset">
            <FormLabel component="legend">External Scholarships (Other than University)</FormLabel>
            <RadioGroup
              row
              value={erp.externalScholarship ? "yes" : "no"}
              onChange={(e) => setErp({ ...erp, externalScholarship: e.target.value === "yes" })}
              disabled={disabled}
            >
              <FormControlLabel value="yes" control={<Radio />} label="Yes" />
              <FormControlLabel value="no" control={<Radio />} label="No" />
            </RadioGroup>
          </FormControl>
        </Grid>

        {erp.externalScholarship && (
          <>
            <Grid item xs={12} md={8}>
              <TextField 
                fullWidth 
                label="External Scholarship Name" 
                value={erp.externalScholarshipName || ""}
                onChange={(e) => setErp({ ...erp, externalScholarshipName: e.target.value })}
                disabled={disabled}
                placeholder="e.g., Post Matric Scholarship, PM Scholarship"
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField 
                fullWidth 
                label="Amount (₹/year)" 
                type="number"
                value={erp.externalScholarshipAmount || ""}
                onChange={(e) => setErp({ ...erp, externalScholarshipAmount: parseFloat(e.target.value) })}
                disabled={disabled}
                inputProps={{ min: 0 }}
                variant="outlined"
              />
            </Grid>
          </>
        )}

      </Grid>
    </Box>
  );
}

// CRT Training Component
function CRTTrainingForm({ erp, setErp, disabled, addItem, removeItem, updateItem }) {
  const addProject = () => setErp({ ...erp, projects: [...(erp.projects || []), { title: "", description: "", technologies: [] }] });
  const addInternship = () => setErp({ ...erp, internships: [...(erp.internships || []), { company: "", role: "", duration: "" }] });
  const addResearch = () => setErp({ ...erp, researchWorks: [...(erp.researchWorks || []), { title: "", description: "", domain: "", publicationStatus: "In Progress" }] });

  return (
    <Box>
      <Typography variant="h6" gutterBottom>CRT Training: Projects, Internships, Placements & Research</Typography>
      
      {/* Projects Section */}
      <Divider sx={{ my: 2 }}><Chip label="Projects" color="primary" /></Divider>
      {(erp.projects || []).map((proj, idx) => (
        <Paper key={idx} sx={{ p: 2, mb: 2, bgcolor: "grey.50" }}>
          <Typography variant="subtitle2" gutterBottom>Project {idx + 1}</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField 
                fullWidth 
                label="Project Title" 
                value={proj.title || ""}
                onChange={(e) => {
                  const updated = [...erp.projects];
                  updated[idx].title = e.target.value;
                  setErp({ ...erp, projects: updated });
                }} 
              />
            </Grid>
            <Grid item xs={12}>
              <TextField 
                fullWidth 
                multiline 
                rows={2} 
                label="Description"
                value={proj.description || ""} 
                onChange={(e) => {
                  const updated = [...erp.projects];
                  updated[idx].description = e.target.value;
                  setErp({ ...erp, projects: updated });
                }} 
              />
            </Grid>
            <Grid item xs={12}>
              <TextField 
                fullWidth 
                label="GitHub Link" 
                placeholder="https://github.com/username/project-name"
                value={proj.link || ""}
                onChange={(e) => {
                  const updated = [...erp.projects];
                  updated[idx].link = e.target.value;
                  setErp({ ...erp, projects: updated });
                }} 
              />
            </Grid>
          </Grid>
        </Paper>
      ))}
      <Button onClick={addProject} startIcon={<Add />} variant="outlined">Add Project</Button>

      {/* Internships Section */}
      <Divider sx={{ my: 3 }}><Chip label="Internships" color="primary" /></Divider>
      {(erp.internships || []).map((intern, idx) => (
        <Paper key={idx} sx={{ p: 2, mb: 2, bgcolor: "grey.50" }}>
          <Typography variant="subtitle2" gutterBottom>Internship {idx + 1}</Typography>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <TextField 
                fullWidth 
                label="Company" 
                value={intern.company || ""}
                onChange={(e) => {
                  const updated = [...erp.internships];
                  updated[idx].company = e.target.value;
                  setErp({ ...erp, internships: updated });
                }} 
              />
            </Grid>
            <Grid item xs={6}>
              <TextField 
                fullWidth 
                label="Role" 
                value={intern.role || ""}
                onChange={(e) => {
                  const updated = [...erp.internships];
                  updated[idx].role = e.target.value;
                  setErp({ ...erp, internships: updated });
                }} 
              />
            </Grid>
            <Grid item xs={12}>
              <TextField 
                fullWidth 
                label="Duration" 
                placeholder="e.g., 2 months, 3 months"
                value={intern.duration || ""}
                onChange={(e) => {
                  const updated = [...erp.internships];
                  updated[idx].duration = e.target.value;
                  setErp({ ...erp, internships: updated });
                }} 
              />
            </Grid>
          </Grid>
        </Paper>
      ))}
      <Button onClick={addInternship} startIcon={<Add />} variant="outlined">Add Internship</Button>

      {/* Research Works Section */}
      <Divider sx={{ my: 3 }}><Chip label="Research Works" color="success" /></Divider>
      {(erp.researchWorks || []).map((research, idx) => (
        <Paper key={idx} sx={{ p: 2, mb: 2, bgcolor: "success.50" }}>
          <Typography variant="subtitle2" gutterBottom>Research {idx + 1}</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField 
                fullWidth 
                label="Research Title" 
                value={research.title || ""}
                onChange={(e) => {
                  const updated = [...(erp.researchWorks || [])];
                  updated[idx].title = e.target.value;
                  setErp({ ...erp, researchWorks: updated });
                }} 
              />
            </Grid>
            <Grid item xs={12}>
              <TextField 
                fullWidth 
                multiline 
                rows={2} 
                label="Description"
                value={research.description || ""} 
                onChange={(e) => {
                  const updated = [...(erp.researchWorks || [])];
                  updated[idx].description = e.target.value;
                  setErp({ ...erp, researchWorks: updated });
                }} 
              />
            </Grid>
            <Grid item xs={6}>
              <TextField 
                fullWidth 
                label="Domain" 
                placeholder="AI/ML, IoT, Web Dev, etc."
                value={research.domain || ""}
                onChange={(e) => {
                  const updated = [...(erp.researchWorks || [])];
                  updated[idx].domain = e.target.value;
                  setErp({ ...erp, researchWorks: updated });
                }} 
              />
            </Grid>
            <Grid item xs={6}>
              <TextField 
                select
                fullWidth 
                label="Publication Status"
                value={research.publicationStatus || "In Progress"}
                onChange={(e) => {
                  const updated = [...(erp.researchWorks || [])];
                  updated[idx].publicationStatus = e.target.value;
                  setErp({ ...erp, researchWorks: updated });
                }} 
              >
                <MenuItem value="In Progress">In Progress</MenuItem>
                <MenuItem value="Under Review">Under Review</MenuItem>
                <MenuItem value="Published">Published</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <TextField 
                fullWidth 
                label="Guide Name (if any)" 
                value={research.guideName || ""}
                onChange={(e) => {
                  const updated = [...(erp.researchWorks || [])];
                  updated[idx].guideName = e.target.value;
                  setErp({ ...erp, researchWorks: updated });
                }} 
              />
            </Grid>
          </Grid>
        </Paper>
      ))}
      <Button onClick={addResearch} startIcon={<Add />} variant="outlined" color="success">Add Research Work</Button>
    </Box>
  );
}

// Review Component
function ReviewSection({ erp }) {
  return (
    <Box>
      <Typography variant="h6" gutterBottom>Review Your ERP</Typography>
      
      <Paper sx={{ p: 3, mb: 2 }}>
        <Typography variant="h6" color="primary" gutterBottom>Academic Summary</Typography>
        <Typography><strong>Current Semester:</strong> {erp.currentSemester}</Typography>
        <Typography><strong>Total Semesters Added:</strong> {erp.semesters?.length || 0}</Typography>
        <Typography><strong>Overall CGPA:</strong> {erp.overallCGPA || "Will be calculated"}</Typography>
        <Divider sx={{ my: 2 }} />
        
        <Typography variant="h6" color="primary" gutterBottom>Personal Details</Typography>
        <Typography><strong>Full Name:</strong> {erp.fullName || "Not provided"}</Typography>
        <Typography><strong>Phone:</strong> {erp.phoneNumber}</Typography>
        <Typography><strong>Email:</strong> {erp.email || "Not provided"}</Typography>
        <Typography><strong>Father:</strong> {erp.fatherName || "Not provided"}</Typography>
        <Typography><strong>Mother:</strong> {erp.motherName || "Not provided"}</Typography>
        <Typography><strong>Accommodation:</strong> {erp.accommodationType === "day_scholar" ? "Day Scholar" : "Residential"}</Typography>
        <Typography><strong>Intermediate %:</strong> {erp.intermediatePercentage || "Not provided"}</Typography>
        <Typography><strong>Scholarship:</strong> {erp.scholarshipAvailed ? `Yes - ${erp.scholarshipName}` : "No"}</Typography>
        <Divider sx={{ my: 2 }} />
        
        <Typography variant="h6" color="primary" gutterBottom>CRT Training</Typography>
        <Typography><strong>Projects:</strong> {erp.projects?.length || 0}</Typography>
        <Typography><strong>Internships:</strong> {erp.internships?.length || 0}</Typography>
        <Typography><strong>Research Works:</strong> {erp.researchWorks?.length || 0}</Typography>
        <Typography><strong>Placements:</strong> {erp.placements?.length || 0}</Typography>
      </Paper>
      
      <Paper sx={{ p: 2, bgcolor: "warning.light" }}>
        <Typography color="warning.dark" fontWeight={600}>
          ⚠️ Important: Once submitted, your ERP will be sent to admin for verification. Make sure all information is accurate.
        </Typography>
      </Paper>
    </Box>
  );
}
