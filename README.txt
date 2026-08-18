STUDENT MANAGEMENT SYSTEM - FOLDER GUIDE
==========================================

Folder structure:

student-management-system/
├── index.html          (Main page - form + records table)
├── css/
│   └── style.css       (All styling)
├── js/
│   └── script.js        (Add / Edit / Delete / Search logic)
└── README.txt

HOW IT WORKS
------------
- Fill the form at the top and click "Add Student" to create a record.
- Click "Edit" on any row to load that student back into the form,
  make changes, and click "Save Changes".
- Click "Delete" to remove a record (asks for confirmation first).
- Use the search box to filter by name or roll number, and the
  dropdown to filter by course.
- Data is saved in your browser's localStorage, so records stay
  even after closing the tab or restarting your computer — but only
  on the same browser/device. Clearing browser data will erase it.

HOW TO RUN
----------
1. Open this folder in VS Code (File > Open Folder).
2. Install the "Live Server" extension if you don't have it.
3. Right-click index.html > "Open with Live Server".
   (Or just double-click index.html to open it directly in a browser —
   works fine too, just without auto-refresh on save.)

NOTES
-----
- No external libraries or frameworks are used — plain HTML, CSS,
  and JavaScript only.
- Roll numbers must be unique; duplicates are blocked when adding
  a new student.
