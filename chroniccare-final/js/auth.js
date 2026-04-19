// ===== CHRONICCARE AUTH SYSTEM =====
// Uses localStorage for demo persistence (client-side only)

const AUTH = {
  // Demo users — always kept in sync so credentials never break
  DEMO_USERS: [

    // ── ADMIN ──────────────────────────────────────────────────────────────
    {
      id: 'admin001', role: 'admin', status: 'active', avatar: 'AU',
      name: 'Admin User', email: 'admin@chroniccare.com', password: 'Admin@123',
      phone: '+91 99100 00001', joined: '2026-01-01',
      address: 'K.R. Mangalam University, Sohna Road, Gurugram, Haryana 122103',
      bio: 'System administrator for the ChronicCare health portal. Manages user accounts, monitors platform analytics, and ensures smooth operation of the early detection system.',
      activityLog: [
        { date: '2026-04-19', action: 'Reviewed high-risk patient alerts', type: 'alert' },
        { date: '2026-04-18', action: 'Added new doctor account: Dr. Arjun Kapoor', type: 'user' },
        { date: '2026-04-17', action: 'Generated monthly analytics report', type: 'report' },
        { date: '2026-04-15', action: 'Reviewed and approved 3 new patient registrations', type: 'user' },
        { date: '2026-04-12', action: 'System maintenance and data backup completed', type: 'system' },
        { date: '2026-04-10', action: 'Updated WHO BMI thresholds in risk engine', type: 'system' },
        { date: '2026-04-05', action: 'Responded to 2 contact form inquiries', type: 'support' },
      ]
    },

    // ── DOCTOR 1 ───────────────────────────────────────────────────────────
    {
      id: 'doc001', role: 'doctor', status: 'active', avatar: 'PM',
      name: 'Dr. Priya Mehta', email: 'doctor@chroniccare.com', password: 'Doctor@123',
      phone: '+91 98765 43210', joined: '2026-01-15',
      specialization: 'Internal Medicine', regNo: 'MCI-12345',
      qualification: 'MBBS (AIIMS Delhi), MD Internal Medicine (PGI Chandigarh)',
      experience: '12 years', hospital: 'K.R. Mangalam Medical Centre, Gurugram',
      address: 'Flat 4B, Sector 56, Gurugram, Haryana 122011',
      bio: 'Dr. Priya Mehta is a senior Internal Medicine specialist with 12 years of clinical experience. She focuses on preventive care and chronic disease management including diabetes, hypertension, and metabolic disorders.',
      patients: ['pat001','pat002','pat003','pat005'],
      consultationHours: 'Mon–Sat: 9:00 AM – 5:00 PM',
      languages: 'English, Hindi, Punjabi',
      appointments: [
        { date: '2026-04-21', time: '10:00 AM', patientId: 'pat001', patientName: 'Rahul Sharma', type: 'Follow-up', status: 'scheduled' },
        { date: '2026-04-22', time: '11:30 AM', patientId: 'pat002', patientName: 'Sunita Verma', type: 'Urgent Review', status: 'scheduled' },
        { date: '2026-04-23', time: '02:00 PM', patientId: 'pat003', patientName: 'Amit Joshi', type: 'Routine Check', status: 'scheduled' },
        { date: '2026-04-15', time: '10:00 AM', patientId: 'pat001', patientName: 'Rahul Sharma', type: 'Follow-up', status: 'completed' },
        { date: '2026-04-10', time: '03:00 PM', patientId: 'pat002', patientName: 'Sunita Verma', type: 'BP Review', status: 'completed' },
        { date: '2026-04-08', time: '09:30 AM', patientId: 'pat003', patientName: 'Amit Joshi', type: 'New Registration', status: 'completed' },
      ],
      notes: [
        { date: '2026-04-15', patientId: 'pat001', note: 'Patient showing steady improvement. BMI reduced from 27.4 to 26.2 over 6 weeks. Continue current dietary regimen and 30 min daily walking. Next review in 3 weeks.' },
        { date: '2026-04-10', patientId: 'pat002', note: 'BP remains dangerously elevated. Started Amlodipine 5mg OD. Strict low-sodium diet prescribed. Advised daily home BP monitoring morning and evening. Urgent review in 2 weeks.' },
        { date: '2026-04-08', patientId: 'pat003', note: 'New patient. All vitals within normal range. No active concerns. Recommended annual check-ups and preventive lifestyle measures. No medication needed at this time.' },
      ]
    },

    // ── DOCTOR 2 ───────────────────────────────────────────────────────────
    {
      id: 'doc002', role: 'doctor', status: 'active', avatar: 'AK',
      name: 'Dr. Arjun Kapoor', email: 'drkapoor@chroniccare.com', password: 'Doctor@123',
      phone: '+91 87654 32109', joined: '2026-02-01',
      specialization: 'Endocrinology', regNo: 'MCI-67890',
      qualification: 'MBBS (Maulana Azad Medical College), DM Endocrinology (PGIMER)',
      experience: '9 years', hospital: 'K.R. Mangalam Medical Centre, Gurugram',
      address: 'House 12, DLF Phase 2, Gurugram, Haryana 122002',
      bio: 'Dr. Arjun Kapoor specialises in Endocrinology and Diabetes Management. He has treated over 2,000 patients with Type 2 Diabetes and thyroid disorders, with a strong focus on lifestyle-first intervention before medication.',
      patients: ['pat004','pat006'],
      consultationHours: 'Mon–Fri: 10:00 AM – 6:00 PM',
      languages: 'English, Hindi',
      appointments: [
        { date: '2026-04-20', time: '11:00 AM', patientId: 'pat004', patientName: 'Meera Patel', type: 'Glucose Review', status: 'scheduled' },
        { date: '2026-04-12', time: '11:00 AM', patientId: 'pat004', patientName: 'Meera Patel', type: 'Initial Consultation', status: 'completed' },
      ],
      notes: [
        { date: '2026-04-12', patientId: 'pat004', note: 'Prediabetic range glucose (118 mg/dL fasting). Counselled on carbohydrate restriction and 45-min brisk walking 5 days/week. HbA1c test ordered. Review in 4 weeks with lab results.' },
      ]
    },

    // ── PATIENT 1 — Rahul Sharma (Improving — Medium → Low) ────────────────
    {
      id: 'pat001', role: 'patient', status: 'active', avatar: 'RS',
      name: 'Rahul Sharma', email: 'patient@chroniccare.com', password: 'Patient@123',
      age: 42, gender: 'male', phone: '+91 76543 21098', joined: '2026-02-10',
      doctorId: 'doc001',
      address: 'B-204, Suncity Township, Sector 54, Gurugram, Haryana 122003',
      bloodGroup: 'B+', weight: 78, height: 173,
      allergies: 'None known',
      medications: 'None currently',
      conditions: 'Overweight, Prehypertension (under monitoring)',
      emergencyContact: 'Priya Sharma (Wife) — +91 76543 21097',
      records: [
        { date: '2026-01-10', bmi: 29.1, systolic: 142, diastolic: 92, glucose: 118, risk: 'high',   score: 71, notes: 'First visit. High BP and elevated glucose. Lifestyle changes advised. No medication yet.' },
        { date: '2026-01-25', bmi: 28.7, systolic: 140, diastolic: 90, glucose: 114, risk: 'high',   score: 66, notes: 'Slight improvement in BP. Started 20 min walks. Glucose still elevated.' },
        { date: '2026-02-08', bmi: 28.3, systolic: 138, diastolic: 88, glucose: 112, risk: 'medium', score: 61, notes: 'Good progress. Cut sugary drinks. Walk increased to 30 min daily.' },
        { date: '2026-02-22', bmi: 27.9, systolic: 136, diastolic: 88, glucose: 110, risk: 'medium', score: 57, notes: 'Steady trend downward. Encouraged to add strength training 2x/week.' },
        { date: '2026-03-01', bmi: 27.4, systolic: 135, diastolic: 88, glucose: 108, risk: 'medium', score: 52, notes: 'Consistent improvement. Reduced sodium intake. BP trending down.' },
        { date: '2026-03-15', bmi: 26.9, systolic: 130, diastolic: 84, glucose: 102, risk: 'medium', score: 46, notes: 'Notable improvement across all metrics. Keep up the good work!' },
        { date: '2026-04-01', bmi: 26.2, systolic: 125, diastolic: 82, glucose: 98,  risk: 'low',    score: 31, notes: 'Excellent progress! All metrics now in or near normal range. Continue current regimen.' },
        { date: '2026-04-15', bmi: 25.8, systolic: 122, diastolic: 80, glucose: 95,  risk: 'low',    score: 27, notes: 'Further improvement. BMI approaching healthy range. Doctor very pleased with consistency.' },
      ]
    },

    // ── PATIENT 2 — Sunita Verma (High Risk, needs attention) ─────────────
    {
      id: 'pat002', role: 'patient', status: 'active', avatar: 'SV',
      name: 'Sunita Verma', email: 'sunita@example.com', password: 'Patient@123',
      age: 58, gender: 'female', phone: '+91 65432 10987', joined: '2026-02-20',
      doctorId: 'doc001',
      address: 'H.No. 45, Green Park Extension, New Delhi 110016',
      bloodGroup: 'O+', weight: 82, height: 158,
      allergies: 'Penicillin (rash)',
      medications: 'Amlodipine 5mg OD (since Apr 2026), Metformin 500mg BD (since Mar 2026)',
      conditions: 'Type 2 Diabetes, Stage 2 Hypertension, Obesity Class I',
      emergencyContact: 'Rakesh Verma (Husband) — +91 65432 10986',
      records: [
        { date: '2026-02-20', bmi: 32.8, systolic: 158, diastolic: 100, glucose: 162, risk: 'high', score: 88, notes: 'New patient. Severe hypertension and diabetic range glucose. Referred urgently. Started Metformin.' },
        { date: '2026-03-05', bmi: 31.2, systolic: 148, diastolic: 96,  glucose: 142, risk: 'high', score: 74, notes: 'Some improvement on Metformin. BP still very high. Added Amlodipine 5mg.' },
        { date: '2026-03-20', bmi: 31.0, systolic: 146, diastolic: 94,  glucose: 138, risk: 'high', score: 71, notes: 'Marginal improvement. Diet compliance needs work. Referred to dietitian.' },
        { date: '2026-04-05', bmi: 30.8, systolic: 142, diastolic: 92,  glucose: 136, risk: 'high', score: 68, notes: 'Slow but consistent improvement. Medication being tolerated well. Continue monitoring.' },
        { date: '2026-04-19', bmi: 30.5, systolic: 140, diastolic: 90,  glucose: 132, risk: 'high', score: 65, notes: 'Gradual progress. Needs continued close monitoring. Advised strict dietary compliance.' },
      ]
    },

    // ── PATIENT 3 — Amit Joshi (Healthy, Low Risk) ────────────────────────
    {
      id: 'pat003', role: 'patient', status: 'active', avatar: 'AJ',
      name: 'Amit Joshi', email: 'amit@example.com', password: 'Patient@123',
      age: 35, gender: 'male', phone: '+91 54321 09876', joined: '2026-03-01',
      doctorId: 'doc001',
      address: '301, Prestige Towers, Sector 62, Noida, UP 201309',
      bloodGroup: 'A+', weight: 68, height: 172,
      allergies: 'None known',
      medications: 'None',
      conditions: 'No chronic conditions. Preventive monitoring.',
      emergencyContact: 'Neha Joshi (Wife) — +91 54321 09875',
      records: [
        { date: '2026-03-01', bmi: 23.0, systolic: 120, diastolic: 78, glucose: 94, risk: 'low', score: 20, notes: 'Initial registration. All vitals healthy. Preventive care programme started.' },
        { date: '2026-03-18', bmi: 22.9, systolic: 118, diastolic: 77, glucose: 92, risk: 'low', score: 18, notes: 'Stable. No concerns. Continues regular running 5 days/week.' },
        { date: '2026-04-01', bmi: 22.8, systolic: 118, diastolic: 76, glucose: 92, risk: 'low', score: 18, notes: 'Excellent health maintained. Annual bloodwork recommended.' },
        { date: '2026-04-10', bmi: 22.6, systolic: 116, diastolic: 75, glucose: 90, risk: 'low', score: 15, notes: 'Best readings yet. Patient is highly motivated and consistent with exercise and diet.' },
        { date: '2026-04-19', bmi: 22.5, systolic: 115, diastolic: 74, glucose: 89, risk: 'low', score: 13, notes: 'Exceptional health metrics. Role model patient for preventive care.' },
      ]
    },

    // ── PATIENT 4 — Meera Patel (Prediabetes, Medium Risk) ────────────────
    {
      id: 'pat004', role: 'patient', status: 'active', avatar: 'MP',
      name: 'Meera Patel', email: 'meera@example.com', password: 'Patient@123',
      age: 50, gender: 'female', phone: '+91 43210 98765', joined: '2026-03-10',
      doctorId: 'doc002',
      address: '22, Panchsheel Enclave, New Delhi 110017',
      bloodGroup: 'AB+', weight: 74, height: 161,
      allergies: 'Sulfa drugs',
      medications: 'Vitamin D3 60,000 IU (weekly), no antidiabetics yet',
      conditions: 'Prediabetes (Impaired Fasting Glucose), Overweight, Vitamin D deficiency',
      emergencyContact: 'Suresh Patel (Husband) — +91 43210 98764',
      records: [
        { date: '2026-03-10', bmi: 29.2, systolic: 136, diastolic: 88, glucose: 124, risk: 'medium', score: 60, notes: 'Initial visit. Glucose at upper prediabetic range. Lifestyle modification programme initiated.' },
        { date: '2026-03-25', bmi: 28.9, systolic: 134, diastolic: 87, glucose: 122, risk: 'medium', score: 58, notes: 'Minor improvement. Started daily 40 min walks. Reducing rice and bread intake.' },
        { date: '2026-04-05', bmi: 28.7, systolic: 133, diastolic: 86, glucose: 120, risk: 'medium', score: 57, notes: 'Consistent improvement. Vitamin D supplementation started. Sleep quality improving.' },
        { date: '2026-04-12', bmi: 28.5, systolic: 132, diastolic: 86, glucose: 118, risk: 'medium', score: 55, notes: 'Steady progress. HbA1c test ordered. If glucose drops below 100 in 8 weeks, risk of diabetes significantly reduced.' },
        { date: '2026-04-19', bmi: 28.2, systolic: 130, diastolic: 84, glucose: 115, risk: 'medium', score: 51, notes: 'Encouraging trend. Patient very motivated. Next review in 4 weeks with HbA1c results.' },
      ]
    },

    // ── PATIENT 5 — Vikram Singh (New, High Risk) ─────────────────────────
    {
      id: 'pat005', role: 'patient', status: 'active', avatar: 'VS',
      name: 'Vikram Singh', email: 'vikram@example.com', password: 'Patient@123',
      age: 55, gender: 'male', phone: '+91 91234 56789', joined: '2026-04-10',
      doctorId: 'doc001',
      address: 'B-15, Model Town, Rohtak, Haryana 124001',
      bloodGroup: 'B-', weight: 95, height: 170,
      allergies: 'Aspirin (GI upset)',
      medications: 'Atorvastatin 10mg OD (since 2024), Pantoprazole 40mg (as needed)',
      conditions: 'Obesity Class II, Hypercholesterolaemia, Hypertension Stage 2, Family history of heart disease',
      emergencyContact: 'Kavita Singh (Wife) — +91 91234 56788',
      records: [
        { date: '2026-04-10', bmi: 32.9, systolic: 152, diastolic: 98, glucose: 126, risk: 'high', score: 85, notes: 'New patient. Severely elevated BP and borderline diabetic glucose. Smoker (15 cigarettes/day). Urgent lifestyle intervention required. Referred to Dr. Mehta.' },
        { date: '2026-04-19', bmi: 32.5, systolic: 148, diastolic: 96, glucose: 124, risk: 'high', score: 81, notes: 'Marginal improvement. Cut smoking to 8/day. BP still critical. Medication review scheduled.' },
      ]
    },

    // ── PATIENT 6 — Ananya Rao (Young, Low Risk, Fitness-focused) ─────────
    {
      id: 'pat006', role: 'patient', status: 'active', avatar: 'AR',
      name: 'Ananya Rao', email: 'ananya@example.com', password: 'Patient@123',
      age: 28, gender: 'female', phone: '+91 80123 45678', joined: '2026-04-01',
      doctorId: 'doc002',
      address: '501, Indiranagar, Bengaluru, Karnataka 560038',
      bloodGroup: 'O-', weight: 55, height: 163,
      allergies: 'None known',
      medications: 'Iron supplements (as advised)',
      conditions: 'Mild anaemia (under treatment). No chronic conditions.',
      emergencyContact: 'Ravi Rao (Father) — +91 80123 45677',
      records: [
        { date: '2026-04-01', bmi: 20.7, systolic: 108, diastolic: 70, glucose: 85, risk: 'low', score: 10, notes: 'Routine wellness check. All vitals excellent. Iron levels slightly low — supplementation started.' },
        { date: '2026-04-14', bmi: 20.7, systolic: 110, diastolic: 71, glucose: 84, risk: 'low', score: 10, notes: 'Stable. Iron supplement tolerated well. Continues yoga and cardio 4x/week. No concerns.' },
        { date: '2026-04-19', bmi: 20.8, systolic: 109, diastolic: 70, glucose: 83, risk: 'low', score: 9,  notes: 'Excellent health. One of the lowest risk scores on the platform. Continue current lifestyle.' },
      ]
    },

  ],

  // Always ensure demo accounts exist with correct credentials
  init() {
    let users = [];
    try { users = JSON.parse(localStorage.getItem('cc_users') || '[]'); } catch { users = []; }

    // Merge: keep any user-created accounts, but always upsert demo users
    this.DEMO_USERS.forEach(demo => {
      const idx = users.findIndex(u => u.id === demo.id);
      if (idx === -1) {
        // Not present at all — add it
        users.push(demo);
      } else {
        // Already exists — force-restore email & password in case they got corrupted
        users[idx].email    = demo.email;
        users[idx].password = demo.password;
        users[idx].role     = demo.role;
      }
    });

    localStorage.setItem('cc_users', JSON.stringify(users));
  },

  getUsers() { return JSON.parse(localStorage.getItem('cc_users') || '[]'); },
  saveUsers(users) { localStorage.setItem('cc_users', JSON.stringify(users)); },

  login(email, password) {
    const users = this.getUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!user) return { success: false, error: 'Invalid email or password.' };
    const session = { userId: user.id, role: user.role, name: user.name, avatar: user.avatar, loginTime: Date.now() };
    localStorage.setItem('cc_session', JSON.stringify(session));
    return { success: true, user, role: user.role };
  },

  register(data) {
    const users = this.getUsers();
    if (users.find(u => u.email.toLowerCase() === data.email.toLowerCase())) {
      return { success: false, error: 'An account with this email already exists.' };
    }
    const initials = data.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2);
    const newUser = {
      id: 'usr' + Date.now(),
      name: data.name,
      email: data.email,
      password: data.password,
      role: data.role || 'patient',
      avatar: initials,
      joined: new Date().toISOString().split('T')[0],
      status: 'active',
      records: [],
      ...(data.role === 'doctor' ? { specialization: data.specialization || '', regNo: data.regNo || '', patients: [] } : {}),
      ...(data.role === 'patient' ? { age: data.age || '', gender: data.gender || '', doctorId: null } : {}),
    };
    users.push(newUser);
    this.saveUsers(users);
    return { success: true, user: newUser };
  },

  logout() {
    localStorage.removeItem('cc_session');
    window.location.href = 'login.html';
  },

  getSession() {
    try { return JSON.parse(localStorage.getItem('cc_session')); } catch { return null; }
  },

  getCurrentUser() {
    const session = this.getSession();
    if (!session) return null;
    return this.getUsers().find(u => u.id === session.userId) || null;
  },

  requireAuth(allowedRoles) {
    const session = this.getSession();
    if (!session) { window.location.href = 'login.html'; return false; }
    if (allowedRoles && !allowedRoles.includes(session.role)) {
      window.location.href = session.role + '-dashboard.html';
      return false;
    }
    return true;
  },

  getDashboardUrl(role) {
    return { admin: 'admin-dashboard.html', doctor: 'doctor-dashboard.html', patient: 'patient-dashboard.html' }[role] || 'login.html';
  }
};

AUTH.init();
