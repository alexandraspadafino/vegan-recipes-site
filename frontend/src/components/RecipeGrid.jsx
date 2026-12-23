import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styling/Cookies.css";

// Shared category page: Cookies, Muffins and Cakes all render through this.
// `match` is the text the recipe id must contain (e.g. "cookie").
export default function RecipeGrid({ title, emoji, match, blurb }) {
  const [recipes, setRecipes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/recipes.json")
      .then((res) => res.json())
      .then((data) =>
        setRecipes(data.filter((recipe) => recipe.id.toLowerCase().includes(match)))
      );
  }, [match]);

  return (
    <div className="cookies-page">
      <header className="category-header">
        <span className="category-header-emoji" aria-hidden="true">{emoji}</span>
        <h1 className="category-title">{title}</h1>
        {blurb && <p className="category-blurb">{blurb}</p>}
      </header>

      <div className="cookie-grid">
        {recipes.map((recipe, i) => (
          <button
            type="button"
            key={recipe.id}
            className="cookie-card"
            style={{ animationDelay: `${Math.min(i, 12) * 40}ms` }}
            onClick={() => navigate(`/recipe/${recipe.id}`)}
          >
            {recipe.sticker && <span className="sticker card-sticker">{recipe.sticker}</span>}
            <img
              src={recipe.image}
              alt=""
              className="cookie-image"
              loading="lazy"
              decoding="async"
            />
            <h2 className="cookie-name">{recipe.title}</h2>
          </button>
        ))}
      </div>
    </div>
  );
}
