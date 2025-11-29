import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthContext } from '../hooks/useAuthContext';
import { useForm } from '../hooks/useForm';
import '../styles/forms.css';

export const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuthContext();
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { values, handleChange, handleSubmit } = useForm(
    { name: '', email: '', password: '', confirmPassword: '' },
    async (formValues) => {
      // Validation
      if (!formValues.name || !formValues.email || !formValues.password || !formValues.confirmPassword) {
        setError('Please fill in all fields');
        return;
      }

      if (formValues.password.length < 6) {
        setError('Password must be at least 6 characters long');
        return;
      }

      if (formValues.password !== formValues.confirmPassword) {
        setError('Passwords do not match');
        return;
      }

      setIsLoading(true);
      setError('');

      try {
        await register(formValues.email, formValues.password, formValues.name);
        navigate('/');
      } catch (err) {
        setError(err.message || 'Registration failed');
      } finally {
        setIsLoading(false);
      }
    }
  );

  return (
    <div className="page-container">
      <div className="form-container">
        <div className="form-card">
          <h1 className="form-title">Register</h1>
          <p className="form-subtitle">Create your Mini Recipes account</p>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit} className="form">
            <div className="form-group">
              <label htmlFor="name" className="form-label">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={values.name}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter your name"
                disabled={isLoading}
              />
            </div>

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
                placeholder="Enter your password (min 6 characters)"
                disabled={isLoading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={values.confirmPassword}
                onChange={handleChange}
                className="form-input"
                placeholder="Confirm your password"
                disabled={isLoading}
              />
            </div>

            <button type="submit" className="btn btn-primary btn-full" disabled={isLoading}>
              {isLoading ? 'Creating account...' : 'Register'}
            </button>
          </form>

          <p className="form-footer">
            Already have an account? <Link to="/login" className="form-link">Login here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

