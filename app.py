from flask import Flask, render_template, request, redirect, url_for, session, jsonify
import requests

app = Flask(__name__)
app.secret_key = 'your_secret_key_here'  # Use a real secret key

posts = []

HUGGINGFACE_API_URL = "https://api-inference.huggingface.co/models/ramanathancse/food101-classifier"
HUGGINGFACE_API_TOKEN = "YOUR_HUGGINGFACE_API_TOKEN"  # Put your real token here

def identify_food(base64_img):
    headers = {
        "Authorization": f"Bearer {HUGGINGFACE_API_TOKEN}",
        "Content-Type": "application/json"
    }
    data = {"inputs": base64_img}
    response = requests.post(HUGGINGFACE_API_URL, headers=headers, json=data)
    if response.status_code == 200:
        res = response.json()
        if isinstance(res, list) and len(res) > 0:
            return res[0]['label']
    return None

@app.route('/')
def home():
    return render_template('home.html', posts=posts)

@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        username = request.form.get('username').strip()
        if username:
            session['username'] = username
            return redirect(url_for('donate'))
    return render_template('login.html')

@app.route('/logout')
def logout():
    session.pop('username', None)
    return redirect(url_for('home'))

@app.route('/donate', methods=['GET', 'POST'])
def donate():
    if 'username' not in session:
        return redirect(url_for('login'))

    if request.method == 'POST':
        item = request.form.get('item')
        quantity = request.form.get('quantity')
        address = request.form.get('address')
        use_before = request.form.get('use_before')
        image_data = request.form.get('image_data')

        if not all([item, quantity, address, use_before, image_data]):
            return render_template('donate.html', username=session['username'], error="Fill all fields")

        posts.append({
            'user': session['username'],
            'item': item,
            'quantity': quantity,
            'address': address,
            'use_before': use_before,
            'image': image_data
        })
        return redirect(url_for('home'))

    return render_template('donate.html', username=session['username'])

@app.route('/identify_food', methods=['POST'])
def identify_food_api():
    data = request.get_json()
    img_base64 = data.get('image_base64')
    label = identify_food(img_base64)
    return jsonify({'label': label or ""})

if __name__ == '__main__':
    app.run(debug=True)
