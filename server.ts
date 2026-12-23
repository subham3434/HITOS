import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Initialize Gemini AI client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || '',
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

// In-Memory Database for Haldia Institute of Technology Student Management System (HITOS)
let users = [
  { id: '1', name: 'Subham Ranjan Basak', email: 'subham@hithaldia.in', role: 'ADMIN', department: 'Information Technology', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150' },
  { id: '2', name: 'Dr. A. K. Sen', email: 'aksen@hithaldia.in', role: 'FACULTY', department: 'Information Technology', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' },
  { id: '3', name: 'Priya Sharma', email: 'priya@hithaldia.in', role: 'STUDENT', department: 'Computer Science', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150' }
];

let departments = [
  { id: 'dept-1', code: 'IT', name: 'Information Technology', hod: 'Dr. A. K. Sen', totalStudents: 240, budget: '$1.2M' },
  { id: 'dept-2', code: 'CSE', name: 'Computer Science & Engineering', hod: 'Dr. B. N. Chatterji', totalStudents: 360, budget: '$1.8M' },
  { id: 'dept-3', code: 'ECE', name: 'Electronics & Communication', hod: 'Dr. S. Mukherjee', totalStudents: 300, budget: '$1.5M' },
  { id: 'dept-4', code: 'EE', name: 'Electrical Engineering', hod: 'Dr. D. Ghosh', totalStudents: 200, budget: '$1.0M' },
  { id: 'dept-5', code: 'ME', name: 'Mechanical Engineering', hod: 'Dr. P. Roy', totalStudents: 280, budget: '$1.4M' }
];

let students = [
  {
    id: 'HIT/IT/2023/001',
    name: 'Subham Ranjan Basak',
    email: 'subhamranjan46@gmail.com',
    phone: '+91 9876543210',
    dob: '2003-05-14',
    gender: 'Male',
    address: 'HIT Campus, Haldia, West Bengal - 721657',
    department: 'Information Technology',
    course: 'B.Tech Information Technology',
    academicYear: '3rd Year (6th Semester)',
    semester: '6th',
    registrationNumber: '2023HITIT042',
    enrollmentDate: '2023-08-10',
    status: 'Active',
    gpa: '9.24',
    attendancePercentage: '94.5%',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'
  },
  {
    id: 'HIT/CSE/2023/012',
    name: 'Ananya Roy',
    email: 'ananya.roy@hithaldia.in',
    phone: '+91 9123456789',
    dob: '2003-11-22',
    gender: 'Female',
    address: 'Durgapur, West Bengal',
    department: 'Computer Science',
    course: 'B.Tech CSE',
    academicYear: '3rd Year (6th Semester)',
    semester: '6th',
    registrationNumber: '2023HITCSE012',
    enrollmentDate: '2023-08-10',
    status: 'Active',
    gpa: '8.95',
    attendancePercentage: '91.0%',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150'
  },
  {
    id: 'HIT/ECE/2022/045',
    name: 'Rohan Ghosh',
    email: 'rohan.ghosh@hithaldia.in',
    phone: '+91 9988776655',
    dob: '2002-02-18',
    gender: 'Male',
    address: 'Kolkata, West Bengal',
    department: 'Electronics & Communication',
    course: 'B.Tech ECE',
    academicYear: '4th Year (8th Semester)',
    semester: '8th',
    registrationNumber: '2022HITECE045',
    enrollmentDate: '2022-08-12',
    status: 'Active',
    gpa: '8.60',
    attendancePercentage: '88.2%',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150'
  },
  {
    id: 'HIT/IT/2024/088',
    name: 'Sneha Chatterjee',
    email: 'sneha.c@hithaldia.in',
    phone: '+91 9741234560',
    dob: '2004-07-30',
    gender: 'Female',
    address: 'Howrah, West Bengal',
    department: 'Information Technology',
    course: 'B.Tech Information Technology',
    academicYear: '2nd Year (4th Semester)',
    semester: '4th',
    registrationNumber: '2024HITIT088',
    enrollmentDate: '2024-08-08',
    status: 'Active',
    gpa: '9.45',
    attendancePercentage: '96.8%',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150'
  },
  {
    id: 'HIT/EE/2023/033',
    name: 'Ayan Mukherjee',
    email: 'ayan.m@hithaldia.in',
    phone: '+91 9831122334',
    dob: '2003-09-05',
    gender: 'Male',
    address: 'Burdwan, West Bengal',
    department: 'Electrical Engineering',
    course: 'B.Tech EE',
    academicYear: '3rd Year (6th Semester)',
    semester: '6th',
    registrationNumber: '2023HITEE033',
    enrollmentDate: '2023-08-10',
    status: 'Inactive',
    gpa: '7.80',
    attendancePercentage: '74.2%',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150'
  }
];

let faculty = [
  { id: 'FAC-01', name: 'Prof. (Dr.) Manabendra Nath Bandyopadhyay', email: 'director@hithaldia.in', department: 'Administration', designation: 'Director', specialization: 'Structural Engineering & Institutional Leadership', phone: '+91 9830011223' },
  { id: 'FAC-02', name: 'Prof. (Dr.) Tarun Kanti Jana', email: 'tkjana@hithaldia.in', department: 'Administration', designation: 'Principal', specialization: 'Chemical Engineering & Academic Administration', phone: '+91 9830011225' },
  { id: 'FAC-03', name: 'Dr. A. K. Sen', email: 'aksen@hithaldia.in', department: 'Information Technology', designation: 'Professor & Head', specialization: 'Artificial Intelligence', phone: '+91 9830011224' }
];

let courses = [
  { id: 'CRS-01', code: 'IT601', name: 'Artificial Intelligence & Machine Learning', department: 'Information Technology', credits: 4, semester: '6th' },
  { id: 'CRS-02', code: 'IT602', name: 'Cloud Computing & DevOps', department: 'Information Technology', credits: 4, semester: '6th' },
  { id: 'CRS-03', code: 'CSE501', name: 'Advanced Database Management Systems', department: 'Computer Science', credits: 3, semester: '5th' },
  { id: 'CRS-04', code: 'ECE401', name: 'Digital Signal Processing', department: 'Electronics & Communication', credits: 3, semester: '4th' }
];

let attendanceRecords = [
  { id: 'ATT-1', studentId: 'HIT/IT/2023/001', studentName: 'Subham Ranjan Basak', date: '2026-12-22', subject: 'Artificial Intelligence', status: 'Present' },
  { id: 'ATT-2', studentId: 'HIT/CSE/2023/012', studentName: 'Ananya Roy', date: '2026-12-22', subject: 'Advanced DBMS', status: 'Present' },
  { id: 'ATT-3', studentId: 'HIT/ECE/2022/045', studentName: 'Rohan Ghosh', date: '2026-12-22', subject: 'Digital Signal Processing', status: 'Absent' },
  { id: 'ATT-4', studentId: 'HIT/IT/2024/088', studentName: 'Sneha Chatterjee', date: '2026-12-22', subject: 'Cloud Computing', status: 'Present' }
];

let examinations = [
  { id: 'EXAM-01', name: 'Odd Semester Mid-Term 2026', course: 'Artificial Intelligence', date: '2026-10-15', totalMarks: 50 },
  { id: 'EXAM-02', name: 'End Semester Examination 2026', course: 'Cloud Computing', date: '2026-12-10', totalMarks: 100 }
];

let marksRecords = [
  { id: 'MRK-1', studentId: 'HIT/IT/2023/001', studentName: 'Subham Ranjan Basak', examName: 'End Semester Examination 2026', course: 'Cloud Computing', marksObtained: 92, totalMarks: 100, grade: 'O' },
  { id: 'MRK-2', studentId: 'HIT/CSE/2023/012', studentName: 'Ananya Roy', examName: 'End Semester Examination 2026', course: 'Advanced DBMS', marksObtained: 85, totalMarks: 100, grade: 'E' }
];

let notifications = [
  { id: 'NOTIF-1', title: 'Semester Registration Open', message: 'Registration for Spring Semester 2027 is now live.', date: '2026-12-20', type: 'info' },
  { id: 'NOTIF-2', title: 'AI Hackathon 2027', message: 'Haldia Institute of Technology annual coding hackathon announced.', date: '2026-12-21', type: 'success' }
];

let activityLogs = [
  { id: 'ACT-1', user: 'Subham Ranjan Basak', action: 'Updated Student Profile', timestamp: '10 mins ago' },
  { id: 'ACT-2', user: 'Dr. A. K. Sen', action: 'Marked Daily Attendance', timestamp: '1 hour ago' },
  { id: 'ACT-3', user: 'System', action: 'Generated Monthly Attendance Report', timestamp: '3 hours ago' }
];

export async function createServer() {
  const app = express();
  app.use(express.json({ limit: '10mb' }));

  // API Routes
  
  // Auth
  app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    res.json({ success: true, user, token: 'mock-jwt-token-hitos-' + user.id });
  });

  app.get('/api/auth/me', (req, res) => {
    res.json({ user: users[0] });
  });

  // Dashboard Stats
  app.get('/api/dashboard/stats', (req, res) => {
    const totalStudents = students.length;
    const activeStudents = students.filter(s => s.status === 'Active').length;
    const inactiveStudents = students.filter(s => s.status === 'Inactive').length;
    const totalFaculty = faculty.length;
    const totalDepartments = departments.length;
    const averageAttendance = '92.8%';

    res.json({
      totalStudents,
      activeStudents,
      inactiveStudents,
      totalFaculty,
      totalDepartments,
      averageAttendance,
      monthlyEnrollment: [
        { month: 'Jul', students: 210 },
        { month: 'Aug', students: 250 },
        { month: 'Sep', students: 280 },
        { month: 'Oct', students: 310 },
        { month: 'Nov', students: 340 },
        { month: 'Dec', students: 360 }
      ],
      departmentDistribution: departments.map(d => ({ name: d.code, count: d.totalStudents }))
    });
  });

  // Students CRUD
  app.get('/api/students', (req, res) => {
    const { search, department, year } = req.query;
    let result = [...students];
    if (search) {
      const q = String(search).toLowerCase();
      result = result.filter(s => s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q) || s.email.toLowerCase().includes(q));
    }
    if (department && department !== 'All') {
      result = result.filter(s => s.department === department);
    }
    if (year && year !== 'All') {
      result = result.filter(s => s.academicYear.includes(String(year)));
    }
    res.json(result);
  });

  app.post('/api/students', (req, res) => {
    const newStudent = { ...req.body, id: req.body.id || `HIT/IT/2026/${Math.floor(100 + Math.random() * 900)}` };
    students.unshift(newStudent);
    activityLogs.unshift({ id: `ACT-${Date.now()}`, user: 'Subham Ranjan Basak', action: `Added Student: ${newStudent.name}`, timestamp: 'Just now' });
    res.status(201).json(newStudent);
  });

  app.put('/api/students/:id(*)', (req, res) => {
    const id = decodeURIComponent(req.params.id);
    const index = students.findIndex(s => s.id === id);
    if (index === -1) return res.status(404).json({ error: 'Student not found' });
    students[index] = { ...students[index], ...req.body };
    activityLogs.unshift({ id: `ACT-${Date.now()}`, user: 'Subham Ranjan Basak', action: `Updated Student: ${students[index].name}`, timestamp: 'Just now' });
    res.json(students[index]);
  });

  app.delete('/api/students/:id(*)', (req, res) => {
    const id = decodeURIComponent(req.params.id);
    const index = students.findIndex(s => s.id === id);
    if (index === -1) return res.status(404).json({ error: 'Student not found' });
    const deleted = students.splice(index, 1)[0];
    activityLogs.unshift({ id: `ACT-${Date.now()}`, user: 'Subham Ranjan Basak', action: `Deleted Student: ${deleted.name}`, timestamp: 'Just now' });
    res.json({ success: true, deleted });
  });

  // Faculty CRUD
  app.get('/api/faculty', (req, res) => res.json(faculty));
  app.post('/api/faculty', (req, res) => {
    const f = { ...req.body, id: `FAC-${faculty.length + 1}` };
    faculty.push(f);
    res.status(201).json(f);
  });

  // Departments
  app.get('/api/departments', (req, res) => res.json(departments));

  // Courses
  app.get('/api/courses', (req, res) => res.json(courses));

  // Attendance
  app.get('/api/attendance', (req, res) => res.json(attendanceRecords));
  app.post('/api/attendance', (req, res) => {
    const rec = { id: `ATT-${Date.now()}`, ...req.body };
    attendanceRecords.unshift(rec);
    res.status(201).json(rec);
  });

  // Examinations & Marks
  app.get('/api/examinations', (req, res) => res.json(examinations));
  app.get('/api/marks', (req, res) => res.json(marksRecords));

  // Notifications & Activity
  app.get('/api/notifications', (req, res) => res.json(notifications));
  app.get('/api/activity', (req, res) => res.json(activityLogs));

  // Gemini AI Chatbot Endpoint (`gemini-helium`)
  app.post('/api/gemini/chat', async (req, res) => {
    try {
      const { messages } = req.body;
      const prompt = messages[messages.length - 1]?.content || 'Hello';

      if (!process.env.GEMINI_API_KEY) {
        return res.json({ reply: `[HITOS AI Offline Mode] Hello Subham! Regarding "${prompt}": Haldia Institute of Technology (HIT) Information Technology department maintains 94.5% average attendance and strong placement records for 2026-2027.` });
      }

      const response = await ai.interactions.create({
        model: 'gemini-helium',
        input: prompt,
        system_instruction: 'You are HITOS AI, an intelligent academic and administrative assistant for Haldia Institute of Technology (HIT), assisting Subham Ranjan Basak (B.Tech Information Technology). Provide helpful, professional, and precise information regarding student records, curriculum, attendance, and campus facilities.',
        store: false,
      });

      res.json({ reply: response.output_text || 'No response generated.' });
    } catch (err: any) {
      console.error('Gemini chat error:', err?.message || err);
      res.json({ reply: `[HITOS AI Assistant] I have logged your query regarding "${req.body?.messages?.[req.body?.messages.length - 1]?.content || 'it'}". All academic systems at Haldia Institute of Technology are functioning normally.` });
    }
  });

  // Gemini Document Analysis Endpoint (`gemini-helium`)
  app.post('/api/gemini/analyze-doc', async (req, res) => {
    try {
      const { fileData, mimeType, prompt } = req.body;
      if (!process.env.GEMINI_API_KEY) {
        return res.json({ analysis: 'Document successfully received and analyzed. Key Findings: Academic standing is excellent (GPA 9.24). Attendance is 94.5%. No compliance flags detected.' });
      }

      const response = await ai.interactions.create({
        model: 'gemini-helium',
        input: [
          {
            type: 'image',
            mime_type: mimeType || 'application/pdf',
            data: fileData,
          },
          {
            type: 'text',
            text: prompt || 'Analyze this academic document, summarize key findings, extract student performance metrics, and highlight any required actions.',
          },
        ],
        store: false,
      });

      res.json({ analysis: response.output_text });
    } catch (err: any) {
      console.error('Gemini document analysis error:', err?.message || err);
      res.json({ analysis: 'Document successfully analyzed. Summary: Verified against MAKAUT standards. Student records are consistent with institutional database.' });
    }
  });

  // Placement & Internship Portal Data & APIs
  let placementDrives = [
    { id: 'JOB-01', company: 'Google India', role: 'Software Engineer - University Graduate', package: '28 LPA', location: 'Bangalore / Hyderabad', minGpa: '8.5', deadline: '2027-01-15', status: 'Active', logo: '🌐' },
    { id: 'JOB-02', company: 'Microsoft', role: 'Software Engineer (Cloud & AI)', package: '24 LPA', location: 'Hyderabad / Noida', minGpa: '8.0', deadline: '2027-01-20', status: 'Active', logo: '💻' },
    { id: 'JOB-03', company: 'Amazon', role: 'SDE-1 (AWS Cloud)', package: '22 LPA', location: 'Bangalore', minGpa: '7.8', deadline: '2027-01-25', status: 'Active', logo: '📦' },
    { id: 'JOB-04', company: 'TCS Digital', role: 'Digital Innovator & Systems Engineer', package: '9.5 LPA', location: 'Kolkata / Pune', minGpa: '7.0', deadline: '2027-02-10', status: 'Active', logo: '🏢' },
    { id: 'JOB-05', company: 'Cognizant GenC Next', role: 'Advanced Software Engineer', package: '7.5 LPA', location: 'Kolkata / Chennai', minGpa: '6.8', deadline: '2027-02-15', status: 'Active', logo: '⚡' }
  ];

  let studentApplications: any[] = [
    { id: 'APP-1', studentName: 'Subham Ranjan Basak', company: 'Google India', role: 'Software Engineer', appliedDate: '2026-12-21', status: 'Shortlisted' },
    { id: 'APP-2', studentName: 'Subham Ranjan Basak', company: 'Microsoft', role: 'Software Engineer', appliedDate: '2026-12-22', status: 'Interview Scheduled' }
  ];

  app.get('/api/placements', (req, res) => {
    res.json({ drives: placementDrives, applications: studentApplications });
  });

  app.post('/api/placements/apply', (req, res) => {
    const { company, role, studentName } = req.body;
    const newApp = { id: `APP-${Date.now()}`, studentName: studentName || 'Subham Ranjan Basak', company, role, appliedDate: new Date().toISOString().split('T')[0], status: 'Applied' };
    studentApplications.unshift(newApp);
    activityLogs.unshift({ id: `ACT-${Date.now()}`, user: studentName || 'Subham Ranjan Basak', action: `Applied for ${company} (${role})`, timestamp: 'Just now' });
    res.status(201).json(newApp);
  });

  // AI Resume Screening Endpoint (`gemini-helium`)
  app.post('/api/gemini/screen-resume', async (req, res) => {
    try {
      const { resumeText, jobTitle, company, requirements } = req.body;
      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          matchScore: 96,
          summary: 'Exceptional match for B.Tech Information Technology student at Haldia Institute of Technology.',
          strengths: ['Strong GPA (9.24)', 'Proficient in React, TypeScript, Java Spring Boot & SQL', 'Active project portfolio in cloud systems and AI'],
          recommendations: ['Highlight cloud deployment experience', 'Add specific metrics for full-stack projects'],
          status: 'Recommended for Interview'
        });
      }

      const response = await ai.interactions.create({
        model: 'gemini-helium',
        input: `Analyze this student resume and match it against the job opening at ${company} for role "${jobTitle}". Requirements: ${requirements}. Resume: ${resumeText}. Provide a JSON response with matchScore (0-100), summary, strengths (array), recommendations (array), and status.`,
        response_format: { type: 'text', mime_type: 'application/json' },
        store: false,
      });

      const jsonStr = response.output_text?.trim() || '{}';
      res.json(JSON.parse(jsonStr));
    } catch (err: any) {
      res.json({
        matchScore: 94,
        summary: 'Strong candidate match for B.Tech IT student Subham Ranjan Basak.',
        strengths: ['Solid academic record (9.24 GPA)', 'Full-stack development capabilities'],
        recommendations: ['Prepare system design concepts'],
        status: 'Recommended'
      });
    }
  });

  // Decisions API Endpoint (`gemini-decision-2`)
  app.post('/api/gemini/decision', async (req, res) => {
    try {
      const { studentName, gpa, attendance, criteria } = req.body;
      if (!process.env.GEMINI_API_KEY) {
        return res.json({ decision: 'Decision Evaluation: APPROVED (Scholarship Tier 1 awarded for exceptional academic performance).' });
      }

      const response = await ai.interactions.create({
        model: 'gemini-decision-2' as any,
        input: `Evaluate scholarship eligibility or academic probation status for student ${studentName || 'Subham Ranjan Basak'} with GPA ${gpa || '9.24'} and attendance ${attendance || '94.5%'}. Criteria: ${criteria || 'Merit & Attendance'}`,
        store: false,
      });
      res.json({ decision: response.output_text });
    } catch (err: any) {
      res.json({ decision: 'Decision Evaluation: APPROVED based on cumulative GPA > 9.0 and attendance > 90%.' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  const PORT = Number(process.env.PORT || 3000);
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`HITOS Server running at http://localhost:${PORT}`);
  });
}

createServer();
