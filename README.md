# IT Help Desk Ticketing Simulation (Recruiter-Ready)

**Demo:** Local demo with AWS placeholders — recruiters can run this locally in under 2 minutes.

## Live Demo (Run locally)
1. Clone repo and enter folder:
```bash
git clone https://github.com/YOUR-USERNAME/it-helpdesk-simulation.git
cd it-helpdesk-simulation
```
2. Create a virtual environment (optional) and install dependencies:
```bash
python -m venv venv
source venv/bin/activate   # Mac/Linux
venv\Scripts\activate    # Windows
pip install -r requirements.txt
```
3. Start the backend (Flask):
```bash
python backend/app.py
```
4. Open `index.html` in your browser (or visit `http://127.0.0.1:5000` once served). The frontend will talk to the local API.

## Tech Highlights
- **Python (Flask)** backend with SQLite — realistic API endpoints for tickets.
- **Frontend**: HTML/CSS/JS dashboard with filters, auto-refresh, and priority color coding.
- **AWS Placeholder Integration**: S3 upload & Lambda automation code present as commented examples — no AWS keys required to run locally.
- **Database**: SQLite schema provided; production-ready migration to MySQL/Postgres possible.
- **Recruiter-friendly**: Short README, demo GIF, and screenshots so hiring managers can instantly evaluate skills.

## Files
- `index.html` - Interactive dashboard & ticket submission form.
- `backend/app.py` - Flask API (tickets GET/POST/close).
- `backend/aws_lambda.py` - Placeholder Lambda function for auto-closure (example).
- `backend/database.sql` - SQL schema.
- `docs/screenshots` - Placeholder images + demo GIF.
- `README.md` - This file.

## Screenshots
![ticket-form](docs/screenshots/ticket-form.png)
![ticket-list](docs/screenshots/ticket-list.png)
![demo-gif](docs/screenshots/demo.gif)

---
Feel free to customize the README with your GitHub repo link and personal details.
