Full-stack grocery shopping web app using:

- React (Vite) - Frontend
- Flask - Backend
- SQLite - Database

How to run
clone repository : https://github.com/AlbertG02/customer-portal3

frontend:
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install flask
python populate_db.py     # Creates and fills products.db
python app.py             # Starts Flask server on http://127.0.0.1:5000

 backend:
npm install
npm run dev               # Starts frontend on http://localhost:5173

Open http://localhost:5173 in your browser
