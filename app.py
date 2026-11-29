from flask import Flask, render_template, request, redirect, url_for, flash, jsonify, session, Response, stream_with_context
from flask_login import LoginManager, login_user, logout_user, login_required, current_user
from flask_bcrypt import Bcrypt
from config import Config
from database import db, User, CropHistory, ExpenseRecord, PestDetection
from translations import get_translator, LANGUAGES
import os
import json
import base64
import pickle
import io
from datetime import datetime
import requests
import pandas as pd
import google.generativeai as genai
from PIL import Image, ImageOps

app = Flask(__name__)
app.config.from_object(Config)

db.init_app(app)
bcrypt = Bcrypt(app)

login_manager = LoginManager(app)
login_manager.login_view = 'login'
login_manager.login_message = 'Pehle login karo!'

@login_manager.user_loader
def load_user(user_id):
    return User.query.get(int(user_id))

# ─── LANGUAGE SETUP ──────────────────────────────────
def get_current_language():
    """
    Priority: logged-in user ka saved preference > session (guest ke liye) > default 'hi'
    """
    if current_user.is_authenticated and current_user.preferred_language:
        return current_user.preferred_language
    return session.get('lang', 'hi')

@app.context_processor
def inject_translator():
    lang = get_current_language()
    return dict(t=get_translator(lang), current_lang=lang, available_languages=LANGUAGES)

@app.route('/set-language/<lang>')
def set_language(lang):
    if lang not in ('hi', 'mr', 'en'):
        lang = 'hi'
    session['lang'] = lang
    if current_user.is_authenticated:
        current_user.preferred_language = lang
        db.session.commit()
    # Jis page se aaye the wahi wapas bhej do
    next_page = request.referrer or url_for('index')
    return redirect(next_page)

# ─── TEXT-TO-SPEECH (सुनें) ──────────────────────────
@app.route('/api/tts', methods=['POST'])
def api_tts():
    """
    Kisi bhi text ko audio (mp3) mein convert karke bhejta hai.
    Frontend se: fetch('/api/tts', {method:'POST', body: JSON {text, lang}})
    """
    try:
        from gtts import gTTS
        data = request.get_json(force=True)
        text = (data.get('text') or '').strip()
        lang = data.get('lang', get_current_language())

        if not text:
            return jsonify({'error': 'Text khaali hai'}), 400

        # gTTS language codes: hi, mr, en
        gtts_lang = lang if lang in ('hi', 'mr', 'en') else 'hi'

        tts = gTTS(text=text, lang=gtts_lang)
        buf = io.BytesIO()
        tts.write_to_fp(buf)
        buf.seek(0)

        return Response(buf.read(), mimetype='audio/mpeg')

    except Exception as e:
        print(f"⚠️ TTS error: {e}")
        return jsonify({'error': 'Awaaz banane mein dikkat aayi, dobara try karo.'}), 500

 
with app.app_context():
    db.create_all()

# ─── LOAD ML MODEL ──────────────────────────────────
try:
    with open('models/crop_model.pkl', 'rb') as f:
        crop_model = pickle.load(f)
    with open('models/label_encoder.pkl', 'rb') as f:
        label_encoder = pickle.load(f)
    with open('models/crop_info.pkl', 'rb') as f:
        crop_info = pickle.load(f)
    print(f"✅ ML Model loaded! Accuracy: {crop_info['accuracy']*100:.2f}%")
except Exception as e:
    print(f"⚠️ ML Model not loaded: {e}")
    crop_model     = None
    label_encoder  = None
    crop_info      = None

# ─── HOME ───────────────────────────────────────────
@app.route('/')
def index():
    if current_user.is_authenticated:
        return redirect(url_for('dashboard'))
    return render_template('index.html')

