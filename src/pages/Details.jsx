import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getRecipeById, deleteRecipe, likeRecipe } from '../services/recipeService';
import { useAuthContext } from '../hooks/useAuthContext';
import '../styles/recipes.css';

export const Details = () => {
  const { recipeId } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuthContext();
  const [recipe, setRecipe] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadRecipe = async () => {
      try {
        const recipeData = await getRecipeById(recipeId);
        if (recipeData) {
          setRecipe(recipeData);
        } else {
          navigate('/not-found');
        }
      } catch (error) {
        console.error('Error loading recipe:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadRecipe();
  }, [recipeId, navigate]);

  const handleLike = async () => {
    try {
      const updatedRecipe = await likeRecipe(recipeId);
      if (updatedRecipe) {
        setRecipe(updatedRecipe);
      }
    } catch (error) {
      console.error('Error liking recipe:', error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this recipe?')) {
      try {
        await deleteRecipe(recipeId);
        alert('Recipe deleted successfully!');
        navigate('/my-recipes');
      } catch (error) {
        console.error('Error deleting recipe:', error);
        alert('Failed to delete recipe');
      }
    }
  };

  if (isLoading) {
    return <div className="page-container"><p className="text-center">Loading...</p></div>;
  }

  if (!recipe) {
    return <div className="page-container"><p className="text-center">Recipe not found.</p></div>;
  }

  const isOwner = isAuthenticated && user.id === recipe.ownerId;

  return (
    <div className="page-container">
      <div className="section-container">
        <div className="recipe-details">
          <div className="recipe-details-header">
            <img src={recipe.imageUrl} alt={recipe.title} className="recipe-details-image" />
            <div className="recipe-details-info">
              <h1 className="recipe-details-title">{recipe.title}</h1>
              <p className="recipe-details-author">By {recipe.author}</p>
              <p className="recipe-likes-large">❤️ {recipe.likes} likes</p>
            </div>
          </div>

          <div className="recipe-details-content">
            <section className="recipe-section">
              <h2 className="recipe-section-title">Ingredients</h2>
              <div className="recipe-text">{recipe.ingredients}</div>
            </section>

            <section className="recipe-section">
              <h2 className="recipe-section-title">Instructions</h2>
              <div className="recipe-text">{recipe.instructions}</div>
            </section>
          </div>

          <div className="recipe-details-actions">
            <Link to="/catalog" className="btn btn-secondary">
              Back to Catalog
            </Link>

            {isAuthenticated && !isOwner && (
              <button onClick={handleLike} className="btn btn-primary">
                ❤️ Like Recipe
              </button>
            )}

            {isOwner && (
              <>
                <Link to={`/edit/${recipe.id}`} className="btn btn-secondary">
                  Edit Recipe
                </Link>
                <button onClick={handleDelete} className="btn btn-danger">
                  Delete Recipe
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

