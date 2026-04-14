const mongoose = require("mongoose");

const recipeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  ingredients: {
    type: [String],
    required: true
  },
  calories: Number,
  category: {
    type: String,
    enum: ["breakfast", "lunch", "dinner", "snacks"]
  }
});

module.exports = mongoose.model("Recipe", recipeSchema);