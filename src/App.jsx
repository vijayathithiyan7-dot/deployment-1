import { useState } from 'react';

export default function App() {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <main className="container">
      <section className="hero">
        <div>
          <p className="eyebrow">ONE-PAGE REACT HOME</p>
          <h1>Launch your web app with a clean React home page.</h1>
          <p className="hero-copy">
            This single-page frontend is built with React, HTML, and CSS. It includes a hero section,
            feature highlights, and a quick interactive call to action.
          </p>
          <div className="cta-group">
            <button className="button button-primary" onClick={() => setSubscribed(true)}>
              Subscribe Now
            </button>
            <button
              className="button button-secondary"
              onClick={() => alert('Thanks for checking the page!')}
            >
              Learn More
            </button>
          </div>
        </div>

        <aside className="hero-card">
          <h2>Home Page Summary</h2>
          <p>
            One page, fully responsive, and ready for your content. Use the buttons above to interact
            with the page state.
          </p>
          <div className="status-box">
            <strong>{subscribed ? 'Subscribed!' : 'Waiting for action'}</strong>
            {subscribed ? (
              <span>You have successfully activated the homepage subscription state.</span>
            ) : (
              <span>Click "Subscribe Now" to simulate a simple client-side interaction.</span>
            )}
          </div>
        </aside>
      </section>

      <section className="features">
        <div className="feature-card">
          <h3>Responsive design</h3>
          <p>
            Layouts adapt smoothly across mobile, tablet, and desktop screens with modern spacing and
            typography.
          </p>
        </div>
        <div className="feature-card">
          <h3>React-powered</h3>
          <p>
            Interactive UI elements are built with React state and reusable components for a polished
            frontend experience.
          </p>
        </div>
        <div className="feature-card">
          <h3>Easy start</h3>
          <p>
            Run the app with Vite for fast development and a standard React project setup.
          </p>
        </div>
      </section>

      <footer className="footer">Built with React · One Home Page · Frontend only</footer>
    </main>
  );
}
