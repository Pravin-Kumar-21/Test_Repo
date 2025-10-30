import React, { useState } from 'react';
import './UserPrompt.css';
import Recipe from '../Recipe/Recipe';

const UserPrompt = () => {
  const [input, setInput] = useState('');
  const [items, setItems] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleAdd = () => {
    if (input.trim() !== '') {
      setItems([...items, input.trim()]);
      setInput('');
    }
  };

  const handleDelete = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const fetchRecipes = async () => {
    if (items.length === 0) {
      alert('Please add at least one ingredient!');
      return;
    }

    try {
      setRecipes([]);
      setLoading(true);

      const query = items.join(',');
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${query}`);
      const data = await res.json();

      // ✅ Set new recipes
      setRecipes(data.meals || []);
    } catch (error) {
      console.error('Error fetching data:', error);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="user-prompt-container">
      <h2>Enter Ingredients</h2>
      <div className="input-section">
        <input
          type="text"
          value={input}
          placeholder="Type an ingredient..."
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
        />
        <button className="add-btn" onClick={handleAdd}>+</button>
      </div>

      <div className="items-list">
        {items.length > 0 ? (
          items.map((item, index) => (
            <div key={index} className="item">
              <span>{item}</span>
              <button className="delete-btn" onClick={() => handleDelete(index)}>✕</button>
            </div>
          ))
        ) : (
          <p className="placeholder-text">Add a single item we do not have Premium API , eg: butter or chicken...etc</p>
        )}
      </div>

      <button
        className="get-recipe-btn"
        onClick={fetchRecipes}
        disabled={loading}
      >
        {loading ? 'Fetching...' : 'Get Recipe'}
      </button>

      
      {recipes.length > 0 && <Recipe recipes={recipes} />}
    </div>
  );
};

export default UserPrompt;
