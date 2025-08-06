import CountdownTimer from "./components/CountdownTimer";
import "./App.css";
import logo from "./assets/images/noor.webp";
import logo2 from "./assets/images/image1-CvcoliBl.webp";
import rateLogo from "./assets/images/stars.webp";
import paymentsLogo from "./assets/images/payments.png";

function App() {
  return (
    <>
      <header className="header">
        <div className="header-wrapper">
          <div className="h2-parent-wrapper">
            <div className="h2-wrapper">
              <h2 className="h2">EXISTING CUSTOMER DEAL ENDING IN 6 HOURS</h2>
              <div className="timer-wrapper">
                <CountdownTimer />
              </div>
            </div>
          </div>
        </div>
        <div className="header-bottom-wrapper">
          <img src={logo} className="header-img" alt="logo" />
        </div>
      </header>
      <main className="main">
        <div className="container-hero">
          <section className="conteiner-hero-section">
            <div className="container-hero-text">
              <div className="rate">
                <img src={rateLogo} alt="rate" />
                <span className="rateText">103,743+ Happy Noor Customers!</span>
              </div>
              <h1 className="hero-title">
                <span className="hero-title-green">
                  The Korean Needle-Free Botox Alternative:{" "}
                </span>
                Lift Deep Wrinkles and Revives a Youthful, Natural Look… In a
                Few Days*
              </h1>
              <div className="hero-list-container">
                <ul className="hero-list">
                  <li className="hero-list-item">
                    ✔️ Visible Results in as little as 2-4 Days*
                  </li>
                  <li className="hero-list-item">
                    ✔️ Relaxes muscles without any risk*
                  </li>
                  <li className="hero-list-item">
                    ✔️ Powered by Syn-Ake™ Peptide: Clinically shown to reduce
                    wrinkle depth by 52% in 28 days¹
                  </li>
                  <li className="hero-list-item">
                    ✔️ Hydrating + Skin-Firming Without Fillers or Freezing
                  </li>
                </ul>
              </div>
              <div className="btn-wrapper">
                <button
                  onClick={() =>
                    (window.location.href =
                      "https://noorhairoffers.com/skin-cream/offers")
                  }
                >
                  50% OFF FOR EXISTING CUSTOMERS!
                </button>
                <span>100% Satisfaction. 180-Day Money Back Guarantee</span>
                <img src={paymentsLogo} alt="payments" />
              </div>
            </div>
            <div className="container-hero-logo">
              <img src={logo2} alt="logo2" />
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

export default App;
