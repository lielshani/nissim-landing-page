import { PhoneIcon } from './Icons';

export default function Hero({ config }) {
  const scrollToContact = (e) => {
    e.preventDefault();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="home">
      <div className="hero-overlay" />
      <div className="container hero-content">
        <p className="hero-label">{config.name} — {config.title}</p>
        <h1 className="hero-heading">{config.heroHeading}</h1>
        <p className="hero-text">{config.heroText}</p>
        <div className="hero-actions">
          <a href="#contact" className="btn btn-primary" onClick={scrollToContact}>
            {config.ctaText}
          </a>
          <a href={`tel:${config.phone}`} className="btn btn-outline">
            <PhoneIcon />
            <span>{config.phone}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
