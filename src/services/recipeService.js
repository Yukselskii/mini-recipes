// In-memory dummy recipes database
let recipes = [
  {
    id: '1',
    title: 'Classic Margherita Pizza',
    imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800',
    ingredients: `• 500g pizza dough
• 400g crushed tomatoes
• 200g fresh mozzarella
• Fresh basil leaves
• 2 tbsp olive oil
• Salt and pepper to taste`,
    instructions: `1. Preheat your oven to 475°F (245°C).
2. Roll out the pizza dough on a floured surface.
3. Spread the crushed tomatoes evenly over the dough.
4. Add torn mozzarella pieces on top.
5. Drizzle with olive oil and season with salt and pepper.
6. Bake for 12-15 minutes until crust is golden.
7. Top with fresh basil leaves before serving.`,
    author: 'Admin',
    ownerId: 'admin',
    likes: 42,
    featured: true
  },
  {
    id: '2',
    title: 'Creamy Carbonara',
    imageUrl: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800',
    ingredients: `• 400g spaghetti
• 200g guanciale or pancetta
• 4 egg yolks
• 100g Pecorino Romano cheese
• Black pepper
• Salt for pasta water`,
    instructions: `1. Cook spaghetti in salted boiling water until al dente.
2. Cut guanciale into small cubes and fry until crispy.
3. Mix egg yolks with grated Pecorino and black pepper.
4. Reserve pasta water, then drain pasta.
5. Mix hot pasta with guanciale (off heat).
6. Add egg mixture, tossing quickly. Add pasta water to create creamy sauce.
7. Serve immediately with extra cheese and pepper.`,
    author: 'Admin',
    ownerId: 'admin',
    likes: 38,
    featured: true
  },
  {
    id: '3',
    title: 'Chocolate Chip Cookies',
    imageUrl: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800',
    ingredients: `• 2 1/4 cups all-purpose flour
• 1 tsp baking soda
• 1 cup butter, softened
• 3/4 cup sugar
• 3/4 cup brown sugar
• 2 eggs
• 2 tsp vanilla extract
• 2 cups chocolate chips`,
    instructions: `1. Preheat oven to 375°F (190°C).
2. Mix flour and baking soda in a bowl.
3. Beat butter and both sugars until creamy.
4. Add eggs and vanilla, beat well.
5. Gradually blend in flour mixture.
6. Stir in chocolate chips.
7. Drop rounded tablespoons onto ungreased cookie sheets.
8. Bake 9-11 minutes until golden brown.
9. Cool on baking sheet for 2 minutes before removing.`,
    author: 'Admin',
    ownerId: 'admin',
    likes: 56,
    featured: true
  },
  {
    id: '4',
    title: 'Greek Salad',
    imageUrl: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800',
    ingredients: `• 4 tomatoes, cut into wedges
• 1 cucumber, sliced
• 1 red onion, thinly sliced
• 200g feta cheese
• Kalamata olives
• 4 tbsp olive oil
• 1 tbsp red wine vinegar
• Oregano, salt, pepper`,
    instructions: `1. Combine tomatoes, cucumber, and onion in a large bowl.
2. Add olives.
3. Crumble feta cheese over the top.
4. Whisk together olive oil, vinegar, oregano, salt, and pepper.
5. Pour dressing over salad.
6. Toss gently to combine.
7. Serve immediately or chill for 30 minutes.`,
    author: 'Admin',
    ownerId: 'admin',
    likes: 29,
    featured: false
  },
  {
    id: '5',
    title: 'Chicken Tikka Masala',
    imageUrl: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800',
    ingredients: `• 500g chicken breast, cubed
• 1 cup yogurt
• 2 tbsp tikka masala spice
• 400ml tomato sauce
• 200ml heavy cream
• 2 onions, diced
• 4 garlic cloves
• Fresh cilantro
• Rice for serving`,
    instructions: `1. Marinate chicken in yogurt and half the spices for 2 hours.
2. Sauté onions and garlic until golden.
3. Add remaining spices and cook for 1 minute.
4. Add tomato sauce and simmer for 10 minutes.
5. Grill or pan-fry marinated chicken until cooked.
6. Add chicken to sauce.
7. Stir in cream and simmer for 5 minutes.
8. Garnish with cilantro and serve with rice.`,
    author: 'Admin',
    ownerId: 'admin',
    likes: 45,
    featured: false
  }
];

let nextId = 6;

export const getAllRecipes = () => {
  return Promise.resolve([...recipes]);
};

export const getFeaturedRecipes = () => {
  return Promise.resolve(recipes.filter(r => r.featured));
};

export const getRecipeById = (id) => {
  const recipe = recipes.find(r => r.id === id);
  return Promise.resolve(recipe ? { ...recipe } : null);
};

export const getRecipesByOwnerId = (ownerId) => {
  return Promise.resolve(recipes.filter(r => r.ownerId === ownerId));
};

export const createRecipe = (recipeData, userId, userName) => {
  const newRecipe = {
    id: String(nextId++),
    ...recipeData,
    ownerId: userId,
    author: userName,
    likes: 0,
    featured: false
  };
  recipes.push(newRecipe);
  return Promise.resolve({ ...newRecipe });
};

export const updateRecipe = (id, recipeData) => {
  const index = recipes.findIndex(r => r.id === id);
  if (index !== -1) {
    recipes[index] = { ...recipes[index], ...recipeData };
    return Promise.resolve({ ...recipes[index] });
  }
  return Promise.resolve(null);
};

export const deleteRecipe = (id) => {
  const index = recipes.findIndex(r => r.id === id);
  if (index !== -1) {
    recipes.splice(index, 1);
    return Promise.resolve(true);
  }
  return Promise.resolve(false);
};

export const likeRecipe = (id) => {
  const recipe = recipes.find(r => r.id === id);
  if (recipe) {
    recipe.likes += 1;
    return Promise.resolve({ ...recipe });
  }
  return Promise.resolve(null);
};

