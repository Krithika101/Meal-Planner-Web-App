import React, { useState } from "react";

function SearchBar({ onSearch }) {
  const [input, setInput] = useState("");

  const handleSearch = () => {
    const ingredients = input.split(",").map(i => i.trim());
    onSearch(ingredients);
  };

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Enter ingredients (e.g. egg, rice)"
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
    </div>
  );
}

export default SearchBar;