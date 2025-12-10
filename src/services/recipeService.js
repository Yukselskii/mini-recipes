import { 
  collection, 
  doc, 
  addDoc, 
  getDoc, 
  getDocs, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  limit,
  serverTimestamp
} from 'firebase/firestore';
import { db } from '../firebase';

const RECIPES_COLLECTION = 'recipes';

const mapDocToRecipe = (docSnapshot) => {
  const data = docSnapshot.data();
  return {
    id: docSnapshot.id,
    title: data.title,
    imageUrl: data.imageUrl,
    ingredients: data.ingredients,
    instructions: data.instructions,
    ownerId: data.ownerId,
    ownerName: data.ownerName,
    author: data.ownerName
  };
};

export const getAllRecipes = async () => {
  try {
    const recipesRef = collection(db, RECIPES_COLLECTION);
    const q = query(recipesRef, orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(mapDocToRecipe);
  } catch (error) {
    throw new Error('Failed to load recipes. Please try again.');
  }
};

export const getFeaturedRecipes = async () => {
  try {
    const recipesRef = collection(db, RECIPES_COLLECTION);
    const q = query(recipesRef, orderBy('createdAt', 'desc'), limit(3));
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(mapDocToRecipe);
  } catch (error) {
    throw new Error('Failed to load featured recipes. Please try again.');
  }
};

export const getRecipeById = async (id) => {
  try {
    const docRef = doc(db, RECIPES_COLLECTION, id);
    const docSnapshot = await getDoc(docRef);
    
    if (!docSnapshot.exists()) {
      return null;
    }
    
    return mapDocToRecipe(docSnapshot);
  } catch (error) {
    throw new Error('Failed to load recipe. Please try again.');
  }
};

export const getRecipesByOwnerId = async (ownerId) => {
  try {
    const recipesRef = collection(db, RECIPES_COLLECTION);
    const q = query(
      recipesRef, 
      where('ownerId', '==', ownerId)
    );
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(mapDocToRecipe);
  } catch (error) {
    throw new Error('Failed to load your recipes. Please try again.');
  }
};

export const createRecipe = async (recipeData, userId, userName) => {
  try {
    const recipesRef = collection(db, RECIPES_COLLECTION);
    
    const newRecipe = {
      title: recipeData.title,
      imageUrl: recipeData.imageUrl,
      ingredients: recipeData.ingredients,
      instructions: recipeData.instructions,
      ownerId: userId,
      ownerName: userName,
      createdAt: serverTimestamp()
    };
    
    const docRef = await addDoc(recipesRef, newRecipe);
    
    return {
      id: docRef.id,
      title: newRecipe.title,
      imageUrl: newRecipe.imageUrl,
      ingredients: newRecipe.ingredients,
      instructions: newRecipe.instructions,
      ownerId: newRecipe.ownerId,
      ownerName: newRecipe.ownerName,
      author: newRecipe.ownerName
    };
  } catch (error) {
    throw new Error('Failed to create recipe. Please try again.');
  }
};

export const updateRecipe = async (id, recipeData) => {
  try {
    const docRef = doc(db, RECIPES_COLLECTION, id);
    
    const updates = {
      title: recipeData.title,
      imageUrl: recipeData.imageUrl,
      ingredients: recipeData.ingredients,
      instructions: recipeData.instructions,
      updatedAt: serverTimestamp()
    };
    
    await updateDoc(docRef, updates);
    
    const updatedDoc = await getDoc(docRef);
    return mapDocToRecipe(updatedDoc);
  } catch (error) {
    throw new Error('Failed to update recipe. Please try again.');
  }
};

export const deleteRecipe = async (id) => {
  try {
    const docRef = doc(db, RECIPES_COLLECTION, id);
    await deleteDoc(docRef);
  } catch (error) {
    throw new Error('Failed to delete recipe. Please try again.');
  }
};
