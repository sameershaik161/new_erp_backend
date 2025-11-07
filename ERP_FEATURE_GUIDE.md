# 🎓 Educational Record Profile (ERP) System - Complete Guide

## Overview

The ERP (Educational Record Profile) system is a comprehensive student data management module that allows students to maintain their complete academic and professional records, which are then verified by administrators.

---

## ✨ Features Added

### Student Features

1. **Multi-Step ERP Form**
   - Step 1: Academic Details (Semester-wise)
   - Step 2: Personal Information
   - Step 3: CRT Training (Projects, Internships, Placements)
   - Step 4: Review & Submit

2. **Academic Details Tracking**
   - Current semester tracking
   - Semester-wise course details
   - SGPA for each semester
   - Automatic CGPA calculation
   - Backlog tracking
   - Course-level GPA

3. **Personal Information**
   - Phone numbers (primary, alternate, parent)
   - Intermediate education details
   - SSLC details
   - Scholarship information
   - Address details

4. **CRT Training Records**
   - **Projects**: Title, description, technologies, links, certificates
   - **Internships**: Company, role, duration, stipend, certificates
   - **Placements**: Company, package, role, offer letters
   - **Certifications**: Name, issuer, certificates
   - **Skills**: Technical and soft skills
   - **Extracurricular**: Activities and achievements

5. **Status Tracking**
   - Draft: ERP is being filled
   - Submitted: Sent for admin review
   - Verified: Approved by admin with points
   - Rejected: Not approved

### Admin Features

1. **ERP Review Dashboard**
   - View all submitted ERPs
   - Filter by status (Submitted/Verified/Rejected)
   - Comprehensive student information view

2. **Verification Process**
   - View complete ERP details in organized accordions
   - Review academic performance
   - Check projects and internships
   - Award custom points
   - Add admin notes
   - Approve or reject ERPs

3. **Points Management**
   - Award points based on ERP completeness
   - Points automatically added to student's total
   - Update points after verification

---

## 🗄️ Database Structure

### ERP Model Fields

```javascript
{
  student: ObjectId (ref User),
  
  // Academic Details
  currentSemester: "2-1",
  currentYear: 2,
  semesters: [
    {
      semesterName: "1-1",
      year: 1,
      semesterNumber: 1,
      courses: [
        {
          courseName: "Data Structures",
          courseCode: "CS201",
          credits: 4,
          grade: "A",
          gpa: 9.0
        }
      ],
      sgpa: 8.5,
      totalCredits: 24,
      backlogs: 0
    }
  ],
  overallCGPA: 8.3,
  
  // Pre-BTech Education
  intermediatePercentage: 95.5,
  intermediateBoard: "AP Board",
  intermediateYear: 2020,
  sslcPercentage: 92.0,
  sslcBoard: "AP Board",
  sslcYear: 2018,
  
  // Personal Details
  phoneNumber: "9876543210",
  alternatePhone: "9876543211",
  parentPhone: "9876543212",
  
  // Scholarship
  scholarshipAvailed: true,
  scholarshipName: "Merit Scholarship",
  scholarshipAmount: "50000",
  scholarshipYear: "2021-2022",
  
  // Address
  permanentAddress: {
    street: "123 Main St",
    city: "Hyderabad",
    state: "Telangana",
    pincode: "500001"
  },
  
  // CRT Training
  projects: [{
    title: "E-commerce Website",
    description: "Full-stack MERN application",
    technologies: ["React", "Node.js", "MongoDB"],
    duration: "3 months",
    role: "Full Stack Developer",
    link: "github.com/...",
    certificateUrl: "/uploads/..."
  }],
  
  internships: [{
    company: "Tech Corp",
    role: "Software Intern",
    duration: "2 months",
    startDate: "2023-06-01",
    endDate: "2023-08-01",
    stipend: "10000/month",
    description: "Worked on React development",
    certificateUrl: "/uploads/..."
  }],
  
  placements: [{
    company: "Amazon",
    package: "15 LPA",
    role: "SDE-1",
    offerDate: "2023-09-01",
    joiningDate: "2024-07-01",
    offerLetterUrl: "/uploads/..."
  }],
  
  certifications: [{
    name: "AWS Certified Developer",
    issuedBy: "Amazon",
    issueDate: "2023-05-01",
    certificateUrl: "/uploads/..."
  }],
  
  technicalSkills: ["React", "Node.js", "Python", "Java"],
  softSkills: ["Communication", "Leadership", "Teamwork"],
  
  extracurricular: [{
    activity: "Coding Club",
    role: "President",
    description: "Organized hackathons",
    year: "2022-2023"
  }],
  
  // Status
  status: "submitted",
  submittedAt: Date,
  verifiedAt: Date,
  adminNote: "Excellent profile",
  verifiedBy: ObjectId (ref Admin),
  erpPoints: 100
}
```

