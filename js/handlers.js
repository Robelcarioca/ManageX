/* ════════════════════════════════════════
   handlers.js — Event Handlers & Actions
════════════════════════════════════════ */

/* ─── MODALS ─── */
function openModal(id) {
  document.getElementById(id).classList.add('open');
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}
function closeModalOutside(e, id) {
  if (e.target.id === id) closeModal(id);
}

/* ─── ROLE SELECT ─── */
function selectRole(el, role) {
  document.querySelectorAll('.role-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  APP.currentRole = role;
  document.getElementById('login-email').value = APP.roleEmails[role] || '';
}

/* ─── NOTIFICATIONS ─── */
function toggleNotifications() {
  const panel = document.getElementById('notif-panel');
  panel.classList.toggle('open');
  if (panel.classList.contains('open')) {
    // Mark all as read
    const role = APP.currentRole;
    if (APP.notifications[role]) {
      APP.notifications[role].forEach(n => n.unread = false);
      Render.notifications();
    }
  }
}
function markNotifRead(id) {
  const role = APP.currentRole;
  const n = (APP.notifications[role] || []).find(n => n.id === id);
  if (n) n.unread = false;
  Render.notifications();
}

/* ─── TASK MODAL ─── */
function prepTaskModal(preAssign) {
  const role = APP.currentRole;
  if (!['pp','av','af','st'].includes(role)) return;
  const teachers = APP.teachers[role];
  const sel = document.getElementById('task-assign');
  sel.innerHTML = '<option value="">— Select instructor —</option>' +
    teachers.map(t => `<option value="${t.name}" ${t.name === preAssign ? 'selected' : ''}>${t.name} — ${t.subject}</option>`).join('');

  // Default deadline: 2 weeks from now
  const d = new Date();
  d.setDate(d.getDate() + 14);
  document.getElementById('task-deadline').value = d.toISOString().split('T')[0];

  // Clear fields
  document.getElementById('task-title').value = '';
  document.getElementById('task-desc').value = '';
  document.getElementById('task-priority').value = 'medium';
  document.getElementById('task-status').value = 'pending';
  document.getElementById('modal-task-title').textContent = `📋 Create New Task — ${APP.departments[role].name}`;
}

function openTaskModalForTeacher(teacherName) {
  openModal('modal-task');
  prepTaskModal(teacherName);
}

function submitTask() {
  const title = document.getElementById('task-title').value.trim();
  const desc  = document.getElementById('task-desc').value.trim();
  const who   = document.getElementById('task-assign').value;
  const dl    = document.getElementById('task-deadline').value;
  const cat   = document.getElementById('task-category').value;
  const prio  = document.getElementById('task-priority').value;
  const stat  = document.getElementById('task-status').value;
  const role  = APP.currentRole;

  if (!title) { showToast('Please enter a task title', 'error'); return; }
  if (!who)   { showToast('Please select an instructor', 'error'); return; }
  if (!dl)    { showToast('Please set a deadline', 'error'); return; }

  const newTask = {
    id: 'tk-' + Date.now(),
    title, desc: desc || 'No description provided.',
    assignedTo: who,
    category: cat, priority: prio, status: stat,
    deadline: dl,
    createdBy: APP.roles[role].name,
    createdAt: new Date().toISOString().split('T')[0]
  };

  APP.tasks[role].unshift(newTask);

  // Update teacher task count
  const teacher = APP.teachers[role].find(t => t.name === who);
  if (teacher) teacher.taskCount++;

  // Add notification
  const deptName = APP.departments[role].name;
  const notif = {
    id: 'n-' + Date.now(),
    icon: '📋',
    title: `New task assigned: ${title}`,
    body: `Assigned to ${who} — Deadline: ${new Date(dl).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})}`,
    time: 'Just now',
    unread: true,
    type: 'task'
  };
  if (!APP.notifications.amt) APP.notifications.amt = [];
  APP.notifications.amt.unshift({
    id: 'n-amt-' + Date.now(),
    icon: '📋',
    title: `New task in ${deptName}: ${title.slice(0,40)}`,
    body: `${APP.roles[role].name} → ${who}`,
    time: 'Just now',
    unread: true,
    type: 'task'
  });

  // Add dept update to AMT feed
  APP.deptUpdates.unshift({
    id: 'upd-' + Date.now(),
    dept: role,
    subject: `New Task Created: ${title}`,
    category: cat,
    message: `Task assigned to ${who}. Deadline: ${dl}. Priority: ${prio}. ${desc}`,
    priority: prio === 'critical' ? 'urgent' : 'normal',
    from: APP.roles[role].name,
    fromEmail: APP.roleEmails[role],
    timestamp: new Date().toLocaleString('en-GB'),
    read: false
  });

  closeModal('modal-task');
  showToast(`✅ Task "${title.slice(0,30)}" created and assigned to ${who}`, 'success');

  // Re-render current page
  if (APP.currentPage === 'tasks') navigate('tasks');
  else if (APP.currentPage === 'dashboard') navigate('dashboard');

  Render.notifications();
}

/* ─── STUDENT MODAL ─── */
function openStudentModal(role) {
  const classes = APP.classes[role || APP.currentRole];
  const sel = document.getElementById('student-class');
  sel.innerHTML = '<option value="">— Select class —</option>' +
    classes.map(c => `<option>${c.name}</option>`).join('');
  document.getElementById('student-warning').checked = false;
  ['student-name','student-id','student-email','student-phone'].forEach(id => {
    document.getElementById(id).value = '';
  });
  openModal('modal-student');
}

function submitStudent() {
  const name  = document.getElementById('student-name').value.trim();
  const id    = document.getElementById('student-id').value.trim();
  const cls   = document.getElementById('student-class').value;
  const yr    = document.getElementById('student-year').value;
  const email = document.getElementById('student-email').value.trim();
  const phone = document.getElementById('student-phone').value.trim();
  const gpa   = parseFloat(document.getElementById('student-gpa').value) || 0.0;
  const att   = parseFloat(document.getElementById('student-att').value) || 100;
  const warn  = document.getElementById('student-warning').checked;
  const role  = APP.currentRole;

  if (!name) { showToast('Please enter student name', 'error'); return; }
  if (!id)   { showToast('Please enter student ID', 'error'); return; }

  const newStudent = {
    id, name, class: cls || (APP.classes[role][0]?.name || ''), year: yr,
    gpa, att, warning: warn, email, phone,
    ...(warn ? { warningReason: 'Manually flagged on enrollment', warningType: 'academic' } : {})
  };

  APP.students[role].push(newStudent);
  closeModal('modal-student');
  showToast(`✅ Student "${name}" added to ${APP.departments[role].name} department`, 'success');

  if (APP.currentPage === 'students') navigate('students');
  else if (APP.currentPage === 'dashboard') navigate('dashboard');
}

/* ─── TEACHER MODAL ─── */
function submitTeacher() {
  const name    = document.getElementById('teacher-name').value.trim();
  const email   = document.getElementById('teacher-email').value.trim();
  const subject = document.getElementById('teacher-subject').value.trim();
  const phone   = document.getElementById('teacher-phone').value.trim();
  const role    = APP.currentRole;

  if (!name)    { showToast('Please enter teacher name', 'error'); return; }
  if (!email)   { showToast('Please enter official email', 'error'); return; }
  if (!subject) { showToast('Please enter subject', 'error'); return; }

  const ini = name.split(' ').map(x => x[0]).join('').slice(0,2).toUpperCase();
  const colors = ['#c0392b','#1a7a46','#1565c0','#5c35c2','#006064','#7a5000'];
  const col = colors[APP.teachers[role].length % colors.length];

  APP.teachers[role].push({
    id: 'tch-' + Date.now(),
    name, email, subject, phone,
    avatar: ini, color: col,
    taskCount: 0, score: 80
  });

  closeModal('modal-teacher');
  showToast(`✅ Teacher "${name}" added to ${APP.departments[role].name} department`, 'success');

  if (APP.currentPage === 'teachers') navigate('teachers');
  else if (APP.currentPage === 'dashboard') navigate('dashboard');
}

/* ─── DEPARTMENT UPDATE ─── */
function submitDeptUpdate() {
  const subject  = document.getElementById('update-subject').value.trim();
  const message  = document.getElementById('update-message').value.trim();
  const category = document.getElementById('update-category').value;
  const priority = document.getElementById('update-priority').value;
  const role     = APP.currentRole;

  if (!subject) { showToast('Please enter a subject', 'error'); return; }
  if (!message) { showToast('Please enter a message', 'error'); return; }

  const newUpdate = {
    id: 'upd-' + Date.now(),
    dept: role,
    subject, message, category, priority,
    from: APP.roles[role].name,
    fromEmail: APP.roleEmails[role],
    timestamp: new Date().toLocaleString('en-GB'),
    read: false
  };

  APP.deptUpdates.unshift(newUpdate);

  // Notify AMT Head
  if (!APP.notifications.amt) APP.notifications.amt = [];
  APP.notifications.amt.unshift({
    id: 'n-' + Date.now(),
    icon: priority === 'urgent' ? '🔴' : '📝',
    title: `Dept Update: ${subject}`,
    body: `From ${APP.roles[role].name} (${APP.departments[role].name})`,
    time: 'Just now',
    unread: true,
    type: 'update'
  });

  closeModal('modal-update');
  showToast(`📤 Update submitted to AMT Head successfully`, 'success');

  document.getElementById('update-subject').value = '';
  document.getElementById('update-message').value = '';

  if (APP.currentPage === 'updates') navigate('updates');
}

/* ─── WARNING MODAL ─── */
function openWarningModal(role, studentId, studentName) {
  document.getElementById('warning-student-name').value = studentName;
  document.getElementById('warning-student-id').value = studentId;
  document.getElementById('warning-details').value = '';
  // Store role for submit
  document.getElementById('modal-warning').dataset.role = role;
  openModal('modal-warning');
}

function submitWarning() {
  const studentId = document.getElementById('warning-student-id').value;
  const type      = document.getElementById('warning-type').value;
  const details   = document.getElementById('warning-details').value.trim();
  const role      = document.getElementById('modal-warning').dataset.role || APP.currentRole;

  if (!details) { showToast('Please describe the warning reason', 'error'); return; }

  const student = APP.students[role].find(s => s.id === studentId);
  if (!student) { showToast('Student not found', 'error'); return; }

  student.warning = true;
  student.warningType = type;
  student.warningReason = details;

  // Notify AMT Head
  if (!APP.notifications.amt) APP.notifications.amt = [];
  APP.notifications.amt.unshift({
    id: 'n-' + Date.now(),
    icon: '⚠️',
    title: `Student Warning: ${student.name}`,
    body: `${APP.departments[role].name} dept — ${type} issue. Issued by ${APP.roles[role].name}`,
    time: 'Just now',
    unread: true,
    type: 'warning'
  });

  closeModal('modal-warning');
  showToast(`⚠️ Warning issued for ${student.name}`, 'warning');

  if (APP.currentPage === 'students') navigate('students');
  else if (APP.currentPage === 'warnings') navigate('warnings');
  else if (APP.currentPage === 'dashboard') navigate('dashboard');

  Render.notifications();
}

/* ─── RESOLVE WARNING ─── */
function resolveWarning(dept, studentId) {
  const student = APP.students[dept].find(s => s.id === studentId);
  if (!student) return;
  student.warning = false;
  delete student.warningReason;
  delete student.warningType;

  showToast(`✅ Warning resolved for ${student.name}`, 'success');

  if (APP.currentPage === 'warnings') navigate('warnings');
  else if (APP.currentPage === 'students') navigate('students');
  else if (APP.currentPage === 'dashboard') navigate('dashboard');
}

/* ─── STAFF ASSIGN (AMT Head) ─── */
function submitStaffAssign() {
  const name  = document.getElementById('assign-name').value.trim();
  const email = document.getElementById('assign-email').value.trim();
  const role2  = document.getElementById('assign-role').value;
  const dept  = document.getElementById('assign-dept').value;
  const phone = document.getElementById('assign-phone').value.trim();

  if (!name)  { showToast('Please enter staff name', 'error'); return; }
  if (!email) { showToast('Please enter official email', 'error'); return; }

  const ini = name.split(' ').map(x => x[0]).join('').slice(0,2).toUpperCase();
  const colors = ['#1a7a46','#1565c0','#5c35c2','#006064'];
  const col = colors[Math.floor(Math.random() * colors.length)];

  if (role2 === 'teacher') {
    APP.teachers[dept].push({
      id: 'tch-' + Date.now(),
      name, email, subject: 'General',
      phone, avatar: ini, color: col,
      taskCount: 0, score: 80
    });
  }

  APP.staffAssignments.push({ name, email, role: role2, dept, phone, assignedAt: new Date().toISOString() });

  closeModal('modal-assign');
  showToast(`✅ ${name} assigned to ${APP.departments[dept].name} as ${role2 === 'ci' ? 'Chief Instructor' : 'Instructor'}`, 'success');

  if (APP.currentPage === 'staff') navigate('staff');
}

/* ─── EMAIL MODAL (AMT Contact System) ─── */
function openEmailModal(name, email, dept, subjectPrefill) {
  document.getElementById('email-to-name').value = name;
  document.getElementById('email-to-addr').value = email;
  document.getElementById('email-to-display').value = email;
  document.getElementById('email-dept').value = dept + ' Department';
  document.getElementById('email-subject').value = subjectPrefill || '';
  document.getElementById('email-message').value = '';
  openModal('modal-email');
}

function sendEmail() {
  const toName    = document.getElementById('email-to-name').value;
  const toEmail   = document.getElementById('email-to-addr').value;
  const subject   = document.getElementById('email-subject').value.trim();
  const message   = document.getElementById('email-message').value.trim();
  const dept      = document.getElementById('email-dept').value;

  if (!subject) { showToast('Please enter an email subject', 'error'); return; }
  if (!message) { showToast('Please enter a message', 'error'); return; }

  // Log message
  APP.messages.unshift({
    id: 'msg-' + Date.now(),
    to: toName, toEmail,
    toDept: dept,
    subject, body: message,
    timestamp: new Date().toLocaleString('en-GB'),
    sentBy: APP.roles[APP.currentRole].name
  });

  // Add notification for recipient (find role by email)
  const recipientRole = Object.entries(APP.roleEmails).find(([r,e]) => e === toEmail)?.[0];
  if (recipientRole && APP.notifications[recipientRole]) {
    APP.notifications[recipientRole].unshift({
      id: 'n-' + Date.now(),
      icon: '✉️',
      title: `Message from AMT Head: ${subject}`,
      body: message.slice(0, 80) + (message.length > 80 ? '…' : ''),
      time: 'Just now',
      unread: true,
      type: 'message'
    });
  }

  // Open mailto link
  const mailtoLink = `mailto:${toEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  window.open(mailtoLink, '_blank');

  closeModal('modal-email');
  showToast(`✅ Message logged and email client opened for ${toName}`, 'success');

  if (APP.currentPage === 'contact') navigate('contact');
}

/* ─── TASK VIEW ─── */
function viewTask(taskId, role) {
  const allTasks = APP.tasks[role] || [];
  const task = allTasks.find(t => t.id === taskId);
  if (!task) return;

  const today = new Date();
  const isOverdue = task.status !== 'completed' && new Date(task.deadline) < today;
  const dl = new Date(task.deadline).toLocaleDateString('en-GB', {day:'numeric',month:'short',year:'numeric'});

  document.getElementById('view-task-body').innerHTML = `
    <div style="margin-bottom:1rem">
      <div style="font-family:'Barlow Condensed',sans-serif;font-weight:700;font-size:1.3rem;margin-bottom:.5rem">${task.title}</div>
      <div class="d-flex gap-4 mb-8">
        ${APP.getCatBadge(task.category)}
        ${APP.getPriorityBadge(task.priority)}
        ${isOverdue ? '<span class="badge badge-red">Overdue</span>' : APP.getTaskStatusBadge(task.status)}
      </div>
    </div>
    <hr class="divider" />
    <div class="form-group">
      <label>Description</label>
      <div style="font-size:.83rem;line-height:1.65;color:var(--white)">${task.desc}</div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:.85rem">
      <div class="form-group mb-0"><label>Assigned To</label><div style="font-size:.83rem;font-weight:500">${task.assignedTo}</div></div>
      <div class="form-group mb-0"><label>Deadline</label><div style="font-size:.83rem;font-weight:500;${isOverdue?'color:#fc8181':''}">${dl}</div></div>
      <div class="form-group mb-0"><label>Created By</label><div style="font-size:.83rem">${task.createdBy}</div></div>
      <div class="form-group mb-0"><label>Created On</label><div style="font-size:.83rem">${task.createdAt}</div></div>
    </div>
    <hr class="divider" />
    <div class="form-group mb-0">
      <label>Update Status</label>
      <select id="task-status-update">
        <option value="pending"   ${task.status==='pending'?'selected':''}>⏳ Pending</option>
        <option value="in_progress" ${task.status==='in_progress'?'selected':''}>🔄 In Progress</option>
        <option value="completed" ${task.status==='completed'?'selected':''}>✅ Completed</option>
      </select>
    </div>`;

  document.getElementById('update-task-status-btn').onclick = () => {
    const newStatus = document.getElementById('task-status-update').value;
    task.status = newStatus;
    closeModal('modal-view-task');
    showToast(`✅ Task status updated to "${newStatus.replace('_',' ')}"`, 'success');
    if (APP.currentPage === 'tasks') navigate('tasks');
    else if (APP.currentPage === 'all-tasks') navigate('all-tasks');
  };

  openModal('modal-view-task');
}

/* ─── TABLE FILTERS ─── */
function filterTaskTable() {
  const search = (document.getElementById('task-search')?.value || '').toLowerCase();
  const dept   = document.getElementById('task-dept-filter')?.value || '';
  const status = document.getElementById('task-status-filter')?.value || '';
  document.querySelectorAll('#all-tasks-tbody tr').forEach(row => {
    const s = row.dataset.search || '';
    const d = row.dataset.dept || '';
    const st = row.dataset.status || '';
    const show = (!search || s.includes(search)) && (!dept || d === dept) && (!status || st === status);
    row.style.display = show ? '' : 'none';
  });
}

function filterStudentTable(search, role, classFilter) {
  const rows = document.querySelectorAll('#students-tbody tr');
  rows.forEach(row => {
    const n = (row.dataset.name || '').toLowerCase();
    const c = row.dataset.class || '';
    const show = (!search || n.includes(search.toLowerCase())) && (!classFilter || c === classFilter);
    row.style.display = show ? '' : 'none';
  });
}

function filterTaskCards(search) {
  document.querySelectorAll('#tasks-container .task-card').forEach(card => {
    const show = !search || card.dataset.title.includes(search.toLowerCase());
    card.style.display = show ? '' : 'none';
  });
}

function filterTaskByStatus(status) {
  document.querySelectorAll('#tasks-container .task-card').forEach(card => {
    const show = !status || card.dataset.status === status;
    card.style.display = show ? '' : 'none';
  });
}

function filterTaskByAssignee(name) {
  document.querySelectorAll('#tasks-container .task-card').forEach(card => {
    const show = !name || card.dataset.assignee.includes(name.toLowerCase());
    card.style.display = show ? '' : 'none';
  });
}

/* ─── TOAST ─── */
function showToast(msg, type) {
  type = type || 'success';
  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<span class="toast-icon">${icons[type]}</span><span>${msg}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('hiding');
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

/* ─── KEYBOARD SHORTCUTS ─── */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open'));
    document.getElementById('notif-panel').classList.remove('open');
  }
  if (e.key === 'Enter' && document.getElementById('screen-login').classList.contains('active')) {
    doLogin();
  }
});