# ─── REGISTER ───────────────────────────────────────
@app.route('/register', methods=['GET', 'POST'])
def register():
    if request.method == 'POST':
        name     = request.form.get('name')
        email    = request.form.get('email')
        password = request.form.get('password')
        phone    = request.form.get('phone')
        location = request.form.get('location')

        if User.query.filter_by(email=email).first():
            flash('Email already registered!', 'danger')
            return redirect(url_for('register'))

        hashed_pw = bcrypt.generate_password_hash(password).decode('utf-8')
        user = User(name=name, email=email, password=hashed_pw,
                    phone=phone, location=location)
        db.session.add(user)
        db.session.commit()
        flash('Registration successful! Please login now.', 'success')
        return redirect(url_for('login'))
    return render_template('login.html', mode='register')

# ─── LOGIN ──────────────────────────────────────────
@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        email    = request.form.get('email')
        password = request.form.get('password')
        user     = User.query.filter_by(email=email).first()

        if user and bcrypt.check_password_hash(user.password, password):
            login_user(user)
            flash(f'Welcome back, {user.name}! 🌾', 'success')
            return redirect(url_for('dashboard'))
        flash('Invalid email or password!', 'danger')
    return render_template('login.html', mode='login')

# ─── LOGOUT ─────────────────────────────────────────
@app.route('/logout')
@login_required
def logout():
    logout_user()
    flash('You have been logged out!', 'info')
    return redirect(url_for('index'))

# ─── DASHBOARD ──────────────────────────────────────
@app.route('/dashboard')
@login_required
def dashboard():
    expenses      = ExpenseRecord.query.filter_by(user_id=current_user.id).all()
    crops         = CropHistory.query.filter_by(user_id=current_user.id).order_by(
                        CropHistory.created_at.desc()).limit(5).all()
    total_expense = sum(e.amount for e in expenses)
    return render_template('dashboard.html', user=current_user,
                           expenses=expenses, crops=crops,
                           total_expense=total_expense)

# ─── FARMER PROFILE ─────────────────────────────────
@app.route('/profile', methods=['GET', 'POST'])
@login_required
def profile():
    if request.method == 'POST':
        current_user.name       = request.form.get('name', current_user.name)
        current_user.phone      = request.form.get('phone')
        current_user.location   = request.form.get('location')

        current_user.preferred_language   = request.form.get('preferred_language', 'hi')
        current_user.farm_location        = request.form.get('farm_location')
        current_user.current_crop         = request.form.get('current_crop')
        current_user.crop_stage           = request.form.get('crop_stage')
        current_user.soil_type            = request.form.get('soil_type')
        current_user.irrigation_available = request.form.get('irrigation_available') == 'on'

        land_size = request.form.get('land_size')
        current_user.land_size = float(land_size) if land_size else None

        lat = request.form.get('farm_latitude')
        lng = request.form.get('farm_longitude')
        current_user.farm_latitude  = float(lat) if lat else None
        current_user.farm_longitude = float(lng) if lng else None

        current_user.profile_updated_at = datetime.utcnow()

        db.session.commit()
        flash('Profile update ho gaya! ✅', 'success')
        return redirect(url_for('profile'))

    return render_template('profile.html', user=current_user)

# ─── WEATHER ────────────────────────────────────────
@app.route('/weather')
@login_required
def weather():
    # API key ab server pe rehti hai (/api/weather aur /api/forecast se), page mein nahi bheji jaati
    return render_template('weather.html', user=current_user)

                           # ─── SMART FIELD MODE ───────────────────────────────
@app.route('/smart-field')
@login_required
def smart_field():
    return render_template('smart_field.html', user=current_user)


