import React, { useState, useEffect } from 'react';
import './SearchBar.css';

const SearchBar = ({ searchTerm, setSearchTerm }) => {
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  
  const popularSearches = ['shirt', 'jeans', 'shoes', 'watch', 't-shirt', 'jacket', 'dress'];

  useEffect(() => {
    if (searchTerm.length > 1) {
      const filtered = popularSearches.filter(item =>
        item.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  }, [searchTerm]);

  const handleSuggestionClick = (suggestion) => {
    setSearchTerm(suggestion);
    setShowSuggestions(false);
  };

  const handleClear = () => {
    setSearchTerm('');
    setShowSuggestions(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setShowSuggestions(false);
    }
  };

  return (
    <div className="search-bar-container">
      <div className="search-input-wrapper">
        <div className="search-icon">🔍</div>
        <input
          type="text"
          placeholder="Search products... (e.g., shirt, jeans, shoes)"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onFocus={() => searchTerm.length > 1 && setShowSuggestions(true)}
          onKeyDown={handleKeyDown}
          className="search-input"
          aria-label="Search products"
        />
        {searchTerm && (
          <button 
            className="clear-search"
            onClick={handleClear}
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>

      {showSuggestions && suggestions.length > 0 && (
        <div className="suggestions-dropdown">
          <div className="suggestions-header">
            <span>Suggestions</span>
          </div>
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              className="suggestion-item"
              onClick={() => handleSuggestionClick(suggestion)}
            >
              <span className="suggestion-icon">🔍</span>
              {suggestion}
            </button>
          ))}
        </div>
      )}

      {showSuggestions && suggestions.length === 0 && searchTerm.length > 1 && (
        <div className="suggestions-dropdown">
          <div className="no-suggestions">
            No suggestions found for "{searchTerm}"
          </div>
        </div>
      )}

      <div className="popular-searches">
        <span className="popular-label">Popular: </span>
        {popularSearches.map((item, index) => (
          <button
            key={index}
            className="popular-tag"
            onClick={() => setSearchTerm(item)}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchBar;