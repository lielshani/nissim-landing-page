export default function Services({ config }) {
  return (
    <section className="section services" id="services">
      <div className="container">
        <h2 className="section-heading centered">{config.servicesHeading}</h2>
        <div className="section-line centered" />
        <div className="services-grid">
          {config.services.map((svc, i) => (
            <div className="service-card" key={i}>
              <div className="service-icon">{svc.icon}</div>
              <h3 className="service-title">{svc.title}</h3>
              <p className="service-desc">{svc.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