# ─── WEATHER PROXY (API key server pe hi rehti hai) ──
def _owm_proxy(kind):
    key = os.environ.get('WEATHER_API_KEY', '')
    if not key:
        return jsonify({'error': 'Weather key not configured'}), 500

    params = {'appid': key, 'units': 'metric'}
    q   = request.args.get('q', '').strip()
    lat = request.args.get('lat')
    lon = request.args.get('lon')
    if q:
        params['q'] = q[:80]
    elif lat and lon:
        try:
            params['lat'] = float(lat)
            params['lon'] = float(lon)
        except ValueError:
            return jsonify({'error': 'Bad coordinates'}), 400
    else:
        return jsonify({'error': 'City or coordinates required'}), 400

    lang = request.args.get('lang', 'en')
    if lang in ('hi', 'mr'):
        params['lang'] = lang      # OpenWeather description Hindi/Marathi mein
    if kind == 'forecast':
        params['cnt'] = 40

    try:
        r = requests.get(f'https://api.openweathermap.org/data/2.5/{kind}',
                         params=params, timeout=10)
        return Response(r.content, status=r.status_code, mimetype='application/json')
    except requests.RequestException:
        return jsonify({'error': 'Weather service unreachable'}), 502


@app.route('/api/weather')
@login_required
def api_weather():
    return _owm_proxy('weather')


@app.route('/api/forecast')
@login_required
def api_forecast():
    return _owm_proxy('forecast')

# ─── CROP ───────────────────────────────────────────
@app.route('/crop', methods=['GET', 'POST'])
@login_required
def crop():
    return render_template('crop.html', user=current_user)

# ─── PEST PAGE ──────────────────────────────────────
@app.route('/pest', methods=['GET', 'POST'])
@login_required
def pest():
    return render_template('pest.html', user=current_user)

# ─── CHATBOT PAGE ───────────────────────────────────
@app.route('/chatbot')
@login_required
def chatbot():
    return render_template('chatbot.html', user=current_user)

# ─── MARKET ─────────────────────────────────────────
@app.route('/market')
@login_required
def market():
    return render_template('market.html', user=current_user)

# ─── SCHEMES ────────────────────────────────────────
@app.route('/schemes')
@login_required
def schemes():
    return render_template('schemes.html', user=current_user)

# ─── EXPENSE ────────────────────────────────────────
@app.route('/expense', methods=['GET', 'POST'])
@login_required
def expense():
    if request.method == 'POST':
        title    = request.form.get('title')
        amount   = float(request.form.get('amount'))
        category = request.form.get('category')
        record   = ExpenseRecord(user_id=current_user.id,
                                 title=title, amount=amount,
                                 category=category)
        db.session.add(record)
        db.session.commit()
        flash('Expense added successfully!', 'success')
        return redirect(url_for('expense'))
    expenses      = ExpenseRecord.query.filter_by(user_id=current_user.id).all()
    total_expense = sum(e.amount for e in expenses)
    return render_template('expense.html', user=current_user,
                           expenses=expenses,
                           total_expense=total_expense)

# ─── TIPS ───────────────────────────────────────────
@app.route('/tips')
@login_required
def tips():
    return render_template('tips.html', user=current_user)

