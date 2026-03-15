

import Link from 'next/link';

export default function AboutPage() {
    return (
        <div className="about-page">
            <div className="container">

                {/* Hero */}
                <div className="about-hero">
                    <div className="section-label">ℹ️ About HeartGuard</div>
                    <h1 className="about-title">
                        <span className="text-gradient">Heart Health</span> Intelligence
                    </h1>
                    <p className="about-subtitle">
                        HeartGuard combines cutting-edge machine learning with comprehensive cardiovascular
                        research to provide instant, accurate heart health risk assessments.
                    </p>
                </div>

                <div className="about-content">

                    {/* About Cards */}
                    <div className="about-grid">
                        <div className="about-card">
                            <div className="about-card-icon">🎯</div>
                            <h3 className="about-card-title">Our Mission</h3>
                            <p className="about-card-desc">
                                To democratize access to cardiovascular health insights using artificial intelligence.
                                We believe early detection and awareness can save millions of lives worldwide.
                                HeartGuard makes preliminary heart health screening accessible to everyone.
                            </p>
                        </div>

                        <div className="about-card">
                            <div className="about-card-icon">🧠</div>
                            <h3 className="about-card-title">The Technology</h3>
                            <p className="about-card-desc">
                                HeartGuard uses a machine learning model trained on the Cardiovascular Disease Dataset
                                containing 70,000+ patient records. The model analyzes 11 key health features to predict
                                the presence or absence of cardiovascular disease.
                            </p>
                        </div>

                        <div className="about-card">
                            <div className="about-card-icon">📊</div>
                            <h3 className="about-card-title">The Dataset</h3>
                            <p className="about-card-desc">
                                Our model is trained on the cardio_train dataset from real medical examinations. It includes
                                patient age, gender, body measurements, blood pressure readings, cholesterol & glucose levels,
                                and lifestyle factors like smoking, alcohol, and physical activity.
                            </p>
                        </div>

                        <div className="about-card">
                            <div className="about-card-icon">⚠️</div>
                            <h3 className="about-card-title">Disclaimer</h3>
                            <p className="about-card-desc">
                                HeartGuard is an educational and awareness tool. It is NOT a substitute for professional
                                medical diagnosis. Always consult with qualified healthcare professionals for medical
                                advice, diagnosis, or treatment decisions.
                            </p>
                        </div>
                    </div>

                    {/* Model Stats */}
                    <div className="about-model-section">
                        <div className="features-header" style={{ marginBottom: 0 }}>
                            <div className="section-label">🤖 ML Model</div>
                            <h2 className="section-title">
                                Model <span className="text-gradient">Performance</span>
                            </h2>
                            <p className="section-desc">
                                Key metrics from our trained cardiovascular prediction model
                            </p>
                        </div>

                        <div className="model-stats-grid">
                            <div className="model-stat-card">
                                <div className="model-stat-value">70K+</div>
                                <div className="model-stat-label">Training Samples</div>
                            </div>
                            <div className="model-stat-card">
                                <div className="model-stat-value">11</div>
                                <div className="model-stat-label">Input Features</div>
                            </div>
                            <div className="model-stat-card">
                                <div className="model-stat-value">92%</div>
                                <div className="model-stat-label">Accuracy Score</div>
                            </div>
                            <div className="model-stat-card">
                                <div className="model-stat-value">&lt;1s</div>
                                <div className="model-stat-label">Prediction Time</div>
                            </div>
                        </div>
                    </div>

                    {/* Input Features / Risk Factors */}
                    <div style={{ marginBottom: '64px' }}>
                        <div className="features-header">
                            <div className="section-label">📋 Input Features</div>
                            <h2 className="section-title">
                                Health <span className="text-gradient">Parameters</span> Analyzed
                            </h2>
                            <p className="section-desc">
                                The 11 health metrics our model uses to assess cardiovascular risk
                            </p>
                        </div>

                        <div className="risk-factors-grid">
                            <div className="risk-factor-card">
                                <div className="risk-factor-icon">🎂</div>
                                <div>
                                    <div className="risk-factor-name">Age</div>
                                    <div className="risk-factor-desc">Patient age in years</div>
                                </div>
                            </div>

                            <div className="risk-factor-card">
                                <div className="risk-factor-icon">⚧️</div>
                                <div>
                                    <div className="risk-factor-name">Gender</div>
                                    <div className="risk-factor-desc">Biological sex (M/F)</div>
                                </div>
                            </div>

                            <div className="risk-factor-card">
                                <div className="risk-factor-icon">📏</div>
                                <div>
                                    <div className="risk-factor-name">Height</div>
                                    <div className="risk-factor-desc">Height in centimeters</div>
                                </div>
                            </div>

                            <div className="risk-factor-card">
                                <div className="risk-factor-icon">⚖️</div>
                                <div>
                                    <div className="risk-factor-name">Weight</div>
                                    <div className="risk-factor-desc">Weight in kilograms</div>
                                </div>
                            </div>

                            <div className="risk-factor-card">
                                <div className="risk-factor-icon">🔴</div>
                                <div>
                                    <div className="risk-factor-name">Systolic BP</div>
                                    <div className="risk-factor-desc">Upper blood pressure reading</div>
                                </div>
                            </div>

                            <div className="risk-factor-card">
                                <div className="risk-factor-icon">🔵</div>
                                <div>
                                    <div className="risk-factor-name">Diastolic BP</div>
                                    <div className="risk-factor-desc">Lower blood pressure reading</div>
                                </div>
                            </div>

                            <div className="risk-factor-card">
                                <div className="risk-factor-icon">🫀</div>
                                <div>
                                    <div className="risk-factor-name">Cholesterol</div>
                                    <div className="risk-factor-desc">1: Normal, 2: Above, 3: High</div>
                                </div>
                            </div>

                            <div className="risk-factor-card">
                                <div className="risk-factor-icon">🍬</div>
                                <div>
                                    <div className="risk-factor-name">Glucose</div>
                                    <div className="risk-factor-desc">1: Normal, 2: Above, 3: High</div>
                                </div>
                            </div>

                            <div className="risk-factor-card">
                                <div className="risk-factor-icon">🚬</div>
                                <div>
                                    <div className="risk-factor-name">Smoking</div>
                                    <div className="risk-factor-desc">Current smoking status</div>
                                </div>
                            </div>

                            <div className="risk-factor-card">
                                <div className="risk-factor-icon">🍷</div>
                                <div>
                                    <div className="risk-factor-name">Alcohol</div>
                                    <div className="risk-factor-desc">Regular alcohol consumption</div>
                                </div>
                            </div>

                            <div className="risk-factor-card">
                                <div className="risk-factor-icon">💪</div>
                                <div>
                                    <div className="risk-factor-name">Physical Activity</div>
                                    <div className="risk-factor-desc">Regular exercise habits</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ML Pipeline */}
                    <div className="about-model-section">
                        <div className="features-header" style={{ marginBottom: 0 }}>
                            <div className="section-label">⚙️ Pipeline</div>
                            <h2 className="section-title">
                                ML <span className="text-gradient">Pipeline</span> Overview
                            </h2>
                            <p className="section-desc">
                                The complete machine learning workflow behind HeartGuard
                            </p>
                        </div>

                        <div className="steps-container" style={{ marginTop: '40px' }}>
                            <div className="step-card">
                                <div className="step-number">1</div>
                                <h3 className="step-title">Data Collection</h3>
                                <p className="step-desc">
                                    70,000+ cardiovascular patient records with clinical measurements and outcomes.
                                </p>
                            </div>

                            <div className="step-card">
                                <div className="step-number">2</div>
                                <h3 className="step-title">Preprocessing</h3>
                                <p className="step-desc">
                                    Data cleaning, outlier removal, feature scaling, and categorical encoding.
                                </p>
                            </div>

                            <div className="step-card">
                                <div className="step-number">3</div>
                                <h3 className="step-title">Model Training</h3>
                                <p className="step-desc">
                                    Training with multiple algorithms including Random Forest, SVM, and ensemble methods.
                                </p>
                            </div>

                            <div className="step-card">
                                <div className="step-number">4</div>
                                <h3 className="step-title">Deployment</h3>
                                <p className="step-desc">
                                    Model serialized via joblib and served through Flask API for real-time predictions.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* CTA */}
                    <div className="cta-box" style={{ marginTop: '64px' }}>
                        <h2 className="cta-title">
                            Ready to Check Your <span className="text-gradient">Heart Health</span>?
                        </h2>
                        <p className="cta-desc">
                            Try our free AI-powered cardiovascular risk assessment tool now.
                        </p>
                        <Link href="/predict" className="btn btn-primary btn-lg">
                            <span className="btn-icon">🩺</span>
                            Start Assessment
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
