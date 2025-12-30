import { useState } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="container">

      {/* TOP RIGHT MENU ICON */}
      <div className="top-bar">
        <div
          className="menu-icon"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </div>
      </div>

      {/* DROPDOWN MENU */}
      {menuOpen && (
        <div className="menu">
          <a href="#goal" onClick={() => setMenuOpen(false)}>Our Goal</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#follow" onClick={() => setMenuOpen(false)}>Follow Us</a>
        </div>
      )}

      {/* HEADER */}
      <header className="header">
        <h1>SriSales.lk</h1>
        <p>Building Smart Digital Solutions</p>
      </header>

      {/* GOAL */}
      <section id="goal">
        <h2>Our Goal</h2>
        <p>
          Our goal is to provide a one-stop platform where people can discover,
          explore, and access a wide range of services and products. From advertisements,
          hotels, and food to gaming, electronics, pets, clothing, education, jobs, travel, visas,
          apps, and website development, we aim to make information and opportunities easily accessible for everyone.
          We want to connect people with what they need, help businesses grow,
          and support freelancers and learners in achieving their goals.
        </p>
      </section>

      {/* ABOUT */}
      <section id="about">
        <h2>About Us</h2>
        <p>
          We are a dynamic online platform dedicated to bringing everything you need under one roof.
          Whether you are looking for the latest deals, educational resources,
          freelance opportunities, travel information, or digital services,
          we are here to make your search simple and effective. Our team is committed to delivering reliable,
          up-to-date, and useful content to help our visitors make informed decisions and enjoy a seamless online experience.
        </p>
      </section>

      {/* SERVICES */}
      <section>
        <h2>Our Services</h2>
        <ul className="services-list">
          <li>•	Advertisements & Promotions: Promote your products or services to reach a wider audience.</li>
          <li>•	Hotels & Food: Discover the best accommodations and dining experiences.</li>
          <li>•	Gaming & Electronics: Find the latest games, gadgets, and tech reviews.</li>
          <li>•	Pets & Clothing: Explore pet care products, clothing, and accessories.</li>
          <li>•	Education & Freelancing: Access learning resources and freelance opportunities.</li>
          <li>•	Jobs & Career Guidance: Find job listings, internships, and career advice.</li>
          <li>•	Visa & Travel Services: Get help with travel plans, visas, and tourism.</li>
          <li>•	App & Website Development: Build professional apps and websites tailored to your needs.</li>
        </ul>
      </section>

      {/* FOLLOW */}
      <section id="follow">
        <h2>Follow Us</h2>
        <div className="social-links">
          <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <p>© 2025 BBDSP & MynahFarms guest and Training center. All rights reserved..</p>
      </footer>

    </div>
  );
}

export default App;