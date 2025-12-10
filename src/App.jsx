import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Notification } from './components/Notification';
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
        <NotificationProvider>
          <Notification />
          <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Header />
            <main style={{ flex: 1 }}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/catalog" element={<Catalog />} />
                <Route path="/recipes/:recipeId" element={<Details />} />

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

                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </NotificationProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