---

## 🛣️ API Endpoints

### Student Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/erp/my-erp` | Get current user's ERP (creates draft if not exists) |
| PUT | `/api/erp/my-erp` | Update ERP data |
| POST | `/api/erp/my-erp/submit` | Submit ERP for verification |

### Admin Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/erp/admin/all?status=submitted` | Get all ERPs filtered by status |
| GET | `/api/erp/admin/student/:studentId` | Get specific student's ERP |
| PUT | `/api/erp/admin/:id/verify` | Verify or reject ERP |
| PUT | `/api/erp/admin/:id/points` | Update ERP points |

---

## 📱 Frontend Pages

### Student Pages

#### 1. Profile Page (`/profile`)
- Shows "Update My ERP Profile" section
- Button to navigate to ERP form
- Displays ERP status if submitted

#### 2. Update ERP Page (`/update-erp`)
- Multi-step stepper form
- Auto-save progress
- Add/remove semesters dynamically
- Add/remove projects and internships
- Real-time validation
- Submit for verification

### Admin Pages

#### 1. Admin Dashboard (`/admin`)
- Link to "Manage ERPs"

#### 2. Manage ERPs Page (`/admin/manage-erp`)
- Tabs: Submitted | Verified | Rejected
- ERP list with student details
- "View Details" button for each ERP
- Full ERP view in dialog
- Verify/Reject actions
- Custom points input

---

## 🎯 User Flow

### Student Flow

1. **Login** → Navigate to Profile
2. **Click** "Update My ERP Profile"
3. **Step 1**: Fill Academic Details
   - Set current semester
   - Add semesters completed
   - Add courses for each semester
   - Enter SGPA
4. **Step 2**: Fill Personal Info
   - Phone number (required)
   - Intermediate details
   - Scholarship info
5. **Step 3**: Fill CRT Training
   - Add projects
   - Add internships
   - Add placements (if any)
6. **Step 4**: Review and Submit
7. **Submit** → ERP status changes to "Submitted"
8. **Wait** for admin verification
9. **Get notified** when verified (points awarded)

### Admin Flow

1. **Login** → Navigate to Admin Dashboard
2. **Click** "Manage ERPs"
3. **View** submitted ERPs
4. **Click** "View Details" on an ERP
5. **Review** complete information:
   - Personal details
   - Academic performance
   - Projects and internships
   - Certifications
6. **Decide** to Verify or Reject
7. **If Verifying**:
   - Enter points to award (default: 100)
   - Add optional admin note
   - Click "Verify & Award Points"
8. **If Rejecting**:
   - Add admin note with reason
   - Click "Reject"
9. Points automatically added to student's total

---

## 💡 Key Features Explained

### 1. Auto-Draft Creation
When a student first accesses the ERP, a draft profile is automatically created with default values. This allows them to save progress without submitting.

### 2. CGPA Auto-Calculation
The overall CGPA is automatically calculated from all semester SGPAs when the ERP is saved.

### 3. Dynamic Semester Management
Students can add semesters based on their current year. The system suggests the next semester name automatically.

### 4. Verification Lock
Once an ERP is verified, students cannot edit it directly. They must contact admin for changes.

### 5. Points Integration
ERP points are separate from achievement points but both contribute to the student's total points displayed in their profile.

---

## 🔐 Validation Rules

### Required Fields
- Phone number (10 digits)
- Current semester
- Current year
- At least one semester record (for submission)

### Optional Fields
- All other fields are optional
- Students can submit partial ERPs
- Admin can request more information via notes

---

## 🎨 UI Components

