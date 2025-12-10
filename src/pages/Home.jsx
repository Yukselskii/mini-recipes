import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getFeaturedRecipes } from '../services/recipeService';
import { RecipeCard } from '../components/RecipeCard';
import '../styles/layout.css';

export const Home = () => {
  const [featuredRecipes, setFeaturedRecipes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadFeaturedRecipes = async () => {
      try {
        const recipes = await getFeaturedRecipes();
        setFeaturedRecipes(recipes);
      } catch (error) {
        console.error('Error loading featured recipes:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadFeaturedRecipes();
  }, []);

  return (
    <div className="page-container">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to Mini Recipes</h1>
          <p className="hero-subtitle">
            Discover and share amazing recipes from around the world
          </p>
          <Link to="/catalog" className="btn btn-large btn-primary">
            View Catalog
          </Link>
        </div>
      </section>

      <section className="featured-section">
        <div className="section-container">
          <h2 className="section-title">Featured Recipes</h2>
          
          {isLoading ? (
            <p className="text-center">Loading recipes...</p>
          ) : featuredRecipes.length === 0 ? (
            <p className="text-center">No featured recipes available yet.</p>
          ) : (
            <div className="recipes-grid">
              {featuredRecipes.map(recipe => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

