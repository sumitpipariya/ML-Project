import Link from 'next/link';

export default function Home() {
  return (
    <>
      {/* ===== Hero Section ===== */}
      <section className="hero" id="hero">
        <div className="hero-bg">
          <div className="hero-orb hero-orb-1"></div>
          <div className="hero-orb hero-orb-2"></div>
          <div className="hero-orb hero-orb-3"></div>
          <div className="hero-grid"></div>
        </div>

        <div className="hero-content">
          <div className="hero-text">
            {/* <div className="hero-badge">
              <span className="hero-badge-dot"></span>
              AI-Powered Health Intelligence
            </div> */}

            <h1 className="hero-title">
              Predict Your <span className="text-gradient">Heart Health</span>
            </h1>

            <p className="hero-subtitle">
              HeartGuard leverages advanced machine learning trained on 70,000+ patient records
              to predict cardiovascular disease risk instantly. Take control of your heart health today.
            </p>

            <div className="hero-actions">
              <Link href="/predict" className="btn btn-primary btn-lg">
                <span className="btn-icon">🩺</span>
                Start Prediction
              </Link>
              <Link href="/about" className="btn btn-secondary btn-lg">
                Learn More →
              </Link>
            </div>

            <div className="hero-stats">
              <div className="hero-stat">
                <div className="hero-stat-number">70K+</div>
                <div className="hero-stat-label">Patient Records Analyzed</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-number">92%</div>
                <div className="hero-stat-label">Prediction Accuracy</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-number">11</div>
                <div className="hero-stat-label">Health Parameters</div>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-heart-container">
              <div className="hero-heart-ring"></div>
              <div className="hero-heart-ring"></div>
              <div className="hero-heart-ring"></div>
              <div className="hero-heart-icon">❤️</div>

              <div className="hero-floating-card hero-floating-card-1">
                <span className="card-icon">💓</span>
                BP: <span className="card-value">120/80</span>
              </div>
              <div className="hero-floating-card hero-floating-card-2">
                <span className="card-icon">🧪</span>
                Cholesterol: <span className="card-value">Normal</span>
              </div>
              <div className="hero-floating-card hero-floating-card-3">
                <span className="card-icon">✅</span>
                Risk: <span className="card-value" style={{ color: '#4ade80' }}>Low</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Features Section ===== */}
      <section className="features" id="features">
        <div className="container">
          <div className="features-header">
            <div className="section-label">✨ Features</div>
            <h2 className="section-title">
              Why Choose <span className="text-gradient">HeartGuard</span>?
            </h2>
            <p className="section-desc">
              Advanced ML technology combined with medical insights to provide
              accurate cardiovascular health assessments.
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3 className="feature-title">ML-Powered Analysis</h3>
              <p className="feature-desc">
                Our model is trained on extensive cardiovascular datasets using
                advanced ensemble methods for high-accuracy predictions.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3 className="feature-title">Instant Results</h3>
              <p className="feature-desc">
                Get your cardiovascular risk assessment in seconds. No waiting,
                no appointments — just instant ML-powered insights.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3 className="feature-title">Privacy First</h3>
              <p className="feature-desc">
                Your health data is never stored or shared. All predictions are
                computed in real-time and discarded immediately.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3 className="feature-title">11 Health Metrics</h3>
              <p className="feature-desc">
                Comprehensive analysis using age, blood pressure, cholesterol,
                glucose, BMI, and lifestyle factors for a holistic assessment.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3 className="feature-title">High Accuracy</h3>
              <p className="feature-desc">
                Achieves over 92% prediction accuracy validated against clinical
                data, giving you reliable health insights.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🌍</div>
              <h3 className="feature-title">Accessible Anywhere</h3>
              <p className="feature-desc">
                Access HeartGuard from any device, anywhere. No downloads or
                installations required — just open and predict.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== How It Works ===== */}
      <section className="how-it-works" id="how-it-works">
        <div className="container">
          <div className="features-header">
            <div className="section-label">📋 Process</div>
            <h2 className="section-title">
              How <span className="text-gradient">HeartGuard</span> Works
            </h2>
            <p className="section-desc">
              Four simple steps to get your cardiovascular health assessment
            </p>
          </div>

          <div className="steps-container">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3 className="step-title">Enter Your Data</h3>
              <p className="step-desc">
                Fill in 11 simple health metrics including age, blood pressure,
                cholesterol, and lifestyle habits.
              </p>
            </div>

            <div className="step-card">
              <div className="step-number">2</div>
              <h3 className="step-title">ML Analysis</h3>
              <p className="step-desc">
                Our ML model processes your data through multiple trained
                algorithms in real-time.
              </p>
            </div>

            <div className="step-card">
              <div className="step-number">3</div>
              <h3 className="step-title">Get Results</h3>
              <p className="step-desc">
                Receive instant prediction on your cardiovascular disease risk
                with clear, easy-to-understand results.
              </p>
            </div>

            <div className="step-card">
              <div className="step-number">4</div>
              <h3 className="step-title">Take Action</h3>
              <p className="step-desc">
                Use insights to make informed health decisions and consult with
                your healthcare provider.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA Section ===== */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-box">
            <h2 className="cta-title">
              Ready to Check Your <span className="text-gradient">Heart Health</span>?
            </h2>
            <p className="cta-desc">
              It takes less than a minute. Enter your health metrics and get
              an instant ML-powered cardiovascular risk assessment.
            </p>
            <Link href="/predict" className="btn btn-primary btn-lg">
              <span className="btn-icon">🩺</span>
              Start Free Assessment
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
