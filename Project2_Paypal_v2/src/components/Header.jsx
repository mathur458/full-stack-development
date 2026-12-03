import logo from "../assets/paypal-logo.svg";

function Header({ onLogin, onSignup }) {
  return (
    <>
      <div className="top-strip"><span /> </div>
      <header className="navbar">
      <a className="brand" href="#" onClick={(event) => event.preventDefault()}>
        <img src={logo} alt="PayPal" />
      </a>
      <nav className="nav-links">
        <button>Personal <span>⌄</span></button>
        <button>Business <span>⌄</span></button>
        <button>Partners <span>⌄</span></button>
        <button>Useful Info <span>⌄</span></button>
      </nav>
      <div className="nav-buttons">
        <button className="button button-light" onClick={onLogin}>Log In</button>
        <button className="button button-dark" onClick={onSignup}>Sign Up</button>
      </div>
      </header>
    </>
  );
}

export default Header;
