export default function About({ config }) {
  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-content">
            <h2 className="section-heading">{config.aboutHeading}</h2>
            <div className="section-line" />
            <p className="about-text">{config.aboutText}</p>
            <div className="about-stats">
              <div className="stat">
                <span className="stat-number">20+</span>
                <span className="stat-label">שנות ניסיון</span>
              </div>
              <div className="stat">
                <span className="stat-number">1,000+</span>
                <span className="stat-label">שמאויות</span>
              </div>
              <div className="stat">
                <span className="stat-number">100%</span>
                <span className="stat-label">מקצועיות</span>
              </div>
            </div>
          </div>
          <div className="about-visual">
            <div className="about-card">
              <div className="about-card-icon">🏛️</div>
              <p className="about-card-label">רישיון שמאי מס׳</p>
              <p className="about-card-number">{config.licenseNumber}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
