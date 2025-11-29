import { Link } from 'react-router-dom';
import '../styles/recipes.css';

export const RecipeCard = ({ recipe, showActions, onEdit, onDelete }) => {
  return (
    <div className="recipe-card">
      <div className="recipe-image-container">
        <img 
          src={recipe.imageUrl} 
          alt={recipe.title}
          className="recipe-image"
        />
      </div>
      
      <div className="recipe-card-content">
        <h3 className="recipe-card-title">{recipe.title}</h3>
        <p className="recipe-card-author">By {recipe.author}</p>
        <div className="recipe-card-footer">
          <span className="recipe-likes">❤️ {recipe.likes} likes</span>
          
          {showActions ? (
            <div className="recipe-actions">
              <button 
                onClick={() => onEdit(recipe.id)} 
                className="btn btn-small btn-secondary"
              >
                Edit
              </button>
              <button 
                onClick={() => onDelete(recipe.id)} 
                className="btn btn-small btn-danger"
              >
                Delete
              </button>
            </div>
          ) : (
            <Link to={`/recipes/${recipe.id}`} className="btn btn-small btn-primary">
              Details
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

