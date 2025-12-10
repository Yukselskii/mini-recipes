import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../hooks/useAuthContext';
import { useNotification } from '../contexts/NotificationContext';
import { getRecipesByOwnerId, deleteRecipe } from '../services/recipeService';
import { RecipeCard } from '../components/RecipeCard';
import '../styles/layout.css';
import '../styles/recipes.css';
import '../styles/notifications.css';

export const MyRecipes = () => {
  const { user } = useAuthContext();
  const navigate = useNavigate();
  const { showSuccess, showError } = useNotification();
  const [recipes, setRecipes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [selectedRecipeId, setSelectedRecipeId] = useState(null);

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

  const handleDeleteClick = (recipeId) => {
    setSelectedRecipeId(recipeId);
    setShowDeleteConfirm(true);
  };

  const handleCancelDelete = () => {
    setShowDeleteConfirm(false);
    setSelectedRecipeId(null);
  };

  const handleConfirmDelete = async () => {
    try {
      await deleteRecipe(selectedRecipeId);
      setRecipes(recipes.filter(r => r.id !== selectedRecipeId));
      showSuccess('Recipe deleted successfully!');
    } catch (error) {
      console.error('Error deleting recipe:', error);
      showError('Failed to delete recipe');
    }
    setShowDeleteConfirm(false);
    setSelectedRecipeId(null);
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
                onDelete={handleDeleteClick}
              />
            ))}
          </div>
        )}
      </div>

      {showDeleteConfirm && (
        <div className="confirm-overlay">
          <div className="confirm-dialog">
            <h3>Delete Recipe</h3>
            <p>Are you sure you want to delete this recipe? This action cannot be undone.</p>
            <div className="confirm-actions">
              <button onClick={handleCancelDelete} className="btn btn-secondary">
                Cancel
              </button>
              <button onClick={handleConfirmDelete} className="btn btn-danger">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
