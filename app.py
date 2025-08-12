from flask import Flask, jsonify
from flask_cors import CORS
from db import foodPosted, foodConfirmed

app = Flask(__name__)
CORS(app)

@app.route('/api/foodPosted')
def get_food_posted():
    data = list(foodPosted.find({}, {'_id': 0}))
    return jsonify(data)

@app.route('/api/foodConfirmed')
def get_food_confirmed():
    data = list(foodConfirmed.find({}, {'_id': 0}))
    return jsonify(data)

if __name__ == '__main__':
    app.run(debug=True)
