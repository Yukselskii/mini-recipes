import { useState, useEffect } from 'react';
import { getAllRecipes } from '../services/recipeService';
import { RecipeCard } from '../components/RecipeCard';
import '../styles/layout.css';
import '../styles/recipes.css';

export const Catalog = () => {
  const [recipes, setRecipes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const loadRecipes = async () => {
      try {
        const allRecipes = await getAllRecipes();
        setRecipes(allRecipes);
      } catch (error) {
        console.error('Error loading recipes:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadRecipes();
  }, []);

  const filteredRecipes = recipes.filter(recipe =>
    recipe.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page-container">
      <div className="section-container">
        <div className="page-header">
          <h1 className="page-title">Recipe Catalog</h1>
          <p className="page-subtitle">Browse our collection of delicious recipes</p>
        </div>

        <div className="search-container">
          <input
            type="text"
            placeholder="Search recipes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        {isLoading ? (
          <p className="text-center">Loading recipes...</p>
        ) : recipes.length === 0 ? (
          <p className="text-center">No recipes available yet.</p>
        ) : filteredRecipes.length === 0 ? (
          <p className="text-center">No recipes match your search.</p>
        ) : (
          <div className="recipes-grid">
            {filteredRecipes.map(recipe => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

