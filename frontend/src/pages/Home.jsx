import { Link } from "react-router-dom";
import "../styling/Home.css";

export default function Home() {
  return (
    <div className="about-wrapper">
      <section className="home-hero">
        <div className="hero-photo-wrap">
          <div className="sunburst" aria-hidden="true" />
          <img src="/me.jpeg" alt="Alexandra smiling" className="about-image" />
          <span className="sticker hero-sticker">100% vegan!</span>
        </div>

        <h1 className="hero-title">
          Hi! I’m <span className="hero-name">Alexandra!</span>
        </h1>

        <Link to="/cookies" className="groovy-btn home-cta-btn">Start Baking 🍪</Link>
      </section>

      <div className="retro-stripes home-stripes" aria-hidden="true" />

      <section className="about-container">
        <p>
          I’m a casual baker from here to there, and figured why not compose all my recipes into one big website for easy access!
        </p>
        <p>
          I have severe allergies to dairy and eggs, but trust me when I say you won’t be able to tell the difference!
        </p>
        <p className="favorite-line">
          Here’s my favorite recipe right now:{" "}
          <Link to="/recipe/cookie01" className="favorite-link">
            Double Chocolate Chip Cookies
          </Link>
        </p>
      </section>

      <nav className="home-categories" aria-label="Recipe categories">
        <Link to="/cookies" className="category-tile category-tile--orange">
          <span className="category-emoji" aria-hidden="true">🍪</span>
          Cookies
        </Link>
        <Link to="/muffins" className="category-tile category-tile--avocado">
          <span className="category-emoji" aria-hidden="true">🧁</span>
          Muffins
        </Link>
        <Link to="/cakes" className="category-tile category-tile--pink">
          <span className="category-emoji" aria-hidden="true">🎂</span>
          Cakes
        </Link>
      </nav>
    </div>
  );
}
