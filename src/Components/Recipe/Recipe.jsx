import React, { useState, useRef } from 'react';
import './Recipe.css';

const Recipe = ({ recipes }) => {
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const detailsRef = useRef(null); // reference to scroll to details

  // Fetch recipe details
  const fetchRecipeDetails = async (id) => {
    try {
      setLoadingDetails(true);
      setSelectedRecipe(null); // clear previous details

      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
      const data = await res.json();

      if (data.meals && data.meals.length > 0) {
        setSelectedRecipe(data.meals[0]);
        // Wait a tick for render, then scroll
        setTimeout(() => {
          if (detailsRef.current) {
            detailsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 300);
      }
    } catch (err) {
      console.error('Error fetching recipe details:', err);
    } finally {
      setLoadingDetails(false);
    }
  };

  // Extract ingredients dynamically
  const getIngredients = (recipe) => {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = recipe[`strIngredient${i}`];
      const measure = recipe[`strMeasure${i}`];
      if (ingredient && ingredient.trim() !== '') {
        ingredients.push(`${ingredient}${measure ? ` - ${measure}` : ''}`);
      }
    }
    return ingredients;
  };

  return (
    <div className="recipe-container">
      <h2>Recipes</h2>

      <div className="recipe-grid">
        {recipes.map((meal) => (
          <div
            key={meal.idMeal}
            className="recipe-card"
            onClick={() => fetchRecipeDetails(meal.idMeal)}
          >
            <img src={meal.strMealThumb} alt={meal.strMeal} />
            <h3>{meal.strMeal}</h3>
          </div>
        ))}
      </div>

      {loadingDetails && <p className="loading-text">Loading details...</p>}

      {selectedRecipe && (
        <div ref={detailsRef} className="recipe-details">
          <h2>{selectedRecipe.strMeal}</h2>
          <img
            src={selectedRecipe.strMealThumb}
            alt={selectedRecipe.strMeal}
            className="detail-image"
          />
          <h3>Ingredients:</h3>
          <ul>
            {getIngredients(selectedRecipe).map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
          <h3>Instructions:</h3>
          <p>{selectedRecipe.strInstructions}</p>

          {selectedRecipe.strYoutube && (
            <p>
              🎥{' '}
              <a href={selectedRecipe.strYoutube} target="_blank" rel="noopener noreferrer">
                Watch on YouTube
              </a>
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default Recipe;
