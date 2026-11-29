# 🌾 CropSense AI / KisanMitra AI

**Har kisan ka apna AI saathi** — a multilingual (हिंदी / मराठी / English), mobile-friendly, voice-enabled farming assistant that turns local weather, crop details and a leaf photo into short, timely advice a farmer can act on.

🔗 **Live app:** https://ai-powered-farming-assistance-0rul.onrender.com

Built for **Pune Hacks (29 Nov 2026) · Problem Statement PS 03 — KisanMitra: Localized Farm Decision Support**.
The CropSense core is our final-year project (JSPM University, Pune); the decision-support features added for Pune Hacks are listed under [What's new](#-whats-new-for-pune-hacks).

---

## ✨ Features

| Feature | What it does |
|---|---|
| 🌦️ **Weather advisory** | 5-day forecast for the farmer's place, with a 48-hour rain-chance advisory. Every advisory shows its **data source and timestamp**. |
| 📸 **Leaf-photo triage** | Gemini Vision flags a *likely* problem with a **confidence level** and a "show a local agri expert / KVK" referral. A preliminary aid, never a final diagnosis. |
| 🎙️ **Voice-first** | Speak your question (Web Speech API) and hear answers read aloud (gTTS) in Hindi, Marathi or English. |
| 💾 **Save & share** | Save an advisory on the device and share it on WhatsApp with family or an extension worker. |
| 🌱 **ML crop recommendation** | Random Forest model (scikit-learn) on N, P, K, temperature, humidity, pH and rainfall. Shows top-3 crops with confidence and a fertiliser guide. |
| 🤖 **AI chatbot** | Gemini-powered farming assistant that replies in the language the farmer writes in. |
| 💹 **Mandi prices, 🏛️ schemes, 💰 expense tracker, 💡 tips, 🌾 smart field mode** | Full farmer platform behind a single login. |
| 📲 **SMS weather alert** | Optional Twilio SMS with today's weather and a short farming tip. |

## 🆕 What's new for Pune Hacks

Everything below was built on the `pune-hacks` branch during the event:

- Weather advisory with source, timestamp and rain-chance probability
- Leaf-photo triage v2: confidence level + expert referral enforced in code
- Saved advisories on device + one-tap WhatsApp share
- Gemini model fallback, so the chatbot and photo triage keep working when one model's daily quota is exhausted

## 🛡️ Responsible by design

- Advice always shows its **source and time**; rain is shown as a **probability**, not a promise.
- Photo triage returns **confidence levels, not verdicts**, and refers to an expert whenever confidence is not high or severity is high.
- Passwords are hashed with bcrypt; pages and APIs require login.
- Recommendations are intended to be validated with agronomy experts before wider rollout.

## 🧰 Tech stack

Python · Flask · Flask-Login · SQLAlchemy · PostgreSQL (production) / SQLite or SQL Server (local) · scikit-learn · pandas · Gemini API (text + vision) · OpenWeather API · Web Speech API · gTTS · Twilio · Gunicorn · Render

## 🚀 Run locally

```bash
git clone <your-repo-url>
cd AI_POWERED_FARMING_ASSISTANCE

python -m venv venv
venv\Scripts\activate          # Windows
# source venv/bin/activate     # macOS / Linux

pip install -r requirements-render.txt
```

Create a `.env` file in the project root (never commit it):

```env
SECRET_KEY=change-me
GEMINI_API_KEY=your-gemini-key
WEATHER_API_KEY=your-openweather-key

# Database: use any one
DATABASE_URL=sqlite:///local.db
# or SQL Server on Windows: DB_SERVER, DB_NAME, DB_DRIVER, DB_AUTH_MODE

# Optional
GEMINI_MODELS=gemini-3.8-flash,gemini-3.7-flash,gemini-3.6-flash,gemini-3.5-flash-lite,gemini-2.5-flash
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_PHONE=
```

Then run:

```bash
python app.py
```

Open http://127.0.0.1:5000

## ☁️ Deploy on Render

1. Create a **Web Service** from this GitHub repo and attach a Render **PostgreSQL** database (`DATABASE_URL` is set automatically).
2. Build command: `pip install -r requirements-render.txt`
3. Start command: `gunicorn app:app` (also in `Procfile`)
4. Add `SECRET_KEY`, `GEMINI_API_KEY` and `WEATHER_API_KEY` under **Environment**.

## 📁 Project structure

```
app.py              Flask routes and APIs
config.py           Configuration (env-based)
database.py         SQLAlchemy models
translations.py     Hindi / Marathi / English strings
models/             Crop recommendation model + training script + dataset
templates/          HTML pages (dashboard, weather, pest, chatbot, crop, market ...)
static/             CSS and JavaScript
```

## 🗺️ Roadmap

- Crop-stage calendar and reminders
- Full offline mode (page caching, not just saved text)
- Server-side weather proxy so API keys never reach the browser
- Rate limiting and automated tests

## 👩‍💻 Author

**Anuradha Dwivedi** — MCA  Amity University, 
[LinkedIn](https://linkedin.com/in/anuradha-dwivedi-6523512a1)

Solo participant, Pune Hacks 2026.