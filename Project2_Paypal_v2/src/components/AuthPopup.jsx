import logo from "../assets/paypal-logo.svg";

function AuthPopup({ type, onClose }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="auth-popup" onClick={(event) => event.stopPropagation()}>
        <button className="close-button" onClick={onClose} aria-label="Close">×</button>
        <img className="popup-logo" src={logo} alt="PayPal" />
        <h2>{type}</h2>
        <p>Enter your email or mobile number to continue.</p>
        <input type="text" placeholder="Email or mobile number" />
        <button className="button button-dark popup-submit" onClick={onClose}>Continue</button>
      </div>
    </div>
  );
}

export default AuthPopup;
