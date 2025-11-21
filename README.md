```md
# Task Manager Frontend (React.js)

A clean and simple React frontend for the Task API Backend.  
Features include login, registration, task management, and admin panel.

---

## 🎯 Features

### 👤 Authentication
- Register as User or Admin  
- Login with JWT  
- Redirect based on role  

### 📊 User Dashboard
- Create a task  
- Edit task  
- Mark task complete  
- View personal tasks  

### 🛡 Admin Panel
- List all users  
- Promote user to Admin (via backend)  
- View all tasks  

### 🎨 UI Features
- Clean modern UI (App.css)  
- Responsive layout  
- Real-time success/error messages  
- Protected routes  

---

## 📂 Folder Structure

frontend/
├── src/
│ ├── api/
│ ├── context/
│ ├── pages/
│ ├── components/
│ ├── routes/
│ ├── App.js
│ ├── App.css
│ └── index.js
├── package.json
└── README.md

yaml
Copy code

---

## 🛠 Installation

### 1️⃣ Move to frontend folder
```sh
cd frontend
2️⃣ Install dependencies
sh
Copy code
npm install
3️⃣ Start React development server
sh
Copy code
npm start
Runs at:
👉 http://localhost:3000

🔌 Connect Frontend to Backend
Open file:

bash
Copy code
src/api/api.js
Set backend URL:

js
Copy code
export const API_BASE = "http://localhost:4000/api/v1";

🌐 Available Pages
| Path       | Description                 |
| ---------- | --------------------------- |
| /register  | Create account (User/Admin) |
| /login     | Login                       |
| /dashboard | Task management (User)      |
| /admin     | Admin operations            |

🔒 Protected Routes
PrivateRoute.js ensures:


Only logged-in users can access dashboard


Only Admin can access admin page



📈 Future Improvements


UI redesign with Tailwind/Material UI


Add animations


Convert to TypeScript


Add pagination


Add Filtering / Sorting



