Full-Stack Grocery Shopping App

A simple full-stack grocery shopping portal using:

- React (Vite) – Frontend  
- Flask – Backend  
- SQLite – Database

---

## Getting Started

### Prerequisites

Make sure the following are installed:

- **Python 3.x** → (https://www.python.org/downloads/)
- **Node.js & npm** → (https://nodejs.org/)

---

### Clone the Repository

```bash
git clone https://github.com/emig23/customer-portal
```

---

## Backend Setup (Flask)

> Open a terminal and follow these steps:

1. Navigate to the backend folder:

```bash
cd backend
```

2. Create and activate a virtual environment:

```bash
python -m venv venv
venv\Scripts\activate
```

3. Install dependencies:

```bash
pip install flask flask-cors
```

4. Populate the database:

```bash
python populate_db.py
```

5. Start the Flask server:

```bash
python app.py
```

> The Flask server will start at: [http://127.0.0.1:5000](http://127.0.0.1:5000)

---

## Frontend Setup (React)

> Open a **separate terminal** and follow these steps:

1. Navigate to the frontend folder:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the React development server:

```bash
npm run dev
```

> The frontend will run at: [http://localhost:5173](http://localhost:5173)

---

## Access the App

Once both frontend and backend are running:

Open your browser and visit: [http://localhost:5173](http://localhost:5173)

Make sure both terminals (frontend and backend) are running simultaneously.

---
 
## Credits
 
Design approach based on unslop by Damir Sokolovsky (@heydamir), https://github.com/heydamir/unslop, licensed CC BY 4.0.
