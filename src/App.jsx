import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { RouteGuard } from './components/RouteGuard';
import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog';
import { Details } from './pages/Details';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { CreateRecipe } from './pages/CreateRecipe';
import { EditRecipe } from './pages/EditRecipe';
import { MyRecipes } from './pages/MyRecipes';
import { NotFound } from './pages/NotFound';
import './styles/global.css';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Header />
          <main style={{ flex: 1 }}>
            <Routes>
              {/* Public routes */}
              <Route path="/" element={<Home />} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/recipes/:recipeId" element={<Details />} />

              {/* Guest-only routes (Login/Register) */}
              <Route 
                path="/login" 
                element={
                  <RouteGuard requireAuth={false}>
                    <Login />
                  </RouteGuard>
                } 
              />
              <Route 
                path="/register" 
                element={
                  <RouteGuard requireAuth={false}>
                    <Register />
                  </RouteGuard>
                } 
              />

              {/* Protected routes (Auth required) */}
              <Route 
                path="/create" 
                element={
                  <RouteGuard requireAuth={true}>
                    <CreateRecipe />
                  </RouteGuard>
                } 
              />
              <Route 
                path="/edit/:recipeId" 
                element={
                  <RouteGuard requireAuth={true}>
                    <EditRecipe />
                  </RouteGuard>
                } 
              />
              <Route 
                path="/my-recipes" 
                element={
                  <RouteGuard requireAuth={true}>
                    <MyRecipes />
                  </RouteGuard>
                } 
              />

              {/* 404 Not Found */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
