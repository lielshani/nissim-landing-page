export default function Footer({ config }) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-content">
        <p>{config.footerText} {year}</p>
        <p className="footer-name">{config.name} — {config.title}</p>
      </div>
    </footer>
  );
}