# ─── ML CROP PREDICTION API ─────────────────────────
@app.route('/api/ml_crop', methods=['POST'])
@login_required
def api_ml_crop():
    try:
        data        = request.get_json()
        nitrogen    = float(data.get('N', 0))
        phosphorus  = float(data.get('P', 0))
        potassium   = float(data.get('K', 0))
        temperature = float(data.get('temperature', 25))
        humidity    = float(data.get('humidity', 60))
        ph          = float(data.get('ph', 6.5))
        rainfall    = float(data.get('rainfall', 100))

        if crop_model is None:
            return jsonify({'error': 'ML Model not loaded!'}), 500

        input_data = pd.DataFrame(
            [[nitrogen, phosphorus, potassium, temperature, humidity, ph, rainfall]],
            columns=['N', 'P', 'K', 'temperature', 'humidity', 'ph', 'rainfall']
        )

        prediction    = crop_model.predict(input_data)
        crop_name     = label_encoder.inverse_transform(prediction)[0]
        probabilities = crop_model.predict_proba(input_data)[0]
        top3_idx      = probabilities.argsort()[-3:][::-1]
        top3_crops    = [
            {
                'crop':       label_encoder.classes_[i],
                'confidence': round(float(probabilities[i]) * 100, 1)
            }
            for i in top3_idx
        ]

        fertilizer_map = {
            'rice':        'N:120kg/ha, P:60kg/ha, K:60kg/ha — Urea + DAP combination',
            'wheat':       'N:150kg/ha, P:60kg/ha, K:40kg/ha — DAP + MOP as basal dose',
            'maize':       'N:120kg/ha, P:60kg/ha, K:40kg/ha — Apply in 3 split doses',
            'cotton':      'N:120kg/ha, P:60kg/ha, K:60kg/ha — Apply in split doses',
            'sugarcane':   'N:250kg/ha, P:85kg/ha, K:60kg/ha — Apply in 4 split doses',
            'chickpea':    'P:60kg/ha, K:20kg/ha — Rhizobium seed inoculation',
            'kidneybeans': 'P:60kg/ha, K:40kg/ha — Rhizobium seed treatment',
            'pigeonpeas':  'P:50kg/ha, K:30kg/ha — Rhizobium seed treatment',
            'mothbeans':   'N:20kg/ha, P:40kg/ha — Minimal fertilizer needed',
            'mungbean':    'P:40kg/ha, K:20kg/ha — Rhizobium inoculation',
            'blackgram':   'P:40kg/ha, K:20kg/ha — Rhizobium seed treatment',
            'lentil':      'P:40kg/ha, K:20kg/ha — Seed inoculation recommended',
            'pomegranate': 'N:625g, P:250g, K:200g per plant per year',
            'banana':      'N:200g, P:60g, K:300g per plant',
            'mango':       'N:500g, P:200g, K:400g per tree per year',
            'grapes':      'N:90kg/ha, P:60kg/ha, K:90kg/ha',
            'watermelon':  'N:80kg/ha, P:40kg/ha, K:60kg/ha — Drip irrigation',
            'muskmelon':   'N:80kg/ha, P:40kg/ha, K:60kg/ha',
            'apple':       'N:70g, P:35g, K:70g per tree',
            'orange':      'N:400g, P:200g, K:400g per tree per year',
            'papaya':      'N:250g, P:250g, K:500g per plant per year',
            'coconut':     'N:500g, P:320g, K:1200g per palm per year',
            'jute':        'N:60kg/ha, P:30kg/ha, K:30kg/ha',
            'coffee':      'N:30g, P:15g, K:30g per plant',
        }

        fertilizer = fertilizer_map.get(
            crop_name.lower(),
            'Consult local agriculture department for specific doses'
        )

        # Save to database
        record = CropHistory(
            user_id   = current_user.id,
            crop_name = crop_name,
            soil_type = f"N:{nitrogen} P:{phosphorus} K:{potassium}",
            season    = f"pH:{ph} Temp:{temperature}°C",
        )
        db.session.add(record)
        db.session.commit()

        return jsonify({
            'status':     'ok',
            'crop':       crop_name,
            'confidence': round(float(probabilities.max()) * 100, 1),
            'top3':       top3_crops,
            'fertilizer': fertilizer,
            'accuracy':   round(float(crop_info['accuracy']) * 100, 2),
        })

    except Exception as e:
        print(f"ML ERROR: {e}")
        return jsonify({'error': str(e)}), 500


# ─── GEMINI HELPERS (shared by chat + pest) ──────────
_MODEL = None
LANG_NAMES = {'hi': 'Hindi', 'mr': 'Marathi', 'en': 'English'}
# max_output_tokens is only a safety cap; Devanagari needs many tokens per word.
CHAT_GEN = {'max_output_tokens': 1024, 'temperature': 0.4}
PEST_GEN = {'max_output_tokens': 1200, 'temperature': 0.2,
            'response_mime_type': 'application/json'}

