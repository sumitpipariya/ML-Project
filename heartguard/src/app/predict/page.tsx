'use client';

import { useState, FormEvent } from 'react';

interface PredictionResult {
    prediction: number;
    message: string;
}

export default function PredictPage() {
    const [formData, setFormData] = useState({
        age: '',
        gender: '1',
        height: '',
        weight: '',
        ap_hi: '',
        ap_lo: '',
        cholesterol: '1',
        gluc: '1',
        smoke: '0',
        alco: '0',
        active: '1',
    });

    const [result, setResult] = useState<PredictionResult | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setResult(null);

        // Validate form
        const age = parseFloat(formData.age);
        const height = parseFloat(formData.height);
        const weight = parseFloat(formData.weight);
        const ap_hi = parseFloat(formData.ap_hi);
        const ap_lo = parseFloat(formData.ap_lo);

        if (age <= 0 || height <= 0 || weight <= 0) {
            setError('Age, Height, and Weight must be positive values.');
            setLoading(false);
            return;
        }

        if (ap_hi < 50 || ap_hi > 250) {
            setError('Systolic BP must be between 50 and 250 mmHg.');
            setLoading(false);
            return;
        }

        if (ap_lo < 40 || ap_lo > 150) {
            setError('Diastolic BP must be between 40 and 150 mmHg.');
            setLoading(false);
            return;
        }

        try {
            const response = await fetch('/api/predict', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    age: parseFloat(formData.age),
                    gender: parseInt(formData.gender),
                    height: parseFloat(formData.height),
                    weight: parseFloat(formData.weight),
                    ap_hi: parseFloat(formData.ap_hi),
                    ap_lo: parseFloat(formData.ap_lo),
                    cholesterol: parseInt(formData.cholesterol),
                    gluc: parseInt(formData.gluc),
                    smoke: parseInt(formData.smoke),
                    alco: parseInt(formData.alco),
                    active: parseInt(formData.active),
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Prediction failed');
            }

            setResult(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const bmi = formData.height && formData.weight
        ? (parseFloat(formData.weight) / Math.pow(parseFloat(formData.height) / 100, 2)).toFixed(1)
        : null;

    return (
        <div className="predict-page">
            {loading && (
                <div className="loading-overlay">
                    <div className="loading-spinner">
                        <div className="spinner"></div>
                        <div className="loading-text">Analyzing your health data...</div>
                    </div>
                </div>
            )}

            <div className="container">
                <div className="predict-header">
                    <div className="section-label">🩺 Health Assessment</div>
                    <h1 className="section-title">
                        Cardiovascular <span className="text-gradient">Risk Prediction</span>
                    </h1>
                    <p className="section-desc">
                        Enter your health metrics below for an ML-powered cardiovascular disease risk assessment.
                        All data is processed in real-time and never stored.
                    </p>
                </div>

                <div className="predict-form-container">
                    <form onSubmit={handleSubmit}>
                        <div className="predict-form-card">

                            {/* Personal Information */}
                            <div className="form-section">
                                <div className="form-section-title">
                                    <div className="section-icon">👤</div>
                                    Personal Information
                                </div>
                                <div className="form-grid">
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="age">
                                            <span className="label-icon">🎂</span> Age (years)
                                        </label>
                                        <input
                                            type="number"
                                            id="age"
                                            name="age"
                                            className="form-input"
                                            placeholder="e.g. 45"
                                            value={formData.age}
                                            onChange={handleChange}
                                            required
                                            min="1"
                                            max="120"
                                        />
                                        <span className="form-hint">Enter your age in years</span>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label" htmlFor="gender">
                                            <span className="label-icon">⚧️</span> Gender
                                        </label>
                                        <select
                                            id="gender"
                                            name="gender"
                                            className="form-select"
                                            value={formData.gender}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="1">Female</option>
                                            <option value="2">Male</option>
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label" htmlFor="height">
                                            <span className="label-icon">📏</span> Height (cm)
                                        </label>
                                        <input
                                            type="number"
                                            id="height"
                                            name="height"
                                            className="form-input"
                                            placeholder="e.g. 170"
                                            value={formData.height}
                                            onChange={handleChange}
                                            required
                                            min="50"
                                            max="250"
                                        />
                                        <span className="form-hint">Height in centimeters</span>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label" htmlFor="weight">
                                            <span className="label-icon">⚖️</span> Weight (kg)
                                        </label>
                                        <input
                                            type="number"
                                            id="weight"
                                            name="weight"
                                            className="form-input"
                                            placeholder="e.g. 70"
                                            value={formData.weight}
                                            onChange={handleChange}
                                            required
                                            min="20"
                                            max="300"
                                        />
                                        <span className="form-hint">Weight in kilograms</span>
                                    </div>
                                </div>
                            </div>

                            {/* Blood Pressure */}
                            <div className="form-section">
                                <div className="form-section-title">
                                    <div className="section-icon">💓</div>
                                    Blood Pressure
                                </div>
                                <div className="form-grid">
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="ap_hi">
                                            <span className="label-icon">🔴</span> Systolic BP (mmHg)
                                        </label>
                                        <input
                                            type="number"
                                            id="ap_hi"
                                            name="ap_hi"
                                            className="form-input"
                                            placeholder="e.g. 120"
                                            value={formData.ap_hi}
                                            onChange={handleChange}
                                            required
                                            min="50"
                                            max="250"
                                        />
                                        <span className="form-hint">Upper blood pressure (50-250)</span>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label" htmlFor="ap_lo">
                                            <span className="label-icon">🔵</span> Diastolic BP (mmHg)
                                        </label>
                                        <input
                                            type="number"
                                            id="ap_lo"
                                            name="ap_lo"
                                            className="form-input"
                                            placeholder="e.g. 80"
                                            value={formData.ap_lo}
                                            onChange={handleChange}
                                            required
                                            min="40"
                                            max="150"
                                        />
                                        <span className="form-hint">Lower blood pressure (40-150)</span>
                                    </div>
                                </div>
                            </div>

                            {/* Medical Indicators */}
                            <div className="form-section">
                                <div className="form-section-title">
                                    <div className="section-icon">🧪</div>
                                    Medical Indicators
                                </div>
                                <div className="form-grid">
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="cholesterol">
                                            <span className="label-icon">🫀</span> Cholesterol Level
                                        </label>
                                        <select
                                            id="cholesterol"
                                            name="cholesterol"
                                            className="form-select"
                                            value={formData.cholesterol}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="1">Normal</option>
                                            <option value="2">Above Normal</option>
                                            <option value="3">Well Above Normal</option>
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label" htmlFor="gluc">
                                            <span className="label-icon">🍬</span> Glucose Level
                                        </label>
                                        <select
                                            id="gluc"
                                            name="gluc"
                                            className="form-select"
                                            value={formData.gluc}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="1">Normal</option>
                                            <option value="2">Above Normal</option>
                                            <option value="3">Well Above Normal</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* Lifestyle Factors */}
                            <div className="form-section">
                                <div className="form-section-title">
                                    <div className="section-icon">🏃</div>
                                    Lifestyle Factors
                                </div>
                                <div className="form-grid form-grid-3">
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="smoke">
                                            <span className="label-icon">🚬</span> Smoking
                                        </label>
                                        <select
                                            id="smoke"
                                            name="smoke"
                                            className="form-select"
                                            value={formData.smoke}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="0">No</option>
                                            <option value="1">Yes</option>
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label" htmlFor="alco">
                                            <span className="label-icon">🍷</span> Alcohol Intake
                                        </label>
                                        <select
                                            id="alco"
                                            name="alco"
                                            className="form-select"
                                            value={formData.alco}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="0">No</option>
                                            <option value="1">Yes</option>
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label" htmlFor="active">
                                            <span className="label-icon">💪</span> Physical Activity
                                        </label>
                                        <select
                                            id="active"
                                            name="active"
                                            className="form-select"
                                            value={formData.active}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="0">No</option>
                                            <option value="1">Yes</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* BMI Display */}
                            {bmi && !isNaN(parseFloat(bmi)) && parseFloat(bmi) > 0 && parseFloat(bmi) < 100 && (
                                <div style={{
                                    textAlign: 'center',
                                    padding: '16px',
                                    background: 'rgba(59, 130, 246, 0.08)',
                                    border: '1px solid rgba(59, 130, 246, 0.15)',
                                    borderRadius: 'var(--radius-md)',
                                    marginBottom: '24px'
                                }}>
                                    <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Calculated BMI</span>
                                    <div style={{
                                        fontFamily: 'var(--font-heading)',
                                        fontSize: '1.8rem',
                                        fontWeight: 800,
                                        background: 'var(--gradient-primary)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                    }}>
                                        {bmi}
                                    </div>
                                    <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                                        {parseFloat(bmi) < 18.5 ? 'Underweight' : parseFloat(bmi) < 25 ? 'Normal' : parseFloat(bmi) < 30 ? 'Overweight' : 'Obese'}
                                    </span>
                                </div>
                            )}

                            {/* Error Display */}
                            {error && (
                                <div style={{
                                    padding: '16px',
                                    background: 'rgba(239, 68, 68, 0.1)',
                                    border: '1px solid rgba(239, 68, 68, 0.2)',
                                    borderRadius: 'var(--radius-md)',
                                    color: 'var(--danger-400)',
                                    marginBottom: '24px',
                                    textAlign: 'center',
                                    fontSize: '0.95rem'
                                }}>
                                    ⚠️ {error}
                                </div>
                            )}

                            {/* Submit Button */}
                            <div className="predict-submit-area">
                                <button
                                    type="submit"
                                    className="btn btn-primary predict-submit-btn"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <>
                                            <div className="spinner" style={{ width: 20, height: 20, borderWidth: 2 }}></div>
                                            Analyzing...
                                        </>
                                    ) : (
                                        <>
                                            <span className="btn-icon">🔬</span>
                                            Analyze Risk
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </form>

                    {/* Result Section */}
                    {result && (
                        <div className="result-section">
                            <div className={`result-card ${result.prediction === 0 ? 'safe' : 'risk'}`}>
                                <div className="result-icon">
                                    {result.prediction === 0 ? '💚' : '❤️‍🔥'}
                                </div>
                                <h2 className="result-title">
                                    {result.prediction === 0
                                        ? 'Low Risk Detected'
                                        : 'Elevated Risk Detected'
                                    }
                                </h2>
                                <p className="result-desc">
                                    {result.prediction === 0
                                        ? 'Based on the provided health metrics, the ML model predicts a low risk of cardiovascular disease. Continue maintaining a healthy lifestyle!'
                                        : 'Based on the provided health metrics, the ML model indicates an elevated risk of cardiovascular disease. Please consult a healthcare professional for a thorough evaluation.'
                                    }
                                </p>

                                <div className="result-details">
                                    <div className="result-detail-item">
                                        <div className="result-detail-label">Age</div>
                                        <div className="result-detail-value">{formData.age} yrs</div>
                                    </div>
                                    <div className="result-detail-item">
                                        <div className="result-detail-label">Blood Pressure</div>
                                        <div className="result-detail-value">{formData.ap_hi}/{formData.ap_lo}</div>
                                    </div>
                                    <div className="result-detail-item">
                                        <div className="result-detail-label">BMI</div>
                                        <div className="result-detail-value">{bmi || 'N/A'}</div>
                                    </div>
                                    <div className="result-detail-item">
                                        <div className="result-detail-label">Cholesterol</div>
                                        <div className="result-detail-value">
                                            {formData.cholesterol === '1' ? 'Normal' : formData.cholesterol === '2' ? 'Above' : 'High'}
                                        </div>
                                    </div>
                                    <div className="result-detail-item">
                                        <div className="result-detail-label">Glucose</div>
                                        <div className="result-detail-value">
                                            {formData.gluc === '1' ? 'Normal' : formData.gluc === '2' ? 'Above' : 'High'}
                                        </div>
                                    </div>
                                    <div className="result-detail-item">
                                        <div className="result-detail-label">Status</div>
                                        <div className="result-detail-value" style={{
                                            color: result.prediction === 0 ? 'var(--accent-400)' : 'var(--danger-400)'
                                        }}>
                                            {result.prediction === 0 ? '✅ Healthy' : '⚠️ At Risk'}
                                        </div>
                                    </div>
                                </div>

                                <div style={{ marginTop: '24px' }}>
                                    <button
                                        className={`btn ${result.prediction === 0 ? 'btn-success' : 'btn-danger'}`}
                                        onClick={() => {
                                            setResult(null);
                                            setFormData({
                                                age: '', gender: '1', height: '', weight: '',
                                                ap_hi: '', ap_lo: '', cholesterol: '1', gluc: '1',
                                                smoke: '0', alco: '0', active: '1',
                                            });
                                            window.scrollTo({ top: 0, behavior: 'smooth' });
                                        }}
                                    >
                                        🔄 New Assessment
                                    </button>
                                </div>

                                <p style={{
                                    marginTop: '20px',
                                    fontSize: '0.8rem',
                                    color: 'var(--text-muted)',
                                    fontStyle: 'italic'
                                }}>
                                    ⚕️ This is an AI prediction and should not replace professional medical advice.
                                    Always consult with a healthcare provider for medical decisions.
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
