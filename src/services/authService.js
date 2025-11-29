// Mock authentication service
// In a real app, this would make API calls to a backend

let currentUser = null;
let nextUserId = 2;

// Dummy users database
const users = [
  {
    id: 'admin',
    email: 'admin@recipes.com',
    password: 'admin123',
    name: 'Admin'
  }
];

export const login = (email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = users.find(u => u.email === email && u.password === password);
      if (user) {
        const { password, ...userWithoutPassword } = user;
        currentUser = userWithoutPassword;
        resolve(userWithoutPassword);
      } else {
        reject(new Error('Invalid email or password'));
      }
    }, 500);
  });
};

export const register = (email, password, name) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const existingUser = users.find(u => u.email === email);
      if (existingUser) {
        reject(new Error('User with this email already exists'));
      } else {
        const newUser = {
          id: String(nextUserId++),
          email,
          password,
          name
        };
        users.push(newUser);
        const { password: _, ...userWithoutPassword } = newUser;
        currentUser = userWithoutPassword;
        resolve(userWithoutPassword);
      }
    }, 500);
  });
};

export const logout = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      currentUser = null;
      resolve();
    }, 300);
  });
};

export const getCurrentUser = () => {
  return currentUser;
};
