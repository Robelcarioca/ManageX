/* ════════════════════════════════════════
   app.js — App Init, Login, Navigation
════════════════════════════════════════ */

/* ─── LOGIN / LOGOUT ─── */
function doLogin() {
  const role = APP.currentRole;
  Render.sidebar();
  Render.notifications();

  document.getElementById('screen-login').classList.remove('active');
  document.getElementById('screen-app').classList.add('active');

  navigate('dashboard');
}

function doLogout() {
  document.getElementById('screen-app').classList.remove('active');
  document.getElementById('screen-login').classList.add('active');
  document.getElementById('notif-panel').classList.remove('open');
  APP.currentPage = 'dashboard';
}

/* ─── NAVIGATION ROUTER ─── */
function navigate(page) {
  APP.currentPage = page;
  const role = APP.currentRole;
  const isCI = ['pp','av','af','st'].includes(role);

  // Update active nav item
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('onclick') && item.getAttribute('onclick').includes(`'${page}'`)) {
      item.classList.add('active');
    }
  });

  // Update page title
  const titles = {
    'dashboard':        isCI ? APP.departments[role].name + ' — Dashboard' : 'AMT Head Dashboard',
    'all-departments':  'All Departments',
    'all-tasks':        'All Tasks',
    'warnings':         'Students Under Warning',
    'staff':            'Staff Management',
    'contact':          'Contact System',
    'reports':          'Reports',
    'teachers':         APP.departments[role]?.name + ' — Teachers',
    'students':         APP.departments[role]?.name + ' — Students',
    'classes':          APP.departments[role]?.name + ' — Classes',
    'tasks':            APP.departments[role]?.name + ' — Tasks',
    'updates':          'Submit Department Update'
  };
  document.getElementById('page-title').textContent = titles[page] || page;

  // Render the page
  if (role === 'amt') {
    switch (page) {
      case 'dashboard':       Render.amtDashboard();    break;
      case 'all-departments': Render.allDepartments();  break;
      case 'all-tasks':       Render.allTasks();        break;
      case 'warnings':        Render.warnings('amt');   break;
      case 'staff':           Render.staff();           break;
      case 'contact':         Render.contact();         break;
      case 'reports':         Render.reports();         break;
      default:                Render.amtDashboard();    break;
    }
  } else {
    // Chief Instructor
    switch (page) {
      case 'dashboard': Render.ciDashboard(role); break;
      case 'teachers':  Render.teachers(role);    break;
      case 'students':  Render.students(role);    break;
      case 'classes':   Render.classes(role);     break;
      case 'tasks':     Render.tasks(role);       break;
      case 'warnings':  Render.warnings(role);    break;
      case 'updates':   Render.updates(role);     break;
      default:          Render.ciDashboard(role); break;
    }
  }

  // Scroll content to top
  const content = document.getElementById('page-content');
  if (content) content.scrollTop = 0;
}

/* ─── ON LOAD ─── */
document.addEventListener('DOMContentLoaded', () => {
  // Initialize with default role shown
  APP.currentRole = 'amt';
});
