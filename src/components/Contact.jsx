import { useState } from 'react';
import { PhoneIcon, MailIcon, MapPinIcon } from './Icons';

export default function Contact({ config }) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      e.target.reset();
    }, 3000);
  };

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <h2 className="section-heading">{config.contactHeading}</h2>
            <div className="section-line" />
            <p className="contact-text">{config.contactText}</p>
            <div className="contact-details">
              <a href={`tel:${config.phone}`} className="contact-item">
                <div className="contact-icon"><PhoneIcon /></div>
                <span>{config.phone}</span>
              </a>
              <a href={`mailto:${config.email}`} className="contact-item">
                <div className="contact-icon"><MailIcon /></div>
                <span>{config.email}</span>
              </a>
              <div className="contact-item">
                <div className="contact-icon"><MapPinIcon /></div>
                <span>{config.address}</span>
              </div>
            </div>
          </div>
          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={handleSubmit}>
              <FloatingField id="form-name" type="text" label={config.formLabels.name} required />
              <FloatingField id="form-phone" type="tel" label={config.formLabels.phone} required />
              <FloatingField id="form-email" type="email" label={config.formLabels.email} />
              <FloatingField id="form-message" label={config.formLabels.message} textarea />
              <button
                type="submit"
                className="btn btn-primary btn-full"
                disabled={submitted}
                style={submitted ? { background: '#48bb78', borderColor: '#48bb78', color: '#fff' } : undefined}
              >
                {submitted ? 'נשלח בהצלחה ✓' : config.formLabels.submit}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function FloatingField({ id, type, label, required, textarea }) {
  const Tag = textarea ? 'textarea' : 'input';
  return (
    <div className="form-group">
      <Tag id={id} type={textarea ? undefined : type} placeholder=" " required={required} rows={textarea ? 4 : undefined} />
      <label htmlFor={id}>{label}</label>
    </div>
  );
}
