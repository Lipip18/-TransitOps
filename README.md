# 🚚 TransitOps – Smart Fleet Management System

TransitOps is a modern Fleet Management System built using the **MERN Stack**. It helps organizations efficiently manage vehicles, drivers, trips, maintenance, fuel usage, reports, notifications, and user roles through a centralized dashboard.

---

## 📌 Features

### 🚛 Fleet Management
- Add, edit and delete vehicles
- Vehicle status tracking
- Vehicle retirement
- Search, filter and pagination
- CSV export

### 👨‍✈️ Driver Management
- Driver registration
- License validation
- Driver availability tracking
- Driver safety score
- Driver assignment history

### 🛣 Trip Management
- Create trips
- Assign vehicles and drivers
- Dispatch trips
- Complete trips
- Cancel trips
- Automatic vehicle & driver status updates

### 🔧 Maintenance Management
- Create maintenance requests
- Vehicle status updates
- Complete maintenance
- Maintenance history
- Maintenance cost tracking

### ⛽ Fuel Management
- Fuel log creation
- Fuel cost tracking
- Vehicle fuel history

### 📊 Dashboard
- Fleet utilization
- KPI cards
- Vehicle statistics
- Active trips
- Recent trips
- Charts and analytics

### 📈 Reports
- Fleet utilization
- Fuel efficiency
- Operational cost
- Maintenance cost
- Vehicle ROI
- CSV export

### 🔔 Notifications
- Vehicle notifications
- Trip notifications
- Driver notifications
- Maintenance notifications
- Fuel notifications

### 🔐 Authentication & Authorization
- JWT Authentication
- Protected Routes
- Role Based Access
- Fleet Manager permissions
- Secure API endpoints

---

# 🏗 Tech Stack

## Frontend

- React.js
- Vite
- React Router DOM
- Axios
- React CSV
- Recharts
- React Toastify

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- dotenv

## Database

- MongoDB Atlas

---

# 📂 Project Structure

```
TransitOps

├── backend
│
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── config
│   ├── server.js
│
├── frontend
│
│   ├── src
│   │
│   ├── assets
│   ├── components
│   ├── context
│   ├── hooks
│   ├── layouts
│   ├── pages
│   ├── services
│   ├── styles
│   ├── App.jsx
│   ├── main.jsx
│
└── README.md
```

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/TransitOps.git

cd TransitOps
```

---

## Backend Setup

```bash
cd backend

npm install
```

Create `.env`

```env
PORT=5000

MONGO_URI=YOUR_MONGODB_CONNECTION

JWT_SECRET=YOUR_SECRET_KEY
```

Run backend

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd frontend

npm install
```

Create `.env`

```env
VITE_API_URL=http://localhost:5000/api
```

Run frontend

```bash
npm run dev
```

---

# 🚀 Deployment

## Frontend

Netlify

## Backend

Render

## Database

MongoDB Atlas

---

# 📊 Dashboard

The dashboard provides real-time insights including:

- Total Vehicles
- Available Vehicles
- Active Trips
- Fleet Utilization
- Fuel Cost
- Maintenance Cost
- Operational Cost
- Vehicle ROI

---

# 📈 Reports

TransitOps automatically calculates:

- Fleet Utilization
- Fuel Efficiency
- Total Fuel Used
- Total Distance
- Fuel Cost
- Maintenance Cost
- Operational Cost
- Vehicle ROI

---

# 🔔 Notifications

Automatic notifications are generated for:

- Vehicle Added
- Vehicle Updated
- Vehicle Deleted
- Vehicle Retired
- Driver Added
- Driver Removed
- Trip Created
- Trip Dispatched
- Trip Completed
- Trip Cancelled
- Maintenance Started
- Maintenance Completed
- Fuel Log Added

---

# 🔒 User Roles

| Role | Permissions |
|------|-------------|
| Fleet Manager | Full Access |
| Dispatcher | Trip Management |
| Driver | Assigned Trips |
| Admin | User Management |

---

# 📷 Screenshots

Add screenshots of:

- Dashboard
- Vehicle Management
- Driver Management
- Trips
- Reports
- Maintenance
- Fuel Logs

---

# 📌 Future Enhancements

- GPS Live Tracking
- Route Optimization
- Predictive Maintenance
- Driver Performance Analytics
- AI Fleet Assistant
- Email Notifications
- SMS Alerts
- Mobile Application
- Dark Mode
- PDF Reports

---

# 🤝 Contributing

1. Fork the repository

2. Create a feature branch

```bash
git checkout -b feature-name
```

3. Commit changes

```bash
git commit -m "Added new feature"
```

4. Push

```bash
git push origin feature-name
```

5. Open a Pull Request

---

# 📝 License

This project is licensed under the MIT License.

---

# 👩‍💻 Developer

**Lipi Patel**

Computer Science & Engineering Student

Full Stack Developer (MERN)

Digital Marketing Enthusiast

---

⭐ If you found this project useful, consider giving it a Star on GitHub!