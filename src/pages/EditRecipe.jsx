import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuthContext } from '../hooks/useAuthContext';
import { useNotification } from '../contexts/NotificationContext';
import { useForm } from '../hooks/useForm';
import { getRecipeById, updateRecipe } from '../services/recipeService';
import '../styles/forms.css';

export const EditRecipe = () => {
  const { recipeId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuthContext();
  const { showSuccess, showError } = useNotification();
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingRecipe, setIsLoadingRecipe] = useState(true);

  const { values, setValues, handleChange, handleSubmit } = useForm(
    {
      title: '',
      imageUrl: '',
      ingredients: '',
      instructions: ''
    },
    async (formValues) => {
      if (!formValues.title || !formValues.imageUrl || !formValues.ingredients || !formValues.instructions) {
        setError('Please fill in all fields');
        return;
      }

      setIsLoading(true);
      setError('');

      try {
        await updateRecipe(recipeId, formValues);
        showSuccess('Recipe updated successfully!');
        navigate(`/recipes/${recipeId}`);
      } catch (err) {
        setError(err.message || 'Failed to update recipe');
      } finally {
        setIsLoading(false);
      }
    }
  );

  useEffect(() => {
    const loadRecipe = async () => {
      try {
        const recipe = await getRecipeById(recipeId);
        if (!recipe) {
          navigate('/not-found');
          return;
        }
        if (recipe.ownerId !== user.id) {
          showError('You can only edit your own recipes!');
          navigate('/');
          return;
        }
        setValues({
          title: recipe.title,
          imageUrl: recipe.imageUrl,
          ingredients: recipe.ingredients,
          instructions: recipe.instructions
        });
      } catch (error) {
        console.error('Error loading recipe:', error);
        setError('Failed to load recipe');
      } finally {
        setIsLoadingRecipe(false);
      }
    };

    loadRecipe();
  }, [recipeId, navigate, user.id, setValues, showError]);

  if (isLoadingRecipe) {
    return (
      <div className="page-container">
        <p className="text-center">Loading...</p>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="form-container">
        <div className="form-card form-card-wide">
          <h1 className="form-title">Edit Recipe</h1>
          <p className="form-subtitle">Update your recipe details</p>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit} className="form">
            <div className="form-group">
              <label htmlFor="title" className="form-label">Recipe Title</label>
              <input
                type="text"
                id="title"
                name="title"
                value={values.title}
                onChange={handleChange}
                className="form-input"
                placeholder="e.g., Classic Chocolate Cake"
                disabled={isLoading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="imageUrl" className="form-label">Image URL</label>
              <input
                type="text"
                id="imageUrl"
                name="imageUrl"
                value={values.imageUrl}
                onChange={handleChange}
                className="form-input"
                placeholder="https://example.com/image.jpg"
                disabled={isLoading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="ingredients" className="form-label">Ingredients</label>
              <textarea
                id="ingredients"
                name="ingredients"
                value={values.ingredients}
                onChange={handleChange}
                className="form-textarea"
                placeholder="List all ingredients (one per line, use • or - for bullets)"
                rows="6"
                disabled={isLoading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="instructions" className="form-label">Instructions</label>
              <textarea
                id="instructions"
                name="instructions"
                value={values.instructions}
                onChange={handleChange}
                className="form-textarea"
                placeholder="Step-by-step instructions"
                rows="8"
                disabled={isLoading}
              />
            </div>

            <div className="form-actions">
              <button 
                type="button" 
                onClick={() => navigate(`/recipes/${recipeId}`)} 
                className="btn btn-secondary"
                disabled={isLoading}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" disabled={isLoading}>
                {isLoading ? 'Updating...' : 'Update Recipe'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
