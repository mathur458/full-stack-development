function Footer() {
  const firstLinks = [
    "Help",
    "Contact",
    "Fees",
    "Security Center",
    "Privacy Center",
    "Shop",
    "Apps",
    "Enterprise",
    "Partners"
  ];

  const secondLinks = [
    "About",
    "Newsroom",
    "Jobs",
    "Investor Relations",
    "Government Relations"
  ];

  const legalLinks = [
    "Accessibility",
    "Privacy Statement",
    "Cookies",
    "Legal",
    "Licenses"
  ];

  return (
    <footer className="site-footer">
      <div className="footer-inner">

        <h2 className="footer-logo">PayPal</h2>

        <div className="footer-first-row">
          <div className="footer-link-row">
            {firstLinks.map((link) => (
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                key={link}
              >
                {link}
              </a>
            ))}
          </div>

          <span className="country">◎ United States</span>
        </div>

        <div className="footer-second-row">
          <div className="footer-link-row">
            {secondLinks.map((link) => (
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                key={link}
              >
                {link}
              </a>
            ))}
          </div>

          <div className="footer-legal">
            <span>© 1999–2026</span>

            {legalLinks.map((link) => (
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                key={link}
              >
                {link}
              </a>
            ))}
          </div>
        </div>

        <p className="footer-address">
          PayPal is located at 2211 N 1st St. San Jose, CA 95131
        </p>

        <div className="footer-disclaimer">
          <p>All screen images are for illustrative purposes only.</p>

          <p>
            ¹ PayPal Earnings-Q2, 2024, based on PayPal internal data.
          </p>

          <p>
            *Active accounts are global consumer and merchant accounts that
            have completed a transaction within the past 12 months.
          </p>

          <p>
            ² To be considered for a PayPal Business Debit Mastercard, a
            customer must have a PayPal Business or PayPal Balance account.
          </p>

          <p>
            The PayPal Business Debit Mastercard® is issued by The Bancorp
            Bank, N.A. ("The Bancorp") pursuant to a license by Mastercard
            International Incorporated. Mastercard and the circles design
            are registered trademarks of Mastercard International
            Incorporated.
          </p>

          <p>
            You'll receive unlimited 1% cash back on purchases when your
            PayPal Business Debit Mastercard purchase is completed as a
            credit transaction. See Cardholder Agreement for complete details.
          </p>

          <p>
            ³ Seller Protection is only available on eligible unauthorized
            transaction and items not received claims for PayPal Checkout
            merchants. Other limitations and exclusions apply.
          </p>

          <p>⁴ Data source is from Southwest Airlines, 2023.</p>

          <p>
            ⁵ Data source from PayPal, comparing April 2023 – April 2024
            across U.S. business lines.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;