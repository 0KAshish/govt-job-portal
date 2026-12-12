/* ==========================================================================
   SarkariUpdate — Categories & Sample Posts Dataset
   - window.CATEGORIES defines the horizontal navbar items and maps each label
     to the matching `type` value in window.POSTS_DATA.
   - Each post supports common fields (slug, title, organization, state, type,
     publishedDate, summary) plus category-specific fields matching admin.js.
   - All URLs use https://example.gov.in/... placeholders for demonstration.
   ========================================================================== */

window.CATEGORIES = [
  { id: "Jobs", label: "Jobs", type: "Job" },
  { id: "Results", label: "Results", type: "Result" },
  { id: "Admit Card", label: "Admit Card", type: "Admit Card" },
  { id: "Answer Key", label: "Answer Key", type: "Answer Key" },
  { id: "Syllabus", label: "Syllabus", type: "Syllabus" }
];

window.POSTS_DATA = [
  /* ===================== JOBS ===================== */
  {
    slug: "ssc-cgl-2026-tier-1-recruitment",
    title: "SSC Combined Graduate Level (CGL) Examination 2026",
    organization: "SSC",
    state: null,
    type: "Job",
    publishedDate: "2026-12-01",
    summary: "Staff Selection Commission invites online applications for 17,727 Group B and Group C posts across central ministries.",
    officialNotificationURL: "https://example.gov.in/ssc/notifications/cgl-2026.pdf",
    applyOnlineURL: "https://example.gov.in/ssc/apply/cgl-2026",
    importantDates: {
      applicationBegin: "2026-11-30",
      lastDate: "2026-12-28",
      feePaymentLastDate: "2026-12-29",
      examDate: "Feb–Mar 2027"
    },
    applicationFee: {
      genObc: "Rs. 100",
      scSt: "Rs. 0 (Exempted)"
    },
    ageLimit: {
      asOn: "2027-01-01",
      minAge: "18 Years",
      maxAge: "27–32 Years (Post-wise)"
    },
    vacancies: [
      { postName: "Assistant Section Officer (CSS / MEA / Railway)", totalPosts: "2,480", eligibility: "Bachelor's Degree in any discipline." },
      { postName: "Income Tax Inspector / CGST Inspector", totalPosts: "4,620", eligibility: "Bachelor's Degree from a recognized university." },
      { postName: "Junior Statistical Officer (JSO)", totalPosts: "410", eligibility: "Bachelor's Degree with 60% in 12th Maths or Statistics." },
      { postName: "Tax Assistant / Auditor / Accountant", totalPosts: "10,217", eligibility: "Bachelor's Degree with computer proficiency." }
    ]
  },
  {
    slug: "rrb-ntpc-graduate-level-2026-recruitment",
    title: "RRB NTPC Graduate & Undergraduate Recruitment 2026",
    organization: "RRB",
    state: null,
    type: "Job",
    publishedDate: "2026-11-30",
    summary: "Railway Recruitment Boards announce 11,558 NTPC vacancies for Station Master, Goods Train Manager, and Commercial Clerk.",
    officialNotificationURL: "https://example.gov.in/railways/notifications/rrb-ntpc-2026.pdf",
    applyOnlineURL: "https://example.gov.in/railways/apply/rrb-ntpc-2026",
    importantDates: {
      applicationBegin: "2026-11-29",
      lastDate: "2026-12-26",
      feePaymentLastDate: "2026-12-28",
      examDate: "March 2027 (CBT-1)"
    },
    applicationFee: {
      genObc: "Rs. 500 (Rs. 400 refunded after CBT-1)",
      scSt: "Rs. 250 (Full refund after CBT-1)"
    },
    ageLimit: {
      asOn: "2027-01-01",
      minAge: "18 Years",
      maxAge: "30 Years (UG) / 33 Years (Graduate)"
    },
    vacancies: [
      { postName: "Station Master", totalPosts: "1,490", eligibility: "Graduate from a recognized university." },
      { postName: "Goods Train Manager", totalPosts: "3,144", eligibility: "Graduate from a recognized university." },
      { postName: "Senior Commercial cum Ticket Clerk", totalPosts: "2,980", eligibility: "Graduate from a recognized university." },
      { postName: "Commercial cum Ticket Clerk", totalPosts: "3,944", eligibility: "10+2 (12th Pass) with 50% marks." }
    ]
  },
  {
    slug: "sbi-clerk-junior-associates-2026-recruitment",
    title: "SBI Junior Associates (Clerk) Recruitment 2026",
    organization: "SBI",
    state: null,
    type: "Job",
    publishedDate: "2026-11-26",
    summary: "State Bank of India announces circle-wise recruitment of 8,773 Junior Associates across India.",
    officialNotificationURL: "https://example.gov.in/sbi/notifications/clerk-2026.pdf",
    applyOnlineURL: "https://example.gov.in/sbi/apply/clerk-2026",
    importantDates: {
      applicationBegin: "2026-11-25",
      lastDate: "2026-12-20",
      feePaymentLastDate: "2026-12-20",
      examDate: "Feb 2027 (Prelims)"
    },
    applicationFee: {
      genObc: "Rs. 750",
      scSt: "Rs. 0 (Exempted)"
    },
    ageLimit: {
      asOn: "2026-10-01",
      minAge: "20 Years",
      maxAge: "28 Years"
    },
    vacancies: [
      { postName: "Junior Associate (Customer Support & Sales)", totalPosts: "8,773", eligibility: "Graduation in any discipline + local language proficiency." }
    ]
  },
  {
    slug: "upsc-nda-na-i-2027-notification",
    title: "UPSC NDA & NA Examination (I) 2027 Recruitment",
    organization: "UPSC",
    state: null,
    type: "Job",
    publishedDate: "2026-11-25",
    summary: "Admission to the Army, Navy, and Air Force wings of the National Defence Academy and Indian Naval Academy Course.",
    officialNotificationURL: "https://example.gov.in/upsc/notifications/nda-1-2027.pdf",
    applyOnlineURL: "https://example.gov.in/upsc/apply/nda-1-2027",
    importantDates: {
      applicationBegin: "2026-11-25",
      lastDate: "2026-12-24",
      feePaymentLastDate: "2026-12-24",
      examDate: "2027-04-18"
    },
    applicationFee: {
      genObc: "Rs. 100",
      scSt: "Rs. 0 (Exempted)"
    },
    ageLimit: {
      asOn: "2027-07-01",
      minAge: "16.5 Years",
      maxAge: "19.5 Years"
    },
    vacancies: [
      { postName: "NDA Army Wing", totalPosts: "208", eligibility: "12th Class pass of the 10+2 pattern." },
      { postName: "NDA Navy & Air Force Wings", totalPosts: "162", eligibility: "12th Class pass with Physics, Chemistry, and Mathematics." },
      { postName: "Naval Academy (10+2 Cadet Entry)", totalPosts: "36", eligibility: "12th Class pass with Physics, Chemistry, and Mathematics." }
    ]
  },
  {
    slug: "kvs-pgt-tgt-prt-teacher-recruitment-2026",
    title: "KVS Teaching (PGT / TGT / PRT) Recruitment 2026",
    organization: "KVS",
    state: null,
    type: "Job",
    publishedDate: "2026-11-23",
    summary: "Kendriya Vidyalaya Sangathan invites online applications for Primary, Trained Graduate, and Post Graduate Teachers.",
    officialNotificationURL: "https://example.gov.in/kvs/notifications/teaching-2026.pdf",
    applyOnlineURL: "https://example.gov.in/kvs/apply/teaching-2026",
    importantDates: {
      applicationBegin: "2026-11-23",
      lastDate: "2026-12-22",
      feePaymentLastDate: "2026-12-22",
      examDate: "March 2027"
    },
    applicationFee: {
      genObc: "Rs. 1,500",
      scSt: "Rs. 0 (Exempted)"
    },
    ageLimit: {
      asOn: "2026-12-22",
      minAge: "18 Years",
      maxAge: "30–40 Years (Post-wise)"
    },
    vacancies: [
      { postName: "Primary Teacher (PRT)", totalPosts: "3,120", eligibility: "10+2 with 50% + D.El.Ed + CTET Paper I." },
      { postName: "Trained Graduate Teacher (TGT)", totalPosts: "2,180", eligibility: "Bachelor's Degree + B.Ed + CTET Paper II." },
      { postName: "Post Graduate Teacher (PGT)", totalPosts: "1,114", eligibility: "Master's Degree with 50% + B.Ed." }
    ]
  },
  {
    slug: "drdo-ceptam-11-sta-b-recruitment-2026",
    title: "DRDO CEPTAM-11 Technical Assistant & Technician 2026",
    organization: "DRDO",
    state: null,
    type: "Job",
    publishedDate: "2026-11-21",
    summary: "Defence Research & Development Organisation seeks Senior Technical Assistant-B and Technician-A across laboratories.",
    officialNotificationURL: "https://example.gov.in/drdo/notifications/ceptam-11.pdf",
    applyOnlineURL: "https://example.gov.in/drdo/apply/ceptam-11",
    importantDates: {
      applicationBegin: "2026-11-21",
      lastDate: "2026-12-19",
      feePaymentLastDate: "2026-12-19",
      examDate: "Feb 2027"
    },
    applicationFee: {
      genObc: "Rs. 100",
      scSt: "Rs. 0 (Exempted)"
    },
    ageLimit: {
      asOn: "2026-12-19",
      minAge: "18 Years",
      maxAge: "28 Years"
    },
    vacancies: [
      { postName: "Senior Technical Assistant-B (STA-B)", totalPosts: "1,075", eligibility: "B.Sc or 3-year Engineering Diploma." },
      { postName: "Technician-A (Tech-A)", totalPosts: "826", eligibility: "10th Pass + ITI certificate." }
    ]
  },
  {
    slug: "mppsc-state-service-2027-notification",
    title: "MPPSC State Service & Forest Service Exam 2027",
    organization: "MPPSC",
    state: "Madhya Pradesh",
    type: "Job",
    publishedDate: "2026-11-15",
    summary: "Madhya Pradesh Public Service Commission announces State Administrative, Police, and Forest Range Officer posts.",
    officialNotificationURL: "https://example.gov.in/mppsc/notifications/sse-2027.pdf",
    applyOnlineURL: "https://example.gov.in/mppsc/apply/sse-2027",
    importantDates: {
      applicationBegin: "2026-11-18",
      lastDate: "2026-12-18",
      feePaymentLastDate: "2026-12-18",
      examDate: "2027-02-16"
    },
    applicationFee: {
      genObc: "Rs. 500",
      scSt: "Rs. 250 (MP Domicile)"
    },
    ageLimit: {
      asOn: "2027-01-01",
      minAge: "21 Years",
      maxAge: "33–40 Years"
    },
    vacancies: [
      { postName: "State Service (Deputy Collector / DSP)", totalPosts: "198", eligibility: "Bachelor's Degree in any stream." },
      { postName: "State Forest Service (ACF / Ranger)", totalPosts: "58", eligibility: "Bachelor's Degree in Science / Engineering." }
    ]
  },
  {
    slug: "uppcl-junior-engineer-electrical-2026-jobs",
    title: "UPPCL Junior Engineer (Electrical) Recruitment 2026",
    organization: "UPPCL",
    state: "Uttar Pradesh",
    type: "Job",
    publishedDate: "2026-10-27",
    summary: "Uttar Pradesh Power Corporation Limited invites Diploma engineers for 286 Junior Engineer (Trainee) posts.",
    officialNotificationURL: "https://example.gov.in/uppcl/notifications/je-2026.pdf",
    applyOnlineURL: "https://example.gov.in/uppcl/apply/je-2026",
    importantDates: {
      applicationBegin: "2026-10-28",
      lastDate: "2026-12-10",
      feePaymentLastDate: "2026-12-10",
      examDate: "Jan 2027"
    },
    applicationFee: {
      genObc: "Rs. 1,180",
      scSt: "Rs. 826 (UP Domicile)"
    },
    ageLimit: {
      asOn: "2026-01-01",
      minAge: "18 Years",
      maxAge: "40 Years"
    },
    vacancies: [
      { postName: "Junior Engineer (Trainee) Electrical", totalPosts: "212", eligibility: "3-year Diploma in Electrical Engineering." },
      { postName: "Junior Engineer (Trainee) Electronics", totalPosts: "74", eligibility: "3-year Diploma in Electronics Engineering." }
    ]
  },

  /* ===================== RESULTS ===================== */
  {
    slug: "upsc-cse-2026-final-result-merit-list",
    title: "UPSC Civil Services (IAS / IPS / IFS) Final Result 2026",
    organization: "UPSC",
    state: null,
    type: "Result",
    publishedDate: "2026-11-30",
    summary: "Union Public Service Commission published the final merit list of 1,056 candidates recommended for IAS, IPS, and IFS.",
    resultDate: "2026-11-30",
    examName: "UPSC Civil Services Examination (CSE) 2026",
    resultPdfURL: "https://example.gov.in/upsc/results/cse-2026-final.pdf"
  },
  {
    slug: "ssc-gd-constable-2026-result-cutoff",
    title: "SSC Constable (GD) CAPF & Assam Rifles Result 2026",
    organization: "SSC",
    state: null,
    type: "Result",
    publishedDate: "2026-11-24",
    summary: "SSC declared the PET/PST shortlist and state-wise cut-off marks for 39,481 Constable (GD) vacancies.",
    resultDate: "2026-11-23",
    examName: "SSC Constable (GD) CBT Examination 2026",
    resultPdfURL: "https://example.gov.in/ssc/results/gd-constable-2026.pdf"
  },
  {
    slug: "up-police-constable-2026-final-result",
    title: "UPPRPB Police Constable Final Merit Result 2026",
    organization: "UPPRPB",
    state: "Uttar Pradesh",
    type: "Result",
    publishedDate: "2026-11-19",
    summary: "UP Police Recruitment and Promotion Board released the final selection list for 60,244 Civil Police Constables.",
    resultDate: "2026-11-18",
    examName: "UP Police Constable Civil Police Exam 2026",
    resultPdfURL: "https://example.gov.in/upprpb/results/constable-2026.pdf"
  },
  {
    slug: "ibps-clerk-xvi-prelims-result-2026",
    title: "IBPS Clerk (CSA-XVI) Prelims Result & Score Card 2026",
    organization: "IBPS",
    state: null,
    type: "Result",
    publishedDate: "2026-11-16",
    summary: "IBPS declared the Prelims qualifying status and scorecard for Customer Service Associate across 11 public sector banks.",
    resultDate: "2026-11-15",
    examName: "IBPS CRP Clerks-XVI Preliminary Exam 2026",
    resultPdfURL: "https://example.gov.in/ibps/results/clerk-prelims-2026.pdf"
  },
  {
    slug: "mpsc-rajyaseva-2026-prelims-result",
    title: "MPSC Maharashtra State Service Prelims Result 2026",
    organization: "MPSC",
    state: "Maharashtra",
    type: "Result",
    publishedDate: "2026-11-10",
    summary: "MPSC published roll numbers and cut-off scores of candidates qualified for State Service Mains 2026.",
    resultDate: "2026-11-09",
    examName: "Maharashtra Rajyaseva Preliminary Exam 2026",
    resultPdfURL: "https://example.gov.in/mpsc/results/rajyaseva-prelims-2026.pdf"
  },
  {
    slug: "ssc-mts-havaldar-2026-final-result",
    title: "SSC MTS & Havaldar Final Result 2026",
    organization: "SSC",
    state: null,
    type: "Result",
    publishedDate: "2026-11-05",
    summary: "Final state-wise allocation and cut-off list released for 9,583 SSC MTS and CBIC/CBN Havaldar posts.",
    resultDate: "2026-11-04",
    examName: "SSC Multi Tasking Staff (Non-Technical) & Havaldar 2026",
    resultPdfURL: "https://example.gov.in/ssc/results/mts-havaldar-2026.pdf"
  },
  {
    slug: "rrb-junior-engineer-je-2026-cbt-2-result",
    title: "RRB Junior Engineer (JE) CBT-2 Result & DV Shortlist",
    organization: "RRB",
    state: null,
    type: "Result",
    publishedDate: "2026-10-30",
    summary: "Zone-wise shortlist of candidates called for Document Verification for 7,951 RRB Junior Engineer posts.",
    resultDate: "2026-10-29",
    examName: "RRB Junior Engineer CEN 03/2025 CBT-2",
    resultPdfURL: "https://example.gov.in/railways/results/je-cbt2-2026.pdf"
  },

  /* ===================== ADMIT CARDS ===================== */
  {
    slug: "ibps-po-xvi-mains-admit-card-2026",
    title: "IBPS Probationary Officer (PO XVI) Mains Admit Card 2026",
    organization: "IBPS",
    state: null,
    type: "Admit Card",
    publishedDate: "2026-11-29",
    summary: "Shortlisted candidates can download their IBPS PO Mains examination call letter using registration number and DOB.",
    admitCardReleaseDate: "2026-11-28",
    examDate: "2026-12-14",
    downloadLink: "https://example.gov.in/ibps/call-letter/po-mains-2026"
  },
  {
    slug: "bpsc-71st-cce-prelims-admit-card-2026",
    title: "BPSC 71st Combined Competitive Prelims Admit Card 2026",
    organization: "BPSC",
    state: "Bihar",
    type: "Admit Card",
    publishedDate: "2026-11-25",
    summary: "Bihar Public Service Commission issued e-Admit Cards for the 71st Integrated CCE Preliminary Exam across 38 districts.",
    admitCardReleaseDate: "2026-11-25",
    examDate: "2026-12-13",
    downloadLink: "https://example.gov.in/bpsc/download/71st-admit-card"
  },
  {
    slug: "gate-2027-admit-card-iit-roorkee",
    title: "GATE 2027 Admit Card & Exam Schedule",
    organization: "IIT / GATE",
    state: null,
    type: "Admit Card",
    publishedDate: "2026-11-18",
    summary: "Registered GATE 2027 candidates can verify their exam city, shift timing, and download hall tickets via GOAPS.",
    admitCardReleaseDate: "2027-01-02",
    examDate: "2027-02-06",
    downloadLink: "https://example.gov.in/gate/goaps-portal"
  },
  {
    slug: "indian-army-agniveer-rally-2026-admit-card",
    title: "Indian Army Agniveer Phase-II Rally Admit Card 2026",
    organization: "Indian Army",
    state: null,
    type: "Admit Card",
    publishedDate: "2026-11-11",
    summary: "Join Indian Army released Phase-II physical rally admit cards for ARO Lucknow, Jaipur, Pune, and Ambala.",
    admitCardReleaseDate: "2026-11-10",
    examDate: "2026-12-05",
    downloadLink: "https://example.gov.in/indianarmy/join/agniveer-login"
  },
  {
    slug: "tnpsc-group-2-2a-mains-admit-card-2026",
    title: "TNPSC Group II & IIA Mains Hall Ticket 2026",
    organization: "TNPSC",
    state: "Tamil Nadu",
    type: "Admit Card",
    publishedDate: "2026-11-06",
    summary: "Tamil Nadu Public Service Commission uploaded hall tickets for Group II and IIA Mains via One Time Registration.",
    admitCardReleaseDate: "2026-11-05",
    examDate: "2026-12-21",
    downloadLink: "https://example.gov.in/tnpsc/otr/hall-ticket"
  },
  {
    slug: "rbi-assistant-2026-prelims-admit-card",
    title: "RBI Assistant 2026 Preliminary Exam Call Letter",
    organization: "RBI",
    state: null,
    type: "Admit Card",
    publishedDate: "2026-11-02",
    summary: "Reserve Bank of India activated the download link for RBI Assistant Prelims call letters and handouts.",
    admitCardReleaseDate: "2026-11-02",
    examDate: "2026-12-19",
    downloadLink: "https://example.gov.in/rbi/call-letter/assistant-2026"
  },

  /* ===================== ANSWER KEYS ===================== */
  {
    slug: "uppsc-pcs-2026-prelims-answer-key",
    title: "UPPSC PCS Prelims Provisional Answer Key 2026",
    organization: "UPPSC",
    state: "Uttar Pradesh",
    type: "Answer Key",
    publishedDate: "2026-11-28",
    summary: "Uttar Pradesh Public Service Commission released provisional GS Paper-I and CSAT keys for Series A, B, C, and D.",
    answerKeyDate: "2026-11-27",
    objectionLink: "https://example.gov.in/uppsc/objections/pcs-2026",
    pdfLink: "https://example.gov.in/uppsc/answer-key/pcs-prelims-2026.pdf"
  },
  {
    slug: "rrb-alp-technician-2026-cbt-1-answer-key",
    title: "RRB Assistant Loco Pilot (ALP) CBT-1 Answer Key 2026",
    organization: "RRB",
    state: null,
    type: "Answer Key",
    publishedDate: "2026-11-22",
    summary: "Railway Recruitment Board published candidate response sheets and CBT-1 answer keys for ALP CEN 01/2026.",
    answerKeyDate: "2026-11-21",
    objectionLink: "https://example.gov.in/railways/objections/alp-cbt1",
    pdfLink: "https://example.gov.in/railways/answer-key/alp-cbt1-2026.pdf"
  },
  {
    slug: "ssc-chsl-2026-tier-1-answer-key",
    title: "SSC CHSL (10+2) Tier-I Tentative Answer Key 2026",
    organization: "SSC",
    state: null,
    type: "Answer Key",
    publishedDate: "2026-11-12",
    summary: "Staff Selection Commission uploaded shift-wise Tier-I answer keys and candidate response sheets for CHSL 2026.",
    answerKeyDate: "2026-11-11",
    objectionLink: "https://example.gov.in/ssc/login/chsl-response-2026",
    pdfLink: "https://example.gov.in/ssc/answer-key/chsl-tier1-2026.pdf"
  },
  {
    slug: "bpsc-tre-4-teacher-answer-key-2026",
    title: "BPSC TRE 4.0 School Teacher Answer Key 2026",
    organization: "BPSC",
    state: "Bihar",
    type: "Answer Key",
    publishedDate: "2026-11-01",
    summary: "BPSC released subject-wise provisional answer keys for Primary (1–5), Middle (6–8), and Secondary (9–12) teachers.",
    answerKeyDate: "2026-10-31",
    objectionLink: "https://example.gov.in/bpsc/objections/tre4",
    pdfLink: "https://example.gov.in/bpsc/answer-key/tre4-2026.pdf"
  },
  {
    slug: "ssc-je-2026-paper-1-answer-key",
    title: "SSC Junior Engineer (Civil / Mech / Elec) Answer Key 2026",
    organization: "SSC",
    state: null,
    type: "Answer Key",
    publishedDate: "2026-10-22",
    summary: "SSC released the final answer key and marks for Junior Engineer Paper-I Examination 2026.",
    answerKeyDate: "2026-10-21",
    objectionLink: "https://example.gov.in/ssc/login/je-2026",
    pdfLink: "https://example.gov.in/ssc/answer-key/je-2026.pdf"
  },

  /* ===================== SYLLABUS ===================== */
  {
    slug: "ctet-january-2027-syllabus-exam-pattern",
    title: "CBSE CTET January 2027 Official Syllabus & Pattern",
    organization: "CBSE",
    state: null,
    type: "Syllabus",
    publishedDate: "2026-11-27",
    summary: "Complete subject-wise syllabus for CTET Paper I (Classes I–V) and Paper II (Classes VI–VIII).",
    syllabusLink: "https://example.gov.in/cbse/ctet-2027-syllabus.pdf",
    examPattern: "Paper I & Paper II: 150 Multiple Choice Questions each, 150 Marks, Duration 2 Hours 30 Minutes, No Negative Marking. Sections cover Child Development & Pedagogy, Language I, Language II, Mathematics/Science or Social Studies."
  },
  {
    slug: "rpsc-ras-2026-syllabus-and-exam-scheme",
    title: "RPSC RAS Prelims & Mains Updated Syllabus 2026",
    organization: "RPSC",
    state: "Rajasthan",
    type: "Syllabus",
    publishedDate: "2026-11-20",
    summary: "Rajasthan Public Service Commission published the detailed unit-wise syllabus for RAS Prelims and four Mains papers.",
    syllabusLink: "https://example.gov.in/rpsc/syllabus/ras-2026.pdf",
    examPattern: "Prelims: 1 Objective Paper of 200 Marks (150 Questions, 3 Hours, 1/3 negative marking). Mains: 4 Descriptive Papers (GS-I, GS-II, GS-III, General Hindi & English) totaling 800 Marks, followed by 100-Mark Personality Test."
  },
  {
    slug: "rrb-group-d-level-1-2026-syllabus",
    title: "RRB Group D (Level-1) CBT Syllabus & PET Guide",
    organization: "RRB",
    state: null,
    type: "Syllabus",
    publishedDate: "2026-11-08",
    summary: "Detailed subject breakdown for RRB Level-1 CBT covering General Science, Mathematics, Reasoning, and PET standards.",
    syllabusLink: "https://example.gov.in/railways/syllabus/group-d-level1.pdf",
    examPattern: "Single-stage CBT: 100 Questions (General Science 25, Mathematics 25, General Intelligence & Reasoning 30, General Awareness 20), 90 Minutes, 1/3 negative marking, followed by Physical Efficiency Test (PET)."
  },
  {
    slug: "ugc-net-december-2026-subject-wise-syllabus",
    title: "UGC NET December 2026 Paper-I & Paper-II Syllabus",
    organization: "NTA",
    state: null,
    type: "Syllabus",
    publishedDate: "2026-11-03",
    summary: "Updated syllabus for Junior Research Fellowship (JRF), Assistant Professor eligibility, and Ph.D. admissions across 83 subjects.",
    syllabusLink: "https://example.gov.in/ugcnet/syllabus/dec-2026.pdf",
    examPattern: "Computer Based Test (3 Hours combined, no break): Paper-I has 50 MCQs (100 Marks) on Teaching & Research Aptitude; Paper-II has 100 Subject MCQs (200 Marks). Total 300 Marks with zero negative marking."
  },
  {
    slug: "upsc-cds-i-2027-syllabus-exam-pattern",
    title: "UPSC CDS (I) 2027 Written Exam Syllabus & Pattern",
    organization: "UPSC",
    state: null,
    type: "Syllabus",
    publishedDate: "2026-10-25",
    summary: "Complete subject syllabus for CDS English, General Knowledge, and Elementary Mathematics along with SSB scheme.",
    syllabusLink: "https://example.gov.in/upsc/syllabus/cds-1-2027.pdf",
    examPattern: "For IMA, INA & AFA: 3 Papers (English 100 Marks, General Knowledge 100 Marks, Elementary Mathematics 100 Marks; 2 Hours each). For OTA: English & General Knowledge only (200 Marks total). 1/3 negative marking applies."
  }
];