def _gemini_model():
    """Create the Gemini client once and reuse it (not on every request).
    Model name can be changed from the Render dashboard with GEMINI_MODEL."""
    global _MODEL
    if _MODEL is None:
        genai.configure(api_key=os.environ.get('GEMINI_API_KEY', ''))
        _MODEL = genai.GenerativeModel(os.environ.get('GEMINI_MODEL', 'gemini-3.8-flash'))
    return _MODEL

def _chat_prompt(message, ui_lang):
    return f"""You are CropSense AI, an expert Indian farming assistant.

Farmer's message: "{message}"

Reply in the same language and style the farmer wrote in (Hindi, Marathi, English, Hinglish or any other Indian language). If you cannot tell, reply in {LANG_NAMES.get(ui_lang, 'Hindi')}.
Give practical, accurate advice for Indian farming: real crop names, fertilizer doses, government schemes.
Use a few emojis. Short paragraphs. Maximum 120 words. No markdown headings."""

# ─── CHAT API ───────────────────────────────────────
@app.route('/api/chat', methods=['POST'])
@login_required
def api_chat():
    """Non-streaming fallback (the page normally uses /api/chat_stream)."""
    data    = request.get_json(silent=True) or {}
    message = (data.get('message') or '').strip()[:2000]
    try:
        response = _gemini_model().generate_content(
            _chat_prompt(message, get_current_language()), generation_config=CHAT_GEN)
        return jsonify({'reply': response.text, 'status': 'ok'})
    except Exception as e:
        print(f"CHAT ERROR: {e}")
        return jsonify({'reply': f'❌ Error: {str(e)}', 'status': 'error'})

@app.route('/api/chat_stream', methods=['POST'])
@login_required
def api_chat_stream():
    """Streams the answer word-by-word so the farmer sees text within 1-2 seconds."""
    data    = request.get_json(silent=True) or {}
    message = (data.get('message') or '').strip()[:2000]
    prompt  = _chat_prompt(message, get_current_language())

    def generate():
        try:
            for chunk in _gemini_model().generate_content(prompt, stream=True, generation_config=CHAT_GEN):
                try:
                    if chunk.text:
                        yield chunk.text
                except ValueError:
                    continue   # empty / blocked chunk
        except Exception as e:
            print(f"CHAT STREAM ERROR: {e}")
            yield f"\n\n❌ Error: {e}"

    return Response(stream_with_context(generate()),
                    mimetype='text/plain; charset=utf-8',
                    headers={'Cache-Control': 'no-cache', 'X-Accel-Buffering': 'no'})

