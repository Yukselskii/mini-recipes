import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../hooks/useAuthContext';
import { getRecipesByOwnerId, deleteRecipe } from '../services/recipeService';
import { RecipeCard } from '../components/RecipeCard';
import '../styles/layout.css';
import '../styles/recipes.css';

export const MyRecipes = () => {
  const { user } = useAuthContext();
  const navigate = useNavigate();
  const [recipes, setRecipes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadMyRecipes = async () => {
      try {
        const myRecipes = await getRecipesByOwnerId(user.id);
        setRecipes(myRecipes);
      } catch (error) {
        console.error('Error loading recipes:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadMyRecipes();
  }, [user.id]);

  const handleEdit = (recipeId) => {
    navigate(`/edit/${recipeId}`);
  };

  const handleDelete = async (recipeId) => {
    if (window.confirm('Are you sure you want to delete this recipe?')) {
      try {
        await deleteRecipe(recipeId);
        setRecipes(recipes.filter(r => r.id !== recipeId));
        alert('Recipe deleted successfully!');
      } catch (error) {
        console.error('Error deleting recipe:', error);
        alert('Failed to delete recipe');
      }
    }
  };

  return (
    <div className="page-container">
      <div className="section-container">
        <div className="page-header">
          <h1 className="page-title">My Recipes</h1>
          <p className="page-subtitle">Manage your personal recipe collection</p>
        </div>

        {isLoading ? (
          <p className="text-center">Loading recipes...</p>
        ) : recipes.length === 0 ? (
          <div className="empty-state">
            <p className="empty-state-text">You haven't created any recipes yet.</p>
            <button onClick={() => navigate('/create')} className="btn btn-primary">
              Create Your First Recipe
            </button>
          </div>
        ) : (
          <div className="recipes-grid">
            {recipes.map(recipe => (
              <RecipeCard 
                key={recipe.id} 
                recipe={recipe}
                showActions={true}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