### Student UI
- **Stepper**: Visual progress indicator
- **Add/Remove Buttons**: For dynamic items
- **Save Progress**: Auto-save on next/back
- **Loading States**: During submission
- **Success Notification**: After submission

### Admin UI
- **Tabs**: Filter by status
- **Cards**: ERP summary cards
- **Dialog**: Full ERP details
- **Accordions**: Organized sections
- **Tables**: Semester data
- **Action Buttons**: Verify/Reject

---

## 📊 Points System

### Suggested Point Distribution
- **Complete ERP**: 100 points
- **Excellent Academic Record**: +50 points
- **Multiple Projects**: +30 points
- **Internship Experience**: +40 points
- **Placement**: +100 points
- **Certifications**: +20 points

Admin has full control to award custom points based on profile quality.

---

## 🚀 How to Use

### For Students

1. After login, go to Profile page
2. Click "Update My ERP Profile" button
3. Fill out the multi-step form:
   - Add your completed semesters
   - Enter personal details
   - Add projects and internships
4. Review your information
5. Click "Submit ERP" when ready
6. Wait for admin verification
7. Check your profile for updated points

### For Admins

1. Login to admin account
2. Go to Admin Dashboard
3. Click "Manage ERPs"
4. Select "Submitted" tab
5. Click "View Details" on any ERP
6. Review the complete profile
7. Enter points to award (100 recommended)
8. Add any feedback in admin note
9. Click "Verify & Award Points" or "Reject"
10. Student's points will update automatically

---

## 🔧 Technical Implementation

### Backend
- **Model**: `backend/src/models/ERP.js`
- **Controller**: `backend/src/controllers/erp.controller.js`
- **Routes**: `backend/src/routes/erp.routes.js`
- **Middleware**: Uses existing auth middlewares

### Frontend
- **Student Page**: `frontend/skillflux/src/pages/Student/UpdateERP.jsx`
- **Admin Page**: `frontend/skillflux/src/pages/Admin/ManageERPs.jsx`
- **Profile Integration**: Updated `Profile.jsx`
- **Routes**: Added to `App.jsx`

---

## 📝 Sample Data Structure

```json
{
  "currentSemester": "3-1",
  "currentYear": 3,
  "phoneNumber": "9876543210",
  "intermediatePercentage": 95.5,
  "semesters": [
    {
      "semesterName": "1-1",
      "year": 1,
      "semesterNumber": 1,
      "sgpa": 8.5,
      "backlogs": 0,
      "courses": [
        {
          "courseName": "Data Structures",
          "courseCode": "CS201",
          "gpa": 9.0
        }
      ]
    }
  ],
  "projects": [
    {
      "title": "E-commerce Platform",
      "description": "MERN stack application",
      "technologies": ["React", "Node.js", "MongoDB"]
    }
  ],
  "internships": [
    {
      "company": "Tech Corp",
      "role": "Backend Developer",
      "duration": "2 months"
    }
  ]
}
```

---

## 🐛 Troubleshooting

### Issue: ERP not loading
- Check if backend server is running
- Verify JWT token is valid
- Check browser console for errors

### Issue: Cannot submit ERP
- Ensure phone number is 10 digits
- Add at least one semester
- Fill required fields

### Issue: Admin cannot see ERPs
- Check if admin is logged in
- Verify status filter selection
- Ensure students have submitted ERPs

---

## 🎯 Benefits

### For Students
✅ Centralized academic record  
✅ Easy portfolio management  
✅ Get points for complete profiles  
✅ Track progress semester-wise  
✅ Showcase projects and internships  

### For Admins
✅ Complete student information in one place  
✅ Easy verification process  
✅ Award points based on merit  
✅ Track student achievements  
✅ Make informed decisions  

### For Institution
✅ Structured data collection  
✅ Better student tracking  
✅ Performance analytics  
✅ Placement records  
✅ Alumni database foundation  

---

## 🔮 Future Enhancements

- [ ] Certificate upload for each section
- [ ] PDF export of ERP
- [ ] Email notifications for verification
- [ ] ERP comparison between students
- [ ] Auto-fill from previous semesters
- [ ] Skills assessment integration
- [ ] Resume generation from ERP
- [ ] Analytics dashboard for ERPs

---

**ERP System is now fully operational! 🚀**
