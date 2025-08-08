from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import sqlite3, os

app = Flask(__name__, static_folder='..')
CORS(app)
DB_PATH = 'backend/tickets.db'

def init_db():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute('''CREATE TABLE IF NOT EXISTS tickets (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        title TEXT,
                        description TEXT,
                        priority TEXT,
                        status TEXT DEFAULT 'Open'
                    )''')
    conn.commit()
    conn.close()

@app.route('/tickets', methods=['GET'])
def get_tickets():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM tickets")
    tickets = cursor.fetchall()
    conn.close()
    return jsonify(tickets)

@app.route('/tickets', methods=['POST'])
def create_ticket():
    data = request.form
    title = data.get('title')
    description = data.get('description')
    priority = data.get('priority', 'Low')
    # Placeholder: file handling & S3 upload would occur here (no AWS keys required for local demo)
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("INSERT INTO tickets (title, description, priority) VALUES (?, ?, ?)", (title, description, priority))
    conn.commit()
    conn.close()
    return jsonify({'message': 'Ticket created'}), 201

@app.route('/tickets/close/<int:ticket_id>', methods=['POST'])
def close_ticket(ticket_id):
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("UPDATE tickets SET status='Closed' WHERE id=?", (ticket_id,))
    conn.commit()
    conn.close()
    return jsonify({'message': 'Ticket closed'})

@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve_frontend(path):
    # Serve the static index.html when hitting the root (if using Flask to serve the frontend)
    root = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
    if path == '' or path == 'index.html':
        return send_from_directory(root, 'index.html')
    return send_from_directory(root, path)

if __name__ == '__main__':
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
    init_db()
    app.run(debug=True)
