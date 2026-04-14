const express = require("express");
const router = express.Router();
const { searchRecipes } = require("../controllers/recipeController");

// Search recipes
router.post("/search", searchRecipes);

module.exports = router;