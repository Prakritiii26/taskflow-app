# ◈ TaskFlow — Task Manager App

A clean, minimal task manager built with vanilla HTML, CSS, and JavaScript. No frameworks, no dependencies — just pure frontend code.

![TaskFlow Screenshot](screenshot.png)

## ✨ Features

- ➕ **Add tasks** with a title and priority level (Low / Medium / High)
- ✏️ **Edit tasks** via a smooth modal dialog
- 🗑️ **Delete tasks** with an animated removal
- ✅ **Mark tasks complete** with a single click
- 🔍 **Filter tasks** — All / Active / Completed
- 🧹 **Clear all completed** tasks at once
- 📊 **Progress bar** showing completion percentage
- 💾 **Persists data** in localStorage (survives page refresh)
- ⌨️ **Keyboard support** — Enter to add, Escape to close modal

---

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Structure / markup |
| CSS3 | Styling, animations, layout |
| JavaScript (ES6+) | App logic, DOM manipulation |
| localStorage | Client-side data persistence |
| Google Fonts | Typography (Syne + DM Sans) |

> No frameworks. No build tools. No npm install. Just open and run.

---

## 🚀 How to Run

### Option 1 — Open directly (easiest)
1. Download or clone this repository
2. Open `index.html` in any modern browser

```bash
git clone https://github.com/YOUR_USERNAME/taskflow-app.git
cd taskflow-app
# Then open index.html in your browser
```

### Option 2 — Use Live Server (VS Code)
1. Install the **Live Server** extension in VS Code
2. Right-click `index.html` → **Open with Live Server**

### Option 3 — Python local server
```bash
cd taskflow-app
python3 -m http.server 3000
# Visit http://localhost:3000
```

---

## 📁 Project Structure

```
taskflow-app/
├── index.html      # App structure and layout
├── style.css       # All styles, animations, responsive design
├── app.js          # Task logic: add, edit, delete, filter, persist
└── README.md       # This file
```

---

## 📸 Key Design Decisions

- **Dark theme** with a lime-green accent for clear visual hierarchy
- **Priority badges** (High 🔴 / Medium 🟡 / Low 🟢) for quick scanning
- **Smooth animations** on add, delete, and modal open/close
- **Hover-reveal action buttons** to keep the UI clean
- **Responsive** — works on mobile and desktop

---

## 👤 Author

Made by **[Your Name]**  
GitHub: [@YOUR_USERNAME](https://github.com/YOUR_USERNAME)
