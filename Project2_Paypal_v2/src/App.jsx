import { useState } from "react";
import "./App.css";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import ContactSales from "./components/ContactSales.jsx";
import AuthPopup from "./components/AuthPopup.jsx";

function App() {
  const [popup, setPopup] = useState("");
  const [showSales, setShowSales] = useState(false);

  return (
    <div className="app">
      <Header
        onLogin={() => setPopup("Log In")}
        onSignup={() => setPopup("Sign Up")}
      />

      {showSales ? (
        <ContactSales onBack={() => setShowSales(false)} />
      ) : (
        <main className="home">
          <div className="business-switch">
            <a href="https://www.paypal.com/in/home">Personal</a>
            <strong>Business</strong>
          </div>

          <h1>PayPal Open</h1>
          <h2>One platform for your business needs</h2>

          <p>
            PayPal Open unifies your PayPal business solutions to help you get
            paid, get growing, and get ahead.
          </p>

          <div className="home-buttons">
            <button
              className="button button-dark"
              onClick={() => setPopup("Sign Up")}
            >
              Sign Up
            </button>

            <button
              className="button button-light"
              onClick={() => setShowSales(true)}
            >
              Contact Sales
            </button>
          </div>
        </main>
      )}

      <Footer />

      {popup && (
        <AuthPopup
          type={popup}
          onClose={() => setPopup("")}
        />
      )}
    </div>
  );
}

export default App;