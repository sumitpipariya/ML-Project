import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { age, gender, height, weight, ap_hi, ap_lo, cholesterol, gluc, smoke, alco, active } = body;

        // Validate inputs
        if (age <= 0 || height <= 0 || weight <= 0) {
            return NextResponse.json(
                { error: 'Age, Height, Weight must be positive values.' },
                { status: 400 }
            );
        }

        if (ap_hi < 50 || ap_hi > 250) {
            return NextResponse.json(
                { error: 'Invalid Systolic BP value. Must be between 50-250.' },
                { status: 400 }
            );
        }

        if (ap_lo < 40 || ap_lo > 150) {
            return NextResponse.json(
                { error: 'Invalid Diastolic BP value. Must be between 40-150.' },
                { status: 400 }
            );
        }

        if (![1, 2, 3].includes(cholesterol)) {
            return NextResponse.json(
                { error: 'Cholesterol must be 1, 2, or 3.' },
                { status: 400 }
            );
        }

        if (![1, 2, 3].includes(gluc)) {
            return NextResponse.json(
                { error: 'Glucose must be 1, 2, or 3.' },
                { status: 400 }
            );
        }

        if (![0, 1].includes(smoke) || ![0, 1].includes(alco) || ![0, 1].includes(active)) {
            return NextResponse.json(
                { error: 'Smoke, Alcohol, and Active must be 0 or 1.' },
                { status: 400 }
            );
        }

        // Forward to Flask backend
        try {
            const flaskUrl = process.env.FLASK_API_URL || 'http://127.0.0.1:5000';

            // Create FormData for Flask
            const formData = new URLSearchParams();
            formData.append('age', String(age));
            formData.append('gender', String(gender));
            formData.append('height', String(height));
            formData.append('weight', String(weight));
            formData.append('ap_hi', String(ap_hi));
            formData.append('ap_lo', String(ap_lo));
            formData.append('cholesterol', String(cholesterol));
            formData.append('gluc', String(gluc));
            formData.append('smoke', String(smoke));
            formData.append('alco', String(alco));
            formData.append('active', String(active));

            const flaskResponse = await fetch(`${flaskUrl}/predict`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: formData.toString(),
            });

            const responseText = await flaskResponse.text();

            // Parse Flask response to determine prediction
            let prediction = 0;
            let message = '';

            if (responseText.includes('has Cardiovascular Disease')) {
                prediction = 1;
                message = 'Person has Cardiovascular Disease';
            } else if (responseText.includes('does NOT have Cardiovascular Disease')) {
                prediction = 0;
                message = 'Person does NOT have Cardiovascular Disease';
            } else {
                // If Flask is not running, use a simple rule-based fallback
                throw new Error('Could not parse Flask response');
            }

            return NextResponse.json({
                prediction,
                message,
            });

        } catch {
            // Fallback: Simple risk scoring when Flask backend is not available
            console.warn('Flask backend not available, using fallback scoring');

            let riskScore = 0;

            // Age factor
            if (age > 55) riskScore += 2;
            else if (age > 45) riskScore += 1;

            // Blood pressure
            if (ap_hi > 140 || ap_lo > 90) riskScore += 2;
            else if (ap_hi > 130 || ap_lo > 85) riskScore += 1;

            // BMI
            const bmi = weight / Math.pow(height / 100, 2);
            if (bmi > 30) riskScore += 2;
            else if (bmi > 25) riskScore += 1;

            // Cholesterol
            if (cholesterol === 3) riskScore += 2;
            else if (cholesterol === 2) riskScore += 1;

            // Glucose
            if (gluc === 3) riskScore += 2;
            else if (gluc === 2) riskScore += 1;

            // Lifestyle
            if (smoke === 1) riskScore += 1;
            if (alco === 1) riskScore += 1;
            if (active === 0) riskScore += 1;

            const prediction = riskScore >= 5 ? 1 : 0;
            const message = prediction === 1
                ? 'Person has Cardiovascular Disease (fallback prediction)'
                : 'Person does NOT have Cardiovascular Disease (fallback prediction)';

            return NextResponse.json({
                prediction,
                message,
                fallback: true,
                riskScore,
            });
        }

    } catch {
        return NextResponse.json(
            { error: 'Invalid request data.' },
            { status: 400 }
        );
    }
}
