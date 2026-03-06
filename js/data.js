/* ════════════════════════════════════════
   data.js — Application State & Data
════════════════════════════════════════ */

const APP = {

  // ── Current session ──
  currentRole: 'amt',
  currentPage: 'dashboard',

  // ── Role definitions ──
  roles: {
    amt: { label: 'AMT Head', icon: '✈', badge: 'amt', avatar: 'KA', name: 'Kebede Ayalew', email: 'amt.head@eau.edu.et', color: 'linear-gradient(135deg,#1565c0,#040d1a)' },
    pp:  { label: 'Chief Instructor · Powerplant', icon: '🔥', badge: 'pp', avatar: 'BT', name: 'Bereket Tadesse', email: 'b.tadesse@eau.edu.et', color: 'linear-gradient(135deg,#c0392b,#040d1a)' },
    av:  { label: 'Chief Instructor · Avionics',   icon: '📡', badge: 'av', avatar: 'HG', name: 'Hiwot Girma',    email: 'h.girma@eau.edu.et',    color: 'linear-gradient(135deg,#5c35c2,#040d1a)' },
    af:  { label: 'Chief Instructor · Airframe',   icon: '🛩', badge: 'af', avatar: 'BT2', name: 'Biruk Tesfaye', email: 'bi.tesfaye@eau.edu.et', color: 'linear-gradient(135deg,#1a7a46,#040d1a)' },
    st:  { label: 'Chief Instructor · Structure',  icon: '🔩', badge: 'st', avatar: 'YA', name: 'Yonas Alemu',   email: 'y.alemu@eau.edu.et',    color: 'linear-gradient(135deg,#006064,#040d1a)' }
  },

  roleEmails: {
    amt: 'amt.head@eau.edu.et',
    pp:  'b.tadesse@eau.edu.et',
    av:  'h.girma@eau.edu.et',
    af:  'bi.tesfaye@eau.edu.et',
    st:  'y.alemu@eau.edu.et'
  },

  // ── Department data ──
  departments: {
    pp: {
      key: 'pp', name: 'Powerplant', icon: '🔥',
      score: 91.4, curriculumPct: 87, deptClass: 'dept-pp', colorHex: '#fc8181',
      ci: { name: 'Bereket Tadesse', email: 'b.tadesse@eau.edu.et', avatar: 'BT', color: '#c0392b' }
    },
    av: {
      key: 'av', name: 'Avionics', icon: '📡',
      score: 88.7, curriculumPct: 74, deptClass: 'dept-av', colorHex: '#c4b5fd',
      ci: { name: 'Hiwot Girma', email: 'h.girma@eau.edu.et', avatar: 'HG', color: '#5c35c2' }
    },
    af: {
      key: 'af', name: 'Airframe', icon: '🛩',
      score: 93.2, curriculumPct: 82, deptClass: 'dept-af', colorHex: '#4ade80',
      ci: { name: 'Biruk Tesfaye', email: 'bi.tesfaye@eau.edu.et', avatar: 'BT', color: '#1a7a46' }
    },
    st: {
      key: 'st', name: 'Structure', icon: '🔩',
      score: 84.1, curriculumPct: 66, deptClass: 'dept-st', colorHex: '#2dd4bf',
      ci: { name: 'Yonas Alemu', email: 'y.alemu@eau.edu.et', avatar: 'YA', color: '#006064' }
    }
  },

  // ── Teachers ──
  teachers: {
    pp: [
      { id: 't-pp-1', name: 'Tesfaye Worku',  email: 'te.worku@eau.edu.et',   subject: 'Engine Systems',     phone: '+251911001001', avatar: 'TW', color: '#c0392b', taskCount: 6, score: 88 },
      { id: 't-pp-2', name: 'Liya Mekonnen',  email: 'l.mekonnen@eau.edu.et', subject: 'Turbine Theory',     phone: '+251911001002', avatar: 'LM', color: '#1a7a46', taskCount: 4, score: 92 },
      { id: 't-pp-3', name: 'Dawit Selassie', email: 'd.selassie@eau.edu.et', subject: 'Fuel & Combustion',  phone: '+251911001003', avatar: 'DS', color: '#1565c0', taskCount: 5, score: 85 },
      { id: 't-pp-4', name: 'Mihret Haile',   email: 'm.haile@eau.edu.et',    subject: 'Propeller Systems',  phone: '+251911001004', avatar: 'MH', color: '#5c35c2', taskCount: 3, score: 90 }
    ],
    av: [
      { id: 't-av-1', name: 'Sara Tesfaye',       email: 's.tesfaye@eau.edu.et',    subject: 'Communication Systems', phone: '+251911002001', avatar: 'ST', color: '#1a7a46', taskCount: 6, score: 94 },
      { id: 't-av-2', name: 'Fikru Kebede',       email: 'f.kebede@eau.edu.et',     subject: 'Radar & Transponders',  phone: '+251911002002', avatar: 'FK', color: '#c0392b', taskCount: 3, score: 85 },
      { id: 't-av-3', name: 'Abebe Woldemariam',  email: 'ab.woldemariam@eau.edu.et', subject: 'Autopilot Systems',   phone: '+251911002003', avatar: 'AW', color: '#006064', taskCount: 2, score: 89 },
      { id: 't-av-4', name: 'Tigist Mekonnen',    email: 't.mekonnen@eau.edu.et',   subject: 'Digital Electronics',   phone: '+251911002004', avatar: 'TM', color: '#5c35c2', taskCount: 4, score: 87 },
      { id: 't-av-5', name: 'Naol Tadesse',       email: 'n.tadesse@eau.edu.et',    subject: 'Navigation Systems',    phone: '+251911002005', avatar: 'NT', color: '#1565c0', taskCount: 5, score: 91 }
    ],
    af: [
      { id: 't-af-1', name: 'Kidus Alemu',     email: 'k.alemu@eau.edu.et',    subject: 'Airframe Structures', phone: '+251911003001', avatar: 'KA', color: '#1a7a46', taskCount: 7, score: 95 },
      { id: 't-af-2', name: 'Selam Girma',     email: 'se.girma@eau.edu.et',   subject: 'Control Surfaces',    phone: '+251911003002', avatar: 'SG', color: '#1565c0', taskCount: 5, score: 92 },
      { id: 't-af-3', name: 'Robel Haile',     email: 'r.haile@eau.edu.et',    subject: 'Hydraulics',          phone: '+251911003003', avatar: 'RH', color: '#c0392b', taskCount: 6, score: 88 },
      { id: 't-af-4', name: 'Meron Tesfaye',   email: 'me.tesfaye@eau.edu.et', subject: 'Landing Gear',        phone: '+251911003004', avatar: 'MT', color: '#5c35c2', taskCount: 4, score: 91 },
      { id: 't-af-5', name: 'Belay Worku',     email: 'be.worku@eau.edu.et',   subject: 'Airframe Inspection', phone: '+251911003005', avatar: 'BW', color: '#006064', taskCount: 3, score: 96 }
    ],
    st: [
      { id: 't-st-1', name: 'Amara Bekele',  email: 'am.bekele@eau.edu.et',  subject: 'Structural Analysis',    phone: '+251911004001', avatar: 'AB', color: '#006064', taskCount: 6, score: 82 },
      { id: 't-st-2', name: 'Yonas Hailu',   email: 'yo.hailu@eau.edu.et',   subject: 'Fuselage Construction',  phone: '+251911004002', avatar: 'YH', color: '#1565c0', taskCount: 4, score: 79 },
      { id: 't-st-3', name: 'Tigist Alemu',  email: 'ti.alemu@eau.edu.et',   subject: 'Wing Design',            phone: '+251911004003', avatar: 'TA', color: '#1a7a46', taskCount: 5, score: 88 },
      { id: 't-st-4', name: 'Kaleb Tesfaye', email: 'ka.tesfaye@eau.edu.et', subject: 'Stress & Load Testing',  phone: '+251911004004', avatar: 'KT', color: '#c0392b', taskCount: 3, score: 76 }
    ]
  },

  // ── Students ──
  students: {
    pp: [
      { id: 'EAU-24-PP-001', name: 'Abel Tesfaye',      class: 'PP-A', year: 'Year 2', gpa: 3.6, att: 94, warning: false, email: 'abel.t@eau.edu.et',      phone: '+251911100001' },
      { id: 'EAU-24-PP-002', name: 'Bethlehem Assefa',  class: 'PP-A', year: 'Year 2', gpa: 2.9, att: 82, warning: true,  email: 'bethlehem.a@eau.edu.et', phone: '+251911100002', warningReason: 'Low attendance and declining GPA', warningType: 'academic' },
      { id: 'EAU-24-PP-003', name: 'Caleb Girma',       class: 'PP-B', year: 'Year 1', gpa: 3.8, att: 97, warning: false, email: 'caleb.g@eau.edu.et',      phone: '+251911100003' },
      { id: 'EAU-24-PP-004', name: 'Dagmawit Tadesse',  class: 'PP-B', year: 'Year 1', gpa: 3.1, att: 88, warning: false, email: 'dagmawit.t@eau.edu.et',   phone: '+251911100004' },
      { id: 'EAU-24-PP-005', name: 'Eden Bekele',       class: 'PP-A', year: 'Year 3', gpa: 2.6, att: 75, warning: true,  email: 'eden.b@eau.edu.et',       phone: '+251911100005', warningReason: 'Failed mid-semester examination', warningType: 'academic' },
      { id: 'EAU-24-PP-006', name: 'Fikadu Alemu',      class: 'PP-C', year: 'Year 2', gpa: 3.9, att: 99, warning: false, email: 'fikadu.a@eau.edu.et',     phone: '+251911100006' }
    ],
    av: [
      { id: 'EAU-24-AV-001', name: 'Girma Haile',    class: 'AV-A', year: 'Year 2', gpa: 3.7, att: 96, warning: false, email: 'girma.h@eau.edu.et',   phone: '+251911100101' },
      { id: 'EAU-24-AV-002', name: 'Helen Tekeste',  class: 'AV-A', year: 'Year 1', gpa: 2.8, att: 79, warning: true,  email: 'helen.t@eau.edu.et',   phone: '+251911100102', warningReason: 'Attendance below 80% threshold', warningType: 'attendance' },
      { id: 'EAU-24-AV-003', name: 'Isaac Mekonen',  class: 'AV-B', year: 'Year 3', gpa: 3.5, att: 92, warning: false, email: 'isaac.m@eau.edu.et',   phone: '+251911100103' },
      { id: 'EAU-24-AV-004', name: 'Jemil Seid',     class: 'AV-B', year: 'Year 2', gpa: 3.9, att: 98, warning: false, email: 'jemil.s@eau.edu.et',   phone: '+251911100104' }
    ],
    af: [
      { id: 'EAU-24-AF-001', name: 'Kaleb Worku',    class: 'AF-A', year: 'Year 2', gpa: 3.9, att: 99, warning: false, email: 'kaleb.w@eau.edu.et',  phone: '+251911100201' },
      { id: 'EAU-24-AF-002', name: 'Lensa Bekele',   class: 'AF-A', year: 'Year 1', gpa: 3.4, att: 91, warning: false, email: 'lensa.b@eau.edu.et',  phone: '+251911100202' },
      { id: 'EAU-24-AF-003', name: 'Mesfin Alemu',   class: 'AF-B', year: 'Year 3', gpa: 2.7, att: 77, warning: true,  email: 'mesfin.a@eau.edu.et', phone: '+251911100203', warningReason: 'Safety protocol violation in hangar lab', warningType: 'safety' },
      { id: 'EAU-24-AF-004', name: 'Nardos Haile',   class: 'AF-B', year: 'Year 2', gpa: 3.6, att: 95, warning: false, email: 'nardos.h@eau.edu.et', phone: '+251911100204' },
      { id: 'EAU-24-AF-005', name: 'Omar Jemal',     class: 'AF-C', year: 'Year 1', gpa: 3.8, att: 97, warning: false, email: 'omar.j@eau.edu.et',   phone: '+251911100205' }
    ],
    st: [
      { id: 'EAU-24-ST-001', name: 'Roba Wakjira',  class: 'ST-A', year: 'Year 2', gpa: 3.2, att: 88, warning: false, email: 'roba.w@eau.edu.et',   phone: '+251911100301' },
      { id: 'EAU-24-ST-002', name: 'Sara Jimma',    class: 'ST-A', year: 'Year 1', gpa: 2.5, att: 71, warning: true,  email: 'sara.j@eau.edu.et',   phone: '+251911100302', warningReason: 'Attendance critically low (71%) - risk of course failure', warningType: 'attendance' },
      { id: 'EAU-24-ST-003', name: 'Tomas Bekele',  class: 'ST-B', year: 'Year 3', gpa: 3.7, att: 95, warning: false, email: 'tomas.b@eau.edu.et',  phone: '+251911100303' },
      { id: 'EAU-24-ST-004', name: 'Ubah Gebre',    class: 'ST-B', year: 'Year 2', gpa: 2.3, att: 68, warning: true,  email: 'ubah.g@eau.edu.et',   phone: '+251911100304', warningReason: 'GPA below 2.5 and attendance below 70%', warningType: 'academic' }
    ]
  },

  // ── Classes ──
  classes: {
    pp: [
      { id: 'cl-pp-1', name: 'PP-A', instructor: 'Tesfaye Worku', students: 12, schedule: 'Mon/Wed 08:00–10:00', room: 'Lab 1', status: 'active' },
      { id: 'cl-pp-2', name: 'PP-B', instructor: 'Liya Mekonnen', students: 11, schedule: 'Tue/Thu 10:00–12:00', room: 'Lab 2', status: 'active' },
      { id: 'cl-pp-3', name: 'PP-C', instructor: 'Dawit Selassie', students: 9, schedule: 'Mon/Fri 14:00–16:00', room: 'Lab 3', status: 'active' }
    ],
    av: [
      { id: 'cl-av-1', name: 'AV-A', instructor: 'Sara Tesfaye', students: 14, schedule: 'Mon/Wed 10:00–12:00', room: 'Avionics Lab', status: 'active' },
      { id: 'cl-av-2', name: 'AV-B', instructor: 'Naol Tadesse', students: 14, schedule: 'Tue/Thu 08:00–10:00', room: 'Sim Room', status: 'active' }
    ],
    af: [
      { id: 'cl-af-1', name: 'AF-A', instructor: 'Kidus Alemu', students: 12, schedule: 'Mon/Wed 08:00–10:00', room: 'Hangar Lab', status: 'active' },
      { id: 'cl-af-2', name: 'AF-B', instructor: 'Selam Girma', students: 12, schedule: 'Tue/Thu 10:00–12:00', room: 'Lab 4', status: 'active' },
      { id: 'cl-af-3', name: 'AF-C', instructor: 'Robel Haile', students: 11, schedule: 'Wed/Fri 14:00–16:00', room: 'Lab 5', status: 'active' }
    ],
    st: [
      { id: 'cl-st-1', name: 'ST-A', instructor: 'Amara Bekele', students: 14, schedule: 'Mon/Wed 10:00–12:00', room: 'Struct. Lab', status: 'active' },
      { id: 'cl-st-2', name: 'ST-B', instructor: 'Yonas Hailu', students: 13, schedule: 'Tue/Thu 14:00–16:00', room: 'Lab 6', status: 'active' }
    ]
  },

  // ── Tasks ──
  tasks: {
    pp: [
      { id: 'tk-pp-1', title: 'Engine Run-up Procedure Assessment', desc: 'Assess student performance on engine run-up procedures per ECAR standards. All 3 classes must complete before Mar 15.', assignedTo: 'Tesfaye Worku', category: 'evaluation', priority: 'critical', status: 'in_progress', deadline: '2025-03-15', createdBy: 'Bereket Tadesse', createdAt: '2025-02-20' },
      { id: 'tk-pp-2', title: 'Turbine Theory Exam Preparation',    desc: 'Prepare comprehensive exam questions for mid-semester turbine theory assessment covering chapters 4–8.',             assignedTo: 'Liya Mekonnen',  category: 'evaluation', priority: 'high',     status: 'pending',     deadline: '2025-03-12', createdBy: 'Bereket Tadesse', createdAt: '2025-02-25' },
      { id: 'tk-pp-3', title: 'Fuel System Safety Inspection Lab',  desc: 'Conduct hands-on fuel system safety inspection training session in Lab 3. PPE required.',                             assignedTo: 'Dawit Selassie', category: 'class',      priority: 'medium',   status: 'pending',     deadline: '2025-03-28', createdBy: 'Bereket Tadesse', createdAt: '2025-03-01' },
      { id: 'tk-pp-4', title: 'Propeller Balancing Practical',      desc: 'Lab session on static and dynamic propeller balancing techniques. Update attendance in system after session.',         assignedTo: 'Mihret Haile',   category: 'class',      priority: 'low',      status: 'completed',   deadline: '2025-02-20', createdBy: 'Bereket Tadesse', createdAt: '2025-02-01' },
      { id: 'tk-pp-5', title: 'Curriculum Review — Engine Systems II', desc: 'Annual curriculum review for Engine Systems II module. Submit revised version to CI for approval.',               assignedTo: 'Tesfaye Worku', category: 'curriculum', priority: 'high',     status: 'completed',   deadline: '2025-02-15', createdBy: 'Bereket Tadesse', createdAt: '2025-01-20' }
    ],
    av: [
      { id: 'tk-av-1', title: 'Avionics Lab Equipment Calibration',  desc: 'Annual calibration of all avionics lab test equipment. Record calibration certificates.',                              assignedTo: 'Tigist Mekonnen', category: 'maintenance', priority: 'high',     status: 'in_progress', deadline: '2025-03-10', createdBy: 'Hiwot Girma', createdAt: '2025-02-28' },
      { id: 'tk-av-2', title: 'Navigation Systems Update Lab',        desc: 'Practical session on updated FMS navigation procedures per revised ICAO DOC 9684.',                                    assignedTo: 'Naol Tadesse',    category: 'class',       priority: 'medium',   status: 'pending',     deadline: '2025-03-28', createdBy: 'Hiwot Girma', createdAt: '2025-03-02' },
      { id: 'tk-av-3', title: 'Radar Transponder Theory Test',        desc: 'Mid-semester evaluation on SSR transponder theory. 2-hour written exam in Sim Room.',                                  assignedTo: 'Fikru Kebede',    category: 'evaluation', priority: 'critical', status: 'in_progress', deadline: '2025-03-08', createdBy: 'Hiwot Girma', createdAt: '2025-02-20' },
      { id: 'tk-av-4', title: 'Digital Electronics Revision',         desc: 'Review digital circuit analysis module for ICAO alignment. Submit update document.',                                  assignedTo: 'Tigist Mekonnen', category: 'curriculum', priority: 'medium',   status: 'pending',     deadline: '2025-04-02', createdBy: 'Hiwot Girma', createdAt: '2025-03-05' }
    ],
    af: [
      { id: 'tk-af-1', title: 'Control Surface Inspection Drill',  desc: 'Student drill on aileron, elevator and rudder inspection procedures. Practical assessment.',                             assignedTo: 'Kidus Alemu',    category: 'class',       priority: 'high',   status: 'in_progress', deadline: '2025-03-22', createdBy: 'Biruk Tesfaye', createdAt: '2025-03-01' },
      { id: 'tk-af-2', title: 'Wing Spar Inspection Report',       desc: 'Written report on wing spar structural inspection findings. APA format required.',                                        assignedTo: 'Selam Girma',    category: 'evaluation',  priority: 'low',    status: 'completed',   deadline: '2025-02-20', createdBy: 'Biruk Tesfaye', createdAt: '2025-02-01' },
      { id: 'tk-af-3', title: 'Hydraulics Systems Practical',      desc: 'Hands-on session: hydraulic actuator maintenance procedures per AMM Chapter 29.',                                        assignedTo: 'Robel Haile',    category: 'class',       priority: 'medium', status: 'pending',     deadline: '2025-03-30', createdBy: 'Biruk Tesfaye', createdAt: '2025-03-03' },
      { id: 'tk-af-4', title: 'Landing Gear Maintenance Log',      desc: 'Complete maintenance log for all landing gear system checks this semester. Submit to CI.',                               assignedTo: 'Meron Tesfaye',  category: 'maintenance', priority: 'high',   status: 'in_progress', deadline: '2025-03-08', createdBy: 'Biruk Tesfaye', createdAt: '2025-02-22' }
    ],
    st: [
      { id: 'tk-st-1', title: 'Fuselage Stress Test Documentation',  desc: 'Complete stress test documentation per ECAR Part 147 requirements. Critical compliance deadline.', assignedTo: 'Amara Bekele',  category: 'evaluation',  priority: 'critical', status: 'in_progress', deadline: '2025-03-05', createdBy: 'Yonas Alemu', createdAt: '2025-02-15' },
      { id: 'tk-st-2', title: 'Composite Materials Lab Report',       desc: 'Lab report on carbon fiber composite material properties and test results.',                        assignedTo: 'Yonas Hailu',   category: 'class',       priority: 'high',     status: 'pending',     deadline: '2025-03-14', createdBy: 'Yonas Alemu', createdAt: '2025-03-01' },
      { id: 'tk-st-3', title: 'Wing Design Analysis Update',          desc: 'Update wing design analysis module with latest aerodynamic data per ICAO PANS-TRG.',             assignedTo: 'Tigist Alemu',  category: 'curriculum',  priority: 'medium',   status: 'pending',     deadline: '2025-03-25', createdBy: 'Yonas Alemu', createdAt: '2025-03-04' },
      { id: 'tk-st-4', title: 'Structural Load Testing',              desc: 'Mandatory structural load testing per active airworthiness directives. Lab 6.',                   assignedTo: 'Kaleb Tesfaye', category: 'maintenance', priority: 'critical', status: 'in_progress', deadline: '2025-03-10', createdBy: 'Yonas Alemu', createdAt: '2025-02-20' }
    ]
  },

  // ── Department Updates submitted to AMT Head ──
  deptUpdates: [
    { id: 'upd-1', dept: 'pp', subject: 'Curriculum Progress — March Update', category: 'curriculum', message: 'Engine Systems I and II modules are at 87% completion. Turbine Theory requires additional 3 lab sessions. Requesting extension for Propeller Systems module deadline.', priority: 'normal', from: 'Bereket Tadesse', fromEmail: 'b.tadesse@eau.edu.et', timestamp: '2025-03-05 09:22', read: false },
    { id: 'upd-2', dept: 'av', subject: 'Lab Calibration — Equipment Request', category: 'request',   message: 'Avionics lab test equipment calibration is due. Current oscilloscope and spectrum analyzer need manufacturer calibration. Requesting procurement approval for off-site calibration service.', priority: 'urgent', from: 'Hiwot Girma', fromEmail: 'h.girma@eau.edu.et', timestamp: '2025-03-04 14:15', read: false },
    { id: 'upd-3', dept: 'st', subject: 'Student Warning — Academic Performance', category: 'performance', message: 'Two students (EAU-24-ST-002 and EAU-24-ST-004) have been placed under academic warning. Attendance and GPA below threshold. Counseling sessions scheduled for next week.', priority: 'urgent', from: 'Yonas Alemu', fromEmail: 'y.alemu@eau.edu.et', timestamp: '2025-03-03 11:45', read: true },
    { id: 'upd-4', dept: 'af', subject: 'Hangar Lab Safety Inspection Complete', category: 'performance', message: 'Monthly hangar lab safety inspection completed. All equipment in compliance. Minor PPE storage issue corrected. Full report attached.', priority: 'normal', from: 'Biruk Tesfaye', fromEmail: 'bi.tesfaye@eau.edu.et', timestamp: '2025-03-01 16:30', read: true }
  ],

  // ── Messages sent by AMT Head to CIs ──
  messages: [
    { id: 'msg-1', to: 'Yonas Alemu', toEmail: 'y.alemu@eau.edu.et', toDept: 'st', subject: 'RE: Student Warning Report — Action Required', body: 'Thank you for the update on the student warnings. Please ensure the two students under warning receive formal written notices and their parents are contacted. Schedule a follow-up meeting with me next week.', timestamp: '2025-03-04 10:12', sentBy: 'Kebede Ayalew' },
    { id: 'msg-2', to: 'Hiwot Girma', toEmail: 'h.girma@eau.edu.et', toDept: 'av', subject: 'Lab Equipment Calibration — Approved', body: 'Your equipment calibration request has been reviewed and approved. Please proceed with scheduling the off-site calibration. Submit invoices for reimbursement to the finance department.', timestamp: '2025-03-04 16:00', sentBy: 'Kebede Ayalew' }
  ],

  // ── Notifications ──
  notifications: {},

  // ── Staff assignments ──
  staffAssignments: [],

  // ── Helpers ──
  getTaskStatusBadge(status) {
    const m = {
      pending:     '<span class="badge badge-blue">Pending</span>',
      in_progress: '<span class="badge badge-yellow">In Progress</span>',
      completed:   '<span class="badge badge-green">Completed</span>',
      overdue:     '<span class="badge badge-red">Overdue</span>'
    };
    return m[status] || '<span class="badge badge-grey">' + status + '</span>';
  },

  getTaskStatusClass(status, deadline) {
    if (status === 'completed') return 'task-completed';
    const today = new Date();
    const dl = new Date(deadline);
    if (dl < today && status !== 'completed') return 'task-overdue';
    if (status === 'in_progress') return 'task-in-progress';
    return 'task-pending';
  },

  getPriorityBadge(priority) {
    const m = {
      critical: '<span class="priority-badge prio-critical">Critical</span>',
      high:     '<span class="priority-badge prio-high">High</span>',
      medium:   '<span class="priority-badge prio-medium">Medium</span>',
      low:      '<span class="priority-badge prio-low">Low</span>'
    };
    return m[priority] || '';
  },

  getCatBadge(category) {
    const m = {
      curriculum:  '<span class="cat-badge cat-curriculum">Curriculum</span>',
      class:       '<span class="cat-badge cat-class">Class Prep</span>',
      maintenance: '<span class="cat-badge cat-maintenance">Maintenance</span>',
      evaluation:  '<span class="cat-badge cat-evaluation">Evaluation</span>',
      admin:       '<span class="cat-badge cat-admin">Admin</span>'
    };
    return m[category] || '';
  },

  getDeptColor(deptKey) {
    const m = { pp: '#fc8181', av: '#c4b5fd', af: '#4ade80', st: '#2dd4bf' };
    return m[deptKey] || '#60a5fa';
  },

  getDeptBgColor(deptKey) {
    const m = {
      pp: 'rgba(192,57,43,.15)',
      av: 'rgba(92,53,194,.15)',
      af: 'rgba(26,122,70,.15)',
      st: 'rgba(0,96,100,.15)'
    };
    return m[deptKey] || 'rgba(255,255,255,.08)';
  },

  getAllStudents() {
    return Object.entries(this.students).flatMap(([dept, list]) =>
      list.map(s => ({ ...s, dept }))
    );
  },

  getAllWarnedStudents() {
    return this.getAllStudents().filter(s => s.warning);
  },

  getAllTasks() {
    return Object.entries(this.tasks).flatMap(([dept, list]) =>
      list.map(t => ({ ...t, dept }))
    );
  },

  getTaskStats(deptKey) {
    const list = deptKey ? (this.tasks[deptKey] || []) : this.getAllTasks();
    const today = new Date();
    return {
      total:       list.length,
      pending:     list.filter(t => t.status === 'pending').length,
      in_progress: list.filter(t => t.status === 'in_progress').length,
      completed:   list.filter(t => t.status === 'completed').length,
      overdue:     list.filter(t => t.status !== 'completed' && new Date(t.deadline) < today).length
    };
  },

  initNotifications() {
    this.notifications = {
      amt: [
        { id: 'n1', icon: '🔴', title: 'Structure: Fuselage Test — Urgent',  body: 'Yonas A. · Stress test overdue by 2 days. Immediate action required.',    time: '1h ago',  unread: true,  type: 'warning' },
        { id: 'n2', icon: '📝', title: 'New dept update: Avionics',           body: 'Hiwot G. submitted equipment calibration request. Awaiting your approval.', time: '3h ago',  unread: true,  type: 'update' },
        { id: 'n3', icon: '⚠️', title: 'Student warnings: Structure dept',   body: '2 students placed under warning by Yonas A. Review submitted.',             time: '1d ago',  unread: true,  type: 'warning' },
        { id: 'n4', icon: '📋', title: 'New task created: Avionics lab',      body: 'Hiwot G. created Lab Calibration task — Mihret H. assigned.',              time: '2d ago',  unread: false, type: 'task' },
        { id: 'n5', icon: '✅', title: 'Task completed: Wing Spar Report',    body: 'Airframe dept — Selam G. marked complete. Awaiting CI sign-off.',          time: '3d ago',  unread: false, type: 'task' }
      ],
      pp: [
        { id: 'n1', icon: '📋', title: 'Task assigned: Engine Run-up',       body: 'Assigned to you by Bereket T. Deadline: Mar 15.',                   time: 'Today',  unread: true,  type: 'task' },
        { id: 'n2', icon: '⚠️', title: 'Student warning: Eden Bekele',       body: 'Academic warning issued. GPA below minimum threshold.',             time: '2d ago', unread: true,  type: 'warning' },
        { id: 'n3', icon: '⏰', title: 'Deadline approaching: Turbine Exam', body: 'Task due in 7 days. Current status: Pending.',                     time: '3d ago', unread: false, type: 'reminder' }
      ],
      av: [
        { id: 'n1', icon: '📋', title: 'Task assigned: Lab Calibration',     body: 'Assigned to you by Hiwot G. Deadline: Mar 10. Urgent.',            time: 'Today',  unread: true,  type: 'task' },
        { id: 'n2', icon: '✉️', title: 'Message from AMT Head',              body: 'Re: Lab Equipment Calibration — Approved. Check contact system.',  time: '1d ago', unread: true,  type: 'message' }
      ],
      af: [
        { id: 'n1', icon: '📋', title: 'Task: Control Surface Inspection',   body: 'Assigned by Biruk T. Deadline: Mar 22. Status: In Progress.',      time: '2d ago', unread: true,  type: 'task' },
        { id: 'n2', icon: '⏰', title: 'Deadline: Landing Gear Log',         body: 'Due in 3 days — Mar 08. Please submit to CI on time.',             time: '2d ago', unread: false, type: 'reminder' }
      ],
      st: [
        { id: 'n1', icon: '🔴', title: 'Critical: Fuselage Stress Test',     body: 'Task deadline approaching. Documentation overdue by 2 days.',       time: '2h ago', unread: true,  type: 'warning' },
        { id: 'n2', icon: '⚠️', title: 'Student warning issued: Ubah Gebre', body: 'Academic warning — GPA 2.3, attendance 68%. AMT Head notified.',  time: '1d ago', unread: true,  type: 'warning' },
        { id: 'n3', icon: '✉️', title: 'Message from AMT Head',              body: 'RE: Student Warning Report — Action Required. Please review.',     time: '1d ago', unread: true,  type: 'message' }
      ]
    };
  }
};

// Initialize notifications on load
APP.initNotifications();
