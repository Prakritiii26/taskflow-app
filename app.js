// ─── State ───────────────────────────────────────────────────────────────────
let tasks = JSON.parse(localStorage.getItem('taskflow_tasks') || '[]');
let currentFilter = 'all';
let editingId = null;

// ─── Persistence ─────────────────────────────────────────────────────────────
function save() {
  localStorage.setItem('taskflow_tasks', JSON.stringify(tasks));
}

// ─── Add Task ─────────────────────────────────────────────────────────────────
function addTask() {
  const input = document.getElementById('taskInput');
  const priority = document.getElementById('prioritySelect').value;
  const text = input.value.trim();

  if (!text) {
    input.focus();
    input.style.borderColor = '#ff4f4f';
    setTimeout(() => input.style.borderColor = '', 700);
    return;
  }

  const task = {
    id: Date.now(),
    text,
    priority,
    completed: false,
    createdAt: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
  };

  tasks.unshift(task);
  save();
  input.value = '';
  renderTasks();
}

// ─── Toggle Complete ──────────────────────────────────────────────────────────
function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (task) {
    task.completed = !task.completed;
    save();
    renderTasks();
  }
}

// ─── Delete Task ──────────────────────────────────────────────────────────────
function deleteTask(id) {
  const li = document.getElementById(`task-${id}`);
  if (li) {
    li.style.opacity = '0';
    li.style.transform = 'translateX(20px)';
    li.style.transition = 'all 0.25s';
    setTimeout(() => {
      tasks = tasks.filter(t => t.id !== id);
      save();
      renderTasks();
    }, 250);
  }
}

// ─── Edit Modal ───────────────────────────────────────────────────────────────
function openEdit(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;

  editingId = id;
  document.getElementById('editInput').value = task.text;
  document.getElementById('editPriority').value = task.priority;
  document.getElementById('modalOverlay').classList.add('open');
  setTimeout(() => document.getElementById('editInput').focus(), 100);
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  editingId = null;
}

function saveEdit() {
  const text = document.getElementById('editInput').value.trim();
  const priority = document.getElementById('editPriority').value;

  if (!text) return;

  const task = tasks.find(t => t.id === editingId);
  if (task) {
    task.text = text;
    task.priority = priority;
    save();
    renderTasks();
  }
  closeModal();
}

// ─── Filter ───────────────────────────────────────────────────────────────────
function setFilter(filter, btn) {
  currentFilter = filter;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderTasks();
}

function clearCompleted() {
  tasks = tasks.filter(t => !t.completed);
  save();
  renderTasks();
}

// ─── Render ───────────────────────────────────────────────────────────────────
function renderTasks() {
  const list = document.getElementById('taskList');
  const emptyState = document.getElementById('emptyState');

  const filtered = tasks.filter(t => {
    if (currentFilter === 'active') return !t.completed;
    if (currentFilter === 'completed') return t.completed;
    return true;
  });

  // Stats
  const total = tasks.length;
  const done = tasks.filter(t => t.completed).length;
  document.getElementById('totalCount').textContent = total;
  document.getElementById('doneCount').textContent = done;

  // Progress bar
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  document.getElementById('progressBar').style.width = pct + '%';

  // Empty state
  if (filtered.length === 0) {
    list.innerHTML = '';
    emptyState.classList.add('visible');
    return;
  }
  emptyState.classList.remove('visible');

  list.innerHTML = filtered.map(task => `
    <li class="task-item ${task.completed ? 'completed' : ''}" id="task-${task.id}">
      <div class="task-check" onclick="toggleTask(${task.id})"></div>
      <div class="task-body">
        <div class="task-text" title="${escHtml(task.text)}">${escHtml(task.text)}</div>
        <div class="task-meta">
          <span class="priority-badge ${task.priority}">${task.priority}</span>
          <span class="task-date">${task.createdAt}</span>
        </div>
      </div>
      <div class="task-actions">
        <button class="btn-icon" onclick="openEdit(${task.id})" title="Edit">✎</button>
        <button class="btn-icon del" onclick="deleteTask(${task.id})" title="Delete">✕</button>
      </div>
    </li>
  `).join('');
}

function escHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ─── Keyboard Shortcuts ───────────────────────────────────────────────────────
document.getElementById('taskInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') addTask();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// ─── Init ─────────────────────────────────────────────────────────────────────
renderTasks();
