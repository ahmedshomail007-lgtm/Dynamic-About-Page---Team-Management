Dynamic About Page & Team Management
Project Overview
A full-stack web application that replaces static "About Us" pages with a dynamic, data-driven system. It allows administrators to manage company info and team members via a backend dashboard.

Technical Stack
Backend: Node.js & Express.js (Server & API Routing)

Frontend: EJS (Templating) & Tailwind CSS (Responsive Design)

Database: JSON (File-based data persistence)

File Handling: Multer (Middleware for desktop image uploads)

Key Features
Admin Dashboard: /admin route to add members without touching code.

Desktop Image Upload: Real-time file selection and storage in the /uploads folder.

Dynamic Rendering: Home page automatically updates based on data.json content.

Responsive UI: Mobile-first card layout with hover effects and clean typography.

CRUD Ready: Built-in logic for creating, reading, and deleting team data.

Project Structure
server.js: Core logic for routing and file management.

data.json: The "database" storing all company and team information.

views/: Contains index.ejs (Home) and admin.ejs (Form).

uploads/: Storage directory for profile pictures selected from your computer.

.gitignore: Ensures node_modules are excluded from the repository.

Setup Instructions
Install: Run npm install to download dependencies.

Start: Run node server.js.

View: * Main Site: http://localhost:3000

Admin Panel: http://localhost:3000/admin