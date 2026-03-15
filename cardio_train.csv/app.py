from flask import Flask, render_template, request
import numpy as np
import joblib

app = Flask(__name__)

# Load trained model
model = joblib.load("my_model.pkl")

@app.route('/')
def home():
    return render_template("index.html")

@app.route('/predict', methods=['POST'])
def predict():
    try:
        age = float(request.form['age'])
        gender = int(request.form['gender'])
        height = float(request.form['height'])
        weight = float(request.form['weight'])
        ap_hi = float(request.form['ap_hi'])
        ap_lo = float(request.form['ap_lo'])
        cholesterol = int(request.form['cholesterol'])
        gluc = int(request.form['gluc'])
        smoke = int(request.form['smoke'])
        alco = int(request.form['alco'])
        active = int(request.form['active'])

        if age <= 0 or height <= 0 or weight <= 0:
            return "Invalid input: Age, Height, Weight must be positive."

        if ap_hi < 50 or ap_hi > 250:
            return "Invalid Systolic BP value."

        if ap_lo < 40 or ap_lo > 150:
            return "Invalid Diastolic BP value."

        if cholesterol not in [1,2,3]:
            return "Cholesterol must be 1, 2 or 3."

        if gluc not in [1,2,3]:
            return "Glucose must be 1, 2 or 3."

        if smoke not in [0,1] or alco not in [0,1] or active not in [0,1]:
            return "Smoke, Alcohol and Active must be 0 or 1."

        features = [[age, gender, height, weight,
                     ap_hi, ap_lo, cholesterol,
                     gluc, smoke, alco, active]]

        prediction = model.predict(features)

        if prediction[0] == 1:
            result = "Person has Cardiovascular Disease"
        else:
            result = "Person does NOT have Cardiovascular Disease"

        return render_template("index.html", prediction_text=result)

    except Exception as e:
        return str(e)

    try:
        # Get form data
        age = float(request.form['age'])
        gender = float(request.form['gender'])
        height = float(request.form['height'])
        weight = float(request.form['weight'])
        ap_hi = float(request.form['ap_hi'])
        ap_lo = float(request.form['ap_lo'])
        cholesterol = float(request.form['cholesterol'])
        gluc = float(request.form['gluc'])
        smoke = float(request.form['smoke'])
        alco = float(request.form['alco'])
        active = float(request.form['active'])

        features = np.array([[age, gender, height, weight,
                              ap_hi, ap_lo, cholesterol,
                              gluc, smoke, alco, active]])

        prediction = model.predict(features)

        if prediction[0] == 1:
            result = "Person has Cardiovascular Disease"
        else:
            result = "Person does NOT have Cardiovascular Disease"

        return render_template("index.html", prediction_text=result)

    except Exception as e:
        return str(e)

if __name__ == '__main__':
    app.run(debug=True)
