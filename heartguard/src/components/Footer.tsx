import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-top">
                    <div className="footer-brand">
                        <div className="footer-brand-name">
                            <span>❤️</span> HeartGuard
                        </div>
                        <p className="footer-brand-desc">
                            ML-powered cardiovascular disease prediction platform. Using machine learning to help people
                            understand their heart health risks and take proactive steps.
                        </p>
                    </div>

                    <div className="footer-column">
                        <h4>Platform</h4>
                        <ul>
                            <li><Link href="/">Home</Link></li>
                            <li><Link href="/predict">Predict</Link></li>
                            <li><Link href="/about">About</Link></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>Health Resources</h4>
                        <ul>
                            <li><a href="https://www.heart.org" target="_blank" rel="noopener noreferrer">Heart.org</a></li>
                            <li><a href="https://www.who.int/health-topics/cardiovascular-diseases" target="_blank" rel="noopener noreferrer">WHO - CVD</a></li>
                            <li><a href="https://www.cdc.gov/heart-disease" target="_blank" rel="noopener noreferrer">CDC Heart Disease</a></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>Technology</h4>
                        <ul>
                            <li><a href="#">Machine Learning</a></li>
                            <li><a href="#">Next.js</a></li>
                            <li><a href="#">Python / Flask</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} HeartGuard. Built with ❤️ for better heart health.</p>
                    <div className="footer-socials">
                        <a href="#" className="footer-social" aria-label="GitHub">🔗</a>
                        <a href="#" className="footer-social" aria-label="Twitter">🐦</a>
                        <a href="#" className="footer-social" aria-label="Email">✉️</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
