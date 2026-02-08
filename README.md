---
# Frontend — HOS Trip Planner (React)

This is the frontend application for the **Hours of Service (HOS) Trip Planner**.
It allows users to plan trips by selecting current, pickup, and dropoff locations, visualize routes on a map, and calculate driving/rest hours using a Django REST backend.
---

## 🛠 Tech Stack

- **React**
- **React Leaflet**
- **OpenStreetMap**
- **OSRM (Open Source Routing Machine)**
- **JavaScript (ES6+)**

---

## 📁 Project Structure

```
frontend/
│
├── public/
│   └── index.html
│
├── src/
│   ├── App.js
│   ├── index.js
│   └── index.css
│
├── .env
├── .gitignore
├── package.json
└── README.md
```

---

## 🚀 Setup Instructions (Local)

### 1️⃣ Install dependencies

```bash
npm install
```

---

### 2️⃣ Create environment file

Create a file named `.env` in the `frontend/` folder:

```env
REACT_APP_API_BASE_URL=http://127.0.0.1:8000
```

> ⚠️ Restart the dev server after editing `.env`

---

### 3️⃣ Start development server

```bash
npm start
```

Frontend will be available at:

```
http://localhost:3000
```

---

## 🔗 Backend Dependency

This frontend depends on the Django backend running at:

```
http://127.0.0.1:8000
```

Make sure the backend API endpoint is available:

```
POST /api/calculate/
```

---

## 🗺 Features

- Location search using **OpenStreetMap Nominatim**
- Route calculation using **OSRM**
- Interactive map display with **Leaflet**
- Distance calculation (miles)
- Trip time breakdown:
  - Driving hours
  - On-duty time
  - Off-duty time

- Visual **ELD-style daily log**
- Live backend integration

---

## 📤 API Request Example

Frontend sends the following payload to the backend:

```json
{
  "current": "New York",
  "pickup": "Chicago",
  "dropoff": "Los Angeles",
  "miles": 1200.5,
  "cycle_used": 12
}
```

---

## 📥 API Response Example

```json
{
  "current": "New York",
  "pickup": "Chicago",
  "dropoff": "Los Angeles",
  "miles": 1200.5,
  "driving_hours": 20,
  "rest_hours": 1,
  "total_hours": 21,
  "cycle_used": 12
}
```

---

## 🌐 External Services Used

- **OpenStreetMap Nominatim** — Geocoding
- **OSRM Public API** — Route & distance calculation

> These services are used for demo/assessment purposes only.

---

## 📌 Notes

- No authentication required
- Designed for **demo / assessment use**
- Styling kept minimal to focus on logic
- Backend must be running before calculations

---

## 👤 Author

**Kishan Kumar**
Full Stack Developer Candidate
Spotter AI Coding Assessment

---
