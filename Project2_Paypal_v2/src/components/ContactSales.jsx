import { useState } from "react";

function ContactSales({ onBack }) {
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const newErrors = {};

    if (!data.get("firstName").trim()) {
      newErrors.firstName = "Enter your first name.";
    }

    if (!data.get("lastName").trim()) {
      newErrors.lastName = "Enter your last name.";
    }

    if (!/^[0-9+() -]{7,}$/.test(data.get("phone"))) {
      newErrors.phone = "Enter a valid phone number.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.get("email"))) {
      newErrors.email = "This must be a valid business email.";
    }

    if (!data.get("businessName").trim()) {
      newErrors.businessName = "Enter your business name.";
    }

    try {
      const website = new URL(data.get("website"));

      if (
        website.protocol !== "http:" &&
        website.protocol !== "https:"
      ) {
        throw new Error();
      }
    } catch {
      newErrors.website = "This must be a valid business website.";
    }

    if (!data.get("country")) {
      newErrors.country = "Select a country.";
    }

    if (!data.get("sales")) {
      newErrors.sales = "Select estimated annual sales.";
    }

    if (!data.get("account")) {
      newErrors.account = "Please select an option.";
    }

    if (!data.get("solution")) {
      newErrors.solution = "Please select a solution.";
    }

    if (!data.get("consent")) {
      newErrors.consent = "Confirm that the box is checked.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
    }
  }

  function clearError(event) {
    const name = event.target.name;

    setErrors((current) => ({
      ...current,
      [name]: ""
    }));
  }

  return (
    <main className="sales-page">
      <div className="sales-layout">

        <section className="sales-copy">
          <h1>
            Get in touch
            <br />
            with sales
          </h1>

          <p>
            Tell us a little about your business so we can
            connect you with the right team.
          </p>

          <div className="sales-contact">
            <p>Ready to talk now? Give us a call.</p>
            <a
              href="/"
              className="phone-link"
              onClick={(e) => {
                e.preventDefault();
                onBack();
              }}
            >
              1-877-579-5975
            </a>
          </div>

          <div className="sales-contact">
            <p>Need help with your existing account?</p>
            <strong>Visit our Help Center</strong>
          </div>

          <button className="back-button" onClick={onBack}>
            ← Back
          </button>
        </section>

        <section className="form-card">

          {submitted ? (
            <div className="success-message">
              <h2>Thank you!</h2>
              <p>Your details have been submitted.</p>

              <button
                className="button button-dark"
                onClick={onBack}
              >
                Back to home
              </button>
            </div>
          ) : (

            <form onSubmit={handleSubmit} noValidate>

              <p className="form-note">All fields are required.</p>

              <label className="sales-field">
                <span>First name</span>
                <input name="firstName" onChange={clearError} />
              </label>
              {errors.firstName && <p className="field-error">⚠ {errors.firstName}</p>}

              <label className="sales-field">
                <span>Last name</span>
                <input name="lastName" onChange={clearError} />
              </label>
              {errors.lastName && <p className="field-error">⚠ {errors.lastName}</p>}

              <label className="sales-field">
                <span>Phone number</span>
                <input name="phone" type="tel" onChange={clearError} />
              </label>
              {errors.phone && <p className="field-error">⚠ {errors.phone}</p>}

              <label className="sales-field">
                <span>Business email</span>
                <input name="email" type="text" onChange={clearError} />
              </label>
              {errors.email && <p className="field-error">⚠ {errors.email}</p>}

              <label className="sales-field">
                <span>Business name</span>
                <input name="businessName" onChange={clearError} />
              </label>
              {errors.businessName && <p className="field-error">⚠ {errors.businessName}</p>}

              <label className="sales-field">
                <span>Business website</span>
                <input name="website" onChange={clearError} />
              </label>
              {errors.website && <p className="field-error">⚠ {errors.website}</p>}

              <label className="sales-select">
                <span>Country</span>
                <select name="country" defaultValue="" onChange={clearError}>
                  <option value="" disabled>Select country</option>
                  <option>India</option>
                  <option>United States</option>
                  <option>United Kingdom</option>
                  <option>Canada</option>
                  <option>Australia</option>
                  <option>Other</option>
                </select>
              </label>
              {errors.country && <p className="field-error">⚠ {errors.country}</p>}

              <label className="sales-select">
                <span>Estimated annual sales</span>
                <select name="sales" defaultValue="" onChange={clearError}>
                  <option value="" disabled>Select annual sales</option>
                  <option>Less than $500</option>
                  <option>$500 - $10,000</option>
                  <option>$10,000 - $100,000</option>
                  <option>$100,000 - $500,000</option>
                  <option>More than $500,000</option>
                </select>
              </label>
              {errors.sales && <p className="field-error">⚠ {errors.sales}</p>}

              <label className="sales-select">
                <span>Do you already have a PayPal Business account?</span>
                <select name="account" defaultValue="" onChange={clearError}>
                  <option value="" disabled>Select an option</option>
                  <option>Yes</option>
                  <option>No</option>
                </select>
              </label>
              {errors.account && <p className="field-error">⚠ {errors.account}</p>}

              <label className="sales-select">
                <span>What solution are you looking for?</span>
                <select name="solution" defaultValue="" onChange={clearError}>
                  <option value="" disabled>Select a solution</option>
                  <option>Accept payments online</option>
                  <option>Accept payments in person</option>
                  <option>Send payments</option>
                  <option>Manage business finances</option>
                  <option>Other</option>
                </select>
              </label>
              {errors.solution && <p className="field-error">⚠ {errors.solution}</p>}

              <label className="consent">
                <input
                  name="consent"
                  type="checkbox"
                  onChange={clearError}
                />

                <span>
                  By submitting this form, I agree to PayPal contacting me,
                  through marketing emails or by telephone, with relevant
                  product or industry information. I can unsubscribe anytime.
                  Click{" "}
                  <a
                    href="https://www.paypal.com/in/webapps/mpp/ua/privacy-full"
                    target="_blank"
                    rel="noreferrer"
                  >
                    here
                  </a>{" "}
                  to read PayPal's Privacy statement.
                </span>
              </label>

              {errors.consent && (
                <p className="field-error consent-error">
                  ⚠ {errors.consent}
                </p>
              )}

              <button
                className="button button-dark submit-button"
                type="submit"
              >
                Submit
              </button>

            </form>
          )}

        </section>
      </div>
    </main>
  );
}

export default ContactSales;