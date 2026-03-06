/* ════════════════════════════════════════
   render.js — Page Rendering Functions
════════════════════════════════════════ */

const Render = {

  /* ─── SIDEBAR ─── */
  sidebar() {
    const role = APP.currentRole;
    const rd = APP.roles[role];
    const isCI = ['pp','av','af','st'].includes(role);
    const dept = isCI ? APP.departments[role] : null;

    // Badge
    const badge = document.getElementById('sidebar-role-badge');
    badge.className = 'role-badge ' + role;
    badge.textContent = rd.label;

    // Avatar
    const av = document.getElementById('sidebar-avatar');
    av.textContent = rd.avatar;
    av.style.background = rd.color;
    document.getElementById('sidebar-user-name').textContent = rd.name;
    document.getElementById('sidebar-user-role').textContent = rd.label;

    // Nav
    const nav = document.getElementById('sidebar-nav');
    let html = '';

    if (role === 'amt') {
      const warned = APP.getAllWarnedStudents().length;
      const pendingUpdates = APP.deptUpdates.filter(u => !u.read).length;
      html = `
        <div class="nav-section">Overview</div>
        <div class="nav-item active" onclick="navigate('dashboard')"><span class="nav-icon">📊</span>Dashboard</div>
        <div class="nav-section">Departments</div>
        <div class="nav-item" onclick="navigate('all-departments')"><span class="nav-icon">🏢</span>All Departments</div>
        <div class="nav-item" onclick="navigate('all-tasks')"><span class="nav-icon">✅</span>All Tasks</div>
        <div class="nav-item" onclick="navigate('warnings')"><span class="nav-icon">⚠️</span>Students Under Warning${warned > 0 ? `<span class="nav-badge">${warned}</span>` : ''}</div>
        <div class="nav-section">Management</div>
        <div class="nav-item" onclick="navigate('staff')"><span class="nav-icon">👥</span>Staff Management</div>
        <div class="nav-item" onclick="navigate('contact')"><span class="nav-icon">✉️</span>Contact CIs${pendingUpdates > 0 ? `<span class="nav-badge warn">${pendingUpdates}</span>` : ''}</div>
        <div class="nav-item" onclick="navigate('reports')"><span class="nav-icon">📄</span>Reports</div>`;
    } else {
      const myWarned = APP.students[role].filter(s => s.warning).length;
      const stats = APP.getTaskStats(role);
      html = `
        <div class="nav-section">My Department</div>
        <div class="nav-item active" onclick="navigate('dashboard')"><span class="nav-icon">${dept.icon}</span>Dashboard</div>
        <div class="nav-item" onclick="navigate('teachers')"><span class="nav-icon">👤</span>Teachers</div>
        <div class="nav-item" onclick="navigate('students')"><span class="nav-icon">👥</span>Students</div>
        <div class="nav-item" onclick="navigate('classes')"><span class="nav-icon">🏫</span>Classes</div>
        <div class="nav-item" onclick="navigate('tasks')"><span class="nav-icon">✅</span>Tasks${stats.overdue > 0 ? `<span class="nav-badge">${stats.overdue}</span>` : ''}</div>
        <div class="nav-item" onclick="navigate('warnings')"><span class="nav-icon">⚠️</span>Student Warnings${myWarned > 0 ? `<span class="nav-badge">${myWarned}</span>` : ''}</div>
        <div class="nav-section">AMT Head</div>
        <div class="nav-item" onclick="navigate('updates')"><span class="nav-icon">📤</span>Submit Update</div>`;
    }

    nav.innerHTML = html;
  },

  /* ─── NOTIFICATIONS ─── */
  notifications() {
    const role = APP.currentRole;
    const notifs = APP.notifications[role] || [];
    const unread = notifs.filter(n => n.unread).length;

    // Dot
    const dot = document.getElementById('notif-dot');
    if (unread > 0) dot.classList.add('show');
    else dot.classList.remove('show');

    // List
    const list = document.getElementById('notif-list');
    if (!notifs.length) {
      list.innerHTML = '<div class="notif-empty">✓ No notifications</div>';
      return;
    }
    list.innerHTML = notifs.map(n => `
      <div class="notif-item ${n.unread ? 'unread' : ''}" onclick="markNotifRead('${n.id}')">
        <div class="notif-icon">${n.icon}</div>
        <div class="notif-title">${n.title}</div>
        <div class="notif-body">${n.body}</div>
        <div class="notif-time">${n.time}</div>
      </div>`).join('');
  },

  /* ─── AMT DASHBOARD ─── */
  amtDashboard() {
    const allTasks = APP.getAllTasks();
    const stats = APP.getTaskStats();
    const allStudents = APP.getAllStudents();
    const warned = allStudents.filter(s => s.warning);
    const pendingUpdates = APP.deptUpdates.filter(u => !u.read);

    // Count teachers
    let totalTeachers = 0;
    Object.values(APP.teachers).forEach(arr => totalTeachers += arr.length);

    const html = `
      <div class="page-header">
        <div class="page-header-left">
          <div class="breadcrumb">EAU / AMT Head / Dashboard</div>
          <h1>AMT Head Dashboard</h1>
          <p>Ethiopian Aviation University — AMT Division Overview · Semester 2, 2024/25</p>
        </div>
      </div>

      <div class="kpi-grid kpi-4">
        <div class="kpi-card kpi-blue">
          <div class="kpi-label">Total Departments</div>
          <div class="kpi-value c-blue">4</div>
          <div class="kpi-delta">Powerplant, Avionics, Airframe, Structure</div>
          <div class="kpi-icon">🏢</div>
        </div>
        <div class="kpi-card kpi-green">
          <div class="kpi-label">Total Teachers</div>
          <div class="kpi-value c-green">${totalTeachers}</div>
          <div class="kpi-delta">Across all 4 departments</div>
          <div class="kpi-icon">👤</div>
        </div>
        <div class="kpi-card kpi-gold">
          <div class="kpi-label">Total Students</div>
          <div class="kpi-value c-gold">${allStudents.length}</div>
          <div class="kpi-delta"><span class="dn">▲ ${warned.length} under warning</span></div>
          <div class="kpi-icon">👥</div>
        </div>
        <div class="kpi-card kpi-red">
          <div class="kpi-label">Students Under Warning</div>
          <div class="kpi-value c-red">${warned.length}</div>
          <div class="kpi-delta">Across all departments</div>
          <div class="kpi-icon">⚠️</div>
        </div>
      </div>

      <div class="kpi-grid kpi-4">
        <div class="kpi-card kpi-gold">
          <div class="kpi-label">Total Tasks</div>
          <div class="kpi-value c-gold">${stats.total}</div>
          <div class="kpi-delta">All departments</div>
          <div class="kpi-icon">📋</div>
        </div>
        <div class="kpi-card kpi-green">
          <div class="kpi-label">Completed</div>
          <div class="kpi-value c-green">${stats.completed}</div>
          <div class="kpi-delta"><span class="up">✓ ${Math.round(stats.completed/stats.total*100)}% completion rate</span></div>
          <div class="kpi-icon">✅</div>
        </div>
        <div class="kpi-card kpi-purple">
          <div class="kpi-label">In Progress</div>
          <div class="kpi-value c-purple">${stats.in_progress}</div>
          <div class="kpi-delta">Currently active</div>
          <div class="kpi-icon">🔄</div>
        </div>
        <div class="kpi-card kpi-red">
          <div class="kpi-label">Pending Updates</div>
          <div class="kpi-value c-red">${pendingUpdates.length}</div>
          <div class="kpi-delta">From Chief Instructors</div>
          <div class="kpi-icon">📥</div>
        </div>
      </div>

      <div class="grid-4 mb-12">
        ${Object.values(APP.departments).map(d => this._deptCard(d)).join('')}
      </div>

      <div class="grid-60">
        <div class="grid-col">
          <div class="panel">
            <div class="panel-header">
              <h3>📥 Department Updates</h3>
              <span class="panel-tag">${APP.deptUpdates.length} UPDATES</span>
            </div>
            <div class="panel-body">
              ${APP.deptUpdates.map(u => this._updateItem(u)).join('')}
            </div>
          </div>
        </div>
        <div class="grid-col">
          <div class="panel">
            <div class="panel-header"><h3>⚠️ Students Under Warning</h3><span class="panel-tag">${warned.length} STUDENTS</span></div>
            <div class="panel-body">
              ${warned.length === 0
                ? '<div class="empty-state">No students currently under warning</div>'
                : warned.map(s => this._warnedStudentRow(s)).join('')
              }
            </div>
          </div>
          <div class="panel">
            <div class="panel-header"><h3>📊 Department Curriculum Progress</h3></div>
            <div class="panel-body">
              ${Object.values(APP.departments).map(d => `
                <div class="progress">
                  <div class="progress-label">
                    <span>${d.icon} ${d.name}</span>
                    <span>${d.curriculumPct}%</span>
                  </div>
                  <div class="progress-track">
                    <div class="progress-fill ${d.key === 'pp' ? 'pf-red' : d.key === 'av' ? 'pf-purple' : d.key === 'af' ? 'pf-green' : 'pf-teal'}"
                         style="width:${d.curriculumPct}%"></div>
                  </div>
                </div>`).join('')}
            </div>
          </div>
        </div>
      </div>`;

    document.getElementById('page-content').innerHTML = html;
  },

  /* ─── AMT: ALL DEPARTMENTS ─── */
  allDepartments() {
    let rows = '';
    Object.values(APP.departments).forEach(d => {
      const ts = APP.getTaskStats(d.key);
      const teachers = APP.teachers[d.key].length;
      const students = APP.students[d.key].length;
      const warned = APP.students[d.key].filter(s => s.warning).length;
      rows += `<tr>
        <td><div class="d-flex gap-6"><span style="font-size:1.1rem">${d.icon}</span><div>
          <div class="td-primary" style="color:${d.colorHex}">${d.name}</div>
          <div class="td-sub">${d.ci.name}</div>
        </div></div></td>
        <td>${teachers}</td>
        <td>${students}</td>
        <td>${warned > 0 ? `<span class="badge badge-red">${warned} warned</span>` : '<span class="badge badge-green">None</span>'}</td>
        <td>${ts.total}</td>
        <td>${ts.completed}</td>
        <td>${ts.in_progress}</td>
        <td><div class="progress-track" style="width:80px;display:inline-block"><div class="progress-fill ${d.key==='pp'?'pf-red':d.key==='av'?'pf-purple':d.key==='af'?'pf-green':'pf-teal'}" style="width:${d.curriculumPct}%"></div></div> <span style="font-size:.72rem;color:var(--muted)">${d.curriculumPct}%</span></td>
        <td><span style="font-family:'Barlow Condensed',sans-serif;font-weight:700;font-size:1.05rem;color:${d.colorHex}">${d.score}</span></td>
      </tr>`;
    });

    document.getElementById('page-content').innerHTML = `
      <div class="page-header">
        <div class="page-header-left">
          <div class="breadcrumb">EAU / AMT Head / Departments</div>
          <h1>All Departments</h1>
          <p>Overview of all 4 AMT departments and their current status</p>
        </div>
      </div>
      <div class="panel">
        <div class="panel-header"><h3>🏢 Department Overview</h3><span class="panel-tag">4 DEPARTMENTS</span></div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Department / Chief Instructor</th><th>Teachers</th><th>Students</th><th>Warnings</th><th>Tasks</th><th>Done</th><th>Active</th><th>Curriculum</th><th>Score</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>`;
  },

  /* ─── AMT: ALL TASKS ─── */
  allTasks() {
    const all = APP.getAllTasks();
    document.getElementById('page-content').innerHTML = `
      <div class="page-header">
        <div class="page-header-left">
          <div class="breadcrumb">EAU / AMT Head / Tasks</div>
          <h1>All Department Tasks</h1>
          <p>${all.length} tasks across all departments</p>
        </div>
      </div>
      <div class="filter-bar">
        <input type="text" id="task-search" placeholder="Search tasks..." oninput="filterTaskTable()" />
        <select id="task-dept-filter" onchange="filterTaskTable()">
          <option value="">All Departments</option>
          <option value="pp">🔥 Powerplant</option>
          <option value="av">📡 Avionics</option>
          <option value="af">🛩 Airframe</option>
          <option value="st">🔩 Structure</option>
        </select>
        <select id="task-status-filter" onchange="filterTaskTable()">
          <option value="">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>
      <div class="panel">
        <div class="table-wrap">
          <table class="data-table" id="all-tasks-table">
            <thead><tr><th>Task</th><th>Department</th><th>Assigned To</th><th>Category</th><th>Priority</th><th>Status</th><th>Deadline</th></tr></thead>
            <tbody id="all-tasks-tbody">${this._renderAllTaskRows(all)}</tbody>
          </table>
        </div>
      </div>`;
  },

  _renderAllTaskRows(tasks) {
    const today = new Date();
    return tasks.map(t => {
      const d = APP.departments[t.dept];
      const isOverdue = t.status !== 'completed' && new Date(t.deadline) < today;
      const dl = new Date(t.deadline).toLocaleDateString('en-GB', {day:'numeric',month:'short',year:'numeric'});
      return `<tr data-dept="${t.dept}" data-status="${t.status}" data-search="${t.title.toLowerCase()} ${t.assignedTo.toLowerCase()}">
        <td><div class="td-primary">${t.title}</div><div class="td-sub">${t.desc.slice(0,60)}…</div></td>
        <td><span style="color:${d.colorHex};font-family:'DM Mono',monospace;font-size:.72rem">${d.icon} ${d.name}</span></td>
        <td><div class="td-primary">${t.assignedTo}</div></td>
        <td>${APP.getCatBadge(t.category)}</td>
        <td>${APP.getPriorityBadge(t.priority)}</td>
        <td>${isOverdue ? '<span class="badge badge-red">Overdue</span>' : APP.getTaskStatusBadge(t.status)}</td>
        <td class="mono" style="font-size:.7rem;${isOverdue?'color:#fc8181':''}">${dl}</td>
      </tr>`;
    }).join('');
  },

  /* ─── AMT: WARNINGS ─── */
  warnings(role) {
    const isCI = ['pp','av','af','st'].includes(role);
    const students = isCI ? APP.students[role].filter(s => s.warning) : APP.getAllWarnedStudents();
    const deptLabel = isCI ? APP.departments[role].name + ' Department' : 'All Departments';

    document.getElementById('page-content').innerHTML = `
      <div class="page-header">
        <div class="page-header-left">
          <div class="breadcrumb">EAU / ${role === 'amt' ? 'AMT Head' : 'Chief Instructor'} / Warnings</div>
          <h1>Students Under Warning</h1>
          <p>${students.length} student(s) under warning — ${deptLabel}</p>
        </div>
      </div>
      ${students.length === 0 ? `
        <div class="panel"><div class="panel-body">
          <div class="empty-state"><div class="empty-icon">✅</div>No students are currently under warning.</div>
        </div></div>` : `
      <div class="panel">
        <div class="panel-header"><h3>⚠️ Warning Records</h3><span class="panel-tag">${students.length} ACTIVE</span></div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Student</th><th>ID</th><th>Department</th><th>Class</th><th>GPA</th><th>Attendance</th><th>Warning Type</th><th>Reason</th>${!isCI ? '<th>Actions</th>':''}</tr></thead>
            <tbody>
              ${students.map(s => {
                const d = APP.departments[s.dept];
                const wt = {academic:'Academic',attendance:'Attendance',conduct:'Conduct',safety:'Safety'};
                return `<tr>
                  <td><div class="td-primary">${s.name}</div></td>
                  <td class="mono" style="font-size:.7rem">${s.id}</td>
                  <td><span style="color:${d.colorHex};font-size:.78rem">${d.icon} ${d.name}</span></td>
                  <td>${s.class}</td>
                  <td><span style="color:${s.gpa < 3.0 ? '#fc8181' : '#4ade80'}">${s.gpa}</span></td>
                  <td><span style="color:${s.att < 80 ? '#fc8181' : '#4ade80'}">${s.att}%</span></td>
                  <td><span class="badge badge-red">${wt[s.warningType] || 'Academic'}</span></td>
                  <td style="font-size:.75rem;color:var(--muted);max-width:200px">${s.warningReason || 'See student record'}</td>
                  ${!isCI ? `<td><button class="btn btn-sm btn-ghost" onclick="resolveWarning('${s.dept}','${s.id}')">Resolve</button></td>` : ''}
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>`}`;
  },

  /* ─── AMT: STAFF MANAGEMENT ─── */
  staff() {
    document.getElementById('page-content').innerHTML = `
      <div class="page-header">
        <div class="page-header-left">
          <div class="breadcrumb">EAU / AMT Head / Staff</div>
          <h1>Staff Management</h1>
          <p>Assign official emails and department placements for all AMT staff</p>
        </div>
        <div class="page-header-right">
          <button class="btn btn-primary" onclick="openModal('modal-assign')">➕ Assign Staff Member</button>
        </div>
      </div>
      <div class="info-box" style="margin-bottom:1rem">
        <strong style="color:var(--white)">AMT Head Authority:</strong> You can assign official email accounts to any staff member and place them into any department. Chief Instructors are department heads; Instructors report to their Chief Instructor.
      </div>
      ${Object.values(APP.departments).map(d => {
        const teachers = APP.teachers[d.key];
        return `
          <div class="dept-section-header">
            <span style="font-size:1.3rem">${d.icon}</span>
            <div class="dept-section-title" style="color:${d.colorHex}">${d.name} Department</div>
            <span class="count-chip">${teachers.length} instructors</span>
          </div>
          <div class="panel" style="margin-bottom:1.2rem">
            <div class="panel-header">
              <h3>Chief Instructor</h3>
              <button class="btn btn-sm btn-primary" onclick="openEmailModal('${d.ci.name}','${d.ci.email}','${d.name}')">✉️ Email CI</button>
            </div>
            <div class="panel-body">
              <div class="staff-card">
                <div class="person-avatar" style="background:${d.ci.color}">${d.ci.avatar}</div>
                <div style="flex:1">
                  <div class="person-name">${d.ci.name}</div>
                  <div class="person-detail">${d.ci.email}</div>
                </div>
                <span class="badge badge-gold" style="background:rgba(232,160,32,.15);color:var(--gold2)">Chief Instructor</span>
              </div>
            </div>
            <div class="panel-header" style="border-top:1px solid var(--border)"><h3>Instructors / Teachers</h3></div>
            <div class="panel-body">
              ${teachers.map(t => `
                <div class="staff-card">
                  <div class="person-avatar" style="background:${t.color}">${t.avatar}</div>
                  <div style="flex:1">
                    <div class="person-name">${t.name}</div>
                    <div class="person-detail">${t.email} · ${t.subject}</div>
                  </div>
                  <span class="badge badge-blue">Instructor</span>
                </div>`).join('')}
            </div>
          </div>`;
      }).join('')}`;
  },

  /* ─── AMT: CONTACT SYSTEM ─── */
  contact() {
    const pendingUpdates = APP.deptUpdates.filter(u => !u.read);

    document.getElementById('page-content').innerHTML = `
      <div class="page-header">
        <div class="page-header-left">
          <div class="breadcrumb">EAU / AMT Head / Contact</div>
          <h1>Contact System</h1>
          <p>Email Chief Instructors directly and review department updates</p>
        </div>
      </div>
      <div class="grid-60">
        <div class="grid-col">
          <div class="panel">
            <div class="panel-header"><h3>✉️ Chief Instructors — Direct Email</h3></div>
            <div class="panel-body">
              <div class="contact-grid">
                ${Object.values(APP.departments).map(d => `
                  <div class="contact-card">
                    <div class="contact-dept-tag" style="background:${APP.getDeptBgColor(d.key)};color:${d.colorHex}">${d.icon} ${d.name}</div>
                    <div class="contact-avatar" style="background:${d.ci.color}">${d.ci.avatar}</div>
                    <div class="contact-name">${d.ci.name}</div>
                    <div class="contact-role">Chief Instructor — ${d.name} Dept</div>
                    <div class="contact-email">${d.ci.email}</div>
                    <div class="contact-actions">
                      <button class="btn btn-primary btn-sm" onclick="openEmailModal('${d.ci.name}','${d.ci.email}','${d.name}')">✉️ Email</button>
                      <button class="btn btn-ghost btn-sm" onclick="openEmailModal('${d.ci.name}','${d.ci.email}','${d.name}','Task Update Required')">📋 Task Follow-up</button>
                    </div>
                  </div>`).join('')}
              </div>
            </div>
          </div>

          <div class="panel">
            <div class="panel-header"><h3>📨 Sent Messages Log</h3><span class="panel-tag">${APP.messages.length} SENT</span></div>
            <div class="panel-body message-log">
              ${APP.messages.length === 0
                ? '<div class="empty-state">No messages sent yet.</div>'
                : APP.messages.map(m => `
                    <div class="msg-item sent">
                      <div class="msg-meta">
                        <span class="msg-from">To: ${m.to}</span>
                        <span class="msg-to">${m.toEmail}</span>
                        <span class="msg-time">${m.timestamp}</span>
                      </div>
                      <div class="msg-subject">${m.subject}</div>
                      <div class="msg-body">${m.body}</div>
                    </div>`).join('')}
            </div>
          </div>
        </div>

        <div class="grid-col">
          <div class="panel">
            <div class="panel-header">
              <h3>📥 Department Updates Received</h3>
              <span class="panel-tag">${pendingUpdates.length} UNREAD</span>
            </div>
            <div class="panel-body">
              ${APP.deptUpdates.length === 0
                ? '<div class="empty-state">No updates received.</div>'
                : APP.deptUpdates.map(u => this._updateItem(u, true)).join('')}
            </div>
          </div>
        </div>
      </div>`;
  },

  /* ─── AMT: REPORTS ─── */
  reports() {
    const stats = {};
    Object.keys(APP.tasks).forEach(k => { stats[k] = APP.getTaskStats(k); });

    document.getElementById('page-content').innerHTML = `
      <div class="page-header">
        <div class="page-header-left">
          <div class="breadcrumb">EAU / AMT Head / Reports</div>
          <h1>Department Reports</h1>
          <p>Task completion, curriculum progress and performance by department</p>
        </div>
      </div>
      <div class="panel mb-12">
        <div class="panel-header"><h3>📊 Task Statistics by Department</h3></div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Department</th><th>Chief Instructor</th><th>Total Tasks</th><th>Completed</th><th>In Progress</th><th>Pending</th><th>Overdue</th><th>Completion Rate</th></tr></thead>
            <tbody>
              ${Object.values(APP.departments).map(d => {
                const s = stats[d.key];
                const rate = s.total > 0 ? Math.round(s.completed / s.total * 100) : 0;
                return `<tr>
                  <td><span style="color:${d.colorHex}">${d.icon} ${d.name}</span></td>
                  <td>${d.ci.name}</td>
                  <td><strong>${s.total}</strong></td>
                  <td class="c-green">${s.completed}</td>
                  <td class="c-gold">${s.in_progress}</td>
                  <td class="c-blue">${s.pending}</td>
                  <td class="c-red">${s.overdue}</td>
                  <td>
                    <div class="d-flex gap-6">
                      <div class="progress-track" style="width:70px">
                        <div class="progress-fill ${d.key==='pp'?'pf-red':d.key==='av'?'pf-purple':d.key==='af'?'pf-green':'pf-teal'}" style="width:${rate}%"></div>
                      </div>
                      <span style="font-size:.72rem">${rate}%</span>
                    </div>
                  </td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
      <div class="grid-2">
        ${Object.values(APP.departments).map(d => {
          const s = stats[d.key];
          const pf = d.key==='pp'?'pf-red':d.key==='av'?'pf-purple':d.key==='af'?'pf-green':'pf-teal';
          return `
          <div class="panel mb-0">
            <div class="panel-header"><h3>${d.icon} ${d.name} — Task Breakdown</h3></div>
            <div class="panel-body">
              <div class="progress"><div class="progress-label"><span>Completed</span><span>${s.completed}/${s.total}</span></div><div class="progress-track"><div class="progress-fill pf-green" style="width:${s.total?s.completed/s.total*100:0}%"></div></div></div>
              <div class="progress"><div class="progress-label"><span>In Progress</span><span>${s.in_progress}/${s.total}</span></div><div class="progress-track"><div class="progress-fill pf-gold" style="width:${s.total?s.in_progress/s.total*100:0}%"></div></div></div>
              <div class="progress"><div class="progress-label"><span>Curriculum Progress</span><span>${d.curriculumPct}%</span></div><div class="progress-track"><div class="progress-fill ${pf}" style="width:${d.curriculumPct}%"></div></div></div>
            </div>
          </div>`;
        }).join('')}
      </div>`;
  },

  /* ─── CI DASHBOARD ─── */
  ciDashboard(role) {
    const dept = APP.departments[role];
    const teachers = APP.teachers[role];
    const students = APP.students[role];
    const classes = APP.classes[role];
    const tasks = APP.tasks[role];
    const warned = students.filter(s => s.warning);
    const ts = APP.getTaskStats(role);
    const pf = role==='pp'?'pf-red':role==='av'?'pf-purple':role==='af'?'pf-green':'pf-teal';

    document.getElementById('page-content').innerHTML = `
      <div class="page-header">
        <div class="page-header-left">
          <div class="breadcrumb">EAU / ${dept.name} / Dashboard</div>
          <h1>${dept.icon} ${dept.name} Department</h1>
          <p>Chief Instructor: ${APP.roles[role].name} · Semester 2, 2024/25</p>
        </div>
        <div class="page-header-right">
          <button class="btn btn-primary btn-sm" onclick="openModal('modal-task');prepTaskModal()">➕ New Task</button>
          <button class="btn btn-ghost btn-sm" onclick="openModal('modal-update')">📤 Submit Update</button>
        </div>
      </div>

      <div class="kpi-grid kpi-4">
        <div class="kpi-card kpi-gold">
          <div class="kpi-label">Dept Score</div>
          <div class="kpi-value c-gold">${dept.score}</div>
          <div class="kpi-delta"><span class="up">▲ 1.8</span> this semester</div>
          <div class="kpi-icon">⭐</div>
        </div>
        <div class="kpi-card kpi-blue">
          <div class="kpi-label">Teachers</div>
          <div class="kpi-value c-blue">${teachers.length}</div>
          <div class="kpi-delta">${classes.length} active classes</div>
          <div class="kpi-icon">👤</div>
        </div>
        <div class="kpi-card kpi-green">
          <div class="kpi-label">Students</div>
          <div class="kpi-value c-green">${students.length}</div>
          <div class="kpi-delta">${warned.length > 0 ? `<span class="dn">${warned.length} under warning</span>` : '✓ All students in good standing'}</div>
          <div class="kpi-icon">👥</div>
        </div>
        <div class="kpi-card kpi-purple">
          <div class="kpi-label">Active Tasks</div>
          <div class="kpi-value c-purple">${ts.pending + ts.in_progress}</div>
          <div class="kpi-delta">${ts.completed} completed · ${ts.overdue} overdue</div>
          <div class="kpi-icon">📋</div>
        </div>
      </div>

      <div class="grid-60">
        <div class="grid-col">
          <div class="panel">
            <div class="panel-header"><h3>📊 Department Overview</h3></div>
            <div class="panel-body">
              <div style="font-size:.78rem;font-weight:600;margin-bottom:.75rem">Curriculum Progress</div>
              <div class="progress">
                <div class="progress-label"><span>Overall Curriculum</span><span>${dept.curriculumPct}%</span></div>
                <div class="progress-track"><div class="progress-fill ${pf}" style="width:${dept.curriculumPct}%"></div></div>
              </div>
              <hr class="divider" />
              <div style="font-size:.78rem;font-weight:600;margin-bottom:.75rem">Task Breakdown</div>
              <div class="d-flex j-sb mt-4 mb-8 text-sm"><span>✅ Completed</span><strong class="c-green">${ts.completed}</strong></div>
              <div class="d-flex j-sb mt-4 mb-8 text-sm"><span>🔄 In Progress</span><strong class="c-gold">${ts.in_progress}</strong></div>
              <div class="d-flex j-sb mt-4 mb-8 text-sm"><span>⏳ Pending</span><strong class="c-blue">${ts.pending}</strong></div>
              <div class="d-flex j-sb mt-4 text-sm"><span>🔴 Overdue</span><strong class="c-red">${ts.overdue}</strong></div>
            </div>
          </div>
          ${warned.length > 0 ? `
          <div class="panel">
            <div class="panel-header"><h3>⚠️ Students Under Warning</h3><span class="panel-tag">${warned.length}</span></div>
            <div class="panel-body">
              ${warned.map(s => this._warnedStudentRow(s, true)).join('')}
            </div>
          </div>` : ''}
        </div>

        <div class="grid-col">
          <div class="panel">
            <div class="panel-header">
              <h3>✅ Recent Tasks</h3>
              <button class="btn btn-sm btn-ghost" onclick="navigate('tasks')">View All</button>
            </div>
            <div class="panel-body">
              ${tasks.slice(0, 4).map(t => this._taskCard(t, true)).join('')}
            </div>
          </div>
          <div class="panel">
            <div class="panel-header">
              <h3>👤 Teachers</h3>
              <button class="btn btn-sm btn-ghost" onclick="navigate('teachers')">Manage</button>
            </div>
            <div class="panel-body">
              ${teachers.slice(0,3).map(t => `
                <div class="person-card" style="margin-bottom:.55rem">
                  <div class="person-avatar" style="background:${t.color}">${t.avatar}</div>
                  <div class="person-info">
                    <div class="person-name">${t.name}</div>
                    <div class="person-detail">${t.subject} · ${t.taskCount} tasks</div>
                  </div>
                  <span class="badge ${t.score >= 90 ? 'badge-green' : 'badge-yellow'}">${t.score >= 90 ? 'Excellent' : 'Good'}</span>
                </div>`).join('')}
            </div>
          </div>
        </div>
      </div>`;
  },

  /* ─── CI: TEACHERS ─── */
  teachers(role) {
    const teachers = APP.teachers[role];
    const dept = APP.departments[role];

    document.getElementById('page-content').innerHTML = `
      <div class="page-header">
        <div class="page-header-left">
          <div class="breadcrumb">EAU / ${dept.name} / Teachers</div>
          <h1>Teachers Management</h1>
          <p>${teachers.length} instructors in ${dept.name} department</p>
        </div>
        <div class="page-header-right">
          <button class="btn btn-primary" onclick="openModal('modal-teacher')">➕ Add Teacher</button>
        </div>
      </div>
      <div class="grid-2" id="teachers-grid">
        ${teachers.map(t => `
          <div class="panel mb-0">
            <div class="panel-body">
              <div class="d-flex gap-8 mb-8">
                <div class="person-avatar" style="background:${t.color};width:48px;height:48px;font-size:.95rem">${t.avatar}</div>
                <div style="flex:1">
                  <div style="font-family:'Barlow Condensed',sans-serif;font-weight:700;font-size:1.1rem">${t.name}</div>
                  <div class="text-muted text-sm">${t.subject}</div>
                </div>
                <span class="badge ${t.score >= 90 ? 'badge-green' : 'badge-yellow'}">${t.score >= 90 ? 'Excellent' : 'Good'}</span>
              </div>
              <hr class="divider" />
              <div class="d-flex j-sb text-sm mb-8"><span class="text-muted">Email</span><span class="mono" style="font-size:.72rem;color:var(--gold2)">${t.email}</span></div>
              <div class="d-flex j-sb text-sm mb-8"><span class="text-muted">Phone</span><span>${t.phone}</span></div>
              <div class="d-flex j-sb text-sm mb-8"><span class="text-muted">Tasks Assigned</span><strong>${t.taskCount}</strong></div>
              <div class="d-flex j-sb text-sm">
                <span class="text-muted">Performance Score</span>
                <span style="font-family:'Barlow Condensed',sans-serif;font-weight:700;font-size:1.1rem;color:${t.score>=90?'#4ade80':'#f5b845'}">${t.score}</span>
              </div>
              <hr class="divider" />
              <div class="d-flex gap-4">
                <button class="btn btn-primary btn-sm" onclick="openTaskModalForTeacher('${t.name}')">➕ Assign Task</button>
                <button class="btn btn-ghost btn-sm" onclick="showToast('${t.name}: ${t.email}','info')">✉️ Email</button>
              </div>
            </div>
          </div>`).join('')}
      </div>`;
  },

  /* ─── CI: STUDENTS ─── */
  students(role) {
    const students = APP.students[role];
    const dept = APP.departments[role];
    const classes = APP.classes[role];

    document.getElementById('page-content').innerHTML = `
      <div class="page-header">
        <div class="page-header-left">
          <div class="breadcrumb">EAU / ${dept.name} / Students</div>
          <h1>Students Management</h1>
          <p>${students.length} students in ${dept.name} department</p>
        </div>
        <div class="page-header-right">
          <button class="btn btn-primary" onclick="openStudentModal('${role}')">➕ Add Student</button>
        </div>
      </div>
      <div class="filter-bar">
        <input type="text" placeholder="Search students..." oninput="filterStudentTable(this.value,'${role}')" />
        <select onchange="filterStudentTable(document.querySelector('.filter-bar input').value,'${role}',this.value)">
          <option value="">All Classes</option>
          ${classes.map(c => `<option value="${c.name}">${c.name}</option>`).join('')}
        </select>
      </div>
      <div class="panel">
        <div class="table-wrap">
          <table class="data-table" id="students-table">
            <thead><tr><th>Student</th><th>ID</th><th>Class</th><th>Year</th><th>GPA</th><th>Attendance</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody id="students-tbody">
              ${this._renderStudentRows(students, role)}
            </tbody>
          </table>
        </div>
      </div>`;
  },

  _renderStudentRows(students, role) {
    return students.map(s => {
      const ini = s.name.split(' ').map(x => x[0]).join('').slice(0,2);
      const col = s.warning ? '#c0392b' : s.gpa >= 3.5 ? '#1a7a46' : '#1565c0';
      return `<tr data-name="${s.name.toLowerCase()}" data-class="${s.class}">
        <td>
          <div class="d-flex gap-6">
            <div class="person-avatar" style="background:${col};width:28px;height:28px;font-size:.62rem">${ini}</div>
            <div><div class="td-primary">${s.name}</div><div class="td-sub">${s.email}</div></div>
          </div>
        </td>
        <td class="mono" style="font-size:.7rem">${s.id}</td>
        <td>${s.class}</td>
        <td>${s.year}</td>
        <td><span style="color:${s.gpa < 2.5 ? '#fc8181' : s.gpa >= 3.5 ? '#4ade80' : '#f5b845'};font-weight:600">${s.gpa}</span></td>
        <td><span style="color:${s.att < 75 ? '#fc8181' : s.att >= 90 ? '#4ade80' : '#f5b845'}">${s.att}%</span></td>
        <td>${s.warning
          ? '<span class="badge badge-red">Under Warning</span>'
          : '<span class="badge badge-green">Good Standing</span>'}</td>
        <td class="td-actions">
          ${!s.warning
            ? `<button class="btn btn-sm btn-warning" onclick="openWarningModal('${role}','${s.id}','${s.name}')">⚠️ Issue Warning</button>`
            : `<button class="btn btn-sm btn-success" onclick="resolveWarning('${role}','${s.id}')">✓ Resolve</button>`}
        </td>
      </tr>`;
    }).join('');
  },

  /* ─── CI: CLASSES ─── */
  classes(role) {
    const classes = APP.classes[role];
    const dept = APP.departments[role];
    document.getElementById('page-content').innerHTML = `
      <div class="page-header">
        <div class="page-header-left">
          <div class="breadcrumb">EAU / ${dept.name} / Classes</div>
          <h1>Classes</h1>
          <p>${classes.length} active classes in ${dept.name} department</p>
        </div>
        <div class="page-header-right">
          <button class="btn btn-ghost" onclick="showToast('Class management coming soon','info')">➕ Add Class</button>
        </div>
      </div>
      <div class="panel">
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Class</th><th>Instructor</th><th>Schedule</th><th>Room</th><th>Students</th><th>Status</th></tr></thead>
            <tbody>
              ${classes.map(c => `<tr>
                <td><div class="td-primary" style="font-family:'Barlow Condensed',sans-serif;font-size:1.05rem">${c.name}</div></td>
                <td>${c.instructor}</td>
                <td class="mono" style="font-size:.72rem">${c.schedule}</td>
                <td>${c.room}</td>
                <td><strong>${c.students}</strong> students</td>
                <td><span class="badge badge-green">Active</span></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>`;
  },

  /* ─── CI: TASKS ─── */
  tasks(role) {
    const tasks = APP.tasks[role];
    const dept = APP.departments[role];
    const teachers = APP.teachers[role];
    const today = new Date();
    document.getElementById('page-content').innerHTML = `
      <div class="page-header">
        <div class="page-header-left">
          <div class="breadcrumb">EAU / ${dept.name} / Tasks</div>
          <h1>Task Management</h1>
          <p>${tasks.length} tasks in ${dept.name} department</p>
        </div>
        <div class="page-header-right">
          <button class="btn btn-primary" onclick="openModal('modal-task');prepTaskModal()">➕ Create Task</button>
        </div>
      </div>
      <div class="filter-bar">
        <input type="text" placeholder="Search tasks..." oninput="filterTaskCards(this.value)" />
        <select onchange="filterTaskByStatus(this.value)">
          <option value="">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        <select onchange="filterTaskByAssignee(this.value)">
          <option value="">All Instructors</option>
          ${teachers.map(t => `<option value="${t.name}">${t.name}</option>`).join('')}
        </select>
      </div>
      <div id="tasks-container">
        ${tasks.map(t => this._taskCard(t, false, role)).join('') || '<div class="empty-state"><div class="empty-icon">📋</div>No tasks yet. Create your first task.</div>'}
      </div>`;
  },

  /* ─── CI: UPDATES ─── */
  updates(role) {
    const dept = APP.departments[role];
    const myUpdates = APP.deptUpdates.filter(u => u.dept === role);
    document.getElementById('page-content').innerHTML = `
      <div class="page-header">
        <div class="page-header-left">
          <div class="breadcrumb">EAU / ${dept.name} / Updates</div>
          <h1>Department Updates</h1>
          <p>Submit updates, reports and requests to the AMT Head</p>
        </div>
        <div class="page-header-right">
          <button class="btn btn-gold" onclick="openModal('modal-update')">📤 Submit New Update</button>
        </div>
      </div>
      <div class="grid-60">
        <div class="panel mb-0">
          <div class="panel-header"><h3>📤 Submitted Updates</h3><span class="panel-tag">${myUpdates.length} TOTAL</span></div>
          <div class="panel-body">
            ${myUpdates.length === 0
              ? '<div class="empty-state"><div class="empty-icon">📤</div>No updates submitted yet.</div>'
              : myUpdates.map(u => this._updateItem(u, false, true)).join('')}
          </div>
        </div>
        <div class="grid-col">
          <div class="info-box">
            <strong style="color:var(--white)">How it works:</strong><br>
            Submit an update to keep the AMT Head informed about department progress, issues, curriculum changes, resource needs, or student incidents. Updates are delivered as email notifications and appear in the AMT Head's dashboard immediately.
          </div>
          <div class="panel mb-0">
            <div class="panel-header"><h3>Update Categories</h3></div>
            <div class="panel-body">
              <div class="d-flex gap-6 mb-8"><span class="cat-badge cat-curriculum">Curriculum</span><span class="text-sm text-muted">Module progress, changes, reviews</span></div>
              <div class="d-flex gap-6 mb-8"><span class="cat-badge cat-evaluation">Performance</span><span class="text-sm text-muted">Student & instructor performance reports</span></div>
              <div class="d-flex gap-6 mb-8"><span class="cat-badge cat-maintenance">Incident</span><span class="text-sm text-muted">Safety, disciplinary incidents</span></div>
              <div class="d-flex gap-6 mb-8"><span class="cat-badge cat-admin">Resource Request</span><span class="text-sm text-muted">Equipment, materials, budget</span></div>
              <div class="d-flex gap-6"><span class="cat-badge cat-class">General Update</span><span class="text-sm text-muted">Other department communications</span></div>
            </div>
          </div>
        </div>
      </div>`;
  },

  /* ─── SHARED: CI WARNINGS PAGE ─── */
  ciWarnings(role) { this.warnings(role); },

  /* ─── HELPERS ─── */
  _deptCard(d) {
    const ts = APP.getTaskStats(d.key);
    const teachers = APP.teachers[d.key].length;
    const students = APP.students[d.key].length;
    const warned = APP.students[d.key].filter(s => s.warning).length;
    const pf = d.key==='pp'?'pf-red':d.key==='av'?'pf-purple':d.key==='af'?'pf-green':'pf-teal';
    return `
      <div class="dept-card ${d.deptClass}" style="cursor:pointer" onclick="">
        <div class="dept-card-body">
          <div class="dept-icon">${d.icon}</div>
          <div class="dept-name" style="color:${d.colorHex}">${d.name}</div>
          <div class="dept-ci">${d.ci.name}</div>
          <div class="dept-score" style="color:${d.colorHex}">${d.score}</div>
          <div class="progress mb-0">
            <div class="progress-label"><span style="font-size:.7rem">Curriculum</span><span>${d.curriculumPct}%</span></div>
            <div class="progress-track"><div class="progress-fill ${pf}" style="width:${d.curriculumPct}%"></div></div>
          </div>
          <div class="dept-stats">
            <div class="dept-stat"><div class="v">${ts.total}</div><div class="l">Tasks</div></div>
            <div class="dept-stat"><div class="v" style="color:${ts.overdue>0?'#fc8181':'inherit'}">${ts.overdue}</div><div class="l">Overdue</div></div>
            <div class="dept-stat"><div class="v">${teachers}</div><div class="l">Teachers</div></div>
            <div class="dept-stat"><div class="v ${warned>0?'c-red':''}">${warned > 0 ? warned + ' ⚠' : students}</div><div class="l">${warned > 0 ? 'Warned' : 'Students'}</div></div>
          </div>
        </div>
      </div>`;
  },

  _taskCard(task, compact, role) {
    const today = new Date();
    const isOverdue = task.status !== 'completed' && new Date(task.deadline) < today;
    const cls = isOverdue ? 'task-overdue' : task.status === 'in_progress' ? 'task-in-progress' : task.status === 'completed' ? 'task-completed' : 'task-pending';
    const dl = new Date(task.deadline).toLocaleDateString('en-GB', {day:'numeric',month:'short',year:'numeric'});
    return `
      <div class="task-card ${cls}" onclick="viewTask('${task.id}','${role || APP.currentRole}')" data-title="${task.title.toLowerCase()}" data-status="${task.status}" data-assignee="${task.assignedTo.toLowerCase()}">
        <div class="d-flex j-sb mb-8">
          <div class="task-title">${task.title}</div>
          ${isOverdue ? '<span class="badge badge-red">Overdue</span>' : APP.getTaskStatusBadge(task.status)}
        </div>
        ${!compact ? `<div class="task-desc">${task.desc}</div>` : ''}
        <div class="task-meta">
          ${APP.getCatBadge(task.category)}
          ${APP.getPriorityBadge(task.priority)}
          <span class="task-assignee">👤 ${task.assignedTo}</span>
          <span class="task-deadline">📅 ${dl}</span>
        </div>
      </div>`;
  },

  _updateItem(u, showReply, showStatus) {
    const d = APP.departments[u.dept];
    const priorityBadge = u.priority === 'urgent'
      ? '<span class="badge badge-red">Urgent</span>'
      : '<span class="badge badge-grey">Normal</span>';
    const catColors = { curriculum:'cat-curriculum', performance:'cat-evaluation', incident:'cat-maintenance', request:'cat-admin', general:'cat-class' };
    return `
      <div class="update-item ${u.priority === 'urgent' ? 'urgent' : 'new'}" style="margin-bottom:.6rem">
        <div class="update-icon" style="background:${APP.getDeptBgColor(u.dept)}">
          ${u.priority === 'urgent' ? '🔴' : '📝'}
        </div>
        <div class="update-body" style="flex:1">
          <h4>${u.subject}</h4>
          <p>${u.message.slice(0,80)}${u.message.length > 80 ? '…' : ''}</p>
          <div class="d-flex gap-4" style="margin-top:.4rem">
            <span class="cat-badge ${catColors[u.category] || 'cat-admin'}">${u.category}</span>
            ${priorityBadge}
          </div>
        </div>
        <div class="update-meta">
          <span class="update-dept-tag" style="background:${APP.getDeptBgColor(u.dept)};color:${d.colorHex}">${d.icon} ${d.name}</span>
          <div class="update-time">${u.timestamp}</div>
          ${showReply ? `<button class="btn btn-sm btn-primary" style="margin-top:.4rem" onclick="openEmailModal('${u.from}','${u.fromEmail}','${d.name}','RE: ${u.subject}')">Reply</button>` : ''}
        </div>
      </div>`;
  },

  _warnedStudentRow(s, withAction) {
    const d = APP.departments[s.dept];
    return `
      <div class="warning-card">
        <span style="font-size:1.2rem">⚠️</span>
        <div style="flex:1">
          <div style="font-weight:600;font-size:.84rem">${s.name}</div>
          <div class="text-muted text-xs">${s.id} · ${d.icon} ${d.name} · GPA: ${s.gpa} · Att: ${s.att}%</div>
          <div class="text-muted text-xs" style="margin-top:.15rem">${s.warningReason || 'Academic warning'}</div>
        </div>
        ${withAction ? `<button class="btn btn-sm btn-success" onclick="resolveWarning('${s.dept}','${s.id}')">Resolve</button>` : ''}
      </div>`;
  }
};
