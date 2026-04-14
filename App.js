import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [ingredients, setIngredients] = useState("");
  const [recipes, setRecipes] = useState([]);

  const searchRecipes = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/recipes/search", {
        ingredients: ingredients.split(",")
      });
      setRecipes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container">
      <h1>🍽️Recipe Finder</h1>

      <input
        type="text"
        placeholder="Enter ingredients (egg, rice...)"
        value={ingredients}
        onChange={(e) => setIngredients(e.target.value)}
      />

      <button onClick={searchRecipes}>Search</button>

      <div className="results">
        {recipes.map((item, index) => (
          <div key={index} className="card">
            <h3>{item.recipe.name}</h3>
            <p>Calories: {item.recipe.calories}</p>
            <p>Match: {item.matchPercentage}%</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;