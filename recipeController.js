const Recipe = require("../models/Recipe");

exports.searchRecipes = async (req, res) => {
  try {
    // Check if ingredients are provided
    if (!req.body.ingredients || req.body.ingredients.length === 0) {
      return res.status(400).json({ message: "No ingredients provided" });
    }

    const userIngredients = req.body.ingredients.map(i =>
      i.toLowerCase().trim()
    );

    const recipes = await Recipe.find();

    const results = [];

    recipes.forEach(recipe => {
      const recipeIngredients = recipe.ingredients.map(i =>
        i.toLowerCase()
      );

      let matchCount = 0;

      recipeIngredients.forEach(ingredient => {
        if (userIngredients.includes(ingredient)) {
          matchCount++;
        }
      });

      if (matchCount > 0) {
        const matchPercentage = Math.round(
          (matchCount / recipeIngredients.length) * 100
        );

        results.push({
          recipe,
          matchCount,
          matchPercentage
        });
      }
    });

    // Sort by best match
    results.sort((a, b) => b.matchCount - a.matchCount);

    res.json(results);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};