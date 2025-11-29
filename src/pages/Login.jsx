import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthContext } from '../hooks/useAuthContext';
import { useForm } from '../hooks/useForm';
import '../styles/forms.css';

export const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuthContext();
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { values, handleChange, handleSubmit } = useForm(
    { email: '', password: '' },
    async (formValues) => {
      if (!formValues.email || !formValues.password) {
        setError('Please fill in all fields');
        return;
      }

      setIsLoading(true);
      setError('');

      try {
        await login(formValues.email, formValues.password);
        navigate('/');
      } catch (err) {
        setError(err.message || 'Login failed');
      } finally {
        setIsLoading(false);
      }
    }
  );

  return (
    <div className="page-container">
      <div className="form-container">
        <div className="form-card">
          <h1 className="form-title">Login</h1>
          <p className="form-subtitle">Welcome back to Mini Recipes</p>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit} className="form">
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={values.email}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter your email"
                disabled={isLoading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={values.password}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter your password"
                disabled={isLoading}
              />
            </div>

            <button type="submit" className="btn btn-primary btn-full" disabled={isLoading}>
              {isLoading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <p className="form-footer">
            Don't have an account? <Link to="/register" className="form-link">Register here</Link>
          </p>

          <div className="demo-credentials">
            <p><strong>Demo credentials:</strong></p>
            <p>Email: admin@recipes.com</p>
            <p>Password: admin123</p>
          </div>
        </div>
      </div>
    </div>
  );
};

