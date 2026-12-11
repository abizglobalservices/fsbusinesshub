const FEATURES = [
  ['fas fa-user-tie', 'Expert Team', 'Our team of professionals has deep knowledge of UAE laws and regulations.'],
  ['fas fa-clock', 'Fast Processing', 'We value your time and ensure the quickest turnaround for all services.'],
  ['fas fa-hand-holding-usd', 'Transparent Pricing', 'No hidden fees. We provide clear and competitive pricing for all our packages.'],
  ['fas fa-headset', '24/7 Support', 'Our dedicated support team is available round the clock to assist you.'],
];

export default function WhyUs() {
  return (
    <section id="why-us" className="section bg-light">
      <div className="container">
        <div className="section-header">
          <h2>Why Choose FS Business Hub?</h2>
          <p>We are dedicated to your success with over a decade of experience.</p>
        </div>
        <div className="features-grid">
          {FEATURES.map(([icon, title, text]) => (
            <div className="feature-item" key={title}>
              <i className={icon} />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
