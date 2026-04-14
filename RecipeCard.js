import React from "react";

function RecipeCard({ recipe, matchCount, matchPercentage }) {
  return (
    <div className="card">
      <h2>{recipe.name}</h2>

      <p><strong>Category:</strong> {recipe.category}</p>
      <p><strong>Calories:</strong> {recipe.calories}</p>

      <p><strong>Match:</strong> {matchCount} ingredients</p>
      <p><strong>Match %:</strong> {matchPercentage}%</p>

      <a
        href={`https://www.youtube.com/results?search_query=${recipe.name}`}
        target="_blank"
        rel="noreferrer"
      >
        ▶ Watch on YouTube
      </a>
    </div>
  );
}

export default RecipeCard;