# ─── PEST DETECTION API ─────────────────────────────
@app.route('/api/detect_pest', methods=['POST'])
@login_required
def api_detect_pest():
    if 'image' not in request.files:
        return jsonify({'error': 'No image'}), 400

    file      = request.files['image']
    crop_type = request.form.get('crop_type', 'unknown crop')

    try:
        # Shrink the photo (max 1024 px) - a big upload is the main reason this was slow
        img = Image.open(file.stream)
        img = ImageOps.exif_transpose(img)
        img.thumbnail((1024, 1024))
        img = img.convert('RGB')

        L = LANG_NAMES.get(get_current_language(), 'Hindi')

        prompt = f"""You are an agricultural triage assistant. You give a PRELIMINARY aid only, never a final diagnosis.
Analyze this plant image (crop type: {crop_type}).
Be honest about uncertainty. If the photo is blurry, not a plant, or the problem is unclear, set confidence to "low".

Respond ONLY in this exact JSON format (no markdown, no extra text):
{{
  "name": "Most likely issue, in {L} and English",
  "icon": "relevant emoji",
  "severity": "high/medium/low",
  "confidence": "high/medium/low",
  "other_possibilities": ["alternative issue 1", "alternative issue 2"],
  "description": "2-3 line description in {L}, say 'possible' not 'definite'",
  "see_expert": true,
  "expert_note": "One line in {L}: why to show a local agri expert / KVK",
  "treatment": "<p>• Safe first step 1</p><p>• Safe first step 2</p><p>• Safe first step 3</p>",
  "prevention": "<p>• Prevention tip 1</p><p>• Prevention tip 2</p><p>• Prevention tip 3</p>"
}}
Set see_expert to true if confidence is not high OR severity is high.
Write every text value (name, other_possibilities, description, expert_note, treatment, prevention) in {L}. Keep the JSON keys and the words high/medium/low in English."""

        response = _gemini_model().generate_content([prompt, img], generation_config=PEST_GEN)

        text = response.text.strip()
        if '```' in text:
            text = text.split('```')[1]
            if text.startswith('json'):
                text = text[4:]

        result = json.loads(text.strip())

        # Guardrails (code-level, not left to the model): never present as final diagnosis
        if result.get('confidence') not in ('high', 'medium', 'low'):
            result['confidence'] = 'low'
        if result['confidence'] != 'high' or result.get('severity') == 'high':
            result['see_expert'] = True

        pest_record = PestDetection(
            user_id    = current_user.id,
            image_path = file.filename,
            result     = str(result.get('name', ''))
        )
        db.session.add(pest_record)
        db.session.commit()

        return jsonify(result)

    except Exception as e:
        print(f"PEST ERROR: {e}")
        return jsonify({
            'name':        'Detection Failed',
            'icon':        '❌',
            'severity':    'medium',
            'confidence':  'low',
            'see_expert':  True,
            'expert_note': 'Photo se pehchaan nahi hui. Apne KVK ya krishi adhikari ko dikhao.',
            'description': 'Image analyze nahi ho saki. Dobara try karo.',
            'treatment':   '<p>• Clear photo lo</p><p>• Leaf close-up do</p>',
            'prevention':  '<p>• Dobara try karo</p>'
        })



# ─── TTS API ─────────────────────────────────────────
# ─── SMS WEATHER ALERT API ───────────────────────────
@app.route('/api/send_weather_alert', methods=['POST'])
@login_required
def send_weather_alert():
    try:
        from twilio.rest import Client

        data     = request.get_json()
        city     = data.get('city', current_user.location or 'Pune')
        user     = current_user

        if not user.phone:
            return jsonify({'error': 'Phone number not found! Profile update karo.'}), 400

        weather_key = os.environ.get('WEATHER_API_KEY', '')
        weather_url = f'http://api.openweathermap.org/data/2.5/weather?q={city}&appid={weather_key}&units=metric'
        weather_res = requests.get(weather_url).json()

        temp        = round(weather_res['main']['temp'])
        humidity    = weather_res['main']['humidity']
        description = weather_res['weather'][0]['description']
        city_name   = weather_res['name']

        message = f"""🌾 CropSense Weather Alert!
Namaste {user.name}! 👋

📍 Location: {city_name}
🌡️ Temperature: {temp}°C
💧 Humidity: {humidity}%
🌤️ Weather: {description}

🌱 Farming Tip:
{"Aaj irrigation ki zaroorat nahi - barish ho rahi hai!" if "rain" in description.lower() else "Aaj irrigation karo - accha din hai!"}

- CropSense AI
https://ai-powered-farming-assistance.onrender.com"""

        account_sid = os.environ.get('TWILIO_ACCOUNT_SID')
        auth_token  = os.environ.get('TWILIO_AUTH_TOKEN')
        from_number = os.environ.get('TWILIO_PHONE')

        client = Client(account_sid, auth_token)
        client.messages.create(
            body=message,
            from_=from_number,
            to=f'+91{user.phone}'
        )

        return jsonify({'status': 'ok', 'message': 'SMS sent!'})

    except Exception as e:
        print(f"SMS ERROR: {e}")
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)